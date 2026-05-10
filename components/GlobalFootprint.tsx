"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const hubs = [
  { code: "IN", name: "India", x: 72, y: 48 },
  { code: "KE", name: "Kenya", x: 56, y: 58 },
  { code: "BR", name: "Brazil", x: 32, y: 68 },
  { code: "CA", name: "Canada", x: 22, y: 32 },
  { code: "JP", name: "Japan", x: 86, y: 40 },
  { code: "AE", name: "UAE", x: 62, y: 46 },
  { code: "GB", name: "United Kingdom", x: 46, y: 32 },
  { code: "NG", name: "Nigeria", x: 48, y: 54 },
  { code: "MX", name: "Mexico", x: 18, y: 50 },
  { code: "AU", name: "Australia", x: 88, y: 72 },
];

export function GlobalFootprint() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="global" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(191_219_254/0.35),transparent_55%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Global footprint</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            This movement does not sleep when the sun sets.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Glowing hubs show where chapters, partners, and collaborators are weaving the same story—globally rooted,
            youth powered.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="relative mt-14 overflow-hidden rounded-[2rem] glass-panel p-6 sm:p-10"
        >
          <div className="pointer-events-none absolute inset-10 rounded-full bg-blue-400/10 blur-3xl" />
          <div className="relative mx-auto aspect-[2/1] w-full max-w-4xl">
            <svg
              viewBox="0 0 100 50"
              className="h-full w-full"
              role="img"
              aria-label="Stylized map showing global chapter hubs and connections"
            >
              <defs>
                <radialGradient id="mapGlow" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stopColor="rgb(219 234 254 / 0.9)" />
                  <stop offset="55%" stopColor="rgb(240 253 244 / 0.45)" />
                  <stop offset="100%" stopColor="rgb(248 250 252 / 0.2)" />
                </radialGradient>
                <linearGradient id="meridian" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgb(148 163 184 / 0)" />
                  <stop offset="50%" stopColor="rgb(148 163 184 / 0.35)" />
                  <stop offset="100%" stopColor="rgb(148 163 184 / 0)" />
                </linearGradient>
              </defs>
              <ellipse cx="50" cy="26" rx="44" ry="22" fill="url(#mapGlow)" opacity={0.95} />
              {[10, 22, 34, 46, 58, 70, 82, 90].map((x) => (
                <line key={x} x1={x} y1="10" x2={x} y2="42" stroke="url(#meridian)" strokeWidth="0.08" />
              ))}
              {[14, 22, 30, 38].map((y) => (
                <ellipse key={y} cx="50" cy={y} rx="40" ry="6" fill="none" stroke="rgb(148 163 184 / 0.2)" strokeWidth="0.06" />
              ))}
              {hubs.map((a, i) => (
                <g key={a.code}>
                  <motion.circle
                    cx={a.x}
                    cy={a.y}
                    r={1.2}
                    fill="rgb(96 165 250)"
                    animate={{ opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 2.8 + (i % 4) * 0.35, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <circle
                    cx={a.x}
                    cy={a.y}
                    r={3.2}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setActive(a.code)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(a.code)}
                    onBlur={() => setActive(null)}
                    tabIndex={0}
                  />
                </g>
              ))}
              {hubs.slice(0, -1).map((from, i) => {
                const to = hubs[(i + 3) % hubs.length];
                return (
                  <motion.line
                    key={`${from.code}-${to.code}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="rgb(59 130 246 / 0.35)"
                    strokeWidth={0.28}
                    strokeLinecap="round"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 0.7 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.04 * i, ease: "easeOut" }}
                  />
                );
              })}
            </svg>

            <div className="pointer-events-none absolute inset-0 flex items-start justify-center pt-2">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-full bg-white/70 px-4 py-1 text-xs font-semibold text-slate-700 ring-1 ring-white/80 backdrop-blur-md"
              >
                Illustrative map • connect your live data when ready
              </motion.div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {hubs.map((h) => (
              <button
                key={h.code}
                type="button"
                onMouseEnter={() => setActive(h.code)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(h.code)}
                onBlur={() => setActive(null)}
                className={`rounded-full px-4 py-2 text-xs font-semibold ring-1 transition ${
                  active === h.code
                    ? "bg-blue-600 text-white ring-blue-500 shadow-lg shadow-blue-500/25"
                    : "bg-white/60 text-slate-600 ring-slate-200 hover:bg-white"
                }`}
              >
                {h.name}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
