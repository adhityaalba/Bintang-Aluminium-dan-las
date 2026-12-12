import type { Dictionary } from "@/i18n/dictionaries/id";
import { business } from "@/content/business";
import { LogoMark } from "@/components/ui/BrandLogo";
import styles from "./Footer.module.css";

type Props = { t: Dictionary["footer"]; newTab: string };

export function Footer({ t, newTab }: Props) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <LogoMark className={styles.star} />
          <p className={styles.name}>Bintang Aluminium dan Las</p>
          <p className={styles.tagline}>{t.tagline}</p>
        </div>
        <div className={styles.col}>
          <p className="label">{t.contact}</p>
          <a href={business.phoneHref}>{business.phoneDisplay}</a>
          <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer">
            {business.address.district}, {business.address.regency}
            <span className="visually-hidden"> {newTab}</span>
          </a>
        </div>
        <div className={styles.col}>
          <p className="label">{t.follow}</p>
          <a href={business.instagram.url} target="_blank" rel="noopener noreferrer">
            {business.instagram.handle}
            <span className="visually-hidden"> {newTab}</span>
          </a>
        </div>
      </div>
      <div className={`container ${styles.base}`}>
        <p>© {t.rights}</p>
      </div>
    </footer>
  );
}
