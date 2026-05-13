"use client";

import { motion } from "framer-motion";
import { useEffect, useId, useState } from "react";

type Region = {
  id: string;
  name: string;
  places: string[];
  x: number;
  y: number;
};

const regions: Region[] = [
  {
    id: "south-asia",
    name: "South Asia",
    places: ["India", "Bangladesh", "Pakistan"],
    x: 69,
    y: 44,
  },
  {
    id: "southeast-asia",
    name: "Southeast Asia",
    places: ["Philippines", "Malaysia"],
    x: 80,
    y: 46,
  },
  {
    id: "middle-east",
    name: "Middle East",
    places: ["UAE"],
    x: 60,
    y: 41,
  },
  {
    id: "central-asia",
    name: "Central Asia",
    places: ["Mongolia", "Kazakhstan"],
    x: 66,
    y: 37,
  },
  {
    id: "africa",
    name: "Africa",
    places: ["Benin", "Nigeria", "The Gambia", "Zambia", "South Africa"],
    x: 53,
    y: 54,
  },
  {
    id: "europe",
    name: "Europe",
    places: ["Italy", "Serbia", "UK", "Sweden", "Poland", "Russia"],
    x: 48,
    y: 33,
  },
  {
    id: "north-america",
    name: "North America",
    places: ["USA"],
    x: 22,
    y: 36,
  },
];

function RegionMarker({
  region,
  index,
  activeId,
  onHover,
  onTogglePin,
}: {
  region: Region;
  index: number;
  activeId: string | null;
  onHover: (id: string) => void;
  onTogglePin: (id: string) => void;
}) {
  const panelId = useId();
  const open = activeId === region.id;
  /** Active marker floats above siblings; idle order favors lower map rows (larger %) so nearer dots visually win */
  const stackZ =
    activeId === region.id ? 60 : activeId !== null ? 6 : Math.round(10 + region.y * 10);

  return (
    <div
      role="presentation"
      data-footprint-marker
      className={`absolute flex -translate-x-1/2 -translate-y-full flex-col items-center pb-1 ${open ? "gap-2" : "gap-0"}`}
      style={{ left: `${region.x}%`, top: `${region.y}%`, zIndex: stackZ }}
      onMouseEnter={() => onHover(region.id)}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        id={panelId}
        role="tooltip"
        className={
          open
            ? "w-[min(15.5rem,calc(100vw-3rem))] rounded-2xl border border-white/55 bg-white/45 px-4 py-3 shadow-[0_24px_80px_rgba(14,165,233,0.18),inset_0_1px_0_rgba(255,255,255,0.78)] backdrop-blur-xl"
            : "hidden"
        }
      >
        <p className="font-[family-name:var(--font-display)] text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-sky-700">
          {region.name}
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Places">
          {region.places.map((place) => (
            <li
              key={place}
              className="rounded-full border border-sky-200/85 bg-white/55 px-2.5 py-1 text-xs font-medium text-slate-800 shadow-[0_1px_8px_rgba(15,118,178,0.06)] backdrop-blur-sm"
            >
              {place}
            </li>
          ))}
        </ul>
      </div>

      <motion.button
        type="button"
        aria-expanded={open}
        aria-describedby={open ? panelId : undefined}
        aria-label={`${region.name}: ${region.places.join(", ")}. Hover or tap to show list.`}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.12 + index * 0.05, type: "spring", stiffness: 280, damping: 22 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => onTogglePin(region.id)}
        className="relative flex items-center justify-center outline-none ring-sky-400/80 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white/70"
      >
        <span className="relative flex h-4 w-4 md:h-5 md:w-5">
          <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/35" />
          <span className="relative inline-flex h-full w-full rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 shadow-[0_0_20px_rgba(56,189,248,0.7)] ring-2 ring-white/90" />
        </span>
      </motion.button>
    </div>
  );
}

export function GlobalFootprint() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  /** Hover wins while pointer is over a marker; pinned keeps a panel open on touch after tap */
  const activeId = hoveredId !== null ? hoveredId : pinnedId;

  useEffect(() => {
    if (!pinnedId) return;

    const closeIfOutside = (e: MouseEvent | PointerEvent | TouchEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest?.("[data-footprint-marker]")) return;
      setPinnedId(null);
    };

    document.addEventListener("pointerdown", closeIfOutside, true);
    return () => document.removeEventListener("pointerdown", closeIfOutside, true);
  }, [pinnedId]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#ccfbf1]/70 via-[#e0f2fe] to-[#dbeafe]/90 py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.35),transparent_65%)]" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Global footprint
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(2rem,5vw,3.25rem)] font-extrabold text-slate-900">
            One movement.{" "}
            <span className="bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent">
              Many hemispheres.
            </span>
          </h2>
          <p className="mt-6 text-lg text-slate-600 md:text-xl">
            Glowing nodes pulse where chapters collaborate — proof that youth-led energy doesn’t stop at a border.
          </p>
        </motion.div>

        <div
          className="relative mx-auto mt-16 aspect-[2/1] max-w-4xl rounded-[2rem] border border-white/45 bg-white/55 p-6 shadow-[0_30px_100px_rgba(14,165,233,0.12)] backdrop-blur-md md:p-10"
          onMouseLeave={() => setHoveredId(null)}
        >
          <svg
            viewBox="0 0 100 50"
            className="h-full w-full text-sky-400/45"
            aria-hidden
          >
            <defs>
              <linearGradient id="sw-line-map" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(56,189,248)" stopOpacity="0" />
                <stop offset="50%" stopColor="rgb(45,212,191)" stopOpacity="0.85" />
                <stop offset="100%" stopColor="rgb(56,189,248)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 10 38 Q 35 18 52 26 T 88 14"
              fill="none"
              stroke="url(#sw-line-map)"
              strokeWidth="0.35"
              strokeDasharray="2 3"
              opacity="0.65"
            />
            <path
              d="M 14 12 Q 42 30 58 36 T 92 28"
              fill="none"
              stroke="url(#sw-line-map)"
              strokeWidth="0.28"
              strokeDasharray="1.5 3"
              opacity="0.45"
            />
          </svg>

          {regions.map((region, i) => (
            <RegionMarker
              key={region.id}
              region={region}
              index={i}
              activeId={activeId}
              onHover={setHoveredId}
              onTogglePin={(id) => setPinnedId((p) => (p === id ? null : id))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
