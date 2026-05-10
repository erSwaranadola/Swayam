"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const pillars = [
  {
    title: "Inclusion",
    teaser: "Every seat at the table matters.",
    detail:
      "We design programs where difference is strength—accessible, welcoming, and rooted in dignity for every young person.",
  },
  {
    title: "Community",
    teaser: "You are not building alone.",
    detail:
      "Peer circles, mentors, and local chapters create a living network of support and shared responsibility.",
  },
  {
    title: "Leadership",
    teaser: "Leadership is a practice, not a title.",
    detail:
      "Youth co-create strategy, facilitate sessions, and mentor others—growing confidence that lasts beyond any event.",
  },
  {
    title: "Education",
    teaser: "Learning that moves with the world.",
    detail:
      "From digital literacy to dialogue skills, we connect classroom insight with real community needs.",
  },
  {
    title: "Youth Action",
    teaser: "Ideas become projects on the ground.",
    detail:
      "Campaigns, service drives, and grassroots initiatives turn values into visible change in neighborhoods.",
  },
  {
    title: "Workshops",
    teaser: "Facilitated, brave, human.",
    detail:
      "Sensitization and skills workshops use storytelling, art, and conversation to open minds gently and deeply.",
  },
  {
    title: "Opportunities",
    teaser: "Pathways that meet you where you are.",
    detail:
      "Fellowships, collaborations, and cross-border projects help you grow while contributing to something larger.",
  },
  {
    title: "Global Reach",
    teaser: "Local roots, worldwide rhythm.",
    detail:
      "Chapters and partners across regions share learnings so impact compounds—not duplicates.",
  },
];

export function AboutPillars() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="about" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/80 to-transparent" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">What we stand for</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Explore the heartbeat of the movement.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Tap a card to expand—this is not a wall of text. It is an invitation to understand how we work.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const isOpen = open === p.title;
            return (
              <motion.button
                type="button"
                key={p.title}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.05, duration: 0.45 }}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : p.title)}
                className="group relative text-left"
              >
                <motion.div
                  layout
                  whileHover={{ y: -6, scale: 1.01 }}
                  whileTap={{ scale: 0.995 }}
                  className={`relative overflow-hidden rounded-2xl p-5 glass-panel transition-shadow duration-300 ${
                    isOpen ? "ring-2 ring-blue-400/40 shadow-lg shadow-blue-500/15" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-400/15 blur-2xl transition group-hover:bg-emerald-400/20" />
                  <p className="font-display text-lg font-bold text-slate-900">{p.title}</p>
                  <p className="mt-2 text-sm text-slate-600">{p.teaser}</p>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="detail"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 border-t border-white/50 pt-3 text-sm leading-relaxed text-slate-700">
                          {p.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
