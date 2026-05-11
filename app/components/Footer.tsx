"use client";

import { motion } from "framer-motion";
import { Briefcase, Camera, Mail, Send, Terminal } from "lucide-react";

const nav = [
  { href: "#movement", label: "Movement" },
  { href: "#impact", label: "Impact" },
  { href: "#voices", label: "Stories" },
  { href: "#join", label: "Connect" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#e0f2fe] to-[#bfdbfe] px-6 py-24">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-sky-300/25 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <h3 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">Swayam</span>
          </h3>
          <p className="mt-4 text-lg text-slate-600 md:text-xl">
            A living movement for young people building meaningful change — together, everywhere.
          </p>
        </motion.div>

        <nav
          className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold text-slate-600"
          aria-label="Section links"
        >
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="transition hover:text-teal-700">
              {l.label}
            </a>
          ))}
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {[
            { Icon: Send, href: "#", gradient: "from-cyan-500 to-blue-500" },
            { Icon: Camera, href: "#", gradient: "from-pink-500 to-rose-500" },
            { Icon: Briefcase, href: "#", gradient: "from-blue-600 to-indigo-600" },
            { Icon: Terminal, href: "#", gradient: "from-gray-600 to-gray-800" },
            { Icon: Mail, href: "mailto:hello@swayam.example", gradient: "from-emerald-500 to-teal-500" },
          ].map(({ Icon, href, gradient }, index) => (
            <motion.a
              key={index}
              href={href}
              whileHover={{ scale: 1.08, y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/50 bg-white/60 shadow-md backdrop-blur-md"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-80`} />
              <Icon className="relative z-10 h-6 w-6 text-slate-700" />
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-16 border-t border-sky-200/60 pt-10 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Swayam Initiative. Built with care by students, for students.</p>
        </div>
      </div>
    </footer>
  );
}
