"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export type HeroSlide = { src: string; alt: string; name: string; place: string; href: string; pos?: string };

const STEP_MS = 6000;
const FADE_MS = 1100;

/**
 * Background slider for the hero: crossfade between project photos with a slow 3% zoom.
 * Text and buttons stay still above it. Stops by the pause button or prefers-reduced-motion.
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  const stopped = paused || reduced;

  useEffect(() => {
    if (stopped) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), STEP_MS);
    return () => clearTimeout(t);
  }, [index, stopped, slides.length]);

  const current = slides[index];

  return (
    <>
      <div className="absolute inset-0" aria-hidden>
        {slides.map((s, i) => {
          const active = i === index;
          return (
            <div
              key={s.src}
              className="absolute inset-0"
              style={{ opacity: active ? 1 : 0, transition: `opacity ${FADE_MS}ms ease-in-out`, zIndex: active ? 1 : 0 }}
            >
              <Image
                src={s.src}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
                style={{
                  objectPosition: s.pos,
                  transform: active && !reduced ? "scale(1.03)" : "scale(1)",
                  transition: active ? `transform ${STEP_MS + FADE_MS}ms linear` : `transform 0ms linear ${FADE_MS}ms`,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Project name and slider controls, bottom of the hero */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-4 px-4 pb-6 sm:px-6 lg:px-8">
          <Link
            key={current.href}
            href={current.href}
            className="mg-fade-in group flex min-w-0 items-center gap-2 whitespace-nowrap text-xs text-white/75 transition-colors hover:text-white"
          >
            <span className="truncate font-semibold text-white">{current.name}</span>
            <span aria-hidden className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">{current.place}</span>
            <span aria-hidden className="mg-arrow text-mg-orange">→</span>
          </Link>

          <div className="flex shrink-0 items-center gap-3">
            <div className="flex gap-1.5" role="tablist" aria-label="Featured projects">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={s.name}
                  onClick={() => setIndex(i)}
                  className="relative h-[3px] w-6 overflow-hidden rounded-full bg-white/30 sm:w-10"
                >
                  <span
                    key={`${i}-${index}`}
                    className={i < index ? "absolute inset-0 bg-white/80" : i === index ? "mg-hero-progress absolute inset-0 bg-mg-orange" : "hidden"}
                    style={i === index ? { animationDuration: `${STEP_MS}ms`, animationPlayState: stopped ? "paused" : "running" } : undefined}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-white/40 text-white/85 transition hover:border-white hover:text-white"
            >
              {stopped ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
