import Image from "next/image";
import Link from "next/link";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ButtonLink, CtaBand, Eyebrow, H2, NameTile, ToConfirm, Wrap } from "./components/site/ui";
import { ProjectsGrid } from "./components/site/ProjectsGrid";
import { FootprintMap } from "./components/site/FootprintMap";
import { MARKETS, PROJECTS } from "@/lib/projects";
import { CAPABILITIES, KEY_CONTRACTORS, SERVICES, SITE, STATS, SYSTEMS, TEAM } from "@/lib/site";

const HOME_PROJECTS = ["dfw-hyatt", "academy-sports", "tesla", "pinnacle-towers", "gdit-innovation-center", "keller-williams-tysons"]
  .map((s) => PROJECTS.find((p) => p.slug === s)!)
  .filter(Boolean);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[640px] overflow-hidden bg-mg-deep text-white md:min-h-[760px]">
          <Image
            src="/images/work/hero-pinnacle.jpg"
            alt="Pinnacle Towers, McLean, VA: aluminum curtain wall by Mega Glass"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d33]/95 via-[#103c43]/75 to-[#008f95]/20" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/45 to-transparent" />
          <Wrap className="relative flex min-h-[640px] flex-col justify-center pb-20 pt-36 md:min-h-[760px]">
            <span className="block h-1 w-14 bg-mg-orange" />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/85">
              Design <span className="mx-2 text-mg-orange">/</span> Supply <span className="mx-2 text-mg-orange">/</span> Install
            </p>
            <h1 className="mg-hang mt-5 max-w-4xl text-5xl font-bold leading-[1.02] tracking-tight md:text-[84px]">
              Commercial glazing
            </h1>
            <p className="mg-hang mt-2 max-w-4xl text-4xl font-medium leading-[1.08] tracking-tight text-[#19a9ae] md:text-[60px]">
              Built on expertise
            </p>
            <p className="mt-7 max-w-xl text-lg text-white/80">
              Commercial glazing partner for general contractors across Virginia, Maryland, Washington, DC and beyond.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/projects" variant="accent">View our projects</ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">Contact us</ButtonLink>
            </div>
            <p className="absolute bottom-6 left-4 text-xs text-white/70 sm:left-6 lg:left-8">
              Pinnacle Towers · McLean, VA
            </p>
          </Wrap>
        </section>

        {/* General contractors */}
        <section className="py-20">
          <Wrap>
            <Eyebrow>General contractors</Eyebrow>
            <H2>Relationships <span className="text-mg-teal">built on expertise</span></H2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {KEY_CONTRACTORS.map((c) => (
                <NameTile key={c} name={c} />
              ))}
            </div>
            <p className="mt-3 text-xs text-mg-muted">
              Contractor logos will be shown once approved.<ToConfirm note="logos pending" />
            </p>
            <div className="mt-8">
              <ButtonLink href="/customers" variant="outline">Explore our customers →</ButtonLink>
            </div>
          </Wrap>
        </section>

        {/* Selected projects */}
        <section id="projects" className="bg-mg-mist py-20">
          <Wrap>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Selected work</Eyebrow>
                <H2>Selected <span className="text-mg-teal">projects</span></H2>
                <p className="mt-3 text-mg-muted">Select a project to view scope of work, technical highlights and project facts.</p>
              </div>
              <ButtonLink href="/projects" variant="outline">All projects →</ButtonLink>
            </div>
            <ProjectsGrid projects={HOME_PROJECTS} className="mt-12" />
          </Wrap>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="py-20">
          <Wrap>
            <Eyebrow>Capabilities</Eyebrow>
            <H2>Commercial glazing <span className="text-mg-teal">services</span></H2>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {CAPABILITIES.map((c) => (
                <div key={c.title} className="border-t-2 border-mg-teal pt-5">
                  <h3 className="text-lg font-bold text-mg-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-mg-muted">{c.text}</p>
                </div>
              ))}
            </div>
            <div id="systems" className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <div key={s} className="border-b border-mg-line py-5">
                  <p className="text-[11px] text-mg-muted">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 font-semibold text-mg-ink">{s}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <p className="text-sm font-semibold text-mg-ink">Systems used in project references</p>
              <p className="mt-2 text-lg font-semibold text-mg-muted">{SYSTEMS.join(" · ")}</p>
            </div>
          </Wrap>
        </section>

        {/* Markets */}
        <section id="markets" className="pb-20">
          <Wrap>
            <Eyebrow>Markets</Eyebrow>
            <H2>Commercial <span className="text-mg-teal">environments</span></H2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {MARKETS.map((m) => (
                <Link
                  key={m}
                  href={`/projects?market=${encodeURIComponent(m)}`}
                  className="flex min-h-[72px] items-center justify-center bg-mg-teal px-3 text-center text-sm font-semibold text-white transition hover:bg-mg-orange"
                >
                  {m}
                </Link>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Who we are */}
        <section className="bg-mg-mist py-20">
          <Wrap className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <Eyebrow>Who we are</Eyebrow>
              <H2>
                A growing company
                <br />
                <span className="text-mg-teal">An experienced team</span>
              </H2>
              <p className="mt-6 max-w-xl leading-7 text-mg-muted">
                Based in Vienna, Virginia, Mega Glass specializes in commercial glass and aluminum packages. Our team
                brings technical knowledge, project coordination and field experience to general contractors.
              </p>
              <div className="mt-8">
                <ButtonLink href="/about">Discover Mega Glass →</ButtonLink>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {STATS.map((s) => (
                <div key={s.label} className="bg-white p-5">
                  <p className="text-3xl font-bold text-mg-ink md:text-4xl">{s.value}</p>
                  <p className="mt-2 text-xs leading-5 text-mg-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Team */}
        <section className="py-20">
          <Wrap>
            <Eyebrow>Our people</Eyebrow>
            <H2>Meet the <span className="text-mg-teal">core team</span></H2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM.map((t) => (
                <div key={t.name} className="border border-mg-line bg-white">
                  <div className="mg-pending flex aspect-[16/7] items-center justify-center text-xs text-mg-muted">
                    Portrait pending
                  </div>
                  <div className="p-5">
                    <p className="font-bold text-mg-ink">{t.name}</p>
                    <p className="mt-1 text-sm text-mg-teal">
                      {t.role}
                      {t.needsConfirm && <ToConfirm />}
                    </p>
                    {t.text && <p className="mt-2 text-sm leading-6 text-mg-muted">{t.text}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Safety */}
        <section className="bg-mg-mist py-16">
          <Wrap>
            <div className="border border-mg-line bg-white p-8 md:p-10">
              <p className="text-xl font-bold text-mg-ink">Safety. Quality. Accountability.</p>
              <p className="mt-2 text-mg-muted">Site readiness, PPE, technical coordination and installation quality.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/about#safety">Our approach to safety</ButtonLink>
                <ButtonLink href={SITE.phoneHref} variant="outline">Call {SITE.phone}</ButtonLink>
              </div>
            </div>
          </Wrap>
        </section>

        {/* Footprint */}
        <section id="footprint" className="bg-mg-mist pb-20 pt-4">
          <Wrap>
            <Eyebrow>Our footprint</Eyebrow>
            <H2>Based in Virginia <span className="text-mg-teal">Building beyond</span></H2>
            <p className="mt-4 max-w-2xl text-mg-muted">
              Project experience across 13 states and Washington, DC, including current work. Select a highlighted state
              to explore selected references.
            </p>
            <div className="mt-10">
              <FootprintMap />
            </div>
          </Wrap>
        </section>

        <CtaBand id="contact" />
      </main>
      <Footer />
    </>
  );
}
