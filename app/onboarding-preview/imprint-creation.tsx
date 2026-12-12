"use client";

import { Feedback } from "../os/feedback-bar";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { PageLayout } from "../os/app-session";
import type { SetupArtwork } from "../os/imprint-setup-store";
import { duration, prepareRenderer, type ImprintAsset } from "./imprint-renderer.js";

type Artwork = ImprintAsset | SetupArtwork | { bone: string; timings?: ImprintAsset["timings"] };
export type ImprintView = "home" | "today" | "reflect" | "hidden";

async function assetCacheKey(parts: string[]) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(parts)));
  const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  return new URL(`/onboarding-preview/imprint/${hash}`, location.origin).href;
}

function needsStill() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try {
    const webgl = document.createElement("canvas").getContext("webgl2");
    webgl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !webgl;
  } catch {
    return true;
  }
}

async function loadAsset(recipe: string, owner: string, kind: "still" | "reveal", signal: AbortSignal): Promise<Artwork> {
  let cache: Cache | undefined;
  let key: string | undefined;
  try {
    cache = await caches.open("circle-onboarding-preview-imprint-v6");
    key = await assetCacheKey([owner, recipe, kind]);
    const stored = await cache.match(key);
    if (stored) return await stored.json() as Artwork;
  } catch {
    // The preview can restore the asset from the local render worker.
  }
  const requested = performance.now();
  const response = await fetch("/onboarding-preview/imprint", { method: "POST", body: recipe,
    headers: { "Content-Type": "application/json", "X-Circle-Imprint": kind }, signal });
  if (!response.ok) throw new Error("Couldn't build the Imprint.");
  const receivedHeaders = performance.now();
  const copy = cache && key ? response.clone() : undefined;
  const asset = await response.json() as Artwork;
  performance.measure("onboarding-imprint-response-and-decode", { start: requested, end: performance.now(),
    detail: { server: response.headers.get("Server-Timing"), ...("timings" in asset ? asset.timings : undefined) } });
  performance.measure("onboarding-imprint-transfer-and-decode", { start: receivedHeaders, end: performance.now() });
  if (cache && key && copy) void cache.put(key, copy).catch(() => {});
  return asset;
}

export function ImprintCreation({ recipe, owner, visible, savedAt, complete, completedTitle = "Home", showCompletedTitle = complete, saveFailed, onDone,
  mayReveal = true, waiting, load, finishedArt, retrySave, sharedView, paintHome }: {
  recipe: string;
  owner: string;
  visible: boolean;
  savedAt: number | null;
  complete: boolean;
  completedTitle?: ReactNode;
  showCompletedTitle?: boolean;
  saveFailed: boolean;
  onDone(): void;
  mayReveal?: boolean;
  waiting?: string;
  load?: (recipe: string, kind: "still" | "reveal", signal: AbortSignal) => Promise<Artwork>;
  finishedArt?: ReactNode;
  retrySave?: () => void;
  sharedView?: ImprintView;
  paintHome?: (artwork: SetupArtwork) => ReactNode;
}) {
  const [asset, setAsset] = useState<Artwork>();
  const [attempt, setAttempt] = useState(0);
  const [buildFailed, setBuildFailed] = useState(false);
  const [still, setStill] = useState(false);
  const [waitMs, setWaitMs] = useState<number>();
  const started = useRef<number | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const [background, setBackground] = useState<Element | null>(null);
  const [homeArtwork, setHomeArtwork] = useState<SetupArtwork>();
  const finish = useRef(onDone);
  const completed = useRef(complete);
  useLayoutEffect(() => {
    finish.current = onDone;
    completed.current = complete;
  }, [complete, onDone]);

  useLayoutEffect(() => {
    if (sharedView) setBackground(surface.current?.closest(".os-app-shell") ?? null);
  }, [sharedView]);

  useLayoutEffect(() => {
    const title = heading.current;
    if (!visible || sharedView !== "home" || !background || !title) return;
    const shell = background as HTMLElement;
    const positionArtwork = () => {
      shell.style.setProperty("--os-imprint-art-top", `${title.getBoundingClientRect().bottom + window.scrollY + 24}px`);
      const art = background.querySelector(".onboarding-imprint-art");
      const home = background.querySelector('main[aria-label="Home"]');
      if (art && home) {
        shell.style.setProperty("--os-home-stack-offset", `${Math.max(0, art.getBoundingClientRect().bottom + 24 - home.getBoundingClientRect().top)}px`);
      }
    };
    positionArtwork();
    const observer = new ResizeObserver(positionArtwork);
    observer.observe(title);
    const art = background.querySelector(".onboarding-imprint-art");
    if (art) observer.observe(art);
    window.addEventListener("resize", positionArtwork);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", positionArtwork);
    };
  }, [background, sharedView, visible, showCompletedTitle]);

  useEffect(() => {
    if (!complete || !paintHome || finishedArt || homeArtwork || (asset && "groups" in asset)) return;
    const controller = new AbortController();
    void loadAsset(recipe, owner, "still", controller.signal).then(artwork => {
      if (!controller.signal.aborted && "groups" in artwork) setHomeArtwork(artwork);
    }).catch(() => {});
    return () => controller.abort();
  }, [asset, complete, finishedArt, homeArtwork, owner, paintHome, recipe]);

  useEffect(() => {
    if (finishedArt || (asset && (!still || asset.bone))) return;
    const controller = new AbortController();
    const useStill = still || needsStill();
    const kind = useStill ? "still" : "reveal";
    void (load ? load(recipe, kind, controller.signal) : loadAsset(recipe, owner, kind, controller.signal))
      .then(artwork => {
        if (!controller.signal.aborted) {
          performance.mark("onboarding-imprint-artwork-ready");
          setBuildFailed(false);
          if (useStill || !("routes" in artwork)) setStill(true);
          setAsset(artwork);
        }
      }).catch(() => {
        if (!controller.signal.aborted) setBuildFailed(true);
      });
    return () => controller.abort();
  }, [asset, attempt, owner, recipe, still, load, finishedArt]);

  useLayoutEffect(() => {
    if (!visible) return;
    heading.current?.focus({ preventScroll: true });
    if (!complete) started.current ??= savedAt ?? performance.now();
  }, [complete, savedAt, showCompletedTitle, visible]);

  useEffect(() => {
    if (visible && mayReveal && !complete && started.current !== null) {
      performance.measure("onboarding-imprint-reveal-ready", { start: started.current });
    }
  }, [complete, mayReveal, visible]);

  useEffect(() => {
    if (!visible || !mayReveal || finishedArt || !asset || !("routes" in asset) || !canvas.current || still) return;
    const surface = canvas.current;
    const contextLost = (event: Event) => {
      event.preventDefault();
      setStill(true);
    };
    let display;
    function sizeCanvas() {
      const width = Math.min(1170, Math.max(2, Math.round(surface.clientWidth * devicePixelRatio / 2) * 2));
      if (surface.width === width && surface.height === width * 1.5) return;
      surface.width = width;
      surface.height = width * 1.5;
    }
    try {
      sizeCanvas();
      const setup = performance.now();
      display = prepareRenderer(surface, asset);
      performance.measure("onboarding-imprint-renderer-setup", { start: setup, end: performance.now() });
    } catch {
      const frame = requestAnimationFrame(() => setStill(true));
      return () => cancelAnimationFrame(frame);
    }
    surface.addEventListener("webglcontextlost", contextLost);
    let frameRequest = 0;
    let submitted = -1;
    let first: number | undefined;
    let finished = completed.current || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finalFrame = Math.round(duration * 30);
    const resize = new ResizeObserver(() => {
      sizeCanvas();
      if (submitted >= 0) display.frame(submitted / 30);
    });
    resize.observe(surface);
    const render = (now: number) => {
      first ??= now;
      const index = finished ? finalFrame : Math.min(finalFrame, Math.floor((now - first + .5) * .03));
      if (index > submitted) {
        display.frame(index / 30);
        if (index >= 4 && submitted < 4 && started.current !== null) {
          setWaitMs(Math.round(performance.now() - started.current));
        }
        submitted = index;
      }
      if (index < finalFrame) frameRequest = requestAnimationFrame(render);
      else {
        finished = true;
        if (!completed.current) frameRequest = requestAnimationFrame(() => finish.current());
      }
    };
    frameRequest = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frameRequest);
      resize.disconnect();
      surface.removeEventListener("webglcontextlost", contextLost);
    };
  }, [asset, still, visible, mayReveal, finishedArt]);

  function imageLoaded() {
    if (complete) return;
    if (started.current !== null) setWaitMs(Math.round(performance.now() - started.current));
    finish.current();
  }

  const stillImage = mayReveal && still ? asset?.bone : undefined;
  const showCanvas = mayReveal && !still && asset && "routes" in asset;
  const prepared = asset && "groups" in asset ? asset : homeArtwork;
  const painted = finishedArt ?? (complete && prepared && paintHome?.(prepared));
  const art = (
    <div className="onboarding-imprint-art" aria-busy={!painted && !stillImage && !showCanvas && !buildFailed}>
      {painted || (stillImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={stillImage} alt="Your Imprint" onLoad={imageLoaded} />
      ) : showCanvas ? <canvas ref={canvas} role="img" aria-label={complete ? "Your Imprint" : "Your Imprint reveal"} /> : null)}
    </div>
  );
  if (!visible && !sharedView) return null;
  const title = <h2 ref={heading} tabIndex={-1} className="onboarding-imprint-heading">
    <span aria-hidden={showCompletedTitle} className={showCompletedTitle ? "onboarding-imprint-title-hidden" : undefined}>Creating your Imprint…</span>
    <span aria-hidden={!showCompletedTitle} className={!showCompletedTitle ? "onboarding-imprint-title-hidden" : undefined}>{completedTitle}</span>
  </h2>;
  const retry = () => {
    if (saveFailed) (retrySave ?? onDone)();
    else {
      setBuildFailed(false);
      setAttempt(attempt + 1);
    }
  };
  const status = visible && (buildFailed || saveFailed
    ? <Feedback message={saveFailed ? "Couldn’t save your Imprint." : "Couldn’t create your Imprint."}
        action={{ label: "Try again", run: retry, requiresNetwork: !saveFailed || !!retrySave }} />
    : waiting && <Feedback message={waiting} tone="progress" />);
  return (
    <div ref={surface} className={sharedView ? "onboarding-imprint-surface onboarding-imprint-shared"
      : "os-content-glass onboarding-glass onboarding-imprint-surface"} hidden={!visible} data-imprint-wait-ms={waitMs}>
      {sharedView ? <>{title}{status}</> :
        <PageLayout className="onboarding-preview-page onboarding-imprint-page" theme="dark" placement="content-flow"
          heading={title}>{art}{status}</PageLayout>}
      {sharedView && background && createPortal(
        <div className="os-imprint-background os-shared-imprint" data-imprint-view={sharedView}
          hidden={sharedView === "hidden" || (!complete && !visible)} aria-hidden={sharedView !== "home" || undefined}>
          {art}
        </div>,
        background,
      )}
    </div>
  );
}
