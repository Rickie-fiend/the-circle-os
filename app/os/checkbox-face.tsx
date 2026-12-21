/** Shared visual only. The owning button/input retains its action and state. */
export function CheckboxFace({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`os-checkbox-face ${className}`}><svg className="os-checkbox-mark" viewBox="0 0 24 24" fill="none"><path pathLength="1" d="M5 12.5 10 17.5 19 7" /></svg></span>;
}
