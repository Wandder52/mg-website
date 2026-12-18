import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { ButtonLink, CtaBand, Eyebrow, H2, NameTile, ToConfirm, Wrap, LogoTile } from "../components/site/ui";
import { KEY_CONTRACTORS, PROCESS, TEAM, VALUES } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Mega Glass LLC",
  description:
    "Mega Glass LLC is a commercial glazing contractor based in Vienna, Virginia, supporting general contractors with glass and aluminum systems, technical coordination and installation.",
};

const JOURNEY = [
  { step: "01 · Foundations", title: "International expertise", text: "Experience in glazing, manufacturing and business leadership." },
  { step: "02 · April 2022", title: "U.S. operations begin", text: "Based in Vienna, Virginia." },
  { step: "03 · Portfolio", title: "150+ projects", text: "Commercial project references across multiple markets." },
  { step: "04 · Looking ahead", title: "Growing capabilities", text: "Developing the team and pursuing increasingly complex work." },
];

const ENGINEERING = [
  {
    src: "/images/work/pinnacle-towers-1.jpg",
    alt: "Pinnacle Towers curtain wall",
    caption: "Aluminum curtain wall elevations",
    project: "Pinnacle Towers",
  },
  {
    src: "/images/work/gdit-innovation-1.jpg",
    alt: "GDIT Innovation Center interior glass",
    caption: "Frameless CRL doors and interior glass",
    project: "GDIT Innovation Center",
  },
  {
    src: "/images/work/kw-tysons-1.jpg",
    alt: "Keller Williams Tysons office fronts",
    caption: "Sliding doors and office fronts",
    project: "Keller Williams Tysons",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-[84px]">
        <section className="bg-mg-mist py-16 md:py-20">
          <Wrap className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow>Company / About us</Eyebrow>
              <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-mg-ink md:text-6xl">
                International expertise <br /><span className="text-mg-teal">American experience</span>
              </h1>
              <p className="mt-6 max-w-xl leading-7 text-mg-muted">
                Mega Glass LLC is a commercial glazing contractor based in Vienna, Virginia. We support general contractors
                with glass and aluminum systems, technical coordination and installation.
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/work/hero-pinnacle.jpg"
                alt="Pinnacle Towers, McLean, VA"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Wrap>
        </section>

        <section className="py-20">
          <Wrap>
            <Eyebrow>Who we are</Eyebrow>
            <H2>Commercial glazing, <span className="text-mg-teal">from design to installation</span></H2>
            <p className="mt-6 max-w-3xl leading-7 text-mg-muted">
              <strong className="text-mg-ink">Bonded commercial glazing contractor.</strong> Mega Glass brings together
              international glazing experience and U.S. commercial project delivery. Based in Vienna, Virginia, we support
              general contractors with architectural glass and aluminum systems, technical documentation, material supply
              and installation.
            </p>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                { v: "20+", l: "Years of industry expertise" },
                { v: "150+", l: "Completed projects" },
                { v: "2022", l: "U.S. operations established" },
              ].map((s) => (
                <div key={s.l} className="border-t-2 border-mg-teal pt-5">
                  <p className="text-5xl font-bold text-mg-teal">{s.v}</p>
                  <p className="mt-2 text-sm text-mg-muted">{s.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-mg-muted">Experience refers to the team, not company age.</p>
          </Wrap>
        </section>

        <section id="story" className="bg-mg-mist py-20">
          <Wrap className="grid gap-12 md:grid-cols-2">
            <div>
              <Eyebrow>Our story</Eyebrow>
              <H2>Building a <span className="text-mg-teal">stronger company</span></H2>
              <p className="mt-5 leading-7 text-mg-muted">
                Beginning U.S. operations in April 2022, Mega Glass combines the experience of its specialists with a
                growing portfolio of commercial projects. Our ambition is to develop long-term relationships with general
                contractors and take on increasingly complex work.
              </p>
            </div>
            <div>
              <Eyebrow>Our approach</Eyebrow>
              <H2>One <span className="text-mg-teal">coordinated team</span></H2>
              <p className="mt-5 leading-7 text-mg-muted">
                Estimating, engineering, project management and field operations work together to clarify scope and
                support project delivery.
              </p>
            </div>
          </Wrap>
          <Wrap className="mt-16">
            <Eyebrow>Our journey</Eyebrow>
            <H2>Built on experience <br /><span className="text-mg-teal">Growing with purpose</span></H2>
            <div className="mt-10 grid gap-6 md:grid-cols-4">
              {JOURNEY.map((j) => (
                <div key={j.step} className="border-t-2 border-mg-teal bg-white p-5">
                  <p className="text-xs uppercase tracking-wider text-mg-muted">{j.step}</p>
                  <p className="mt-2 font-bold text-mg-ink">{j.title}</p>
                  <p className="mt-2 text-sm text-mg-muted">{j.text}</p>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        <section className="py-20">
          <Wrap>
            <Eyebrow>Our customers</Eyebrow>
            <H2>Long-term <span className="text-mg-teal">relationships</span></H2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {KEY_CONTRACTORS.map((c) => (
                <LogoTile key={c.name} name={c.name} logo={c.logo} ratio={c.ratio} />
              ))}
            </div>
          </Wrap>
        </section>

        <section id="team" className="bg-mg-mist py-20">
          <Wrap>
            <Eyebrow>Our people</Eyebrow>
            <H2>Leadership & <span className="text-mg-teal">core team</span></H2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TEAM.map((t) => (
                <div key={t.name} className="bg-white">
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

        <section id="values" className="py-20">
          <Wrap>
            <Eyebrow>Our values</Eyebrow>
            <H2>What drives <span className="text-mg-teal">our work</span></H2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((v) => (
                <div key={v.title} className="border-t-2 border-mg-teal pt-5">
                  <p className="font-bold text-mg-ink">{v.title}</p>
                  <p className="mt-2 text-sm text-mg-muted">{v.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16">
              <Eyebrow>How we work</Eyebrow>
              <H2>
                From technical review to closeout.
                <ToConfirm />
              </H2>
              <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {PROCESS.map((s, i) => (
                  <li key={s.title} className="bg-mg-mist p-5">
                    <p className="text-xs text-mg-muted">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-2 font-bold text-mg-ink">{s.title}</p>
                    <p className="mt-2 text-sm text-mg-muted">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Wrap>
        </section>

        <section id="safety" className="bg-mg-mist py-20">
          <Wrap>
            <Eyebrow>Safety & quality</Eyebrow>
            <H2>
              Safety & quality
              <ToConfirm />
            </H2>
            <p className="mt-4 max-w-2xl text-mg-muted">
              Site planning, PPE, technical coordination and quality checks.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                { t: "Site readiness", d: "Coordinate access, work areas and installation requirements." },
                { t: "Field safety", d: "Plan PPE and safe material handling." },
                { t: "Quality checks", d: "Review system details and installation quality." },
              ].map((x) => (
                <div key={x.t} className="bg-white p-6">
                  <p className="font-bold text-mg-ink">{x.t}</p>
                  <p className="mt-2 text-sm text-mg-muted">{x.d}</p>
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        <section id="engineering" className="py-20">
          <Wrap>
            <Eyebrow>Design & engineering</Eyebrow>
            <H2>Engineering that <span className="text-mg-teal">supports the field</span></H2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              <div>
                <p className="font-bold text-mg-ink">Shop drawings & submittals</p>
                <p className="mt-2 text-sm text-mg-muted">Technical documentation for project coordination.</p>
              </div>
              <div>
                <p className="font-bold text-mg-ink">System knowledge</p>
                <p className="mt-2 text-sm text-mg-muted">
                  Commercial aluminum and glazing systems, including team experience with European systems. Licensed
                  engineering partners provide structural calculations and PE stamps where applicable.
                </p>
              </div>
              <div>
                <p className="font-bold text-mg-ink">Field coordination</p>
                <p className="mt-2 text-sm text-mg-muted">
                  Engineering and field teams coordinate project details. Licensed engineering partners review delegated
                  design and provide PE stamps where applicable.
                </p>
              </div>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {ENGINEERING.map((e) => (
                <figure key={e.src}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-mg-mist">
                    <Image src={e.src} alt={e.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3">
                    <p className="text-sm font-semibold text-mg-ink">{e.caption}</p>
                    <p className="text-xs text-mg-muted">{e.project}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-12">
              <ButtonLink href="/company-profile" variant="outline">Company profile →</ButtonLink>
            </div>
          </Wrap>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
