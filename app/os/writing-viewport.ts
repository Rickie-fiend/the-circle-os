"use client";

import { useEffect } from 'react';

/** Keep deliberate writing visible when a phone's visual viewport changes. */
export function useWritingViewport() {
  useEffect(() => {
    const viewport = window.visualViewport;
    let frame = 0;
    let centre = false;
    const selector = '.os-writing-editor textarea, .os-day-inline-capture textarea, .os-inline-item textarea, .os-plan-editor textarea, .os-routine-create-panel textarea, .os-routine-create-panel input[type="text"]';
    const fit = () => {
      frame = 0;
      const field = document.activeElement;
      if (!(field instanceof HTMLTextAreaElement || field instanceof HTMLInputElement) || !field.matches(selector)) return;
      if (field.closest('dialog')) return; // CreationPanel owns modal fitting.
      if (!viewport || window.innerHeight - viewport.height < 120) return;
      const rect = field.getBoundingClientRect();
      const top = viewport.offsetTop + 24;
      const bottom = viewport.offsetTop + viewport.height - 24;
      // Short fields move as a whole. Long fields follow the current text line.
      const style = getComputedStyle(field);
      const mirror = document.createElement('div');
      for (const key of ['font', 'letter-spacing', 'line-height', 'padding', 'border', 'box-sizing', 'word-break', 'overflow-wrap', 'tab-size']) mirror.style.setProperty(key, style.getPropertyValue(key));
      Object.assign(mirror.style, { position: 'fixed', visibility: 'hidden', width: `${rect.width}px`, whiteSpace: 'pre-wrap', left: '0', top: '0' });
      mirror.textContent = field.value.slice(0, field.selectionEnd ?? 0);
      const marker = document.createElement('span');
      marker.textContent = '\u200b';
      mirror.append(marker);
      document.body.append(mirror);
      const caret = rect.top + marker.getBoundingClientRect().bottom - mirror.getBoundingClientRect().top - field.scrollTop;
      mirror.remove();
      const y = rect.height <= bottom - top ? rect.top + rect.height / 2 : caret;
      if (centre || y < top || y > bottom) window.scrollBy({ top: y - (top + bottom) / 2, behavior: 'instant' });
      centre = false;
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(fit); };
    const focus = () => { centre = true; schedule(); };
    document.addEventListener('focusin', focus);
    document.addEventListener('input', schedule);
    document.addEventListener('keyup', schedule);
    viewport?.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('focusin', focus);
      document.removeEventListener('input', schedule);
      document.removeEventListener('keyup', schedule);
      viewport?.removeEventListener('resize', schedule);
    };
  }, []);
}
