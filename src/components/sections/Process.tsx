import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import styles from "./Process.module.css";

export function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section id="process" className={`section ${styles.process}`} aria-labelledby="process-title">
      <div className="container">
        <header className={styles.head}>
          <p className={`kicker ${styles.kicker}`} data-reveal="">{t.kicker}</p>
          <h2 id="process-title" className="h2" data-reveal="">{t.title}</h2>
        </header>

        <div className={styles.track} data-draw="">
          <svg className={styles.rule} viewBox="0 0 1000 12" preserveAspectRatio="none" aria-hidden="true">
            <path className="draw" pathLength={1} d="M0 6H1000" />
            <path className="draw" pathLength={1} d="M0 0v12M1000 0v12" />
          </svg>
          <ol className={styles.steps}>
            {t.steps.map((step, i) => (
              <li key={step.title} className={styles.ticket} data-reveal="" style={{ "--reveal-i": i } as CSSProperties}>
                <div className={styles.ticketHead}>
                  <span className="label">{t.orderLabel}</span>
                  <span className={styles.no}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.desc}>{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
