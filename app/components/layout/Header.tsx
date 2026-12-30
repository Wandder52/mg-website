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
  const linkColor = overlay ? "text-white hover:text-mg-orange" : "text-mg-ink hover:text-mg-orange";
  const subColor = overlay ? "text-white/80 hover:text-mg-orange" : "text-mg-muted hover:text-mg-orange";

  // Anchor links land each section right under the fixed header (84px bar + preview banner, if any).
  useEffect(() => {
    const banner = document.getElementById("mg-preview-banner");
    const set = () =>
      document.documentElement.style.setProperty("--mg-header", `${84 + (banner ? banner.offsetHeight : 0)}px`);
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 mg-noprint">
      {IS_PREVIEW && (
        <div id="mg-preview-banner" className="bg-amber-100 px-4 py-1 text-center text-[11px] text-amber-900">
          Preview for internal review. Not published. Items marked &ldquo;to confirm&rdquo; and
          &ldquo;photo pending&rdquo; need approval before launch.
        </div>
      )}
      <div className={`transition-[background-color,border-color,box-shadow] duration-500 ease-out ${overlay ? "border-b border-transparent bg-transparent" : "border-b border-mg-line bg-white/95 shadow-[0_1px_12px_rgba(16,60,67,0.06)] backdrop-blur"}`}>
        <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-500 ease-out sm:px-6 lg:px-8 ${overlay ? "h-[108px]" : "h-[84px]"}`}>
          <Link href="/" className="flex items-center" aria-label="Mega Glass home">
            <span className={`relative block transition-all duration-500 ${overlay ? "h-16" : "h-12"}`} style={{ aspectRatio: "640 / 315" }}>
              <Image
                src={SITE.logoHero}
                alt=""
                width={640}
                height={315}
                priority
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${overlay ? "opacity-100" : "opacity-0"}`}
              />
              <Image
                src={SITE.logo}
                alt="Mega Glass"
                width={640}
                height={315}
                priority
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${overlay ? "opacity-0" : "opacity-100"}`}
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((g) => (
              <div key={g.label} className="group relative">
                <Link
                  href={g.href}
                  className={`flex items-center gap-1.5 px-3.5 py-7 text-[15px] font-semibold tracking-tight transition-colors duration-500 ${linkColor}`}
                >
                  {g.label}
                  {g.items.length > 0 && <ChevronDown className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:rotate-180" />}
                </Link>
                {g.items.length > 0 && (
                <div className="invisible absolute left-0 top-full w-60 translate-y-1.5 overflow-hidden rounded-xl border border-mg-line bg-white py-2 opacity-0 shadow-lg transition-[opacity,transform,visibility] duration-200 ease-out group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {g.items.map((it) => (
                    <Link
                      key={it.label}
                      href={it.href}
                      className="block border-l-2 border-transparent px-4 py-2.5 text-sm text-mg-ink transition hover:border-mg-orange hover:bg-mg-mist hover:text-mg-orange"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
                )}
              </div>
            ))}
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 text-[15px] transition-colors duration-500 ${subColor}`}
            >
              LinkedIn
            </a>
            <a href={SITE.phoneHref} className={`px-3 text-[15px] transition-colors duration-500 ${subColor}`}>
              {SITE.phone}
            </a>
            <Link
              href="/contact"
              className="ml-3 rounded-lg bg-mg-orange px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-mg-orange-dark"
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            className={`-mr-2 flex h-11 w-11 items-center justify-center lg:hidden ${overlay ? "text-white" : "text-mg-ink"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="h-[calc(100vh-84px)] overflow-y-auto overscroll-contain border-b border-mg-line bg-white px-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] lg:hidden [@supports(height:100dvh)]:h-[calc(100dvh-84px)]">
          {NAV.map((g) => (
            <div key={g.label} className="border-b border-mg-line">
              {g.items.length === 0 ? (
                <Link
                  href={g.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-medium text-mg-ink"
                >
                  {g.label}
                </Link>
              ) : (
              <>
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
                      className="block py-3 pl-3 text-[15px] text-mg-muted hover:text-mg-orange"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              )}
              </>
              )}
            </div>
          ))}
          <div className="flex flex-col gap-1 pt-4">
            <a href={SITE.phoneHref} className="block py-3 text-mg-ink">{SITE.phone}</a>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="block py-3 text-mg-ink">
              LinkedIn
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-lg bg-mg-orange px-5 py-3.5 text-center font-semibold text-white"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
