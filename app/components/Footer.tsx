"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-[11] border-t border-teal-500/10 bg-[#03050a]">
      <div className="absolute inset-0 bg-gradient-to-t from-teal-950/20 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-20 md:px-12 md:py-24 lg:px-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-white md:text-5xl">
              Swayam
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-500">
              Awareness that feels like momentum — built by students, for students.
            </p>
          </div>
          <motion.a
            href="mailto:hello@swayam.example"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-8 py-4 text-sm font-semibold text-teal-200 transition hover:border-cyan-400/40 hover:bg-teal-500/15"
          >
            Join the wave
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </div>
        <div className="mt-16 flex flex-wrap gap-8 border-t border-white/5 pt-10 text-xs uppercase tracking-[0.2em] text-slate-600">
          <span>© {new Date().getFullYear()} Swayam Initiative</span>
          <a href="#pillars" className="hover:text-teal-400 transition">
            Movement
          </a>
          <a href="#impact" className="hover:text-teal-400 transition">
            Impact
          </a>
        </div>
      </div>
    </footer>
  );
}
