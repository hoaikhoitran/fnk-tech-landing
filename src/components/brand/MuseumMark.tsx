interface MuseumMarkProps {
  className?: string;
}

/**
 * Compact museum emblem — a classical pediment/temple façade.
 * Original line mark used for the navbar and footer lockups.
 */
export function MuseumMark({ className }: MuseumMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 19 L24 7 L42 19" />
      <path d="M7 21 H41" />
      <path d="M12 22 V37 M20 22 V37 M28 22 V37 M36 22 V37" />
      <path d="M7 40 H41" />
    </svg>
  );
}
