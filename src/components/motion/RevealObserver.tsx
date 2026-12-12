"use client";

import { useEffect } from "react";

/**
 * One shared IntersectionObserver for the whole page. Adds `is-in` to
 * [data-reveal] and [data-draw] elements once they enter the viewport.
 * CSS (globals.css) owns the actual transitions; reduced-motion users
 * never get the `motion` class, so nothing is hidden for them.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    if (!root.classList.contains("motion")) return;

    const targets = document.querySelectorAll<HTMLElement>("[data-reveal], [data-draw]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
