import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import styles from "./ProofStrip.module.css";

export function ProofStrip({ t }: { t: Dictionary["proof"] }) {
  return (
    <section className={styles.strip} aria-label={t.label}>
      <ul className={`container ${styles.list}`}>
        {t.items.map((item, i) => (
          <li key={item.value} className={styles.item} data-reveal="" style={{ "--reveal-i": i } as CSSProperties}>
            <span className={styles.index} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <strong className={styles.value}>{item.value}</strong>
            <span className={styles.label}>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
