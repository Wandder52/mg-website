"use client";

import { useMemo, useState } from "react";
import { US_STATES, HQ_POINT } from "@/lib/us-states";
import { FOOTPRINT_STATES, MARKETS, PROJECTS, STATE_NAMES, type Market } from "@/lib/projects";

const DC = US_STATES.find((s) => s.id === "DC");
const DC_POINT = { x: (DC?.cx ?? 806) + 14, y: (DC?.cy ?? 262) + 6 };

export function FootprintMap() {
  const [state, setState] = useState<string>("");
  const [market, setMarket] = useState<Market | "">("");

  const results = useMemo(
    () =>
      PROJECTS.filter(
        (p) => (!state || p.states.includes(state)) && (!market || p.market === market),
      ),
    [state, market],
  );

  const active = new Set(FOOTPRINT_STATES);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="border border-mg-line bg-white p-4 md:p-6">
        <svg viewBox="0 0 960 600" className="h-auto w-full" role="img" aria-label="Map of states with Mega Glass project experience">
          {US_STATES.map((s) => {
            const on = active.has(s.id);
            const selected = state === s.id;
            return (
              <path
                key={s.id}
                d={s.d}
                onClick={on ? () => setState(selected ? "" : s.id) : undefined}
                className={on ? "cursor-pointer transition-colors" : undefined}
                fill={selected ? "#08666a" : on ? "#0b7f83" : "#e4eaeb"}
                stroke="#ffffff"
                strokeWidth={1}
              >
                <title>{on ? `${s.name}: project experience` : s.name}</title>
              </path>
            );
          })}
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
            fill={state === "DC" ? "#08666a" : "#0b7f83"}
            stroke="#fff"
            strokeWidth={2}
            className="cursor-pointer"
            onClick={() => setState(state === "DC" ? "" : "DC")}
          >
            <title>Washington, DC: project experience</title>
          </circle>
          <circle cx={HQ_POINT.x} cy={HQ_POINT.y} r={5} fill="#102a31" stroke="#fff" strokeWidth={1.5}>
            <title>Headquarters: Vienna, VA</title>
          </circle>
        </svg>
        <p className="mt-3 text-xs text-mg-muted">
          Teal: project footprint · Dark dot: HQ Vienna, VA · Continental U.S.
        </p>
      </div>

      <div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <label className="text-sm text-mg-ink">
            State or district
            <select
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="mt-1 block w-full border border-mg-line bg-white px-3 py-2.5 text-sm"
            >
              <option value="">All states</option>
              {FOOTPRINT_STATES.map((s) => (
                <option key={s} value={s}>
                  {STATE_NAMES[s]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm text-mg-ink">
            Market
            <select
              value={market}
              onChange={(e) => setMarket(e.target.value as Market | "")}
              className="mt-1 block w-full border border-mg-line bg-white px-3 py-2.5 text-sm"
            >
              <option value="">All markets</option>
              {MARKETS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>
        </div>

        <p className="mt-6 text-sm font-semibold text-mg-ink">
          {state ? STATE_NAMES[state] : "All states"}: {results.length} selected{" "}
          {results.length === 1 ? "reference" : "references"}
        </p>
        <ul className="mt-3 max-h-[340px] divide-y divide-mg-line overflow-y-auto border-y border-mg-line">
          {results.map((p) => (
            <li key={p.slug} className="py-3">
              <p className="text-sm font-semibold text-mg-ink">{p.name}</p>
              <p className="text-xs text-mg-muted">
                {p.market}
                {p.location ? ` · ${p.location}` : ""}
              </p>
            </li>
          ))}
          {results.length === 0 && (
            <li className="py-3 text-sm text-mg-muted">
              No selected references listed here yet. Contact us for project history in this area.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
