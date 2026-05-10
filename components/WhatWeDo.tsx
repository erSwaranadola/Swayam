"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const offerings = [
  {
    title: "Sensitization workshops",
    blurb: "Brave, dialogic sessions that widen perspective without widening divide.",
    icon: "◇",
    detail:
      "Facilitation kits, restorative prompts, and creative exercises help groups talk about inclusion with care and honesty.",
  },
  {
    title: "Community building",
    blurb: "Rituals, circles, and shared ownership that turn strangers into allies.",
    icon: "◎",
    detail:
      "From welcome cohorts to inter-school meetups, we architect spaces where belonging is practiced—not promised.",
  },
  {
    title: "Youth leadership",
    blurb: "Co-governance and mentorship ladders for emerging changemakers.",
    icon: "⬡",
    detail:
      "Youth councils, project pods, and cross-border mentorship pair confidence with accountable decision-making.",
  },
  {
    title: "Education programs",
    blurb: "Learning arcs that honor curiosity, context, and real-world civic skill.",
    icon: "▣",
    detail:
      "Modular curricula bridge digital literacy, dialogue, facilitation, and project design—ready for schools and NGOs.",
  },
  {
    title: "Inclusion initiatives",
    blurb: "Accessibility, language justice, and dignity at the center.",
    icon: "◈",
    detail:
      "Checklists, partner playbooks, and community audits ensure programs meet people where they are.",
  },
];

export function WhatWeDo() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="programs" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">What we do</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Programs crafted to feel human—not institutional.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Each card unfolds the “how”—designed for depth on demand, without overwhelming first-time visitors.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {offerings.map((item, i) => {
            const isOpen = open === item.title;
            return (
              <motion.article
                key={item.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.06 }}
                className="rounded-[1.75rem] glass-panel p-6"
              >
                <button
                  type="button"
                  className="flex w-full flex-col gap-3 text-left"
                  onClick={() => setOpen(isOpen ? null : item.title)}
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    <motion.span
                      animate={{ rotate: isOpen ? 12 : 0, scale: isOpen ? 1.06 : 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-emerald-400/20 text-xl text-blue-800 ring-1 ring-blue-500/15"
                      aria-hidden
                    >
                      {item.icon}
                    </motion.span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-2 text-sm text-slate-600">{item.blurb}</p>
                    </div>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 border-t border-white/60 pt-4 text-sm leading-relaxed text-slate-700">
                        {item.detail}
                      </p>
                      <motion.a
                        href="#involved"
                        className="mt-4 inline-flex items-center text-sm font-semibold text-blue-700 hover:text-blue-800"
                        whileHover={{ x: 3 }}
                      >
                        Explore pathways →
                      </motion.a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
