import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]["sheet"] };

const d = (i: number) => ({ "--i": i }) as CSSProperties;
const s = { pathLength: 1, className: styles.stroke } as const;

/** Front + side elevation of an aluminium cabinet, drawn like a workshop drawing sheet. */
export function HeroSheet({ t }: Props) {
  return (
    <figure className={styles.sheet}>
      <svg viewBox="0 0 520 420" className={styles.drawing} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* front elevation */}
        <g stroke="var(--navy-700)" strokeWidth="2.6">
          <path {...s} style={d(0)} d="M140 70h210v290H140z" />
          <path {...s} style={d(1)} d="M245 70v290" />
          <path {...s} style={d(1)} d="M132 360h226" />
        </g>
        <g stroke="var(--navy-700)" strokeWidth="1.4">
          <path {...s} style={d(2)} d="M152 82h82v178h-82zM256 82h82v178h-82z" />
          <path {...s} style={d(3)} d="M152 272h82v76h-82zM256 272h82v76h-82z" />
          <path {...s} style={d(4)} d="M238 150v30M252 150v30M180 310h26M284 310h26" />
          <path {...s} style={d(4)} d="M146 360v10M344 360v10" />
        </g>
        {/* glass reflections */}
        <g stroke="var(--navy-500)" strokeWidth="0.9" opacity="0.7">
          <path {...s} style={d(5)} d="M164 100l40 48M164 124l22 26M268 100l40 48M268 124l22 26" />
        </g>

        {/* side elevation */}
        <g stroke="var(--navy-700)" strokeWidth="2.2">
          <path {...s} style={d(2)} d="M398 70h84v290h-84z" />
        </g>
        <g stroke="var(--navy-700)" strokeWidth="1.2">
          <path {...s} style={d(3)} d="M398 266h84M406 360v10M474 360v10" />
        </g>

        {/* dimension lines (red, like a marker on the sheet) */}
        <g stroke="var(--red-600)" strokeWidth="1.1">
          <path {...s} style={d(6)} d="M140 40h210M140 32v16M350 32v16" />
          <path {...s} style={d(7)} d="M100 70v290M92 70h16M92 360h16" />
          <path {...s} style={d(8)} d="M398 40h84M398 32v16M482 32v16" />
        </g>
        <g className={styles.dims} fill="var(--red-600)" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="1">
          <text x="245" y="30" textAnchor="middle" style={d(6)}>1200</text>
          <text x="86" y="215" textAnchor="middle" transform="rotate(-90 86 215)" style={d(7)}>1800</text>
          <text x="440" y="30" textAnchor="middle" style={d(8)}>500</text>
        </g>
        <g className={styles.dims} fill="var(--ink-soft)" fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="1.2">
          <text x="245" y="394" textAnchor="middle" style={d(9)}>{t.front.toUpperCase()}</text>
          <text x="440" y="394" textAnchor="middle" style={d(9)}>{t.side.toUpperCase()}</text>
        </g>
      </svg>

      <figcaption className={styles.titleBlock}>
        <span className={styles.tbBrand}>Bintang Aluminium dan Las</span>
        <span className={styles.tbTitle}>{t.title}</span>
        <span className={styles.tbMeta}>
          <span>{t.sheetNo}</span>
          <span>{t.scale}</span>
          <span>{t.unit}</span>
        </span>
      </figcaption>
      <p className={styles.sheetNote}>{t.note}</p>
    </figure>
  );
}
