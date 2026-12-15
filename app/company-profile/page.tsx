import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Eyebrow, ToConfirm, Wrap } from "../components/site/ui";
import { PrintButton } from "../components/site/PrintButton";
import { SERVICES, SITE, SYSTEMS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Company Profile | Mega Glass LLC",
  description: "Mega Glass capability statement: commercial glazing subcontractor based in Vienna, Virginia.",
};

export default function CompanyProfilePage() {
  return (
    <>
      <Header />
      <main className="bg-mg-mist pt-[84px] print:bg-white print:pt-0">
        <section className="py-14 md:py-20 print:py-0">
          <Wrap className="max-w-4xl">
            <div className="bg-white p-8 shadow-sm md:p-12 print:p-0 print:shadow-none">
              <Eyebrow>
                Capability statement
                <ToConfirm note="draft" />
              </Eyebrow>
              <h1 className="mt-3 text-3xl font-bold text-mg-ink md:text-4xl">{SITE.name}</h1>
              <p className="mt-2 text-mg-muted">
                Commercial glazing subcontractor · {SITE.address} · {SITE.phone} · megaglassdc.com
              </p>

              <div className="mt-10 grid gap-10 md:grid-cols-2">
                <div>
                  <p className="font-bold text-mg-ink">Core capabilities</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-mg-muted">
                    {SERVICES.map((s) => (
                      <li key={s}>· {s}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-mg-muted">Systems: {SYSTEMS.join(", ")}.</p>
                </div>
                <div>
                  <p className="font-bold text-mg-ink">Service area</p>
                  <p className="mt-3 text-sm text-mg-muted">
                    Core market: Virginia, Maryland and Washington, DC. Project footprint includes 13 states and
                    Washington, DC.
                  </p>
                </div>
                <div>
                  <p className="font-bold text-mg-ink">Selected projects</p>
                  <p className="mt-3 text-sm text-mg-muted">
                    DFW Hyatt · Academy Sports + Outdoors · Loews Nashville · Club Studio · Tesla · Pinnacle Towers · GDIT
                    Innovation Center
                  </p>
                </div>
                <div>
                  <p className="font-bold text-mg-ink">Company qualifications</p>
                  <p className="mt-3 text-sm text-mg-muted">Bonded. Qualification documentation available for review.</p>
                </div>
                <div>
                  <p className="font-bold text-mg-ink">Company data</p>
                  <ul className="mt-3 space-y-1.5 text-sm text-mg-muted">
                    <li>· U.S. operations since April 2022</li>
                    <li>· 150+ completed projects</li>
                    <li>· 20+ years of team experience in commercial glazing</li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold text-mg-ink">Contact</p>
                  <p className="mt-3 text-sm text-mg-muted">
                    {SITE.phone}
                    <br />
                    {SITE.address}
                  </p>
                </div>
              </div>

              <div className="mt-10 mg-noprint">
                <PrintButton />
              </div>
            </div>
          </Wrap>
        </section>
      </main>
      <Footer />
    </>
  );
}
