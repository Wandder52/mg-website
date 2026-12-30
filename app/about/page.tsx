import Image from "next/image";
import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { CtaBand, Eyebrow, H2, Wrap } from "../components/site/ui";
import { CountUp } from "../components/site/CountUp";
import { FOUNDER, STATS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Who we are | Mega Glass LLC",
  description: "Mega Glass is a commercial glazing subcontractor in Vienna, VA, founded by Ilia Lukoianov. 150+ projects in 15+ states since 2022.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Who we are */}
        <section id="who-we-are" className="bg-mg-mist pb-20 pt-40 md:pt-44">
          <Wrap className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <Eyebrow>Who we are</Eyebrow>
              <H2>
                Manufacturing discipline
                <br />
                <span className="text-mg-teal">on every job, from bid to closeout</span>
              </H2>
              <div className="mt-6 max-w-xl space-y-4 leading-7 text-mg-muted">
                <p>
                  Mega Glass was founded by Ilia Lukoianov, who spent more than 20 years running manufacturing
                  businesses before building a commercial glazing company in the U.S. Our team has delivered glass and
                  facade work in several countries and knows both European and U.S. systems.
                </p>
                <p>
                  Since 2022 we have completed 150+ glass and aluminum packages for general contractors in 15+ states: hotels, retail chains, auto dealerships, banks, fitness clubs and offices.
                </p>
                <p>
                  We run every job the way a plant runs a production line: scope checked before the contract is signed,
                  drawings approved on time, material ordered once, crews on site when the site is ready.
                </p>
              </div>
              <div className="mt-8 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
                {STATS.map((s) => (
                  <div key={s.label} className="rounded-xl bg-white p-3 sm:p-5">
                    <p className="text-2xl font-bold text-mg-ink sm:text-3xl md:text-4xl"><CountUp value={s.value} /></p>
                    <p className="mt-1.5 text-xs leading-4 text-mg-muted sm:mt-2 sm:text-sm sm:leading-5">{s.label}</p>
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
                <p className="text-2xl font-bold text-mg-ink md:text-[28px]">{FOUNDER.name}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-mg-teal">{FOUNDER.role}</p>
                <p className="mt-3 text-sm leading-6 text-mg-muted">{FOUNDER.text}</p>
              </div>
            </div>
          </Wrap>
        </section>

        <CtaBand id="contact" />
      </main>
      <Footer />
    </>
  );
}
