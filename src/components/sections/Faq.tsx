import type { Dictionary } from "@/i18n/dictionaries/id";
import styles from "./Faq.module.css";

export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" className={`section ${styles.faq}`} aria-labelledby="faq-title">
      <div className={`container ${styles.grid}`}>
        <header className={styles.head}>
          <p className="kicker" data-reveal="">{t.kicker}</p>
          <h2 id="faq-title" className="h2" data-reveal="">{t.title}</h2>
        </header>
        <div className={styles.list}>
          {t.items.map((item, i) => (
            <details key={item.q} className={styles.item} data-reveal="">
              <summary className={styles.q}>
                <span className={styles.idx}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.qText}>{item.q}</span>
                <span className={styles.icon} aria-hidden="true" />
              </summary>
              <p className={styles.a}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
