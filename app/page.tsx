import Image from "next/image";
import Link from "next/link";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ButtonLink, CtaBand, Eyebrow, H2, Wrap } from "./components/site/ui";
import { ProjectsGrid } from "./components/site/ProjectsGrid";
import { MARKETS, PROJECTS } from "@/lib/projects";
import { FootprintMap } from "./components/site/FootprintMap";
import { CAPABILITIES, KEY_CONTRACTORS, MATERIALS, MORE_CONTRACTOR_LOGOS } from "@/lib/site";
import { CountUp } from "./components/site/CountUp";
import { LogoCarousel } from "./components/site/LogoCarousel";
import { HeroSlider, type HeroSlide } from "./components/site/HeroSlider";

const HERO_SLIDES: HeroSlide[] = [
  { src: "/images/work/dfw-hyatt-1.jpg", alt: "Grand Hyatt DFW", name: "Grand Hyatt DFW", place: "Dallas, TX", href: "/projects/dfw-hyatt", mpos: "60% 50%" },
  { src: "/images/work/uf-1.jpg", alt: "University of Florida residence hall", name: "University of Florida", place: "Gainesville, FL", href: "/projects/university-of-florida", mpos: "65% 50%" },
  { src: "/images/work/academy-1.jpg", alt: "Academy Sports + Outdoors storefront", name: "Academy Sports + Outdoors", place: "Multi-site program", href: "/projects/academy-sports", pos: "center 85%", mpos: "72% 50%" },
  { src: "/images/work/gdit-a4.jpg", alt: "GDIT Innovation Center", name: "GDIT Innovation Center", place: "Springfield, VA", href: "/projects/gdit-innovation-center", mpos: "30% 50%" },
];

const HOME_PROJECTS = ["dfw-hyatt", "academy-sports", "tesla", "university-of-florida", "gdit-innovation-center", "keller-williams-tysons"]
  .map((s) => PROJECTS.find((p) => p.slug === s)!)
  .filter(Boolean);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[680px] overflow-hidden bg-mg-deep text-white md:min-h-[max(860px,100vh)]">
          <HeroSlider slides={HERO_SLIDES} />
          <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#0b2d33]/95 via-[#103c43]/75 to-[#008f95]/20" />
          <div className="absolute inset-x-0 top-0 z-[2] h-48 bg-gradient-to-b from-[#0b2d33]/80 to-transparent" />
          <Wrap className="relative z-[3] flex min-h-[680px] flex-col justify-center pb-28 pt-32 md:min-h-[max(860px,100vh)] md:pb-44 md:pt-40">
            <span className="block h-1 w-14 bg-mg-orange" />
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/85 md:mt-8 md:text-sm">
              Design <span className="mx-2 text-mg-orange">/</span> Supply <span className="mx-2 text-mg-orange">/</span> Install
            </p>
            <h1 className="mg-hang mt-6 max-w-5xl text-[34px] font-bold md:mt-10 md:text-5xl leading-[1.02] tracking-tight md:text-[84px]">
              Commercial glazing
            </h1>
            <p className="mg-hang mt-1 max-w-5xl text-[34px] font-light md:text-5xl leading-[1.02] tracking-tight text-white md:text-[84px]">
              &amp; aluminum systems
            </p>
            <p className="mt-6 max-w-2xl text-lg text-white/85 md:mt-10 md:text-xl">
              Storefronts, curtain walls and interior glazing, from estimating through installation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 md:mt-12">
              <ButtonLink href="/projects" variant="accent">View our projects</ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">Contact us</ButtonLink>
            </div>
          </Wrap>
        </section>

        {/* General contractors */}
        <section className="py-20">
          <Wrap>
            <Eyebrow>General contractors</Eyebrow>
            <H2>Relationships <span className="text-mg-teal">built on expertise</span></H2>
            <div className="-mx-1.5 mt-10">
              <LogoCarousel logos={[...KEY_CONTRACTORS, ...MORE_CONTRACTOR_LOGOS]} />
            </div>
            <div className="mt-8">
              <ButtonLink href="/customers" variant="outline">Explore our customers →</ButtonLink>
            </div>
          </Wrap>
        </section>

        {/* Markets */}
        <section id="markets" className="bg-mg-mist py-20">
          <Wrap>
            <Eyebrow>Markets</Eyebrow>
            <H2>Commercial <span className="text-mg-teal">environments</span></H2>
            <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5">
              {MARKETS.map((m) => (
                <Link
                  key={m}
                  href={`/projects?market=${encodeURIComponent(m)}`}
                  className="flex min-h-[56px] items-center justify-center rounded-xl bg-[#0b7f83] px-3 text-center text-[13px] font-semibold leading-tight text-white transition-colors duration-300 hover:bg-mg-orange sm:min-h-[72px] sm:text-sm"
                >
                  {m}
                </Link>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Featured projects */}
        <section id="projects" className="py-20">
          <Wrap>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Featured work</Eyebrow>
                <H2>Featured <span className="text-mg-teal">projects</span></H2>
                <p className="mt-3 text-mg-muted">Select a project to view the scope of work and project facts.</p>
              </div>
              <ButtonLink href="/projects" variant="outline">All projects →</ButtonLink>
            </div>
            <ProjectsGrid projects={HOME_PROJECTS} className="mt-12" swipeOnMobile />
          </Wrap>
        </section>

        {/* Numbers */}
        <section className="bg-mg-mist py-12 sm:py-16">
          <Wrap className="grid gap-2.5 sm:grid-cols-3 sm:gap-3">
            {[
              { value: "150+", label: "Completed projects", href: "/projects", cta: "View projects" },
              { value: "15+", label: "States with project experience", href: "/#footprint", cta: "See our footprint" },
              { value: "20+", label: "Years leading industrial businesses", href: "/about", cta: "Who we are" },
            ].map((s) => (
              <Link key={s.label} href={s.href} className="group flex items-center gap-4 rounded-xl bg-white px-5 py-4 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(16,60,67,0.08)] sm:block sm:p-6 md:p-8">
                <p className="w-[88px] shrink-0 text-3xl font-bold text-mg-ink sm:w-auto sm:text-4xl md:text-5xl"><CountUp value={s.value} /></p>
                <div className="min-w-0">
                  <p className="text-sm leading-5 text-mg-muted sm:mt-2 md:text-base">{s.label}</p>
                  <p className="mt-1 text-sm font-semibold text-mg-teal transition-colors group-hover:text-mg-orange sm:mt-4">{s.cta} <span aria-hidden className="mg-arrow">→</span></p>
                </div>
              </Link>
            ))}
          </Wrap>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="py-20">
          <Wrap>
            <Eyebrow>Capabilities</Eyebrow>
            <H2>Commercial glazing <span className="text-mg-teal">services</span></H2>
            <div className="mg-swipe mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((c, i) => (
                <div key={c.title} data-reveal style={{ "--mg-delay": `${i * 150}ms` } as React.CSSProperties} className="group overflow-hidden rounded-xl border border-mg-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="border-t-2 border-mg-teal p-5">
                    <p className="text-[11px] font-semibold text-mg-orange">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-bold text-mg-ink">{c.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-mg-muted">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Materials */}
        <section id="materials" className="bg-mg-mist py-20">
          <Wrap>
            <Eyebrow>Materials</Eyebrow>
            <H2>Materials <span className="text-mg-teal">we work with</span></H2>
            <div className="mg-swipe mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {MATERIALS.map((m, i) => (
                <div key={m.title} data-reveal style={{ "--mg-delay": `${i * 100}ms` } as React.CSSProperties} className="group overflow-hidden rounded-xl border border-mg-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={m.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-mg-ink">{m.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-mg-muted">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Footprint */}
        <section id="footprint" className="py-20">
          <Wrap>
            <Eyebrow>Our footprint</Eyebrow>
            <H2>Based in Virginia <span className="text-mg-teal">building beyond</span></H2>
            <p className="mt-4 max-w-2xl text-mg-muted">
              Project experience across 15+ states, including current work.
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
