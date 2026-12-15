"use client";

import Image from "next/image";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { MARKETS, type Market, type Project, projectMeta } from "@/lib/projects";
import { PhotoPending } from "./ui";
import { cn } from "@/lib/utils";

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const photo = p.photos[0];
  return (
    <button type="button" onClick={onOpen} className="group flex h-full flex-col items-stretch justify-start text-left">
      <div className="relative aspect-[4/3] overflow-hidden bg-mg-mist">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <PhotoPending label={p.name} />
        )}
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-mg-teal">
        {p.market} · {p.status}
      </p>
      <h3 className="mt-1 text-xl font-bold text-mg-ink group-hover:text-mg-teal">{p.name}</h3>
      <p className="mt-1 text-sm text-mg-muted">{projectMeta(p)}</p>
      {p.locations && (
        <span className="mt-2 self-start bg-mg-mist px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-mg-teal">
          {p.locations}
        </span>
      )}
    </button>
  );
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={p.name}
      onClick={onClose}
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-white" onClick={(e) => e.stopPropagation()}>
        <div className="relative aspect-[16/9] bg-mg-mist">
          {p.photos[0] ? (
            <Image src={p.photos[0].src} alt={p.photos[0].alt} fill sizes="768px" className="object-cover" />
          ) : (
            <PhotoPending label={p.name} />
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 bg-white/90 p-2 text-mg-ink hover:bg-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {p.photos.length > 1 && (
          <div className="grid grid-cols-3 gap-2 px-6 pt-4">
            {p.photos.slice(1).map((ph) => (
              <div key={ph.src} className="relative aspect-[4/3] bg-mg-mist">
                <Image src={ph.src} alt={ph.alt} fill sizes="240px" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        <div className="p-6 md:p-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mg-teal">
            {p.market} · {p.status}
          </p>
          <h3 className="mt-1 text-2xl font-bold text-mg-ink">{p.name}</h3>
          <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
            {p.location && (
              <div>
                <dt className="text-mg-muted">Location</dt>
                <dd className="mt-1 font-medium text-mg-ink">{p.location}</dd>
              </div>
            )}
            {p.gc && (
              <div>
                <dt className="text-mg-muted">General contractor</dt>
                <dd className="mt-1 font-medium text-mg-ink">{p.gc}</dd>
              </div>
            )}
            {(p.locations || p.year) && (
              <div>
                <dt className="text-mg-muted">{p.locations ? "Program" : "Year"}</dt>
                <dd className="mt-1 font-medium text-mg-ink">{p.locations ?? p.year}</dd>
              </div>
            )}
          </dl>
          {p.scope && (
            <div className="mt-6">
              <p className="text-sm text-mg-muted">Scope</p>
              <p className="mt-1 leading-7 text-mg-ink">{p.scope}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectsGrid({
  projects,
  withFilters = false,
  initialMarket,
  className,
}: {
  projects: Project[];
  withFilters?: boolean;
  initialMarket?: string;
  className?: string;
}) {
  const [market, setMarket] = useState<Market | "All">(
    MARKETS.includes(initialMarket as Market) ? (initialMarket as Market) : "All",
  );
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const available = useMemo(() => MARKETS.filter((m) => projects.some((p) => p.market === m)), [projects]);
  const list = market === "All" ? projects : projects.filter((p) => p.market === market);
  const open = projects.find((p) => p.slug === openSlug);

  return (
    <div className={className}>
      {withFilters && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter by market">
          {(["All", ...available] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={market === m}
              onClick={() => setMarket(m)}
              className={cn(
                "border px-3 py-2 text-xs font-semibold transition",
                market === m
                  ? "border-mg-teal bg-mg-teal text-white"
                  : "border-mg-line bg-white text-mg-ink hover:border-mg-teal",
              )}
            >
              {m === "All" ? "All projects" : m}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <ProjectCard key={p.slug} p={p} onOpen={() => setOpenSlug(p.slug)} />
        ))}
      </div>
      {open && <ProjectModal p={open} onClose={() => setOpenSlug(null)} />}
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
