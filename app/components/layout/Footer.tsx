import Link from "next/link";
import Image from "next/image";
import { NAV, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-mg-deep text-white/80 mg-noprint">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Image src={SITE.logoWhite} alt="Mega Glass" width={640} height={315} className="h-14 w-auto" />
        <p className="mt-5 text-lg font-semibold text-white">{SITE.name}</p>
        <p className="mt-2 text-sm">
          {SITE.tagline} · {SITE.city} ·{" "}
          <a href={SITE.phoneHref} className="inline-block py-2 hover:text-white md:py-0">
            {SITE.phone}
          </a>
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-5">
          {NAV.map((g) => (
            <div key={g.label}>
              <Link href={g.href} className="inline-block py-2 text-sm font-semibold text-white hover:text-mg-orange md:py-0">{g.label}</Link>
              <ul className="mt-1 text-[13px] md:mt-3 md:space-y-2">
                {g.items.map((it) => (
                  <li key={it.label}>
                    <Link href={it.href} className="inline-block py-2 hover:text-white md:py-0">
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-semibold text-white">Contact</p>
            <ul className="mt-1 text-[13px] md:mt-3 md:space-y-2">
              <li>
                <Link href="/contact" className="inline-block py-2 hover:text-white md:py-0">
                  Contact / Work with us
                </Link>
              </li>
              <li>{SITE.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="inline-block py-2 hover:text-white md:py-0">Privacy Policy</Link>
            <Link href="/sms-terms" className="inline-block py-2 hover:text-white md:py-0">SMS Terms</Link>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block py-2 hover:text-white md:py-0">
              Mega Glass on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
