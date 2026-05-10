"use client";

import { motion } from "framer-motion";

const paths = [
  {
    audience: "Students",
    message: "Start where you are. Lead a circle, prototype a project, find your cohort.",
    cta: "Start Your Journey",
    href: "#involved-form",
    tone: "from-blue-600 to-blue-500",
  },
  {
    audience: "Volunteers",
    message: "Your time amplifies dignity—facilitation, mentorship, creative support—all welcome.",
    cta: "Offer Your Gifts",
    href: "#involved-form",
    tone: "from-emerald-500 to-teal-500",
  },
  {
    audience: "NGOs & collaborators",
    message: "Co-design programs that center youth voices while deepening your mission's reach.",
    cta: "Co-Create Programs",
    href: "#involved-form",
    tone: "from-sky-500 to-emerald-500",
  },
  {
    audience: "Schools",
    message: "Bring workshops, councils, and leadership ladders into campus life—with care.",
    cta: "Bring Swayam In",
    href: "#involved-form",
    tone: "from-indigo-500 to-blue-500",
  },
  {
    audience: "Donors",
    message: "Fund trust: transparent reporting, grassroots leverage, joyful youth accountability.",
    cta: "Fuel the Movement",
    href: "#involved-form",
    tone: "from-blue-700 to-emerald-600",
  },
];

export function GetInvolved() {
  return (
    <section id="involved" className="relative scroll-mt-28 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(219_234_254/0.6),transparent_65%)]" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">Get involved</p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Become part of the movement—in the way only you can.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Choose the pathway that matches your rhythm. We will meet you with listening, scaffolding, and shared
            purpose.
          </p>
        </motion.div>

        <div id="involved-form" className="mt-14 grid gap-4 lg:grid-cols-2">
          {paths.map((p, i) => (
            <motion.div
              key={p.audience}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-[1.75rem] glass-panel p-6"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${p.tone} opacity-20 blur-3xl transition group-hover:opacity-30`}
              />
              <p className="font-display text-lg font-bold text-slate-900">{p.audience}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.message}</p>
              <motion.a
                href="mailto:hello@swayam-initiative.example?subject=Swayam%20Movement%20-%20Get%20Involved"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`mt-5 inline-flex items-center rounded-full bg-gradient-to-r ${p.tone} px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20`}
              >
                {p.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>

        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 rounded-[1.75rem] border border-white/70 bg-white/50 p-8 text-center ring-1 ring-slate-200/60 backdrop-blur-md sm:text-left sm:flex sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-display text-xl font-bold text-slate-900">Ready when you are.</p>
            <p className="mt-2 text-sm text-slate-600">
              Replace placeholders with your CRM, WhatsApp bridge, or community onboarding link.
            </p>
          </div>
          <motion.a
            href="mailto:hello@swayam-initiative.example"
            whileHover={{ scale: 1.03 }}
            className="mt-6 inline-flex rounded-full bg-slate-900 px-7 py-3 text-sm font-semibold text-white shadow-xl sm:mt-0"
          >
            Create Change
          </motion.a>
        </motion.footer>
      </div>
    </section>
  );
}
