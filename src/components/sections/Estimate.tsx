"use client";

import { useId, useState } from "react";
import type { Dictionary, ServiceKey } from "@/i18n/dictionaries/id";
import { business } from "@/content/business";
import { buildWhatsappUrl, composeEstimateMessage } from "@/lib/whatsapp";
import { WhatsappIcon } from "@/components/ui/WhatsappIcon";
import btn from "@/components/ui/Button.module.css";
import styles from "./Estimate.module.css";

type Props = { t: Dictionary["estimate"]; wa: Dictionary["wa"]; newTab: string };

export function Estimate({ t, wa, newTab }: Props) {
  const [service, setService] = useState<ServiceKey | null>(null);
  const [size, setSize] = useState("");
  const [place, setPlace] = useState("");
  const uid = useId();

  const message = composeEstimateMessage(wa, {
    service: service ? t.services[service] : undefined,
    size,
    location: place,
  });
  const href = buildWhatsappUrl(business.whatsapp, message);
  const serviceKeys = Object.keys(t.services) as ServiceKey[];

  return (
    <section id="estimate" className={`section ${styles.estimate}`} aria-labelledby="estimate-title">
      <div className={`container ${styles.grid}`}>
        <header className={styles.head}>
          <p className={`kicker ${styles.kicker}`} data-reveal="">{t.kicker}</p>
          <h2 id="estimate-title" className="h2" data-reveal="">{t.title}</h2>
          <p className={styles.lead} data-reveal="">{t.lead}</p>
        </header>

        <form className={styles.form} onSubmit={(e) => e.preventDefault()} data-reveal="">
          <fieldset className={styles.fieldset}>
            <legend className={`label ${styles.legend}`}>{t.serviceLabel}</legend>
            <div className={styles.chips}>
              {serviceKeys.map((key) => (
                <label key={key} className={styles.chip}>
                  <input
                    type="radio"
                    name="service"
                    value={key}
                    checked={service === key}
                    onChange={() => setService(key)}
                    onClick={() => service === key && setService(null)}
                  />
                  <span>{t.services[key]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor={`${uid}-size`} className="label">{t.sizeLabel}</label>
              <input
                id={`${uid}-size`}
                type="text"
                inputMode="text"
                autoComplete="off"
                maxLength={120}
                placeholder={t.sizePlaceholder}
                value={size}
                onChange={(e) => setSize(e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor={`${uid}-place`} className="label">{t.locationLabel}</label>
              <input
                id={`${uid}-place`}
                type="text"
                autoComplete="address-level2"
                maxLength={120}
                placeholder={t.locationPlaceholder}
                value={place}
                onChange={(e) => setPlace(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.preview}>
            <p className="label" id={`${uid}-preview`}>{t.previewLabel}</p>
            <output aria-labelledby={`${uid}-preview`} className={styles.bubble}>
              {message}
            </output>
          </div>

          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className={`${btn.btn} ${btn.wa} ${styles.send}`}>
              <WhatsappIcon />
              {t.send}
              <span className="visually-hidden"> {newTab}</span>
            </a>
          ) : null}
          <p className={styles.help}>{t.help}</p>
        </form>
      </div>
    </section>
  );
}
