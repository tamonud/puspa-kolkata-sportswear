// Small trophy mark used in the header and footer (same drawing as public/favicon.svg).
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-navy-deep" />
      <g
        fill="none"
        className="stroke-gold"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 14h20v12a10 10 0 0 1-20 0z" className="fill-gold" />
        <path d="M22 18h-6c0 7 3 10 7 11M42 18h6c0 7-3 10-7 11M32 36v8M23 49h18" />
      </g>
    </svg>
  );
}
