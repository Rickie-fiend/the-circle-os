"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { getAccountScope, getServerAccountScope, subscribeAccountScope } from "../account-scope";
import { createAuthController, readAuthLink } from "./auth-controller";
import { createSupabaseAdapter, readAuthConfig, type AuthConfig } from "./supabase-client";
import { DevelopmentTestBoundary } from "./development-test-boundary";
import { SupabaseConnection } from "./supabase-context";
import { AccountContext } from "./account-context";
import { Feedback } from "../feedback-bar";
import { CreativeButton } from "../button-engine";

export function CircleAuthBoundary({ children, nameInOnboarding = false }: { children: ReactNode; nameInOnboarding?: boolean }) {
  const config = readAuthConfig();
  if (config.mode === "legacy") return children;
  if (config.mode === "test" && process.env.NODE_ENV === "development") return <DevelopmentTestBoundary>{children}</DevelopmentTestBoundary>;
  if (config.mode === "invalid") return <AuthSurface title="Sign in"><Feedback message="Sign-in is unavailable. Ask the person who invited you for help." /></AuthSurface>;
  return <SupabaseAuthBoundary config={config} nameInOnboarding={nameInOnboarding}>{children}</SupabaseAuthBoundary>;
}

type PasswordFieldName = "password" | "confirmation";
type AuthNotice = { text: string; isError: boolean; field?: "email" | PasswordFieldName };

const passwordRequirements = [
  { meets: (value: string) => Array.from(value).length >= 8, error: "Use at least 8 characters." },
  { meets: (value: string) => /[A-Z]/.test(value), error: "Add an uppercase letter." },
  { meets: (value: string) => /[0-9]/.test(value), error: "Add a number." },
  { meets: (value: string) => /[!@#$%^&*]/.test(value), error: "Add a symbol from !@#$%^&*." },
];

function PasswordField({ name, label, invalid = false, onChange, visible, toggle, setup = false }: {
  name: PasswordFieldName;
  label: string;
  invalid?: boolean;
  onChange?: (value: string) => void;
  visible: boolean;
  toggle: () => void;
  setup?: boolean;
}) {
  const id = `os-auth-${name}`;
  return <div className="os-auth-password-field">
    <label htmlFor={id}>{label}</label>
    <div className="os-auth-password-input">
      <input id={id} name={name} type={visible ? "text" : "password"} autoComplete={setup ? "new-password" : "current-password"}
        autoCapitalize="none" spellCheck={false} required aria-invalid={invalid || undefined}
        aria-describedby={[setup && name === "password" && "os-auth-password-rules", invalid && "auth-notice"].filter(Boolean).join(" ") || undefined}
        onChange={event => onChange?.(event.currentTarget.value)} />
      <button className="os-auth-password-toggle" type="button" aria-controls={id}
        aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`} data-visible={visible}
        aria-pressed={visible} onClick={toggle}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
          <circle cx="12" cy="12" r="2.75" />
          <path className="os-auth-password-slash" pathLength="1" d="m4 4 16 16" />
        </svg>
      </button>
    </div>
  </div>;
}

function PasswordSetupFields({ field, clearError }: {
  field?: AuthNotice["field"];
  clearError: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState({ count: 0, duration: 420 });
  function updatePassword(value: string) {
    const count = passwordRequirements.filter(rule => rule.meets(value)).length;
    setProgress(previous => previous.count === count ? previous :
      { count, duration: 420 * Math.abs(count - previous.count) });
    if (field === "password") clearError();
  }
  return <div className="os-auth-password-setup">
    <PasswordField name="password" label="New password" setup visible={visible} toggle={() => setVisible(value => !value)} invalid={field === "password"} onChange={updatePassword} />
    <div className="os-auth-password-meter" role="meter" aria-label="Password requirements met"
      aria-valuemin={0} aria-valuemax={4} aria-valuenow={progress.count} aria-valuetext={`${progress.count} of 4 met`}>
      <span style={{ width: `${progress.count * 25}%`, transitionDuration: `${progress.duration}ms` }} />
    </div>
    <PasswordField name="confirmation" label="Repeat password" setup visible={visible} toggle={() => setVisible(value => !value)} invalid={field === "confirmation"}
      onChange={() => { if (field === "confirmation") clearError(); }} />
    <p id="os-auth-password-rules">Use at least 8 characters, an uppercase letter (A–Z), a number (0–9), and a symbol from !@#$%^&amp;*.</p>
  </div>;
}

function AuthSurface({ title, children, notice, actions }: {
  title?: string;
  children: ReactNode;
  notice?: AuthNotice | null;
  actions?: ReactNode;
}) {
  return <div className="circle-os">
    <main className="os-auth">
      <section aria-labelledby={title ? "auth-title" : undefined} aria-label={title ? undefined : "Circle OS sign-in"}>
        <header className="os-wordmark">
          <span className="os-brand-mark" aria-hidden="true" />
          <span>Circle OS</span>
        </header>
        {title && <h1 id="auth-title">{title}</h1>}
        {children}
        {notice?.field ? <p id="auth-notice" className="os-auth-notice" role="status">
          <span className="os-auth-notice-icon" aria-hidden="true">!</span>
          <span>{notice.text}</span>
        </p> : notice && <Feedback message={notice.text} tone={notice.isError ? "error" : "success"} />}
        {actions}
      </section>
    </main>
  </div>;
}

export function SupabaseAuthBoundary({ config, children, nameInOnboarding = false }: {
  config: AuthConfig; children: ReactNode; nameInOnboarding?: boolean;
}) {
  const [runtime] = useState(() => {
    const connection = createSupabaseAdapter(config);
    return { ...connection, controller: createAuthController(connection.adapter, { nameInOnboarding }) };
  });
  const { controller, client, adapter } = runtime;
  const state = useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
  const scope = useSyncExternalStore(subscribeAccountScope, getAccountScope, getServerAccountScope);
  const [reset, setReset] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<AuthNotice | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);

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
    if (state.phase === "password") {
      const unmet = passwordRequirements.find(rule => !rule.meets(password));
      const confirmation = fields.get("confirmation");
      const text = unmet?.error || (!confirmation ? "Repeat your password." :
        password !== confirmation ? "The passwords do not match." : "");
      if (text) {
        const field = unmet ? "password" : "confirmation";
        setNotice({ text, isError: true, field });
        const input = form.elements.namedItem(field);
        if (input instanceof HTMLInputElement) input.focus();
        return;
      }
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
  if (state.phase === "checking") return <AuthSurface><Feedback message="Opening Circle OS…" tone="progress" /></AuthSurface>;
  const passwordFlow = state.phase === "password";
  const aliasFlow = state.phase === "alias";
  const title = reset ? "Reset your password." : passwordFlow ? "Set your password." : aliasFlow ? "What shall we call you?" : "Welcome back.";
  const error = state.message || (state.phase === "ready" ? "Your account changed. Please sign in again." : "");
  const emailInvalid = notice?.field === "email";
  return <AuthSurface title={title} notice={notice || (error ? { text: error, isError: true } : null)} actions={
    <div className="os-auth-help">
      {!aliasFlow && !passwordFlow && <button className="os-auth-text-action" type="button" disabled={busy} onClick={() => { setReset(!reset); setNotice(null); }}>{reset ? "Back to sign in" : "Forgot password?"}</button>}
      {(aliasFlow || passwordFlow) && <button className={passwordFlow ? "os-auth-text-action" : "os-auth-link"} type="button" disabled={busy} onClick={() => { void signOut(); }}>Cancel and sign out</button>}
      {!aliasFlow && !passwordFlow && !reset && <p>Need a new invite link? Ask the person who invited you to send another.</p>}
    </div>
  }>
    {!passwordFlow && !aliasFlow && !reset && <p>Sign in with the email you were invited with.</p>}
    {aliasFlow && <p>Choose an alias. You do not need to use your real name.</p>}
    {busy && <Feedback message={reset ? "Sending the reset link…" : passwordFlow ? "Saving your password…" : aliasFlow ? "Saving your name…" : "Signing in…"} tone="progress" />}
    <form onSubmit={submit} noValidate={!aliasFlow} key={`${state.phase}:${reset}`} aria-busy={busy}>
      {passwordFlow ? <PasswordSetupFields field={notice?.field} clearError={() => setNotice(null)} /> :
        aliasFlow ? <label>Alias<input name="alias" autoComplete="nickname" maxLength={40} required /></label> : <>
        <label>Email<input name="email" type="email" autoComplete="username" autoCapitalize="none" required
          aria-invalid={emailInvalid || undefined} aria-describedby={emailInvalid ? "auth-notice" : undefined}
          onChange={event => { if (emailInvalid && event.currentTarget.validity.valid) setNotice(null); }} /></label>
        {!reset && <PasswordField name="password" label="Password" visible={passwordVisible} toggle={() => setPasswordVisible(value => !value)} />}
      </>}
      <CreativeButton styleId="default" sizing="content" keepMountedOnSuccess className="os-page-primary-action" type="submit" disabled={busy}>{reset ? "Send reset link" : passwordFlow ? "Save password" : aliasFlow ? "Continue" : "Sign in"}</CreativeButton>
    </form>
  </AuthSurface>;
}
