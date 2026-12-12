"use client";

import { createContext, useContext, useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

type Tone = "progress" | "success" | "error";
type Action = { label: string; run: () => void; requiresNetwork?: boolean };
type Notice = { message: string; tone: Tone; action?: Action };
type FeedbackProps = Omit<Notice, "tone"> & { tone?: Tone };
type HostedNotice = Notice & { dialog?: HTMLDialogElement | null };
type Publish = (id: string, notice?: HostedNotice) => void;

const FeedbackContext = createContext<Publish | null>(null);
const FeedbackSlotContext = createContext<((element: HTMLDivElement | null) => void) | null>(null);
const priority = { progress: 0, success: 1, error: 2 };
const subscribeConnection = (update: () => void) => {
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  return () => {
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);
  };
};
const readOnline = () => navigator.onLine;
const serverOnline = () => true;

export function FeedbackProvider({ children }: { children: ReactNode }) {
  const [notices, setNotices] = useState<Record<string, HostedNotice>>({});
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const [visibleSlot, setVisibleSlot] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!slot) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisibleSlot(entry.intersectionRatio >= 0.98 ? slot : null);
    }, { threshold: 0.98 });
    observer.observe(slot);
    return () => observer.disconnect();
  }, [slot]);
  const [publish] = useState<Publish>(() => (id: string, notice?: HostedNotice) => setNotices(current => {
    if (notice) return { ...current, [id]: notice };
    if (!(id in current)) return current;
    const next = { ...current };
    delete next[id];
    return next;
  }));
  const visible = Object.entries(notices).reduce<[string, HostedNotice] | null>(
    (best, entry) => !best || priority[entry[1].tone] >= priority[best[1].tone] ? entry : best, null);
  const bar = visible && <div className="os-feedback-bar"><FeedbackText notice={visible[1]} managed /></div>;
  const floating = bar && <div className="circle-os os-feedback-host">{bar}</div>;
  return <FeedbackContext.Provider value={publish}>
    <FeedbackSlotContext.Provider value={setSlot}>{children}</FeedbackSlotContext.Provider>
    <div className="os-feedback-announcement" aria-live="polite" aria-atomic="true">
      {visible && visible[1].tone !== "error" ? visible[1].message : ""}
    </div>
    {visible?.[1].dialog ? createPortal(floating, visible[1].dialog)
      : slot && visibleSlot === slot ? createPortal(bar, slot) : floating}
  </FeedbackContext.Provider>;
}

export function FeedbackSlot() {
  const setSlot = useContext(FeedbackSlotContext);
  return setSlot ? <div className="os-feedback-slot" ref={setSlot} /> : null;
}

function FeedbackText({ notice, managed }: { notice: Notice; managed?: boolean }) {
  const online = useSyncExternalStore(subscribeConnection, readOnline, serverOnline);
  const messageId = useId();
  const announced = managed && notice.tone !== "error";
  return <>
    <p id={messageId} role={notice.tone === "error" ? "alert" : announced ? undefined : "status"}
      aria-atomic="true" aria-hidden={announced || undefined}>{notice.message}</p>
    {notice.action && (online || !notice.action.requiresNetwork) &&
      <button className="os-feedback-action" type="button" aria-describedby={messageId} onClick={notice.action.run}>{notice.action.label}</button>}
  </>;
}

export function Feedback({ message, tone = "error", action }: FeedbackProps) {
  const publish = useContext(FeedbackContext);
  const id = useId();
  const anchor = useRef<HTMLSpanElement>(null);
  const actionRef = useRef(action);
  useEffect(() => { actionRef.current = action; }, [action]);
  const label = action?.label;
  const requiresNetwork = action?.requiresNetwork;

  useEffect(() => {
    if (!publish || !message) return;
    const notice = { message, tone, dialog: anchor.current?.closest("dialog"),
      action: label ? { label, requiresNetwork, run: () => actionRef.current?.run() } : undefined };
    let expire: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      publish(id, notice);
      if (tone !== "progress" && !label) expire = setTimeout(() => publish(id), 4000);
    };
    const delay = tone === "progress" ? setTimeout(show, 500) : undefined;
    if (!delay) show();
    return () => {
      clearTimeout(delay);
      clearTimeout(expire);
      publish(id);
    };
  }, [publish, id, message, tone, label, requiresNetwork]);

  // Standalone previews and isolated component fixtures can render without the shell.
  return publish === null && message && tone !== "progress"
    ? <div className="os-feedback-inline"><FeedbackText notice={{ message, tone, action }} /></div>
    : publish && message ? <span ref={anchor} hidden /> : null;
}
