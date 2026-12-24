import { US_STATES, HQ_POINT } from "@/lib/us-states";
import { FOOTPRINT_STATES, STATE_NAMES } from "@/lib/projects";

const DC = US_STATES.find((s) => s.id === "DC");
const DC_POINT = { x: (DC?.cx ?? 806) + 14, y: (DC?.cy ?? 262) + 6 };

/** Static map of states with project experience, with the list of states beside it. No filters. */
export function FootprintMap() {
  const active = new Set(FOOTPRINT_STATES);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div className="rounded-xl border border-mg-line bg-white p-4 md:p-6">
        <svg viewBox="0 0 960 600" className="h-auto w-full" role="img" aria-label="Map of states with Mega Glass project experience">
          {US_STATES.map((s) => (
            <path
              key={s.id}
              d={s.d}
              className={active.has(s.id) ? "fill-[#0b7f83] transition-colors duration-200 hover:fill-[#ff5c14]" : "fill-[#e4eaeb]"}
              stroke="#ffffff"
              strokeWidth={1}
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
          <circle cx={DC_POINT.x} cy={DC_POINT.y} r={7} stroke="#fff" strokeWidth={2} className="fill-[#0b7f83] transition-colors duration-200 hover:fill-[#ff5c14]">
            <title>Washington, DC: project experience</title>
          </circle>
          <circle cx={HQ_POINT.x} cy={HQ_POINT.y} r={5} fill="#102a31" stroke="#fff" strokeWidth={1.5}>
            <title>Headquarters: Vienna, VA</title>
          </circle>
        </svg>
              </div>

      <div className="rounded-xl border border-mg-line bg-white p-6 md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mg-teal">Where we have worked</p>
        <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
          {[...FOOTPRINT_STATES]
            .sort((a, b) => STATE_NAMES[a].localeCompare(STATE_NAMES[b]))
            .map((s) => (
              <li key={s} className="flex items-center gap-2.5 text-[15px] text-mg-ink">
                <span className="h-2 w-2 shrink-0 rounded-full bg-mg-teal" aria-hidden />
                {STATE_NAMES[s]}
              </li>
            ))}
        </ul>
        <p className="mt-6 flex items-center gap-2.5 border-t border-mg-line pt-5 text-sm text-mg-muted">
          <span className="h-2 w-2 shrink-0 rounded-full bg-mg-night" aria-hidden />
          Headquarters: Vienna, VA
        </p>
      </div>
    </div>
  );
}
