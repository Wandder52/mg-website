import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { CtaBand, Eyebrow, H2, NameTile, ToConfirm, Wrap, LogoTile } from "../components/site/ui";
import { BRAND_LOGOS, BRANDS, CONTRACTORS, KEY_CONTRACTORS, MORE_CONTRACTOR_LOGOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Customers | Mega Glass LLC",
  description: "General contractors and brands represented in the Mega Glass commercial project portfolio.",
};

export default function CustomersPage() {
  return (
    <>
      <Header />
      <main className="pt-[84px]">
        <section className="bg-mg-mist py-16 md:py-20">
          <Wrap>
            <Eyebrow>Company / Our customers</Eyebrow>
            <h1 className="mg-hang mt-3 text-4xl font-bold tracking-tight text-mg-ink md:text-6xl">
              Relationships <span className="text-mg-teal">built on expertise</span>
            </h1>
            <p className="mt-5 max-w-2xl text-mg-muted">
              General contractors and brands represented in our commercial project portfolio.
            </p>
          </Wrap>
        </section>

        <section id="contractors" className="py-20">
          <Wrap>
            <Eyebrow>General contractors</Eyebrow>
            <H2>Selected contractor <span className="text-mg-teal">relationships</span></H2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[...KEY_CONTRACTORS, ...MORE_CONTRACTOR_LOGOS].map((c) => (
                <LogoTile key={c.name} name={c.name} logo={c.logo} ratio={c.ratio} />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {CONTRACTORS.map((c) => (
                <NameTile key={c} name={c} className="min-h-[64px] text-xs font-medium" />
              ))}
            </div>
          </Wrap>
        </section>

        <section id="brands" className="bg-mg-mist py-20">
          <Wrap>
            <Eyebrow>Portfolio</Eyebrow>
            <H2>Brands represented in our work.</H2>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {BRAND_LOGOS.map((b) => (
                <LogoTile key={b.name} name={b.name} logo={b.logo} ratio={b.ratio} />
              ))}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {BRANDS.map((b) => (
                <NameTile key={b} name={b} className="min-h-[64px] text-xs font-medium" />
              ))}
            </div>
            <p className="mt-4 text-xs text-mg-muted">
              Brands are not necessarily direct contractual partners. Projects were delivered through general contractors.
            </p>
          </Wrap>
        </section>

        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
