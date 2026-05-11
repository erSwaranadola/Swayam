"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const hubs = [
  { id: "in", label: "India", x: 72, y: 42 },
  { id: "ke", label: "Kenya", x: 54, y: 52 },
  { id: "br", label: "Brazil", x: 30, y: 62 },
  { id: "de", label: "Germany", x: 48, y: 32 },
  { id: "ph", label: "Philippines", x: 78, y: 48 },
  { id: "ca", label: "Canada", x: 22, y: 28 },
];

export function GlobalFootprint() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#ccfbf1]/70 via-[#e0f2fe] to-[#dbeafe]/90 py-28 md:py-36"
    >
      <motion.div style={{ y: drift }} className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.35),transparent_65%)]" />
      </motion.div>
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

        <div className="relative mx-auto mt-16 aspect-[2/1] max-w-4xl rounded-[2rem] border border-white/45 bg-white/40 p-6 shadow-[0_30px_100px_rgba(14,165,233,0.12)] backdrop-blur-xl md:p-10">
          <svg
            viewBox="0 0 100 50"
            className="h-full w-full text-sky-400/45"
            aria-hidden
          >
            <defs>
              <linearGradient id="sw-line" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(56,189,248)" stopOpacity="0" />
                <stop offset="50%" stopColor="rgb(45,212,191)" stopOpacity="0.85" />
                <stop offset="100%" stopColor="rgb(56,189,248)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Stylized arcs — signature network motif */}
            <path
              d="M 10 38 Q 35 18 52 26 T 88 14"
              fill="none"
              stroke="url(#sw-line)"
              strokeWidth="0.35"
              strokeDasharray="2 3"
              opacity="0.65"
            />
            <path
              d="M 14 12 Q 42 30 58 36 T 92 28"
              fill="none"
              stroke="url(#sw-line)"
              strokeWidth="0.28"
              strokeDasharray="1.5 3"
              opacity="0.45"
            />
          </svg>

          {hubs.map((h, i) => (
            <motion.button
              key={h.id}
              type="button"
              title={h.label}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.06, type: "spring", stiffness: 260, damping: 22 }}
              whileHover={{ scale: 1.15 }}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{ left: `${h.x}%`, top: `${h.y}%` }}
            >
              <span className="relative flex h-4 w-4 md:h-5 md:w-5">
                <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/40" />
                <span className="relative inline-flex h-full w-full rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 shadow-[0_0_24px_rgba(56,189,248,0.75)] ring-2 ring-white/90" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
