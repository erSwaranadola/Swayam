"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const paths = [
  {
    title: "Students",
    line: "Lead a circle, host a lab, or bring Swayam to your campus with our playbooks.",
    tag: "Start here",
  },
  {
    title: "Volunteers",
    line: "Mentor, facilitate, or capture stories — we match your time to high-trust moments.",
    tag: "Offer time",
  },
  {
    title: "NGOs & partners",
    line: "Co-design programs with shared metrics and youth co-leadership from day one.",
    tag: "Collaborate",
  },
  {
    title: "Schools",
    line: "Bring sensitization and leadership arcs into assemblies without feeling corporate.",
    tag: "For educators",
  },
  {
    title: "Donors & allies",
    line: "Fund cohort journeys that foreground dignity, creativity, and measurable change.",
    tag: "Invest",
  },
  {
    title: "Community hosts",
    line: "Open your space for intimate gatherings where honest dialogue actually scales.",
    tag: "Host",
  },
];

export function GetInvolved() {
  return (
    <section
      id="join"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#ecfeff] via-[#e0f2fe] to-[#dbeafe] py-28 md:py-36"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-sky-300/25 blur-[140px]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.35em] text-sky-700">
            Get involved
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-5 text-[clamp(2rem,5vw,3.25rem)] font-extrabold text-slate-900">
            Find{" "}
            <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
              your doorway in.
            </span>
          </h2>
          <p className="mt-6 text-lg text-slate-600 md:text-xl">
            Several welcoming paths — same ethos. Pick what fits your energy right now.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {paths.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/55 bg-white/55 p-8 shadow-[0_24px_70px_rgba(14,165,233,0.09)] backdrop-blur-xl md:p-9"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-400/0 via-transparent to-emerald-400/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-800 ring-1 ring-emerald-500/25">
                {p.tag}
              </span>
              <h3 className="font-[family-name:var(--font-display)] relative mt-6 text-2xl font-bold text-slate-900">
                {p.title}
              </h3>
              <p className="relative mt-4 text-sm leading-relaxed text-slate-600 md:text-base">{p.line}</p>
              <MagneticButton
                href="mailto:hello@swayam.example?subject=Swayam%20%E2%80%94%20get%20involved"
                className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-800 transition hover:text-teal-700"
              >
                Raise your hand
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
              </MagneticButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
