"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV, SITE } from "@/lib/site";
import { IS_PREVIEW } from "@/lib/preview";

export function Header() {
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const isHome = usePathname() === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // On the homepage the header sits transparent over the hero photo until the page scrolls.
  const overlay = isHome && !scrolled && !open;
  const linkColor = overlay ? "text-white hover:text-white/75" : "text-mg-ink hover:text-mg-teal";
  const subColor = overlay ? "text-white/80 hover:text-white" : "text-mg-muted hover:text-mg-teal";

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 mg-noprint">
      {IS_PREVIEW && (
        <div className="bg-amber-100 px-4 py-1 text-center text-[11px] text-amber-900">
          Preview for internal review. Not published. Items marked &ldquo;to confirm&rdquo; and
          &ldquo;photo pending&rdquo; need approval before launch.
        </div>
      )}
      <div className={`transition-colors duration-300 ${overlay ? "border-b border-transparent bg-transparent" : "border-b border-mg-line bg-white/95 backdrop-blur"}`}>
        <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center" aria-label="Mega Glass home">
            <Image src={SITE.logo} alt="Mega Glass" width={128} height={60} priority className={`h-12 w-auto transition ${overlay ? "brightness-0 invert" : ""}`} />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((g) => (
              <div key={g.label} className="group relative">
                <Link
                  href={g.href}
                  className={`flex items-center gap-1 px-3 py-7 text-sm font-medium ${linkColor}`}
                >
                  {g.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-60" />
                </Link>
                <div className="invisible absolute left-0 top-full w-60 border border-mg-line bg-white py-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {g.items.map((it) => (
                    <Link
                      key={it.label}
                      href={it.href}
                      className="block px-4 py-2 text-sm text-mg-ink hover:bg-mg-mist hover:text-mg-teal"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 text-sm ${subColor}`}
            >
              LinkedIn
            </a>
            <a href={SITE.phoneHref} className={`px-3 text-sm ${subColor}`}>
              {SITE.phone}
            </a>
            <Link
              href="/contact"
              className="ml-2 bg-mg-orange px-5 py-2.5 text-sm font-semibold text-white hover:bg-mg-orange-dark"
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            className={`p-2 lg:hidden ${overlay ? "text-white" : "text-mg-ink"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="h-[calc(100vh-84px)] overflow-y-auto border-b border-mg-line bg-white px-4 pb-10 lg:hidden">
          {NAV.map((g) => (
            <div key={g.label} className="border-b border-mg-line">
              <button
                type="button"
                className="flex w-full items-center justify-between py-4 text-left font-medium text-mg-ink"
                onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                aria-expanded={openGroup === g.label}
              >
                {g.label}
                <ChevronDown className={`h-4 w-4 transition ${openGroup === g.label ? "rotate-180" : ""}`} />
              </button>
              {openGroup === g.label && (
                <div className="pb-3">
                  {g.items.map((it) => (
                    <Link
                      key={it.label}
                      href={it.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 pl-3 text-sm text-mg-muted"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="flex flex-col gap-3 pt-6">
            <a href={SITE.phoneHref} className="text-mg-ink">{SITE.phone}</a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="text-mg-ink">
              LinkedIn
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-mg-orange px-5 py-3 text-center font-semibold text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
