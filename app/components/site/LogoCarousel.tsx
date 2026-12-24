"use client";

import { useEffect, useState } from "react";
import type { Logo } from "@/lib/site";
import { LogoTile } from "./ui";

/**
 * Slow logo carousel: every STEP_MS the strip moves one tile to the left and the next logo comes in.
 * The list is rendered twice so the loop can jump back to the start without a visible gap.
 */
const STEP_MS = 1300;
const MOVE_MS = 600;

export function LogoCarousel({ logos }: { logos: Logo[] }) {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(6);

  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 1024 ? 6 : window.innerWidth >= 640 ? 3 : 2);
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

  // After the last original logo has moved out, jump back to the start without animation.
  useEffect(() => {
    if (index < logos.length) return;
    const t = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, MOVE_MS);
    return () => clearTimeout(t);
  }, [index, logos.length]);

  const tile = 100 / perView;
  const items = [...logos, ...logos];

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="General contractors we work with"
    >
      <div
        className="flex"
        style={{
          transform: `translateX(-${index * tile}%)`,
          transition: animate ? `transform ${MOVE_MS}ms ease` : "none",
        }}
      >
        {items.map((c, i) => (
          <div key={`${c.name}-${i}`} className="shrink-0 px-1.5" style={{ width: `${tile}%` }} aria-hidden={i >= logos.length}>
            <LogoTile name={c.name} logo={c.logo} ratio={c.ratio} />
          </div>
        ))}
      </div>
    </div>
  );
}
