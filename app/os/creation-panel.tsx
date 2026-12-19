"use client";
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import { animateFrameHeight } from './app-session';
export function CreationPanel({ children, onClose, onDismiss = onClose, closing = false, dialogRef, labelledBy }: { children: ReactNode; onClose: () => void; onDismiss?: () => void; closing?: boolean; dialogRef?: RefObject<HTMLDialogElement | null>; labelledBy?: string }) {
  const internalDialog = useRef<HTMLDialogElement>(null);
  const dialog = dialogRef || internalDialog;
  const scroll = useRef<HTMLDivElement>(null);
  const growth = useRef<Animation | null>(null);
  const departing = useRef(closing);
  const finish = useRef(onClose);
  useLayoutEffect(() => { departing.current = closing; finish.current = onClose; }, [closing, onClose]);
  useLayoutEffect(() => {
    const element = dialog.current!;
    const body = scroll.current!;
    const viewport = window.visualViewport;
    const measure = () => body.getBoundingClientRect().height + element.offsetHeight - element.clientHeight;
    let height = 0;
    const fit = () => {
      if (departing.current) return;
      element.style.setProperty('--routine-visible-height', `${viewport?.height ?? window.innerHeight}px`);
      element.style.setProperty('--routine-keyboard-inset', `${Math.max(0, window.innerHeight - (viewport?.height ?? window.innerHeight) - (viewport?.offsetTop ?? 0))}px`);
      growth.current?.cancel(); height = measure();
    };
    element.showModal();
    element.querySelector<HTMLElement>('[data-creation-focus]')?.focus({ preventScroll: true });
    fit();
    const observer = new ResizeObserver(() => {
      if (departing.current) return;
      const next = measure(); const previous = height; height = next;
      if (Math.abs(next - previous) < .5 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const style = getComputedStyle(element);
      const duration = Number(style.getPropertyValue('--os-growth-ms'));
      const easing = style.getPropertyValue('--os-growth-ease').trim();
      if (duration && easing) growth.current = animateFrameHeight(element, previous, next, growth.current, { duration, easing });
    });
    observer.observe(body); viewport?.addEventListener('resize', fit); viewport?.addEventListener('scroll', fit);
    return () => { observer.disconnect(); growth.current?.cancel(); viewport?.removeEventListener('resize', fit); viewport?.removeEventListener('scroll', fit); element.close(); };
  }, [dialog]);
  useLayoutEffect(() => {
    if (!closing) return;
    const element = dialog.current!;
    const visibleHeight = element.getBoundingClientRect().height;
    growth.current?.cancel();
    element.style.setProperty('height', `${visibleHeight}px`);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { element.close(); finish.current(); return; }
    const animation = element.animate([{ transform: getComputedStyle(element).transform }, { transform: 'translateY(100%)' }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
    let active = true;
    animation.finished.then(() => { if (active) { element.close(); finish.current(); } }).catch(() => {});
    return () => { active = false; animation.cancel(); };
  }, [closing, dialog]);
  return <dialog ref={dialog} aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : 'Quick capture'} className="os-routine-create-panel os-content-glass" onCancel={event => { event.preventDefault(); onDismiss(); }}><div ref={scroll} className="os-routine-sheet-scroll">{children}</div></dialog>;
}
