"use client";

import { useState } from "react";
import type { Dictionary, FinishKey } from "@/i18n/dictionaries/id";
import { business } from "@/content/business";
import { buildWhatsappUrl, fillTemplate } from "@/lib/whatsapp";
import { Drawing } from "@/components/ui/Drawing";
import btn from "@/components/ui/Button.module.css";
import styles from "./FinishPicker.module.css";

const swatch: Record<FinishKey, string> = {
  silver: "#aab1ba",
  cokelat: "#5e4030",
  hitam: "#1c1e23",
  putih: "#e9e9e4",
  kayu: "#8f6239",
};

type Props = { t: Dictionary["finish"]; waTemplate: string };

export function FinishPicker({ t, waTemplate }: Props) {
  const [active, setActive] = useState<FinishKey>("silver");
  const option = t.options.find((o) => o.key === active) ?? t.options[0];
  const href = buildWhatsappUrl(business.whatsapp, fillTemplate(waTemplate, { color: option.name.toLowerCase() }));

  return (
    <section id="finish" className={`section ${styles.finish}`} aria-labelledby="finish-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="kicker" data-reveal="">{t.kicker}</p>
          <h2 id="finish-title" className="h2" data-reveal="">{t.title}</h2>
          <p className="lead" data-reveal="">{t.lead}</p>

          <fieldset className={styles.options} data-reveal="">
            <legend className="label">{t.legend}</legend>
            <div className={styles.swatches}>
              {t.options.map((o) => (
                <label key={o.key} className={styles.swatch} data-key={o.key}>
                  <input
                    type="radio"
                    name="finish"
                    value={o.key}
                    checked={active === o.key}
                    onChange={() => setActive(o.key)}
                  />
                  <span className={styles.chip} style={{ background: swatch[o.key] }} aria-hidden="true" />
                  <span className={styles.name}>{o.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <p className={styles.note} aria-live="polite">
            <strong>{option.name}.</strong> {option.note}
          </p>

          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className={`${btn.btn} ${btn.ghost} ${styles.cta}`}>
              {fillTemplate(t.cta, { color: option.name })}
              <span className={btn.arrow} aria-hidden="true">→</span>
            </a>
          ) : null}
          <p className={styles.disclaimer}>{t.disclaimer}</p>
        </div>

        <div className={styles.stage} data-reveal="" data-finish={active} style={{ "--frame": swatch[active] } as React.CSSProperties}>
          <div className={styles.wall}>
            <Drawing kind="window" frame="var(--frame)" className={styles.window} title={`${t.preview}: ${option.name}`} />
          </div>
          <div className={styles.profile} aria-hidden="true">
            <span className={styles.profileBar} />
            <span className="label">{option.name}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
