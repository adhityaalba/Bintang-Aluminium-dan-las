"use client";

import { useState } from "react";
import styles from "./Location.module.css";

type Props = { src: string; title: string; label: string };

/** Loads the Google Maps iframe only after the visitor asks for it, keeping the page light. */
export function MapFacade({ src, title, label }: Props) {
  const [show, setShow] = useState(false);
  if (show) {
    return <iframe className={styles.map} src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  }
  return (
    <button type="button" className={styles.mapFacade} onClick={() => setShow(true)}>
      <svg viewBox="0 0 400 260" aria-hidden="true" className={styles.mapArt} fill="none">
        <path d="M0 180C80 170 120 120 200 130s140 60 200 40" stroke="var(--alu-400)" strokeWidth="14" />
        <path d="M140 0l40 260M0 70h400M300 0l-30 260" stroke="var(--alu-300)" strokeWidth="6" />
        <path d="M0 180C80 170 120 120 200 130s140 60 200 40" stroke="#9fc3e6" strokeWidth="6" opacity=".6" />
      </svg>
      <span className={styles.pin} aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M12 1.6l3.05 6.6 7.2.86-5.33 4.93 1.43 7.12L12 17.5l-6.35 3.6 1.43-7.11L1.75 9.06l7.2-.86z" fill="#d3262d" /></svg>
      </span>
      <span className={styles.mapLabel}>{label}</span>
    </button>
  );
}
