/**
 * Vector redraw of the Bintang Aluminium dan Las logo (red star with blue "BA"),
 * traced from the owner's Instagram avatar. Source reference:
 * assets/source/logo-ig-avatar-idulfitri-150.png (seasonal frame not reproduced).
 */
export const STAR_PATH =
  "M50 5L61.2 36.6L94.7 37.5L68.1 57.9L77.6 90L50 71L22.4 90L31.9 57.9L5.3 37.5L38.8 36.6Z";
export const B_PATH =
  "M22 31h17c8.2 0 12.6 3.9 12.6 9.4 0 3.6-2 6.1-5.2 7.2 4.2 1 6.8 4.1 6.8 8.4 0 6.2-4.7 9.6-12.6 9.6H22Zm7.6 6.4v7.6h7.6c2.7 0 4.3-1.4 4.3-3.8s-1.6-3.8-4.3-3.8Zm0 13.6v8.4h8.3c3.1 0 4.7-1.5 4.7-4.2s-1.6-4.2-4.7-4.2Z";
export const A_PATH =
  "M59.5 36h10l14 38h-8.6l-2.8-8H56.4l-2.8 8H45Zm5 10.5-5.6 13.4h11.2Z";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 96" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <path d={STAR_PATH} fill="#d3262d" />
      <g fill="#1b3fb5" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" paintOrder="stroke" fillRule="evenodd">
        <path d={B_PATH} />
        <path d={A_PATH} />
      </g>
    </svg>
  );
}
