"use client";

import { useEffect, useRef, useState } from "react";
import { US_STATES, HQ_POINT } from "@/lib/us-states";
import { FOOTPRINT_STATES, STATE_NAMES } from "@/lib/projects";

const DC = US_STATES.find((s) => s.id === "DC");
const DC_POINT = { x: (DC?.cx ?? 806) + 14, y: (DC?.cy ?? 262) + 6 };
const ORDER = [...FOOTPRINT_STATES].sort((a, b) => STATE_NAMES[a].localeCompare(STATE_NAMES[b]));
const STEP_MS = 2500;

/** Map of states with project experience. The card beside it cycles through the states and lights each one on the map. */
export function FootprintMap() {
  const active = new Set(FOOTPRINT_STATES);
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Start cycling only when the block is on screen, and stop again when it leaves.
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!box.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const current = ORDER[i];

  // Tap or click a state: show it and hold the cycle for a few seconds (touch has no mouseleave).
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pick = (n: number) => {
    if (n < 0) return;
    setI(n);
    setPaused(true);
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 8000);
  };

  useEffect(() => {
    if (paused || !visible || reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % ORDER.length), STEP_MS);
    return () => clearInterval(t);
  }, [paused, visible, reduced]);

  const fillFor = (id: string) => {
    if (!active.has(id)) return "fill-[#e4eaeb]";
    if (id === current) return "fill-[#ff5c14] transition-colors duration-500";
    return "fill-[#0b7f83] transition-colors duration-500 hover:fill-[#ff5c14]";
  };

  return (
    <div
      ref={box}
      className="grid items-stretch gap-8 lg:grid-cols-[1.6fr_1fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="rounded-xl border border-mg-line bg-white p-4 md:p-6">
        <svg viewBox="0 0 960 600" className="h-auto w-full" role="img" aria-label="Map of states with Mega Glass project experience">
          {US_STATES.map((s) => (
            <path
              key={s.id}
              d={s.d}
              className={fillFor(s.id)}
              stroke="#ffffff"
              strokeWidth={1}
              onMouseEnter={active.has(s.id) ? () => setI(ORDER.indexOf(s.id)) : undefined}
              onClick={active.has(s.id) ? () => pick(ORDER.indexOf(s.id)) : undefined}
              style={active.has(s.id) ? { cursor: "pointer" } : undefined}
            >
              <title>{active.has(s.id) ? `${s.name}: project experience` : s.name}</title>
            </path>
          ))}
          {US_STATES.filter((s) => active.has(s.id) && s.id !== "DC").map((s) => (
            <text
              key={`l-${s.id}`}
              x={s.cx}
              y={s.cy}
              textAnchor="middle"
              dominantBaseline="middle"
              className="pointer-events-none select-none"
              fontSize={13}
              fontWeight={600}
              fill="#ffffff"
            >
              {s.id}
            </text>
          ))}
          <circle
            cx={DC_POINT.x}
            cy={DC_POINT.y}
            r={7}
            stroke="#fff"
            strokeWidth={2}
            className={current === "DC" ? "fill-[#ff5c14] transition-colors duration-500" : "fill-[#0b7f83] transition-colors duration-500 hover:fill-[#ff5c14]"}
            onMouseEnter={() => setI(ORDER.indexOf("DC"))}
            onClick={() => pick(ORDER.indexOf("DC"))}
            style={{ cursor: "pointer" }}
          >
            <title>Washington, DC: project experience</title>
          </circle>
          {/* Larger invisible tap area for the small DC dot */}
          <circle cx={DC_POINT.x} cy={DC_POINT.y} r={18} fill="transparent" onClick={() => pick(ORDER.indexOf("DC"))} style={{ cursor: "pointer" }} />
          <circle cx={HQ_POINT.x} cy={HQ_POINT.y} r={5} fill="#102a31" stroke="#fff" strokeWidth={1.5}>
            <title>Headquarters: Vienna, VA</title>
          </circle>
        </svg>
      </div>

      <div className="flex flex-col rounded-xl border border-mg-line bg-white p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mg-teal">Where we have worked</p>
        <div className="flex flex-1 flex-col justify-center py-8">
          <p className="text-sm font-semibold tabular-nums text-mg-orange">
            {String(i + 1).padStart(2, "0")} / {String(ORDER.length).padStart(2, "0")}
          </p>
          <p key={current} className="mg-state-in mt-2 text-4xl font-bold leading-tight text-mg-ink md:text-5xl">
            {STATE_NAMES[current]}
          </p>
          <div className="mt-4 flex flex-wrap" aria-hidden>
            {ORDER.map((s, n) => (
              <button
                key={s}
                type="button"
                tabIndex={-1}
                onClick={() => pick(n)}
                className="flex h-8 items-center px-[3px]"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-6 bg-mg-orange" : "w-1.5 bg-mg-line hover:bg-mg-teal"}`} />
              </button>
            ))}
          </div>
        </div>
        <p className="flex items-center gap-2.5 border-t border-mg-line pt-5 text-sm text-mg-muted">
          <span className="h-2 w-2 shrink-0 rounded-full bg-mg-night" aria-hidden />
          Headquarters: Vienna, VA
        </p>
      </div>
    </div>
  );
}
