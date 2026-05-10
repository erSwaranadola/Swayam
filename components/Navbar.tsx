"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const links = [
  ["Movement", "#about"],
  ["Impact", "#impact"],
  ["Stories", "#stories"],
  ["Global", "#global"],
  ["Programs", "#programs"],
  ["Journey", "#journey"],
  ["Partner", "#involved"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 right-0 left-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl glass-panel px-4 py-3 sm:px-6">
        <a href="#" className="font-display text-lg font-semibold tracking-tight text-slate-900">
          Swayam
        </a>

        <button
          type="button"
          className="inline-flex rounded-full bg-white/70 px-3 py-2 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav className="hidden items-center gap-1 text-sm font-medium text-slate-600 md:flex" aria-label="Primary">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3 py-2 transition-colors hover:bg-white/60 hover:text-slate-900"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#involved"
          className="hidden rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-105 md:inline-flex"
        >
          Build With Us
        </a>

        {open ? (
          <nav
            id="mobile-nav"
            className="flex w-full flex-col gap-1 border-t border-white/50 pb-2 pt-3 md:hidden"
            aria-label="Mobile primary"
          >
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-white/65"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a
              href="#involved"
              className="mx-3 mb-2 mt-2 inline-flex justify-center rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25"
              onClick={() => setOpen(false)}
            >
              Build With Us
            </a>
          </nav>
        ) : null}
      </div>
    </motion.header>
  );
}
