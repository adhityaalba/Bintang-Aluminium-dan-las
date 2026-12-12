/** Five-point star from the Bintang logo, used as the brand mark and favicon motif. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.6l3.05 6.6 7.2.86-5.33 4.93 1.43 7.12L12 17.5l-6.35 3.6 1.43-7.11L1.75 9.06l7.2-.86z"
        fill="#d3262d"
      />
    </svg>
  );
}
