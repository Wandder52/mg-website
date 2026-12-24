import type { Metadata } from "next";
import Image from "next/image";
import { GalleryLightbox, GalleryOpen } from "../../components/site/Gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "../../components/layout/Header";
import { Footer } from "../../components/layout/Footer";
import { CtaBand, Eyebrow, PhotoPending, ToConfirm, Wrap } from "../../components/site/ui";
import { ProjectsGrid } from "../../components/site/ProjectsGrid";
import { PROJECTS } from "@/lib/projects";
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
    description: p.scope ?? `${p.name}: ${p.market} project by Mega Glass LLC${p.location ? `, ${p.location}` : ""}.`,
  };
}

/** A fact value, or a "to confirm" marker on the preview build (hidden on the live site). */
function Fact({ label, value }: { label: string; value?: string }) {
  if (!value && !IS_PREVIEW) return null;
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
            <Link href="/projects" className="text-sm font-semibold text-mg-teal hover:text-mg-orange">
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
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
              <div>
                <h2 className="text-2xl font-bold text-mg-ink">
                  Scope <span className="text-mg-teal">of work</span>
                </h2>
                <p className="mt-4 text-lg leading-8 text-mg-ink/85">
                  {p.scope ?? "Scope description to be added."}
                  {(!p.scope || p.scopeToConfirm) && <ToConfirm />}
                </p>

                <h3 className="mt-10 text-xl font-bold text-mg-ink">
                  Technical <span className="text-mg-teal">highlights</span>
                </h3>
                <p className="mt-3 leading-7 text-mg-ink/85">
                  {p.highlights ?? (p.systems ? `Systems: ${p.systems}.` : "Technical details to be added.")}
                  {(!p.highlights || p.scopeToConfirm || p.highlightsToConfirm) && <ToConfirm />}
                </p>
              </div>

              <aside className="rounded-xl bg-mg-mist p-6 md:p-8">
                <h2 className="text-xl font-bold text-mg-ink">
                  Project <span className="text-mg-teal">facts</span>
                </h2>
                <dl className="mt-4">
                  <Fact label="Location" value={p.locations ? `${p.locations} · ${p.location}` : p.location || undefined} />
                  <Fact label="General contractor" value={p.gc} />
                  <Fact label="Market" value={p.market} />
                  <Fact label="Status" value={p.status} />
                  <Fact label="Completion" value={p.completion} />
                  <Fact label="Systems" value={p.systems} />
                  <Fact label="Glazing area" value={p.glazingArea} />
                </dl>
              </aside>
            </div>

            {rest.length > 0 && (
              <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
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
