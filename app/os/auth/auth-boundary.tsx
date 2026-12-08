"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { getAccountScope, getServerAccountScope, subscribeAccountScope } from "../account-scope";
import { createAuthController, readAuthLink } from "./auth-controller";
import { createSupabaseAdapter, readAuthConfig, type AuthConfig } from "./supabase-client";
import { DevelopmentTestBoundary } from "./development-test-boundary";
import { SupabaseConnection } from "./supabase-context";
import { AccountContext } from "./account-context";

export function CircleAuthBoundary({ children }: { children: ReactNode }) {
  const config = readAuthConfig();
  if (config.mode === "legacy") return children;
  if (config.mode === "test" && process.env.NODE_ENV === "development") return <DevelopmentTestBoundary>{children}</DevelopmentTestBoundary>;
  if (config.mode === "invalid") return <AuthSurface title="Sign-in is not ready."><p>Please ask the person who invited you to check the app setup.</p></AuthSurface>;
  return <SupabaseAuthBoundary config={config}>{children}</SupabaseAuthBoundary>;
}

type AuthNotice = { text: string; isError: boolean; field?: "email" };

function AuthSurface({ title, children, notice, actions }: {
  title: string;
  children: ReactNode;
  notice?: AuthNotice | null;
  actions?: ReactNode;
}) {
  return <div className="circle-os">
    <main className="os-auth">
      <section aria-labelledby="auth-title">
        <header className="os-wordmark">
          <span className="os-brand-mark" aria-hidden="true" />
          <span>Circle OS</span>
        </header>
        <h1 id="auth-title">{title}</h1>
        {children}
        <p id="auth-notice" className="os-auth-notice" role="status">
          {notice?.isError && <span className="os-auth-notice-icon" aria-hidden="true">!</span>}
          {notice?.text && <span>{notice.text}</span>}
        </p>
        {actions}
      </section>
    </main>
  </div>;
}

export function SupabaseAuthBoundary({ config, children }: { config: AuthConfig; children: ReactNode }) {
  const [runtime] = useState(() => {
    const connection = createSupabaseAdapter(config);
    return { ...connection, controller: createAuthController(connection.adapter) };
  });
  const { controller, client, adapter } = runtime;
  const state = useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
  const scope = useSyncExternalStore(subscribeAccountScope, getAccountScope, getServerAccountScope);
  const [reset, setReset] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<AuthNotice | null>(null);

  useEffect(() => {
    // Hash links work across devices and keep the one-use secret out of HTTP,
    // access logs, and the existing navigation service-worker cache.
    const params = new URLSearchParams(location.hash.slice(1));
    const link = readAuthLink(params, process.env.CIRCLE_IMPRINT_PREVIEW_INVITES === "enabled" &&
      location.pathname === "/os/auth/confirm");
    let active = true;
    const restore = () => { if (active && ["ready", "signed-out"].includes(controller.getSnapshot().phase)) void controller.restore(); };
    const { data } = client.auth.onAuthStateChange((event) => {
      // Do not await SDK calls inside its auth lock.
      if (event === "SIGNED_OUT") controller.revoked();
      if (event === "TOKEN_REFRESHED" && controller.getSnapshot().phase === "ready") setTimeout(restore, 0);
    });
    const storage = (event: StorageEvent) => {
      if ((event.key === runtime.closedKey && event.newValue === "yes") || event.key === null) controller.revoked();
      else if (event.key === runtime.proofKey && event.newValue && controller.getSnapshot().phase !== "checking") restore();
    };
    const focus = () => { if (navigator.onLine && document.visibilityState === "visible") restore(); };
    window.addEventListener("storage", storage);
    window.addEventListener("online", restore);
    document.addEventListener("visibilitychange", focus);
    queueMicrotask(() => {
      if (!active) return;
      if (params.has("token_hash") || params.has("access_token") || params.has("refresh_token") || params.has("error")) {
        history.replaceState(null, "", location.pathname);
      }
      if (link) void controller.consumeLink(link);
      else if (params.has("error")) {
        controller.revoked();
        setNotice({ text: "This link has expired or was already used. Ask for a new one.", isError: true });
      }
      else void controller.restore();
    });
    return () => {
      active = false; controller.cancelPending(); data.subscription.unsubscribe();
      window.removeEventListener("storage", storage);
      window.removeEventListener("online", restore);
      document.removeEventListener("visibilitychange", focus);
    };
  }, [controller, client, runtime]);

  // A forged or changed storage marker must never select a different account
  // beneath an otherwise valid login. The provider is mounted only on a match.
  const canOpen = state.phase === "ready" && scope.kind === "account" && scope.accountId === state.accountId;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const email = form.elements.namedItem("email");
    if (email instanceof HTMLInputElement) {
      if (!email.validity.valid) {
        const text = email.validity.valueMissing
          ? "Enter your email address."
          : email.value.includes("@") ? "Enter a valid email address." : "Enter an email address with an @.";
        setNotice({ text, isError: true, field: "email" });
        email.focus();
        return;
      }
      if (!form.reportValidity()) return;
    }
    const fields = new FormData(form);
    const password = String(fields.get("password") || "");
    if (state.phase === "password" && password !== fields.get("confirmation")) {
      setNotice({ text: "The passwords do not match.", isError: true });
      return;
    }
    setBusy(true); setNotice(null);
    try {
      if (reset) {
        await runtime.requestReset(String(fields.get("email") || ""));
        setNotice({ text: "If this email has an account, a reset link is on its way. Check your spam folder too.", isError: false });
      } else if (state.phase === "password") await controller.setPassword(password);
      else if (state.phase === "alias") await controller.setAlias(String(fields.get("alias") || ""));
      else await controller.signIn(String(fields.get("email") || ""), password);
    } catch (error) { setNotice({ text: adapter.message(error), isError: true }); }
    finally { setBusy(false); }
  }
  async function signOut() {
    setBusy(true); setNotice(null);
    try { await controller.signOut(); } finally { setBusy(false); }
  }

  async function saveAlias(value: string) {
    if (busy) return false;
    const owner = state.accountId;
    setBusy(true);
    try {
      await controller.setAlias(value);
      const next = controller.getSnapshot();
      return next.phase === "ready" && next.accountId === owner && next.alias === value.trim();
    } finally { setBusy(false); }
  }

  if (canOpen) return <AccountContext.Provider value={{ accountId: state.accountId, alias: state.alias, busy,
    message: state.message, saveAlias, signOut }}>
    <SupabaseConnection.Provider value={{ client, config }}>{children}</SupabaseConnection.Provider>
  </AccountContext.Provider>;
  if (state.phase === "checking") return <AuthSurface title="Opening Circle OS…" notice={{ text: "Checking your sign-in.", isError: false }}>{null}</AuthSurface>;
  const passwordFlow = state.phase === "password";
  const aliasFlow = state.phase === "alias";
  const title = reset ? "Reset your password." : passwordFlow ? "Set your password." : aliasFlow ? "What shall we call you?" : "Welcome back.";
  const error = state.message || (state.phase === "ready" ? "Your account changed. Please sign in again." : "");
  const emailInvalid = notice?.field === "email";
  return <AuthSurface title={title} notice={notice || (error ? { text: error, isError: true } : null)} actions={
    <div className="os-auth-help">
      {!aliasFlow && !passwordFlow && <button className="os-auth-text-action" type="button" disabled={busy} onClick={() => { setReset(!reset); setNotice(null); }}>{reset ? "Back to sign in" : "Forgot password?"}</button>}
      {(aliasFlow || passwordFlow) && <button className="os-auth-link" type="button" disabled={busy} onClick={() => { void signOut(); }}>Cancel and sign out</button>}
      {!aliasFlow && !passwordFlow && !reset && <p>Need a new invite link? Ask the person who invited you to send another.</p>}
    </div>
  }>
    {!passwordFlow && !aliasFlow && !reset && <p>Sign in with the email you were invited with.</p>}
    {passwordFlow && <p>Use at least 8 characters.</p>}
    {aliasFlow && <p>Choose an alias. You do not need to use your real name.</p>}
    <form onSubmit={submit} noValidate={!passwordFlow && !aliasFlow} key={`${state.phase}:${reset}`} aria-busy={busy}>
      {aliasFlow ? <label>Alias<input name="alias" autoComplete="nickname" maxLength={40} required /></label> : <>
        {!passwordFlow && <label>Email<input name="email" type="email" autoComplete="username" autoCapitalize="none" required
          aria-invalid={emailInvalid || undefined} aria-describedby={emailInvalid ? "auth-notice" : undefined}
          onChange={event => { if (emailInvalid && event.currentTarget.validity.valid) setNotice(null); }} /></label>}
        {!reset && <label>{passwordFlow ? "New password" : "Password"}<input name="password" type="password" autoComplete={passwordFlow ? "new-password" : "current-password"} minLength={passwordFlow ? 8 : undefined} required /></label>}
        {passwordFlow && <label>Repeat password<input name="confirmation" type="password" autoComplete="new-password" minLength={8} required /></label>}
      </>}
      <button className="os-page-primary-action" type="submit" disabled={busy}>{busy ? "Please wait…" : reset ? "Send reset link" : passwordFlow ? "Save password" : aliasFlow ? "Continue" : "Sign in"}</button>
    </form>
  </AuthSurface>;
}
