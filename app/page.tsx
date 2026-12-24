import Image from "next/image";
import Link from "next/link";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { ButtonLink, CtaBand, Eyebrow, H2, Wrap } from "./components/site/ui";
import { ProjectsGrid } from "./components/site/ProjectsGrid";
import { FOOTPRINT_STATES, MARKETS, PROJECTS, STATE_NAMES } from "@/lib/projects";
import { CAPABILITIES, FOUNDER, KEY_CONTRACTORS, MATERIALS, MORE_CONTRACTOR_LOGOS, STATS } from "@/lib/site";
import { LogoCarousel } from "./components/site/LogoCarousel";

const HOME_PROJECTS = ["dfw-hyatt", "academy-sports", "tesla", "university-of-florida", "gdit-innovation-center", "keller-williams-tysons"]
  .map((s) => PROJECTS.find((p) => p.slug === s)!)
  .filter(Boolean);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative min-h-[680px] overflow-hidden bg-mg-deep text-white md:min-h-[820px]">
          <Image
            src="/images/work/dfw-hyatt-1.jpg"
            alt="Grand Hyatt DFW, Dallas, TX"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2d33]/95 via-[#103c43]/75 to-[#008f95]/20" />
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#0b2d33]/80 to-transparent" />
          <Wrap className="relative flex min-h-[680px] flex-col justify-center pb-20 pt-40 md:min-h-[820px]">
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
              Grand Hyatt DFW · Dallas, TX
            </p>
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

        {/* Who we are */}
        <section id="who-we-are" className="bg-mg-mist py-20">
          <Wrap className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <Eyebrow>Who we are</Eyebrow>
              <H2>
                Manufacturing discipline
                <br />
                <span className="text-mg-teal">Built for U.S. general contractors</span>
              </H2>
              <div className="mt-6 max-w-xl space-y-4 leading-7 text-mg-muted">
                <p>
                  Mega Glass was founded by Ilia Lukoianov, who spent more than 20 years running manufacturing
                  businesses before building a commercial glazing company in the U.S. Our team has delivered glass and
                  facade work in several countries and knows both European and U.S. systems.
                </p>
                <p>
                  Since 2022 we have completed 150+ glass and aluminum packages for general contractors in 14 states
                  and Washington, DC: hotels, retail chains, auto dealerships, banks, fitness clubs and offices.
                </p>
                <p>
                  We run every job the way a plant runs a production line: scope checked before the contract is signed,
                  drawings approved on time, material ordered once, crews on site when the site is ready.
                </p>
              </div>
              <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-xl bg-white p-5">
                    <p className="text-3xl font-bold text-mg-ink md:text-4xl">{s.value}</p>
                    <p className="mt-2 text-xs leading-5 text-mg-muted">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-mg-line bg-white">
              <Image
                src={FOUNDER.photo}
                alt={FOUNDER.name}
                width={800}
                height={800}
                className="aspect-square w-full object-cover object-top"
              />
              <div className="p-6">
                <p className="text-lg font-bold text-mg-ink">{FOUNDER.name}</p>
                <p className="mt-1 text-sm text-mg-teal">{FOUNDER.role}</p>
                <p className="mt-3 text-sm leading-6 text-mg-muted">{FOUNDER.text}</p>
              </div>
            </div>
          </Wrap>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="py-20">
          <Wrap>
            <Eyebrow>Capabilities</Eyebrow>
            <H2>Commercial glazing <span className="text-mg-teal">services</span></H2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((c, i) => (
                <div key={c.title} className="group overflow-hidden rounded-xl border border-mg-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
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
        <section id="materials" className="pb-20">
          <Wrap>
            <Eyebrow>Materials</Eyebrow>
            <H2>Materials <span className="text-mg-teal">we work with</span></H2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {MATERIALS.map((m) => (
                <div key={m.title} className="group overflow-hidden rounded-xl border border-mg-line bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={m.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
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
                  className="flex min-h-[72px] items-center justify-center rounded-xl bg-mg-teal px-3 text-center text-sm font-semibold text-white transition hover:bg-mg-orange"
                >
                  {m}
                </Link>
              ))}
            </div>
          </Wrap>
        </section>

        {/* Footprint */}
        <section id="footprint" className="bg-mg-mist pb-20 pt-4">
          <Wrap>
            <Eyebrow>Our footprint</Eyebrow>
            <H2>Based in Virginia <span className="text-mg-teal">Building beyond</span></H2>
            <p className="mt-4 max-w-2xl text-mg-muted">
              Project experience across 14 states and Washington, DC, including current work.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {FOOTPRINT_STATES.map((s) => (
                <li key={s} className="rounded-lg border border-mg-line bg-white px-4 py-2.5 text-sm font-semibold text-mg-ink">
                  {STATE_NAMES[s]}
                </li>
              ))}
            </ul>
          </Wrap>
        </section>

        <CtaBand id="contact" />
      </main>
      <Footer />
    </>
  );
}
