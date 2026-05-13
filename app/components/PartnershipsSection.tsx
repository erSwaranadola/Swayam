"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const PARTNERS = [
  { src: "/partners/mpact.png", alt: "mpAct logo — youth-led mindfulness and impact" },
  { src: "/partners/human-life-foundation.png", alt: "Human Life Foundation — Aim For Service" },
  { src: "/partners/manav-seva-trust.png", alt: "Logo of Manav Seva Trust Rajasthan" },
  { src: "/partners/nai-bhor-sanstha.png", alt: "Nai Bhor Sanstha logo" },
  { src: "/partners/jsj-foundation.png", alt: "JSJ Foundation Logo" },
  {
    src: "/partners/pahal-foundation.png",
    alt: "PAHAL Foundation — empowering communities, transforming lives",
  },
  { src: "/partners/samarpan.png", alt: "Samarpan — service to humanity" },
  {
    src: "/partners/unstoppable-20.png",
    alt: "Unstoppable 20 Foundation logo",
  },
] as const;

function LogoCard({ partner }: { partner: (typeof PARTNERS)[number] }) {
  return (
    <div className="flex h-[9rem] w-[11.75rem] shrink-0 snap-start flex-col justify-center rounded-2xl border border-white/65 bg-white/90 px-5 shadow-[0_10px_40px_rgba(14,165,233,0.1)] ring-1 ring-sky-200/40 backdrop-blur-sm transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(14,165,233,0.14)] sm:h-[9.5rem] sm:w-[13rem]">
      <Image
        src={partner.src}
        alt={partner.alt}
        width={200}
        height={120}
        className="mx-auto max-h-[4.875rem] w-auto max-w-full object-contain"
        sizes="(max-width: 640px) 160px, 200px"
        priority={false}
      />
    </div>
  );
}

export function PartnershipsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [thumbWidthPct, setThumbWidthPct] = useState(100);
  const [thumbLeftPct, setThumbLeftPct] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const refreshThumb = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const scrollable = el.scrollWidth - el.clientWidth;

    if (scrollable <= 0) {
      setThumbWidthPct(100);
      setThumbLeftPct(0);
      setCanPrev(false);
      setCanNext(false);
      return;
    }

    const rawPct = (el.clientWidth / el.scrollWidth) * 100;
    const widthPct = Math.min(92, Math.max(14, Math.round(rawPct * 100) / 100));
    const maxLeft = Math.max(0, 100 - widthPct);
    const leftPct = Math.round((el.scrollLeft / scrollable) * maxLeft * 100) / 100;

    setThumbWidthPct(widthPct);
    setThumbLeftPct(leftPct);
    setCanPrev(el.scrollLeft > 2);
    setCanNext(el.scrollLeft < scrollable - 2);
  }, []);

  useEffect(() => {
    refreshThumb();
    const el = scrollerRef.current;
    if (!el) return undefined;
    const onScroll = () => refreshThumb();
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(refreshThumb);
    ro.observe(el);
    window.addEventListener("resize", refreshThumb);
    return () => {
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
      window.removeEventListener("resize", refreshThumb);
    };
  }, [refreshThumb]);

  const scrollAmount = () =>
    Math.min(scrollerRef.current?.clientWidth ?? 360, 420) * 0.85;

  const scrollByDir = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * scrollAmount(), behavior: "smooth" });
  };

  const jumpFromTrackPointer = useCallback(
    (clientX: number, trackEl: HTMLButtonElement) => {
      const el = scrollerRef.current;
      if (!el) return;
      const scrollable = el.scrollWidth - el.clientWidth;
      if (scrollable <= 0) return;
      const rect = trackEl.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      el.scrollTo({ left: t * scrollable, behavior: "smooth" });
    },
    [],
  );

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#dbeafe]/75 via-[#e0f2fe] to-[#cffafe]/90 pb-14 pt-[4.5rem] md:pb-16 md:pt-[5.25rem]"
    >
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.2]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-200/35 to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1080px] px-6 md:px-10 lg:px-12">
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-6%" }}
          transition={{ duration: 0.58 }}
          className="mx-auto max-w-lg text-center"
        >
          <h2
            id="partners-heading"
            className="font-[family-name:var(--font-display)] text-[clamp(1.48rem,3.35vw,1.95rem)] font-bold tracking-tight text-slate-900"
          >
            Recognised &amp; Supported By
          </h2>
          <p className="mt-3 text-[0.9375rem] text-slate-600 md:text-base">
            Our partners amplify our mission
          </p>
        </motion.header>

        <div className="mx-auto mt-11 md:mt-12">
          <div
            ref={scrollerRef}
            className="-mx-0.5 flex gap-6 overflow-x-auto scroll-smooth px-1 pb-1 [-webkit-overflow-scrolling:touch] [scroll-snap-type:x_mandatory] hide-scrollbar"
            role="region"
            aria-label="Partner logos — scroll sideways"
            tabIndex={0}
          >
            {PARTNERS.map((p) => (
              <LogoCard key={p.alt} partner={p} />
            ))}
          </div>

          <div className="mt-7 flex items-center gap-4 sm:gap-5 md:gap-6">
            <button
              type="button"
              aria-label="Scroll partners left"
              disabled={!canPrev}
              onClick={() => scrollByDir(-1)}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-sky-200/80 bg-white/90 text-sky-800 shadow-[0_4px_18px_rgba(14,165,233,0.12)] transition hover:border-sky-300 hover:bg-white disabled:pointer-events-none disabled:opacity-[0.22]"
            >
              <ChevronLeft className="size-[1.125rem]" strokeWidth={2.25} aria-hidden />
            </button>

            <div className="relative min-h-[6px] min-w-0 flex-1">
              <button
                type="button"
                aria-label="Scroll position — tap to jump"
                className="relative block h-[26px] w-full cursor-pointer rounded-full py-3 outline-none hover:opacity-[0.98] focus-visible:ring-2 focus-visible:ring-sky-500/40"
                onPointerDown={(e) => jumpFromTrackPointer(e.clientX, e.currentTarget)}
              >
                <span className="relative mx-auto flex h-[6px] max-w-2xl overflow-hidden rounded-full bg-sky-200/70">
                  <span
                    className="pointer-events-none absolute bottom-0 top-0 rounded-full bg-gradient-to-r from-sky-600 to-teal-600"
                    style={{
                      width: `${thumbWidthPct}%`,
                      left: `${thumbLeftPct}%`,
                    }}
                  />
                </span>
              </button>
            </div>

            <button
              type="button"
              aria-label="Scroll partners right"
              disabled={!canNext}
              onClick={() => scrollByDir(1)}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-sky-200/80 bg-white/90 text-sky-800 shadow-[0_4px_18px_rgba(14,165,233,0.12)] transition hover:border-sky-300 hover:bg-white disabled:pointer-events-none disabled:opacity-[0.22]"
            >
              <ChevronRight className="size-[1.125rem]" strokeWidth={2.25} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
