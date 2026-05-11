"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#pillars", label: "What we do" },
  { href: "#impact", label: "Impact" },
  { href: "#stories", label: "Stories" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-200/90 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-10 lg:px-12">
        <a href="#" className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-stone-900">
          Swayam
        </a>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-stone-600 transition hover:text-teal-700"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <motion.a
            href="#join"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
          >
            Get involved
          </motion.a>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-stone-700 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-stone-200 bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="py-2 text-base font-medium text-stone-700"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#join"
              className="mt-2 rounded-full bg-teal-600 py-3 text-center text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Get involved
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
