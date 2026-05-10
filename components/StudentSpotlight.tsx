"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const scholars = [
  {
    name: "Amina K.",
    role: "Chapter lead • Nairobi",
    contribution: "Inclusive education drive",
    story:
      "Organized peer teaching circles that brought three schools together around accessible learning materials.",
    impact: "500+ students reached with shared resources",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=750&fit=crop&q=80",
  },
  {
    name: "Diego M.",
    role: "Workshop facilitator • São Paulo",
    contribution: "Youth sensitization labs",
    story:
      "Designed conversation-based sessions on empathy and allyship that young people actually want to attend.",
    impact: "18 workshops hosted in one academic year",
    image:
      "https://images.unsplash.com/photo-1545167622-3a921f931ddc?w=600&h=750&fit=crop&q=80",
  },
  {
    name: "Meera S.",
    role: "Project fellow • Bengaluru",
    contribution: "Community listening project",
    story:
      "Mapped neighborhood needs alongside local NGOs, translating stories into actionable youth-led prototypes.",
    impact: "6 prototype projects funded by collaborators",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=750&fit=crop&q=80",
  },
  {
    name: "Yuki T.",
    role: "Global connector • Tokyo",
    contribution: "Cross-border mentorship",
    story:
      "Paired continental chapters for skill exchanges—languages, facilitation tools, and hope across time zones.",
    impact: "12 partner schools in ongoing exchange",
    image:
      "https://images.unsplash.com/photo-1519085360753-af011a6cc077?w=600&h=750&fit=crop&q=80",
  },
];

export function StudentSpotlight() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % scholars.length), 7800);
    return () => window.clearInterval(t);
  }, []);

  const active = scholars[index];

  return (
    <section id="stories" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Student spotlight</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Real people. Real courage. Real impact.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            These portraits are representative—swap in your community’s voices, photography, and consent-forward
            stories.
          </p>
        </motion.div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[2rem] lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55 }}
                className="relative aspect-[4/5] w-full"
              >
                <Image
                  src={active.image}
                  alt={`${active.name}, ${active.role}`}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  priority={index === 0}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="font-display text-2xl font-bold">{active.name}</p>
                  <p className="text-sm text-white/85">{active.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.name + "copy"}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] glass-panel p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Contribution</p>
                <p className="font-display mt-2 text-xl font-bold text-slate-900">{active.contribution}</p>
                <p className="mt-4 text-base leading-relaxed text-slate-600">{active.story}</p>
                <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-600/10 to-emerald-500/10 p-4 ring-1 ring-blue-600/10">
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Impact snapshot</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{active.impact}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap gap-2">
              {scholars.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    i === index
                      ? "bg-slate-900 text-white shadow-lg"
                      : "bg-white/70 text-slate-600 ring-1 ring-slate-200 hover:bg-white"
                  }`}
                >
                  {s.name.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
