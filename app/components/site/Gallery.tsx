"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

type Photo = { src: string; alt: string };

/** Wraps a project photo so a click opens it full screen in <GalleryLightbox>. */
export function GalleryOpen({ index, label, children, className }: { index: number; label: string; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-label={`Open photo: ${label}`}
      onClick={() => window.dispatchEvent(new CustomEvent("mg-gallery-open", { detail: index }))}
      className={`group/g block h-full w-full cursor-zoom-in text-left ${className ?? ""}`}
    >
      {children}
      <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-mg-ink opacity-0 shadow transition-opacity duration-300 group-hover/g:opacity-100">
        <Expand className="h-4 w-4" />
      </span>
    </button>
  );
}

/** Full-screen photo viewer: arrows, keyboard (← → Esc) and swipe on phones. */
export function GalleryLightbox({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const go = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);
  const close = useCallback(() => setIndex(null), []);

  useEffect(() => {
    const open = (e: Event) => setIndex((e as CustomEvent<number>).detail);
    window.addEventListener("mg-gallery-open", open);
    return () => window.removeEventListener("mg-gallery-open", open);
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, go]);

  if (index === null) return null;
  const ph = photos[index];
  const many = photos.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project photos"
      className="mg-lightbox fixed inset-0 z-[100] flex flex-col bg-[#071c20]/95 backdrop-blur-sm"
      onClick={close}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-sm text-white/80 sm:px-6" onClick={(e) => e.stopPropagation()}>
        <span className="tabular-nums">
          {index + 1} / {photos.length}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          aria-label="Close"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex-1">
        <div key={ph.src} className="mg-fade-in absolute inset-x-2 inset-y-0 sm:inset-x-20">
          <Image src={ph.src} alt={ph.alt} fill sizes="100vw" className="object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
        {many && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-mg-orange sm:flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-mg-orange sm:flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <p className="px-4 py-4 text-center text-sm text-white/75 sm:px-6" onClick={(e) => e.stopPropagation()}>
        {ph.alt}
        {many && <span className="ml-2 text-white/45 sm:hidden">· swipe for more</span>}
      </p>
    </div>
  );
}
