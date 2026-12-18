import type { Metadata } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { ButtonLink, Wrap } from "../components/site/ui";
import { ContactForm } from "../components/contact/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Mega Glass LLC",
  description: "Contact Mega Glass LLC, commercial glazing contractor in Vienna, Virginia. (703) 445-4005.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-[84px]">
        <section className="py-16 md:py-24">
          <Wrap className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h1 className="mg-hang text-4xl font-bold tracking-tight text-mg-ink md:text-6xl">Contact <span className="text-mg-teal">us</span></h1>
              <p className="mt-6 max-w-md leading-7 text-mg-muted">
                Prequalifying Mega Glass, checking references or have a question about a project?
              </p>
              <a href={SITE.phoneHref} className="mt-8 block text-2xl font-bold text-mg-ink hover:text-mg-orange">
                {SITE.phone}
              </a>
              <p className="mt-2 text-mg-muted">{SITE.address}</p>
              <div className="mt-8">
                <ButtonLink href="/company-profile">Company profile</ButtonLink>
              </div>
            </div>
            <div id="contact">
              <ContactForm />
            </div>
          </Wrap>
        </section>
      </main>
      <Footer />
    </>
  );
}
