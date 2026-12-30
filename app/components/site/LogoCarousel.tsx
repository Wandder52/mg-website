"use client";

import type { Logo } from "@/lib/site";
import { LogoTile } from "./ui";

/**
 * Continuous logo strip: moves left at a steady pace with no stops, pauses on hover.
 * The list is rendered twice and the strip slides by exactly half, so the loop has no seam.
 */
const SECONDS_PER_LOGO = 3;

export function LogoCarousel({ logos }: { logos: Logo[] }) {
  const items = [...logos, ...logos];
  return (
    <div className="mg-marquee overflow-hidden" aria-label="General contractors we work with">
      <div className="mg-marquee-track flex w-max" style={{ animationDuration: `${logos.length * SECONDS_PER_LOGO}s` }}>
        {items.map((c, i) => (
          <div key={`${c.name}-${i}`} className="mg-marquee-item shrink-0 px-1.5" aria-hidden={i >= logos.length}>
            <LogoTile name={c.name} logo={c.logo} ratio={c.ratio} />
          </div>
        ))}
      </div>
    </div>
  );
}
