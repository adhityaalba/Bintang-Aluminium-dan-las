"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/id";
import { LogoMark } from "@/components/ui/BrandLogo";
import styles from "./Header.module.css";

type Props = {
  lang: Locale;
  t: Pick<Dictionary, "nav" | "a11y">;
  waHref: string | null;
};

const sections = ["services", "finish", "process", "reviews", "location"] as const;

export function Header({ lang, t, waHref }: Props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 960 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Keep the current section anchor when switching language.
  const switchTo = (target: Locale) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const hash = window.location.hash;
    if (hash) {
      e.preventDefault();
      router.push(`/${target}${hash}`);
    }
  };

  return (
    <header className={styles.header} data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.brand} aria-label={t.a11y.home}>
          <LogoMark className={styles.star} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>Bintang Aluminium</span>
            <span className={styles.brandSub}>dan Las</span>
          </span>
        </a>

        <nav id="site-nav" className={styles.nav} aria-label="Menu">
          <ul className={styles.links}>
            {sections.map((key) => (
              <li key={key}>
                <a href={`#${key}`} onClick={() => setOpen(false)}>
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.tools}>
            <div className={styles.lang} role="group" aria-label={t.a11y.language}>
              {(["id", "en"] as const).map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  hrefLang={l}
                  lang={l}
                  onClick={switchTo(l)}
                  aria-current={l === lang ? "true" : undefined}
                  className={styles.langBtn}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
            {waHref ? (
              <a href={waHref} target="_blank" rel="noopener noreferrer" className={styles.cta}>
                {t.nav.cta}
              </a>
            ) : null}
          </div>
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
