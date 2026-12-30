"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MARKETS, type Market, type Project, projectMeta, plainText } from "@/lib/projects";
import { PhotoPending } from "./ui";
import { cn } from "@/lib/utils";

function ProjectCard({ p }: { p: Project }) {
  const photo = p.photos[0];
  return (
    <Link href={`/projects/${p.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mg-mist">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <PhotoPending label={p.name} />
        )}
      </div>
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-mg-teal">
        {p.market} · {p.status}
      </p>
      <h3 className="mt-1 text-2xl font-bold text-mg-ink transition-colors duration-300 group-hover:text-mg-orange">{p.name}</h3>
      <p className="mt-1 text-sm text-mg-muted">{projectMeta(p)}</p>
      {p.scope && <p className="mt-2 line-clamp-2 text-sm leading-6 text-mg-ink/80">{plainText(p.scope)}</p>}
      {p.locations && (
        <span className="mt-2 self-start rounded-md bg-mg-mist px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-mg-teal">
          {p.locations}
        </span>
      )}
      <span className="mt-3 text-sm font-semibold text-mg-teal transition-colors group-hover:text-mg-orange">View project <span aria-hidden className="mg-arrow">→</span></span>
    </Link>
  );
}

export function ProjectsGrid({
  projects,
  withFilters = false,
  initialMarket,
  className,
  swipeOnMobile = false,
}: {
  projects: Project[];
  withFilters?: boolean;
  initialMarket?: string;
  className?: string;
  swipeOnMobile?: boolean;
}) {
  const [market, setMarket] = useState<Market | "All">(
    MARKETS.includes(initialMarket as Market) ? (initialMarket as Market) : "All",
  );

  const available = useMemo(() => MARKETS.filter((m) => projects.some((p) => p.market === m)), [projects]);
  const list = market === "All" ? projects : projects.filter((p) => p.market === market);

  return (
    <div className={className}>
      {withFilters && (
        <div className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0" role="tablist" aria-label="Filter by market">
          {(["All", ...available] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={market === m}
              onClick={() => setMarket(m)}
              className={cn(
                "min-h-11 shrink-0 whitespace-nowrap rounded-lg border px-4 py-2.5 text-sm font-semibold transition duration-200",
                market === m
                  ? "border-mg-orange bg-mg-orange text-white"
                  : "border-mg-line bg-white text-mg-ink hover:border-mg-orange hover:text-mg-orange",
              )}
            >
              {m === "All" ? "All projects" : m}
            </button>
          ))}
        </div>
      )}
      <div className={cn(swipeOnMobile && "mg-swipe", "grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3")}>
        {list.map((p, i) => (
          <div key={p.slug} data-reveal style={{ "--mg-delay": `${(i % 3) * 100}ms` } as React.CSSProperties}>
            <ProjectCard p={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

function UrlProjectsGrid({ projects, className }: { projects: Project[]; className?: string }) {
  const market = useSearchParams().get("market") ?? undefined;
  return <ProjectsGrid key={market ?? "all"} projects={projects} withFilters initialMarket={market} className={className} />;
}

/** Full projects list with market filters; reads ?market= from the URL. */
export function ProjectsExplorer({ projects, className }: { projects: Project[]; className?: string }) {
  return (
    <Suspense fallback={<ProjectsGrid projects={projects} withFilters className={className} />}>
      <UrlProjectsGrid projects={projects} className={className} />
    </Suspense>
  );
}
