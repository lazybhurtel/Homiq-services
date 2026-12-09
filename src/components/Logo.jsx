export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <polyline points="3,14 16,3.5 29,14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
        <rect x="7" y="13" width="4.6" height="16" rx="1" fill="var(--pipe)" />
        <rect x="20.4" y="13" width="4.6" height="16" rx="1" fill="var(--wire)" />
        <rect x="9" y="19" width="14" height="4" fill="currentColor" />
      </svg>
      <span className="logo-word">Homiq</span>
    </span>
  );
}
