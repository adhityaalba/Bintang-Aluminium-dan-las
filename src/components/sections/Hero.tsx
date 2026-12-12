import type { Dictionary } from "@/i18n/dictionaries/id";
import { WaLink } from "@/components/ui/WaLink";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import btn from "@/components/ui/Button.module.css";
import { HeroSheet } from "./HeroSheet";
import styles from "./Hero.module.css";

type Props = { t: Dictionary["hero"]; waMessage: string };

export function Hero({ t, waMessage }: Props) {
  return (
    <section id="top" className={`paper ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`kicker ${styles.eyebrow}`}>{t.eyebrow}</p>
          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line}>
              <span>{t.titleA}</span>
            </span>
            <span className={styles.line}>
              <span className={styles.accentLine}>{t.titleB}</span>
            </span>
          </h1>
          <p className={`lead ${styles.lead}`}>{t.lead}</p>
          <div className={styles.actions}>
            <WaLink message={waMessage} className={`${btn.btn} ${btn.wa}`}>
              <WhatsappIcon />
              {t.primary}
            </WaLink>
            <a href="#services" className={`${btn.btn} ${btn.ghost}`}>
              {t.secondary}
              <span className={btn.arrow} aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <HeroSheet t={t.sheet} />
      </div>
    </section>
  );
}
