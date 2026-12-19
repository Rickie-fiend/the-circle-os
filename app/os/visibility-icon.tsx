export function VisibilityIcon({ visible }: { visible: boolean }) {
  return <svg className="os-visibility-icon" data-visible={visible} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z" />
    <circle cx="12" cy="12" r="2.75" />
    <path className="os-visibility-slash" pathLength="1" d="m4 4 16 16" />
  </svg>;
}
