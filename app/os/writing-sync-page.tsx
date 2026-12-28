"use client";
import { useEffect, useLayoutEffect, useId, useState, type ReactNode } from "react";
import { InfoPage } from "./app-session";
import { useAppBack } from "./app-back";
import { CreativeButton } from "./button-engine";
import { RoutineHeaderButton } from "./routine-controls";
import { useWritingSync } from "./writing-sync-provider";
import { Feedback } from "./feedback-bar";
import { canonicalWriting, type WritingCloudBundle, type WritingSnapshot } from "./writing-cloud-model.js";

function CopyWords({ snapshot, descriptionId }: { snapshot: WritingSnapshot; descriptionId?: string }) {
  const entry = snapshot.entry, version = entry?.versions.at(-1);
  return <>{entry?.status === "trashed" ? <small>In Trash</small> : null}{entry?.source?.question ? <h2>{entry.source.question}</h2> : null}
    {version?.content.title ? <h2 id={descriptionId && `${descriptionId}-title`}>{version.content.title}</h2> : null}
    <p id={descriptionId}>{version?.content.body || "Empty writing"}</p></>;
}
export function WritingSyncPage({ onBack, notes, className = "", initialEntryId, onHeading }: { onBack: () => void; notes: boolean; className?: string; initialEntryId?: string; onHeading?: (title: string) => void }) {
  const sync = useWritingSync(), navigation = useAppBack<"list" | "review" | "history">(initialEntryId ? "review" : "list");
  const [review, setReview] = useState<{ id: string; bundle: WritingCloudBundle } | null>(() => initialEntryId && sync?.bundle ? { id: initialEntryId, bundle: structuredClone(sync.bundle) } : null);
  const [history, setHistory] = useState<{ label: string; snapshot: WritingSnapshot } | null>(null);
  useLayoutEffect(() => { onHeading?.(navigation.side === 'history' ? 'Versions' : navigation.side === 'review' ? 'Review both copies' : 'Sync'); }, [navigation.side, onHeading]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [awaiting, setAwaiting] = useState<string | null>(null);
  const choiceId = useId();
  const bundle = sync?.bundle;
  const remote = review?.bundle.cloud.conflicts[review.id], local = review?.bundle.state.entries[review.id];
  const queued = Boolean(review && bundle?.cloud.choices?.[review.id]);
  const changed = Boolean(review && bundle && (canonicalWriting(bundle.state.entries[review.id]) !== canonicalWriting(local)
    || canonicalWriting(bundle.cloud.conflicts[review.id]) !== canonicalWriting(remote)));
  const resolved = Boolean(review && bundle && !bundle.cloud.conflicts[review.id] && !queued);
  const returningToNotes = notes && resolved && awaiting === review?.id;
  const currentEntry = review ? bundle?.state.entries[review.id] : null;
  const historySnapshot = history?.label === "This note" && currentEntry ? { entry: currentEntry, tombstone: null } : history?.snapshot;
  useEffect(() => {
    if (!review || !resolved || awaiting !== review.id || navigation.flipping) return;
    if (notes) { onBack(); return; }
    navigation.flip("list", () => { setAwaiting(null); setReview(null); setHistory(null); setError(""); });
  }, [review, resolved, navigation, awaiting, notes, onBack]);
  const entries = bundle ? Object.values(bundle.state.entries).filter(entry =>
    notes ? entry.kind === "note" && bundle.cloud.conflicts[entry.id] : entry.kind !== "note") : [];
  async function choose(choice: "local" | "cloud") {
    if (!review || !sync || busy) return;
    setBusy(true); setError(""); setAwaiting(review.id);
    try { await sync.choose(review.id, choice, review.bundle); }
    catch (cause) { setAwaiting(null); setError(cause instanceof Error ? cause.message : "Could not choose a copy."); }
    finally { setBusy(false); }
  }
  const action = (text: string, onClick: () => void, disabled = false) => <CreativeButton type="button" styleId="default" keepMountedOnSuccess disabled={disabled} onClick={onClick}>{text}</CreativeButton>;
  const copy = (snapshot: WritingSnapshot, name: string, key: string) => <button key={key} type="button" className="os-sync-copy" aria-label={`Open ${name} history`} onClick={event => navigation.flip("history", () => setHistory({ label: name, snapshot }), event.currentTarget)}><span className="os-sync-source">{name}</span><CopyWords snapshot={snapshot} /></button>;
  const choiceDisabled = busy || queued || resolved || changed || !sync?.enabled || !sync.online;
  const choice = (snapshot: WritingSnapshot, name: string, source: "local" | "cloud") => {
    const descriptionId = `${choiceId}-${source}`;
    return <button type="button" className="os-sync-copy" aria-label={`Keep ${name} copy`}
      aria-describedby={`${descriptionId}-title ${descriptionId}`} disabled={choiceDisabled} onClick={() => { void choose(source); }}>
      <span className="os-sync-source">{name}</span><CopyWords snapshot={snapshot} descriptionId={descriptionId} />
    </button>;
  };
  let body: ReactNode, footer: ReactNode;
  if (review && bundle?.state.tombstones[review.id]) {
    body = <p>Deleted forever.</p>;
  } else if (history && navigation.side === "history") {
    body = <div className="os-writing-review"><h3>{history.label}</h3>{historySnapshot?.entry?.versions.slice().reverse().map(version => <section className="os-sync-version" key={version.id}><time dateTime={version.savedAt}>{new Date(version.savedAt).toLocaleString()}</time>{version.content.title ? <h2>{version.content.title}</h2> : null}<p>{version.content.body || "Empty writing"}</p></section>)}</div>;
  } else if (review) {
    body = <div className="os-writing-review">{resolved && !notes && currentEntry ? copy({ entry: currentEntry, tombstone: null }, "This note", "current") : null}{(!resolved || returningToNotes) && remote && local ? <>{choice(remote.snapshot, "Cloud", "cloud")}{choice({ entry: local, tombstone: null }, "Device", "local")}</> : null}
      {!notes && Object.values(bundle?.cloud.resolved || {}).filter(item => item.request.entryId === review.id).map(item => <section key={item.request.requestId}>{copy(item.request.cloud.snapshot, "Cloud", "cloud")}{copy(item.request.local, "Device", "device")}</section>)}</div>;
    if (!queued && !resolved && changed) footer = action("Review updated copies", () => { if (bundle) { setReview({ id: review.id, bundle: structuredClone(bundle) }); setError(""); } });
  } else {
    body = <div className="os-writing-list">{bundle && !sync?.enabled ? <p>Cloud sync is off.</p> : null}
      {entries.map(entry => {
        const conflict = bundle?.cloud.conflicts[entry.id], kept = Object.values(bundle?.cloud.resolved || {}).some(item => item.request.entryId === entry.id);
        const title = entry.versions.at(-1)?.content.title || entry.source?.question || entry.versions.at(-1)?.content.body.slice(0,80) || "Untitled";
        return conflict || kept ? <button key={entry.id} className="os-writing-entry" type="button" onClick={event => navigation.flip("review", () => { setReview({ id: entry.id, bundle: structuredClone(bundle!) }); setError(""); }, event.currentTarget)}><strong>{title}</strong><span>{conflict ? "Review copies" : "Synced"}</span></button> : <p key={entry.id}>{title}</p>;
      })}{!entries.length && bundle ? <p>No saved writing yet.</p> : null}</div>;
  }
  return <InfoPage className={`os-writing-page os-writing-bounded os-writing-sync ${className} ${navigation.className}`} header={<RoutineHeaderButton reflectionDirection="back" className="os-card-label os-writing-back" onClick={event => {
    if (navigation.side === "history") navigation.flip("review", () => setHistory(null), event.currentTarget);
    else if (review && !initialEntryId) navigation.flip("list", () => { setReview(null); setError(""); }, event.currentTarget);
    else onBack();
  }}><span aria-hidden="true">‹</span> {navigation.side === "history" ? "Copies"
    : review && !initialEntryId ? notes ? "Review" : "Sync" : notes ? "Notes" : "History"}</RoutineHeaderButton>}
    footer={footer ? <div className="os-writing-footer">{footer}</div> : undefined}>
    {error ? <Feedback message={error} /> : sync?.error && !sync.running
      ? <Feedback message={sync.readError ? "Couldn’t open saved writing." : queued ? "Couldn’t sync your choice." : "Couldn’t check writing sync."}
          action={{ label: "Try again", run: sync.retry, requiresNetwork: !sync.readError }} />
      : !bundle ? <Feedback message="Opening sync…" tone="progress" />
      : busy ? <Feedback message="Saving your choice…" tone="progress" /> : null}
    <div className="os-note-content"><div className="os-info-page-main">{body}</div></div>
  </InfoPage>;
}
