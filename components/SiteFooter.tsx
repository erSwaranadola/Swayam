"use client";

import { motion } from "framer-motion";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/60 bg-white/40 py-14 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="font-display text-2xl font-bold text-slate-900">Swayam Initiative</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
            Youth-led inclusion, leadership, education, and community—with global heart and neighborhood care.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm">
          <div>
            <p className="font-semibold text-slate-900">Explore</p>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li><a className="hover:text-slate-900" href="#about">Movement</a></li>
              <li><a className="hover:text-slate-900" href="#impact">Impact</a></li>
              <li><a className="hover:text-slate-900" href="#programs">Programs</a></li>
              <li><a className="hover:text-slate-900" href="#journey">Journey</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Say hello</p>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li><a className="hover:text-slate-900" href="mailto:hello@swayam-initiative.example">Email</a></li>
              <li><a className="hover:text-slate-900" href="#involved">Partner</a></li>
              <li><span className="text-slate-400">Privacy (add)</span></li>
              <li><span className="text-slate-400">Press kit (add)</span></li>
            </ul>
          </div>
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-10 px-4 text-center text-xs text-slate-500 sm:px-6"
      >
        © {year} Swayam Initiative. Built for hope, motion, and belonging.
      </motion.p>
    </footer>
  );
}
