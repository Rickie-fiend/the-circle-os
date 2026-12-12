"use client";

import { Feedback } from "./feedback-bar";
import { CreativeButton } from "./button-engine";

import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { accountStorageKey, getAccountScope } from "./account-scope";
import { animateFrameHeight } from "./app-session";
import { makeSchedule } from "./routine-schedule";
import { TimePicker } from "./time-picker";

export type RoutineCreation = {
  id: string;
  kind: "habit" | "task";
  action: string;
  identity: string;
  cue: string;
  mode: "once" | "daily" | "ongoing";
  days: number;
};

type Draft = Omit<RoutineCreation, "days"> & {
  days: string;
  when: "none" | "time" | "cue";
  time: string;
};

type EarlierRoutineDraft = Pick<RoutineCreation, "id" | "action" | "cue" | "identity">;
type Picker = "repeat" | "when";

const repeatOptions = { once: "Once", daily: "Daily for a period", ongoing: "Daily until stopped" };
const whenOptions = { none: "Any time", time: "Choose a time", cue: "Write a cue" };

function RoutinePicker<Value extends string>({ label, open, value, options, toggle, choose }: {
  label: string;
  open: boolean;
  value: Value;
  options: Record<Value, string>;
  toggle: () => void;
  choose: (value: Value) => void;
}) {
  const optionsId = useId();
  return <div className="os-routine-picker">
    <span id={`${optionsId}-label`}>{label}</span>
    <div className="os-routine-picker-glass">
    <button className="os-routine-picker-trigger" type="button" data-routine-picker={label}
      aria-labelledby={`${optionsId}-label ${optionsId}-value`}
      aria-expanded={open} aria-controls={open ? optionsId : undefined} onClick={toggle}>
      <span id={`${optionsId}-value`}>{options[value]}</span><span className="os-routine-picker-chevron" aria-hidden="true">›</span>
    </button>
    {open && <div id={optionsId} className="os-routine-picker-options" role="group" aria-label={`${label} options`}>
      {(Object.keys(options) as Value[]).filter(option => option !== value).map(option =>
        <button key={option} type="button" onClick={() => choose(option)}>{options[option]}</button>)}
    </div>}
    </div>
  </div>;
}

function RoutineWritingField({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return <div className="os-focus-underline">
    <input {...props} aria-label={label} placeholder={label} />
  </div>;
}
function readDraft(key: string, earlier?: EarlierRoutineDraft): Draft {
  const empty: Draft = { id: "", kind: "habit", action: "", identity: "", cue: "",
    mode: "ongoing", days: "21", when: "none", time: "" };
  const fallback: Draft = earlier ? { ...empty, ...earlier, when: earlier.cue ? "cue" : "none" } : empty;
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    if (!saved) return fallback;
    for (const field of ["action", "identity", "cue", "days", "time"] as const) {
      if (typeof saved[field] === "string") empty[field] = saved[field];
    }
    if (typeof saved.id === "string" && (/^(?:routine-)?[\da-f-]{36}$/.test(saved.id) || saved.id === earlier?.id)) empty.id = saved.id;
    if (saved.kind === "task") empty.kind = "task";
    if (["once", "daily", "ongoing"].includes(saved.mode)) empty.mode = saved.mode;
    if (["time", "cue"].includes(saved.when)) empty.when = saved.when;
  } catch {
    // An unreadable draft cannot supply a new record.
  }
  return empty;
}

export function RoutineCreatePanel({ day, earlier, onClose, onCreate, discardEarlier }: {
  day: string;
  earlier?: EarlierRoutineDraft;
  onClose: () => void;
  onCreate: (item: RoutineCreation) => Promise<void>;
  discardEarlier: (id: string) => void;
}) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const [openPicker, setOpenPicker] = useState<Picker | null>(null);
  const pending = useRef(false);
  const closing = useRef(false);
  const [key] = useState(() => accountStorageKey(getAccountScope(), "circle-os-routine-create-v1"));
  const [draft, setDraft] = useState(() => readDraft(key, earlier));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [draftError, setDraftError] = useState(false);
  const [schedule, scheduleError] = (() => {
    try { return [makeSchedule(draft.mode, day, Number(draft.days)), ""] as const; }
    catch (cause) { return [null, cause instanceof Error ? cause.message : "Choose a valid schedule."] as const; }
  })();

  useEffect(() => {
    const element = dialog.current;
    const body = scroll.current;
    if (!element || !body) return;
    const viewport = window.visualViewport;
    let animation: Animation | null = null;
    let height = 0;
    const measure = () => body.getBoundingClientRect().height + element.offsetHeight - element.clientHeight;
    const fit = () => {
      if (!viewport) return;
      element.style.setProperty("--routine-visible-height", `${viewport.height}px`);
      element.style.setProperty("--routine-keyboard-inset", `${Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px`);
      animation?.cancel();
      height = measure();
    };
    element.showModal();
    fit();
    height = measure();
    const observer = new ResizeObserver(() => {
      if (!element.open || !element.isConnected) return;
      const next = measure();
      const previous = height;
      height = next;
      if (Math.abs(next - previous) < 0.5) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        animation?.cancel();
        return;
      }
      const style = getComputedStyle(element);
      const duration = Number(style.getPropertyValue("--os-growth-ms"));
      const easing = style.getPropertyValue("--os-growth-ease").trim();
      if (!duration || !easing) return;
      animation = animateFrameHeight(element, previous, next, animation, {
        duration, easing,
      });
    });
    observer.observe(body);
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    return () => {
      observer.disconnect();
      animation?.cancel();
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
      element.close();
    };
  }, []);

  function closePicker(picker: Picker) {
    setOpenPicker(null);
    dialog.current?.querySelector<HTMLButtonElement>(
      `[data-routine-picker="${picker === "repeat" ? "Repeat" : "When"}"]`,
    )?.focus({ preventScroll: true });
  }

  function closePanel() {
    if (closing.current) return;
    closing.current = true;
    const element = dialog.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    const transform = getComputedStyle(element).transform;
    element.animate([{ transform }, { transform: "translateY(100%)" }], {
      duration: 220,
      easing: "ease-in",
      fill: "forwards",
    }).finished.then(() => { if (element.isConnected) onClose(); }).catch(() => {});
  }
  function change(parts: Partial<Draft>) {
    const next = { ...draft, ...parts };
    setDraft(next);
    setError("");
    try { localStorage.setItem(key, JSON.stringify(next)); setDraftError(false); }
    catch { setDraftError(true); }
  }

  function discard() {
    try {
      localStorage.removeItem(key);
      if (earlier && draft.id === earlier.id) discardEarlier(earlier.id);
      closePanel();
    }
    catch { setError("Couldn’t discard the draft."); }
  }

  async function saveItem() {
    if (closing.current || pending.current || !draft.action.trim() || !schedule || (draft.when === "time" && !draft.time)) return;
    const id = draft.id || `routine-${crypto.randomUUID()}`;
    change({ id });
    pending.current = true;
    setBusy(true);
    try {
      await onCreate({ id, kind: draft.kind, action: draft.action.trim(),
        identity: draft.kind === "habit" ? draft.identity.trim() : "",
        cue: draft.when === "time" ? `At ${draft.time}` : draft.when === "cue" ? draft.cue.trim() : "",
        mode: draft.mode, days: Number(draft.days) });
    } catch {
      setError("Couldn’t save this item.");
      return;
    } finally {
      pending.current = false;
      setBusy(false);
    }
    try { localStorage.removeItem(key); }
    catch { /* The saved item ID also protects a recovered draft from duplication. */ }
    closePanel();
  }

  return <dialog ref={dialog} className="os-routine-create-panel os-content-glass" aria-labelledby={titleId}
    onCancel={event => {
      event.preventDefault();
      if (pending.current) return;
      if (openPicker) closePicker(openPicker);
      else closePanel();
    }}>
    <div ref={scroll} className="os-routine-sheet-scroll">
    <form onSubmit={event => { event.preventDefault(); void saveItem(); }} aria-busy={busy}>
      <header>
        <h2 id={titleId}>Add to routine</h2>
        <button className="os-routine-create-close" type="button" autoFocus aria-label="Close" disabled={busy} onClick={closePanel}><span aria-hidden="true">×</span></button>
      </header>
      <fieldset disabled={busy}>
        <div className="os-routine-create-types" role="group" aria-label="Type">
          {(["habit", "task"] as const).map(kind => <button key={kind} type="button" aria-pressed={draft.kind === kind}
            onClick={() => {
              if (draft.kind !== kind) {
                setOpenPicker(null);
                change({ kind, mode: kind === "habit" ? "ongoing" : "once", id: "" });
              }
            }}>
            {kind === "habit" ? "Habit" : "Task"}
          </button>)}
        </div>
        <RoutineWritingField label="What will you do?" value={draft.action}
          onChange={event => change({ action: event.target.value })} maxLength={240} required />
        <RoutinePicker label="Repeat" value={draft.mode} options={repeatOptions} open={openPicker === "repeat"}
          toggle={() => setOpenPicker(openPicker === "repeat" ? null : "repeat")}
          choose={mode => { change({ mode }); closePicker("repeat"); }} />
        {draft.mode === "daily" && <label>Number of days
          <input type="number" min="1" step="1" required value={draft.days} onChange={event => change({ days: event.target.value })} />
        </label>}
        {schedule?.end && <p>Through {schedule.end}</p>}
        <RoutinePicker label="When" value={draft.when} options={whenOptions} open={openPicker === "when"}
          toggle={() => setOpenPicker(openPicker === "when" ? null : "when")}
          choose={when => { change({ when }); closePicker("when"); }} />
        {draft.when === "time" && <TimePicker label="Planned time" value={draft.time} onChange={time => change({ time })} />}
        {draft.when === "cue" && <RoutineWritingField label="Cue" value={draft.cue} maxLength={120}
          onChange={event => change({ cue: event.target.value })} />}
        {draft.kind === "habit" && <RoutineWritingField label="Who this makes you" value={draft.identity} maxLength={120}
          onChange={event => change({ identity: event.target.value })} />}
      </fieldset>
      {error ? <Feedback message={error} action={{ label: "Try again", run: error === "Couldn’t discard the draft." ? discard : () => void saveItem() }} />
        : draftError ? <Feedback message="Couldn’t save the draft on this device." action={{ label: "Try again", run: () => change({}) }} />
        : busy ? <Feedback message="Saving…" tone="progress" /> : null}
      {scheduleError && <p role="alert">{scheduleError}</p>}
      <CreativeButton styleId="default" sizing="content" keepMountedOnSuccess type="submit" className="os-routine-create-commit" disabled={busy || !draft.action.trim() || !schedule || (draft.when === "time" && !draft.time)}>
        {draft.kind === "habit" ? "Create habit" : "Create task"}
      </CreativeButton>
      <button className="os-routine-discard" type="button" disabled={busy} onClick={discard}>Discard draft</button>
    </form>
    </div>
  </dialog>;
}
