/** The mark: one isometric cube. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <g stroke="#141b41" strokeWidth="2" strokeLinejoin="round">
        <path d="M20 3 35 11.5 20 20 5 11.5Z" fill="#ffb000" />
        <path d="M5 11.5 20 20 20 37 5 28.5Z" fill="#2d45e0" />
        <path d="M35 11.5 20 20 20 37 35 28.5Z" fill="#3dd6a5" />
      </g>
    </svg>
  );
}
