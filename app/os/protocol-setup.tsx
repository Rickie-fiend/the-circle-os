"use client";

import { useRef, useState, type ReactNode } from 'react';
import { PageLayout } from './app-session';
import { CreativeButton } from './button-engine';
import { RoutineHeaderButton } from './routine-controls';
import { useCircleState } from './circle-os-shell';
import { activeProtocolRun, startProtocolDraft, renameProtocolRun, setProtocolDays, addProtocolItem, updateProtocolItem, beginProtocolRun, PROTOCOL_DURATIONS } from './circle-os-model.js';
import './protocol-setup.css';
import { useDevicePreference } from './today/device-preferences';
import { setProtocolGoal } from './circle-os-model.js';
import { discardEmptyProtocolItem } from './circle-os-model.js';
import { Feedback } from './feedback-bar';

type Term = { id: string; text: string; kind: 'non-negotiable' | 'negotiable' };
export function ProtocolSetup({ navigation, onBack, onPending, goalId = '', editing = false, endAction, fixedTerms = false }: { navigation?: ReactNode; onBack: () => void; onPending: (pending: boolean) => void; goalId?: string; editing?: boolean; endAction?: ReactNode; fixedTerms?: boolean }) {
  const { state, updateState, dateKey, saveProtocolChange } = useCircleState();
  const [raw, persist] = useDevicePreference(editing ? 'circle-os-today-draft-protocol-edit-' + activeProtocolRun(state)?.id : 'circle-os-today-draft-protocol-setup');
  const [draft, setDraft] = useState(() => {
    const active = activeProtocolRun(state);
    const run = (active ? state.protocol.runs[active.id] : undefined) as { id: string; name: string; days: number; items: Record<string, Term & { status: string }> } | undefined;
    const initial = { id: String(run?.id || crypto.randomUUID()), name: String(run?.name || ''), days: Number(run?.days || 7),
      terms: Object.values(run?.items || {}).filter((item) => item.status === 'active').map(item => ({ id: item.id, text: item.text, kind: item.kind })) as Term[] };
    try { const kept = JSON.parse(raw); if ((!run || kept.id === run.id) && Array.isArray(kept.terms)) return { ...kept, terms: kept.terms.filter((term: Term) => term.text.trim()) } as typeof initial; } catch { /* First entry. */ }
    return initial;
  });
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const pending = useRef(false);
  const [blankIds, setBlankIds] = useState(() => ({ 'non-negotiable': crypto.randomUUID(), negotiable: crypto.randomUUID() }));
  function prepared(current: typeof state, next: typeof draft): typeof state {
    const running = activeProtocolRun(current);
    if (running && (running.id !== next.id || running.status !== (editing ? 'active' : 'draft'))) throw Error('A phase changed. Reopen Protocol to continue.');
    let result: typeof state = startProtocolDraft(current, next.id).state;
    result = setProtocolDays(renameProtocolRun(result, next.id, next.name), next.id, next.days);
    const saved = result.protocol.runs[next.id] as typeof state.protocol.runs[string];
    for (const term of Object.values(saved.items as Record<string, Term>)) if (!next.terms.some(item => item.id === term.id)) result = updateProtocolItem(result, next.id, term.id, '');
    for (const term of next.terms) {
      const stored = (result.protocol.runs[next.id].items as Record<string, Term & { status: string }>)[term.id];
      if (!stored || (!editing && stored.status === 'archived' && term.text.trim())) result = addProtocolItem(result, next.id, term.kind, term.id).state;
      result = updateProtocolItem(result, next.id, term.id, term.text);
    }
    for (const term of Object.values(result.protocol.runs[next.id].items as Record<string, Term>)) result = discardEmptyProtocolItem(result, next.id, term.id);
    return result;
  }
  function change(next: typeof draft) {
    setDraft(next); setError('');
    try { persist(JSON.stringify(next)); } catch { setError('Could not save this draft on the phone. Keep this page open and try again.'); }
    if (!editing) updateState(current => { try { return prepared(current, next); } catch { return current; } });
  }
  async function start() {
    if (pending.current) return;
    pending.current = true; setBusy(true); onPending(true); setError('');
    try {
      const saved = await saveProtocolChange(draft.id, current => editing ? prepared(current, draft) : setProtocolGoal(beginProtocolRun(prepared(current, draft), draft.id, dateKey), draft.id, goalId), !editing, false);
      if (!saved) throw Error('Could not start on this phone. Try again.');
      try { persist(''); } catch { /* The accepted phase is already durable. */ }
      if (editing) onBack();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Could not start. Try again.'); }
    finally { pending.current = false; setBusy(false); onPending(false); }
  }
  function group(kind: Term['kind']) {
    const terms = draft.terms.filter(term => term.kind === kind);
    const rows = fixedTerms ? terms.filter(term => term.text.trim()) : [...terms];
    if (!fixedTerms && (!rows.length || rows[rows.length - 1].text.trim())) rows.push({ id: blankIds[kind], text: '', kind });
    return rows.map((term, index) => <textarea key={term.id} readOnly={fixedTerms} aria-label={`${kind === 'non-negotiable' ? 'Non-negotiable' : 'Negotiable'} ${index + 1}`} rows={1} maxLength={120} value={term.text} placeholder={kind === 'non-negotiable' ? 'Journaling 1 line' : 'Read 1 chapter'} onBlur={() => change({ ...draft, terms: draft.terms.filter(item => item.text.trim()) })} onChange={event => {
      const existing = draft.terms.some(item => item.id === term.id);
      if (!existing) setBlankIds(current => ({ ...current, [kind]: crypto.randomUUID() }));
      change({ ...draft, terms: existing ? draft.terms.map(item => item.id === term.id ? { ...item, text: event.target.value } : item) : [...draft.terms, { ...term, text: event.target.value }] });
    }} />);
  }
  return <PageLayout className="os-protocol os-protocol-setup" placement="content-flow" theme="orange" headerRight={endAction} headerLeft={<RoutineHeaderButton disabled={busy} onClick={onBack}>Back</RoutineHeaderButton>} footerNavigation={navigation} footer={<CreativeButton type="button" styleId="default" sizing="content" keepMountedOnSuccess disabled={busy || !draft.terms.some(term => term.kind === 'non-negotiable' && term.text.trim())} onClick={start}>{editing ? 'Done' : 'Start'}</CreativeButton>}>
    <div className="os-page-main"><fieldset disabled={busy}>
      <input className="os-protocol-setup-title" aria-label="Protocol name" maxLength={60} placeholder="Monk Mode" value={draft.name} onChange={event => change({ ...draft, name: event.target.value })} />
      <div className="os-protocol-setup-days" role="group" aria-label="How many days" onPointerDown={event => event.stopPropagation()} onWheel={event => event.stopPropagation()}>{editing ? <span>{draft.days} days, agreed on day one.</span> : PROTOCOL_DURATIONS.map((days: number) => <button type="button" key={days} aria-pressed={draft.days === days} onClick={event => { change({ ...draft, days }); event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }}>{days} days</button>)}</div>
      <section aria-label="Non-negotiable"><h2 className="os-protocol-setup-label">Non-negotiable</h2>{group('non-negotiable')}</section>
      <section aria-label="Negotiable"><h2 className="os-protocol-setup-label">Negotiable</h2>{group('negotiable')}</section>
    </fieldset>{error && <Feedback message={error} action={{ label: 'Try again', run: () => void start() }} />}</div>
  </PageLayout>;
}
