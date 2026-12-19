"use client";
import { useState, type ReactNode } from 'react';
import { NOTE_PIN_KEY, useDevicePreference } from './device-preferences';
export function NoteActions({ entryId, children, disabled = false }: { entryId: string; children?: ReactNode; disabled?: boolean; onOpen?: (button: HTMLButtonElement) => void }) {
  const [pinned, setPinned] = useDevicePreference(NOTE_PIN_KEY);
  const [error, setError] = useState('');
  const [motion, setMotion] = useState<'pin' | 'unpin'>();
  const active = pinned === entryId;
  return <div className="os-note-actions">{children}<button type="button" className="os-note-actions-trigger" disabled={disabled} aria-label={active ? 'Unpin note' : 'Pin note'} aria-pressed={active} onClick={() => {
    try { setPinned(active ? '' : entryId); setError(''); setMotion(active ? 'unpin' : 'pin'); }
    catch { setError('Could not save the pin on this device. Try again.'); }
  }}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><g className="os-note-pin-art" data-pin-motion={motion} onAnimationEnd={() => setMotion(undefined)}><path d="M9 3h6l-1 7 4 4v2H6v-2l4-4-1-7Z" /><path d="M12 16v6" /></g></svg></button>{error && <p role="alert">{error}</p>}</div>;
}
