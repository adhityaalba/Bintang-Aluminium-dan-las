import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { Drawing } from "@/components/ui/Drawing";
import { WaLink } from "@/components/ui/WaLink";
import { fillTemplate } from "@/lib/whatsapp";
import btn from "@/components/ui/Button.module.css";
import styles from "./Services.module.css";

type Props = { t: Dictionary["services"]; waTemplate: string };

export function Services({ t, waTemplate }: Props) {
  return (
    <section id="services" className={`section ${styles.services}`} aria-labelledby="services-title">
      <div className="container">
        <header className={styles.head}>
          <p className="kicker" data-reveal="">{t.kicker}</p>
          <h2 id="services-title" className="h2" data-reveal="">{t.title}</h2>
          <p className="lead" data-reveal="">{t.lead}</p>
        </header>

        {t.groups.map((group) => (
          <div key={group.code} className={styles.group}>
            <div className={styles.groupHead} data-reveal="">
              <span className={styles.code} aria-hidden="true">{group.code}</span>
              <h3 className={styles.groupTitle}>{group.title}</h3>
            </div>
            <ol className={styles.rows}>
              {group.items.map((item, i) => (
                <li key={item.key} className={styles.row} data-reveal="" style={{ "--reveal-i": i } as CSSProperties}>
                  <span className={styles.num}>
                    {group.code}.{i + 1}
                  </span>
                  <div className={styles.figure}>
                    <Drawing kind={item.drawing} frame="var(--navy-700)" className={styles.drawing} />
                  </div>
                  <div className={styles.body}>
                    <h4 className="h3">{item.name}</h4>
                    <p className={styles.desc}>{item.desc}</p>
                    <ul className={styles.tags}>
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <WaLink
                    message={fillTemplate(waTemplate, { service: item.name.toLowerCase() })}
                    className={`${btn.textLink} ${styles.ask}`}
                  >
                    {t.ask}
                    <span className={btn.arrow} aria-hidden="true">→</span>
                    <span className="visually-hidden">: {item.name}</span>
                  </WaLink>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
