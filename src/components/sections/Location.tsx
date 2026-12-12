import type { Dictionary } from "@/i18n/dictionaries/id";
import { business } from "@/content/business";
import btn from "@/components/ui/Button.module.css";
import { MapFacade } from "./MapFacade";
import styles from "./Location.module.css";

type Props = { t: Dictionary["location"]; newTab: string };

export function Location({ t, newTab }: Props) {
  const a = business.address;
  return (
    <section id="location" className={`section paper ${styles.location}`} aria-labelledby="location-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.info}>
          <p className="kicker" data-reveal="">{t.kicker}</p>
          <h2 id="location-title" className="h2" data-reveal="">{t.title}</h2>

          <dl className={styles.facts} data-reveal="">
            <div className={styles.fact}>
              <dt className="label">{t.addressLabel}</dt>
              <dd>
                <address>
                  {a.street},<br />
                  {a.district}, {a.regency},<br />
                  {a.province} {a.postalCode}
                </address>
              </dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">{t.hoursLabel}</dt>
              <dd>
                <table className={styles.hours}>
                  <tbody>
                    {t.days.map((d) => (
                      <tr key={d.day}>
                        <th scope="row">{d.day}</th>
                        <td>{d.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </dd>
            </div>
            <div className={styles.fact}>
              <dt className="label">{t.areaLabel}</dt>
              <dd>{t.area}</dd>
            </div>
          </dl>

          <div className={styles.actions} data-reveal="">
            <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn.btn} ${btn.ghost}`}>
              {t.directions}
              <span className="visually-hidden"> {newTab}</span>
              <span className={btn.arrow} aria-hidden="true">↗</span>
            </a>
            <a href={business.phoneHref} className={btn.textLink}>
              {t.call} {business.phoneDisplay}
            </a>
          </div>
        </div>

        <div className={styles.mapWrap} data-reveal="">
          <MapFacade src={business.mapsEmbedUrl} title={t.mapTitle} label={t.mapLoad} />
          <p className={styles.plus}>{a.plusCode}</p>
        </div>
      </div>
    </section>
  );
}
