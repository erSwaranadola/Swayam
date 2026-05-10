"use client";

import { motion } from "framer-motion";

const particles = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  size: 2 + (i % 5),
  x: (i * 37) % 100,
  y: (i * 23) % 100,
  delay: (i % 8) * 0.12,
  duration: 10 + (i % 7),
}));

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-mesh pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="pointer-events-none absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-white/80 shadow-[0_0_12px_rgb(59_130_246/0.35)]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.35, 0.9, 0.35], scale: [1, 1.2, 1] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        <div className="absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-blue-400/25 blur-[100px]" />
        <div className="absolute -bottom-52 -left-32 h-[420px] w-[420px] rounded-full bg-emerald-400/20 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl space-y-6"
        >
          <p className="inline-flex items-center rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 ring-1 ring-blue-600/15">
            Youth-led • Global • Purpose-first
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem]">
            Young voices.{" "}
            <span className="text-gradient-brand">Brave futures.</span>{" "}
            Change that belongs to everyone.
          </h1>
          <p className="text-lg leading-relaxed text-slate-600 sm:text-xl">
            Swayam is a movement of students and collaborators building inclusive communities—where
            leadership is shared, education opens doors, and hope becomes action.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <motion.a
              href="#involved"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/20 ring-1 ring-white/30"
            >
              Start Your Journey
            </motion.a>
            <motion.a
              href="#impact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-white/70 px-7 py-3 text-sm font-semibold text-slate-900 shadow-md ring-1 ring-white/70 backdrop-blur-md"
            >
              See Our Impact
            </motion.a>
            <motion.a
              href="#programs"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full px-7 py-3 text-sm font-semibold text-blue-800 ring-1 ring-blue-600/20 hover:bg-blue-50/80"
            >
              Create Change
            </motion.a>
          </div>
          <p className="text-sm text-slate-500">
            Not an audience—a community. Become part of the movement shaping what comes next.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-1"
        >
          <div className="relative glow-soft rounded-[2rem] bg-gradient-to-br from-white via-blue-50/80 to-emerald-50/70 p-[1px] shadow-2xl shadow-blue-500/10 ring-1 ring-white/70">
            <div className="overflow-hidden rounded-[1.95rem] glass-panel p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { t: "Belonging", d: "Spaces where every young person can lead and be heard." },
                  { t: "Learning", d: "Workshops and programs that turn curiosity into capability." },
                  { t: "Action", d: "Projects on the ground—sensitization, service, solidarity." },
                  { t: "Together", d: "A network across schools, NGOs, and cities worldwide." },
                ].map((item) => (
                  <motion.div
                    key={item.t}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl bg-white/50 p-4 ring-1 ring-white/80"
                  >
                    <p className="font-display text-sm font-bold text-slate-900">{item.t}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.d}</p>
                  </motion.div>
                ))}
              </div>
              <motion.div
                className="mt-6 flex items-center justify-between rounded-2xl bg-gradient-to-r from-blue-600/90 to-emerald-500/90 p-5 text-white"
                animate={{ boxShadow: ["0 18px 50px rgb(37 99 235 / 0.25)", "0 22px 60px rgb(22 163 74 / 0.22)", "0 18px 50px rgb(37 99 235 / 0.25)"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/80">Now building</p>
                  <p className="font-display text-lg font-bold">The next chapter of youth impact</p>
                </div>
                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">Live</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
