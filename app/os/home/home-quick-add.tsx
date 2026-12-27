"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useCircleState } from "../circle-os-shell";
import { getDateKey } from "../circle-os-model.js";
import {RoutinePlanEditor} from '../routine-day-view';
import { writingAttribution, type WritingCommand, type WritingDraftInput } from "../writing-model.js";
import type { WritingContextValue } from "../writing-provider";

const destinations = ["Note", "Task", "Habit", "Goal", "Log"] as const;
type Destination = typeof destinations[number];
type NoteAttempt = { body: string; draft: Extract<WritingCommand, { type: "write-draft" }>; save?: WritingCommand };

export function HomeQuickAdd({ writing }: { writing: WritingContextValue }) {
  const { state, saveRoutineItem, saveHomeGoal, saveHomeLog,timetableEnabled } = useCircleState();
  const [scheduleText,setScheduleText]=useState<{text:string;day:string}|null>(null);
  const [text, setText] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [clock, setClock] = useState(() => new Date());
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const arrow = useRef<HTMLButtonElement>(null);
  const pending = useRef(false);
  const started = useRef("");
  const noteAttempt = useRef<NoteAttempt | undefined>(undefined);
  const draftVersion = useRef(0);
  const recordId = useRef("");
  const titleId = useId();
  const menuId = useId();
  const logDay = getDateKey(clock);
  const logHour = clock.getHours();
  const logLabel = `${String(logHour).padStart(2, "0")}:00`;
  const existingLog = state.days[logDay]?.timeBlocks.find(block => block.start === logLabel);
  const detail: Partial<Record<Destination, string>> = {
    Task: "Today", Habit: "Every day", Log: `${logLabel} · ${existingLog ? "Add moment" : "Activity"}`,
  };

  useEffect(() => {
    const viewport = window.visualViewport;
    function resize() {
      const inset = viewport ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
      dialog.current?.style.setProperty("--os-home-keyboard", `${inset}px`);
    }
    viewport?.addEventListener("resize", resize);
    viewport?.addEventListener("scroll", resize);
    resize();
    const timer = window.setInterval(() => { if (dialog.current?.open) setClock(new Date()); }, 1000);
    return () => {
      viewport?.removeEventListener("resize", resize);
      viewport?.removeEventListener("scroll", resize);
      window.clearInterval(timer);
    };
  }, []);

  function close() {
    dialog.current?.close();
    setExpanded(false);
    trigger.current?.focus({ preventScroll: true });
  }

  async function saveNote(body: string, at: string) {
    let attempt = noteAttempt.current;
    if (!attempt || attempt.body !== body) {
      const draft: WritingDraftInput = {
        id: recordId.current, entryId: recordId.current, kind: "note", startedAt: started.current,
        attribution: writingAttribution(started.current, Intl.DateTimeFormat().resolvedOptions().timeZone),
        content: { title: "", body, tags: [] }, source: null, baseVersionId: null, baseGeneration: 0,
      };
      attempt = { body, draft: { owner: writing.owner, operationId: crypto.randomUUID(), at,
        type: "write-draft", draft, expectedDraftVersion: draftVersion.current } };
      noteAttempt.current = attempt;
    }
    if (!attempt.save) {
      const receipt = await writing.commit(attempt.draft);
      if (receipt.outcome !== "drafted" || !receipt.draftVersion) throw new Error("Couldn’t prepare this note. Try again.");
      draftVersion.current = receipt.draftVersion;
      attempt.save = { owner: writing.owner, operationId: crypto.randomUUID(), at,
        type: "save", draft: { ...attempt.draft.draft, version: receipt.draftVersion } };
    }
    const receipt = await writing.commit(attempt.save);
    if (receipt.outcome !== "saved" && receipt.outcome !== "unchanged") throw new Error("Couldn’t save this note. Try again.");
  }

  async function save(destination: Destination) {
    const trimmed = text.trim();
    if (!trimmed || pending.current) return;
    setExpanded(false);
    input.current?.focus({ preventScroll: true });
    if (destination !== "Note" && destination !== "Log" && trimmed.length > 240) {
      setError("Use 240 characters or fewer.");
      return;
    }
    pending.current = true;
    setBusy(true);
    setError("");
    const id = recordId.current ||= crypto.randomUUID();
    started.current ||= new Date().toISOString();
    try {
      switch (destination) {
        case "Note": await saveNote(text, new Date().toISOString()); break;
        case "Task":
        case "Habit":
          await saveRoutineItem({ id: `routine-${id}`, kind: destination === "Task" ? "task" : "habit",
            action: trimmed, cue: "", identity: "", mode: destination === "Task" ? "once" : "ongoing", days: 1 });
          break;
        case "Goal": await saveHomeGoal(`goal-${id}`, trimmed); break;
        case "Log": if(timetableEnabled){setScheduleText({text:trimmed,day:getDateKey()});close();return;} await saveHomeLog(`block-${id}`, trimmed, logDay, logHour, existingLog?.id); break;
      }
      recordId.current = "";
      noteAttempt.current = undefined;
      draftVersion.current = 0;
      started.current = "";
      setText("");
      close();
    } catch (failure) {
      setClock(new Date());
      const message = failure instanceof Error ? failure.message : "";
      setError(destination === "Log" && /^(Use |The hour changed)/.test(message)
        ? message : "Couldn’t save on this phone. Try again.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  return <>
    {scheduleText!==null&&<RoutinePlanEditor day={scheduleText.day} item={null} initialText={scheduleText.text} taskOnly requireTime onClose={()=>setScheduleText(null)} onSaved={()=>setText('')}/>}
    <button ref={trigger} type="button" className="os-home-add os-home-glass" aria-label="Quick Add"
      onClick={() => {
        setClock(new Date());
        dialog.current?.showModal();
        input.current?.focus({ preventScroll: true });
      }}>
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 2v20M2 12h20" />
      </svg>
    </button>
    <dialog ref={dialog} className="os-home-composer" aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault();
        if (expanded) { setExpanded(false); arrow.current?.focus(); }
        else if (!pending.current) close();
      }}
      onClick={event => { if (event.target === event.currentTarget && !pending.current) close(); }}>
      <h2 id={titleId} className="os-visually-hidden">Quick Add</h2>
      <div className="os-home-composer-layout" aria-busy={busy}>
        <div className="os-home-composer-field">
          <div className="os-home-composer-surface os-home-glass" aria-hidden="true" />
          <textarea ref={input} aria-label="Text to save" placeholder="Write something" value={text} rows={1} readOnly={busy}
            onChange={event => {
              if (!started.current && event.currentTarget.value) started.current = new Date().toISOString();
              setText(event.currentTarget.value);
              if (!event.currentTarget.value.trim()) setExpanded(false);
              setError("");
            }} />
        </div>
        <div className="os-home-destination">
          <button ref={arrow} className="os-home-submit os-home-glass" type="button" disabled={!text.trim() || busy}
            aria-label="Choose where to save" aria-expanded={expanded} aria-controls={menuId}
            onPointerDown={event => { if (document.activeElement === input.current) event.preventDefault(); }}
            onClick={() => setExpanded(!expanded)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 20V4m-6 6 6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div id={menuId} className="os-home-destination-options os-content-glass os-content-glass-window" hidden={!expanded} role="group" aria-label="Save as">
            {destinations.map(option => <button key={option} type="button" aria-describedby={detail[option] ? `${menuId}-${option}` : undefined}
              onPointerDown={event => { if (document.activeElement === input.current) event.preventDefault(); }}
              onClick={() => void save(option)}>
              {option==='Log'&&timetableEnabled?'Timetable':option}
            </button>)}
            {destinations.map(option => detail[option] && <span key={option} id={`${menuId}-${option}`} hidden>{detail[option]}</span>)}
          </div>
        </div>
        {error && <p className="os-home-save-error os-home-glass" role="alert">{error}</p>}
      </div>
    </dialog>
  </>;
}
