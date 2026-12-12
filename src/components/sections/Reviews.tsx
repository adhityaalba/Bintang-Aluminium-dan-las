import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { business } from "@/content/business";
import { StarMark } from "@/components/ui/StarMark";
import btn from "@/components/ui/Button.module.css";
import styles from "./Reviews.module.css";

type Props = { t: Dictionary["reviews"]; newTab: string };

export function Reviews({ t, newTab }: Props) {
  return (
    <section id="reviews" className={`section ${styles.reviews}`} aria-labelledby="reviews-title">
      <div className={`container ${styles.grid}`}>
        <header className={styles.head}>
          <p className="kicker" data-reveal="">{t.kicker}</p>
          <h2 id="reviews-title" className="h2" data-reveal="">{t.title}</h2>
          <div className={styles.stars} aria-hidden="true" data-reveal="">
            {Array.from({ length: 5 }, (_, i) => (
              <StarMark key={i} className={styles.star} />
            ))}
          </div>
          <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={btn.textLink} data-reveal="">
            {t.source}
            <span className="visually-hidden"> {newTab}</span>
            <span className={btn.arrow} aria-hidden="true">↗</span>
          </a>
          <p className={styles.note}>{t.note}</p>
        </header>

        <ul className={styles.list}>
          {t.items.map((item, i) => (
            <li key={item.author} className={styles.card} data-reveal="" style={{ "--reveal-i": i } as CSSProperties}>
              <figure>
                <blockquote lang="id" className={styles.quote}>
                  <p>“{item.quote}”</p>
                </blockquote>
                {item.translation ? (
                  <p className={styles.translation}>
                    <span className="visually-hidden">{t.original}. </span>
                    {item.translation}
                  </p>
                ) : null}
                <figcaption className={styles.author}>
                  <span>{item.author}</span>
                  <span className={styles.when}>Google Maps · {item.when}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
