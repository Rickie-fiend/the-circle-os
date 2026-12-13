"use client";

import { useSyncExternalStore } from 'react';
import { accountStorageKey, assertAccountScope, getAccountScope, subscribeAccountScope } from '../account-scope';

const changed = 'circle-device-preference';
const recovery = new Map<string, string>();
function subscribe(listener: () => void) {
  window.addEventListener(changed, listener);
  window.addEventListener('storage', listener);
  const unsubscribe = subscribeAccountScope(listener);
  return () => { window.removeEventListener(changed, listener); window.removeEventListener('storage', listener); unsubscribe(); };
}

export function useDevicePreference(name: string) {
  const scope = getAccountScope();
  const read = () => {
    try { assertAccountScope(scope); const key = accountStorageKey(scope, name); return recovery.get(key) ?? localStorage.getItem(key) ?? ''; }
    catch { return ''; }
  };
  const value = useSyncExternalStore(subscribe, read, () => '');
  const write = (next: string) => {
    assertAccountScope(scope);
    const key = accountStorageKey(scope, name);
    if (name.startsWith('circle-os-today-draft-') || name.startsWith('circle-os-week-edit-') || name === 'circle-os-week-drafts-v1') recovery.set(key, next);
    try {
      if (next) localStorage.setItem(key, next); else localStorage.removeItem(key);
      recovery.delete(key);
    } finally { window.dispatchEvent(new Event(changed)); }
  };
  return [value, write] as const;
}

export const NOTE_PIN_KEY = 'circle-os-note-pin-v1';
