"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/** Market tiles that move one step to the left every STEP_MS, like the contractor logos. */
const STEP_MS = 1800;
const MOVE_MS = 600;

export function MarketsCarousel({ markets, className = "" }: { markets: readonly string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(5);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 5 : window.innerWidth >= 640 ? 3 : 2);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, STEP_MS);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => {
    if (index < markets.length) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, MOVE_MS);
    return () => clearTimeout(t);
  }, [index, markets.length]);

  const tile = 100 / perView;
  const items = [...markets, ...markets];

  return (
    <div
      className={`-mx-1.5 overflow-hidden ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex"
        style={{
          transform: `translateX(-${index * tile}%)`,
          transition: animate ? `transform ${MOVE_MS}ms ease` : "none",
        }}
      >
        {items.map((m, i) => (
          <div key={`${m}-${i}`} className="shrink-0 px-1.5" style={{ width: `${tile}%` }} aria-hidden={i >= markets.length}>
            <Link
              href={`/projects?market=${encodeURIComponent(m)}`}
              tabIndex={i >= markets.length ? -1 : undefined}
              className="flex min-h-[72px] items-center justify-center rounded-xl bg-mg-teal px-3 text-center text-sm font-semibold text-white transition hover:bg-mg-orange"
            >
              {m}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
