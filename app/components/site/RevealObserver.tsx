"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Adds "is-in" to section labels (.mg-eyebrow) and [data-reveal] blocks the first time they enter the screen.
 * The hidden start state only applies once this script runs (html.mg-js), so content is never lost without JS.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("mg-js");
    const items = document.querySelectorAll<HTMLElement>(".mg-eyebrow:not(.is-in), [data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
    // Cards added later (for example after a filter change) are picked up too.
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          const found = [n, ...n.querySelectorAll<HTMLElement>("[data-reveal], .mg-eyebrow")].filter(
            (el) => (el.hasAttribute("data-reveal") || el.classList.contains("mg-eyebrow")) && !el.classList.contains("is-in"),
          );
          found.forEach((el) => io.observe(el));
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
