import type { Metadata } from "next";
import Image from "next/image";
import { GalleryLightbox, GalleryOpen } from "../../components/site/Gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import { CtaBand, Eyebrow, PhotoPending, ToConfirm, Wrap } from "../../components/site/ui";
import { ProjectsGrid } from "../../components/site/ProjectsGrid";
import { PROJECTS, plainText, type Project } from "@/lib/projects";

/** New project write-up: overview, scope bullets, GC-facing highlights. */
function ProjectStory({ p }: { p: Project }) {
  return (
    <>
      <h2 className="text-2xl font-bold text-mg-ink">
        Project <span className="text-mg-teal">overview</span>
      </h2>
      <p className="mt-3 text-base leading-7 text-mg-ink/85 md:text-lg md:leading-8">{p.overview}</p>
      {p.scopeList && p.scopeList.length > 0 && (
        <>
          <h3 className="mt-8 text-lg font-bold text-mg-ink">Scope of work</h3>
          <ul className="mt-3 space-y-2">
            {p.scopeList.map((item) => (
              <li key={item} className="flex gap-3 leading-7 text-mg-ink/85">
                <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-mg-teal" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {p.highlightList && p.highlightList.length > 0 && (
        <>
          <h3 className="mt-8 text-lg font-bold text-mg-ink">Project highlights</h3>
          <div className="mt-3 space-y-3">
            {p.highlightList.map((h) => {
              const dot = h.indexOf(". ");
              const lead = dot > 0 ? h.slice(0, dot + 1) : "";
              const rest = dot > 0 ? h.slice(dot + 2) : h;
              return (
                <p key={h} className="border-l-2 border-mg-teal pl-4 leading-7 text-mg-ink/85">
                  {lead && <strong className="font-semibold text-mg-ink">{lead} </strong>}
                  {rest}
                </p>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

/** Renders scope text: blank lines start a new paragraph, **text** is highlighted. The first paragraph is the lead. */
function Rich({ text }: { text: string }) {
  const paras = text.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
  return (
    <>
      {paras.map((para, i) => (
        <p key={i} className={i === 0 ? "mt-4 text-xl leading-8 text-mg-ink" : "mt-4 text-lg leading-8 text-mg-ink/85"}>
          {para.split(/(\*\*[^*]+\*\*)/g).map((part, k) =>
            part.startsWith("**") ? (
              <strong key={k} className="font-semibold text-mg-ink">
                {part.slice(2, -2)}
              </strong>
            ) : (
              part
            ),
          )}
        </p>
      ))}
    </>
  );
}
import { IS_PREVIEW } from "@/lib/preview";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} | Mega Glass LLC`,
    description: p.overview ?? (p.scope && plainText(p.scope)) ?? `${p.name}: ${p.market} project by Mega Glass LLC${p.location ? `, ${p.location}` : ""}.`,
  };
}

/** A fact value, or a "to confirm" marker on the preview build (hidden on the live site). */
function Fact({ label, value, strict }: { label: string; value?: string; strict?: boolean }) {
  if (!value && (!IS_PREVIEW || strict)) return null;
  return (
    <div className="border-b border-mg-line py-3">
      <dt className="text-xs uppercase tracking-wider text-mg-muted">{label}</dt>
      <dd className="mt-1 font-medium text-mg-ink">{value ?? <ToConfirm />}</dd>
    </div>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();

  const more = PROJECTS.filter((x) => x.market === p.market && x.slug !== p.slug).slice(0, 3);
  const [main, ...rest] = p.photos;

  return (
    <>
      <Header />
      <main className="pt-[84px]">
        <section className="py-12 md:py-16">
          <Wrap>
            <Link href="/projects" className="inline-block py-2 text-sm font-semibold text-mg-teal hover:text-mg-orange">
              ← All projects
            </Link>
            <Eyebrow className="mt-8">
              {p.market} · {p.status}
            </Eyebrow>
            <h1 className="mg-hang mt-3 text-4xl font-bold tracking-tight text-mg-ink md:text-6xl">{p.name}</h1>
            {p.location && <p className="mt-3 text-lg text-mg-teal">{p.location}</p>}

            <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-xl bg-mg-mist">
              {main ? (
                <GalleryOpen index={0} label={main.alt}>
                  <Image src={main.src} alt={main.alt} fill priority sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover/g:scale-[1.02]" />
                </GalleryOpen>
              ) : (
                <PhotoPending label={`Project photo pending · ${p.name}`} />
              )}
              {main && /illustration|rendering/i.test(main.alt) && (
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-mg-ink">
                  Illustration
                </span>
              )}
            </div>

            {rest.length > 0 && (
              <div className="mg-swipe mg-swipe-sm mt-3 md:!hidden">
                {rest.map((ph, i) => (
                  <div key={ph.src} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mg-mist">
                    <GalleryOpen index={i + 1} label={ph.alt}>
                      <Image src={ph.src} alt={ph.alt} fill sizes="45vw" className="object-cover" />
                    </GalleryOpen>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 grid gap-10 md:mt-12 md:gap-12 lg:grid-cols-[1.6fr_1fr]">
              <div>
                {p.overview ? (
                  <ProjectStory p={p} />
                ) : (
                <>
                <h2 className="text-2xl font-bold text-mg-ink">
                  Scope <span className="text-mg-teal">of work</span>
                </h2>
                {p.scope ? <Rich text={p.scope} /> : <p className="mt-4 text-lg leading-8 text-mg-ink/85">Scope description to be added.</p>}
                {p.highlights && <p className="mt-4 leading-7 text-mg-ink/85">{p.highlights}</p>}
                {(!p.scope || p.scopeToConfirm || p.highlightsToConfirm) && (
                  <p className="mt-3">
                    <ToConfirm />
                  </p>
                )}
                </>
                )}
                <Link
                  href="/contact"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full border border-mg-teal px-5 py-2.5 text-sm font-semibold text-mg-teal transition-colors duration-300 hover:bg-mg-teal hover:text-white"
                >
                  Invite us to bid on a similar project
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>

              <aside className="rounded-xl bg-mg-mist p-6 md:p-8">
                <h2 className="text-xl font-bold text-mg-ink">
                  Project <span className="text-mg-teal">facts</span>
                </h2>
                <dl className="mt-4">
                  <Fact label="Location" value={p.locations ? `${p.locations} · ${p.location}` : p.location || undefined} />
                  <Fact strict={!!p.overview} label="General contractor" value={p.gc} />
                  <Fact label="Market" value={p.market} />
                  <Fact label="Status" value={p.status} />
                  <Fact strict={!!p.overview} label="Completion" value={p.completion} />
                  <Fact strict={!!p.overview} label="Systems" value={p.systems} />
                  <Fact strict={!!p.overview} label="Glazing area" value={p.glazingArea} />
                  {p.extraFacts?.map((f) => <Fact key={f.label} label={f.label} value={f.value} />)}
                </dl>
              </aside>
            </div>

            {rest.length > 0 && (
              <div className={`mt-12 hidden gap-4 md:grid ${rest.length >= 7 ? "md:grid-cols-4" : rest.length % 3 === 1 || rest.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                {rest.map((ph, i) => (
                  <div key={ph.src} data-reveal style={{ "--mg-delay": `${(i % 3) * 100}ms` } as React.CSSProperties} className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mg-mist">
                    <GalleryOpen index={i + 1} label={ph.alt}>
                      <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover/g:scale-[1.04]" />
                    </GalleryOpen>
                  </div>
                ))}
              </div>
            )}
          </Wrap>
          {p.photos.length > 0 && <GalleryLightbox photos={p.photos} />}
        </section>

        {more.length > 0 && (
          <section className="bg-mg-mist py-16">
            <Wrap>
              <h2 className="text-3xl font-bold tracking-tight text-mg-ink">
                More in <span className="text-mg-teal">{p.market}</span>
              </h2>
              <ProjectsGrid projects={more} className="mt-10" />
            </Wrap>
          </section>
        )}

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
