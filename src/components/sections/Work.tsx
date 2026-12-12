import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { business } from "@/content/business";
import { Drawing } from "@/components/ui/Drawing";
import btn from "@/components/ui/Button.module.css";
import styles from "./Work.module.css";

type Props = { t: Dictionary["work"]; newTab: string };

export function Work({ t, newTab }: Props) {
  return (
    <section id="work" className={`section ${styles.work}`} aria-labelledby="work-title">
      <div className="container">
        <header className={styles.head}>
          <div className={styles.headCopy}>
            <p className="kicker" data-reveal="">{t.kicker}</p>
            <h2 id="work-title" className="h2" data-reveal="">{t.title}</h2>
            <p className="lead" data-reveal="">{t.lead}</p>
          </div>
          <a
            href={business.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn.btn} ${btn.ghost} ${styles.igBtn}`}
            data-reveal=""
          >
            {t.cta} {business.instagram.handle}
            <span className="visually-hidden"> {newTab}</span>
            <span className={btn.arrow} aria-hidden="true">↗</span>
          </a>
        </header>

        <ul className={styles.tiles}>
          {t.tiles.map((tile, i) => (
            <li key={tile.name} data-reveal="" style={{ "--reveal-i": i % 3 } as CSSProperties}>
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className={styles.tile}>
                <span className={styles.tileNo}>{String(i + 1).padStart(2, "0")}</span>
                <Drawing kind={tile.drawing} frame="var(--navy-700)" className={styles.drawing} />
                <span className={styles.tileName}>{tile.name}</span>
                <span className={styles.tileCta}>
                  {t.tileCta} <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> {newTab}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
