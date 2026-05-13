"use client";

import { motion } from "framer-motion";
import { Handshake, Heart, UserPlus, type LucideIcon } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

const paths: {
  title: string;
  audience: string;
  line: string;
  href: string;
  Icon: LucideIcon;
}[] = [
  {
    title: "Partner With Us",
    audience: "For NGOs, institutions, and organisations",
    line: "Collaborate with us to bring gender sensitisation and re-skilling to your community.",
    href: "mailto:hello@swayam.example?subject=Partner%20With%20Us",
    Icon: Handshake,
  },
  {
    title: "Volunteer With Us",
    audience: "For youth, facilitators, and organisers",
    line: "Join our team to facilitate sessions and lead initiatives across the globe.",
    href: "mailto:hello@swayam.example?subject=Volunteer%20With%20Us",
    Icon: UserPlus,
  },
  {
    title: "Support Our Work",
    audience: "For donors & collaborators",
    line: "Help us expand our reach and impact in building more inclusive communities.",
    href: "mailto:hello@swayam.example?subject=Support%20Our%20Work",
    Icon: Heart,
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

        <div className="mx-auto mt-16 grid max-w-6xl grid-cols-1 items-stretch gap-8 lg:grid-cols-3 lg:gap-6 xl:gap-8">
          {paths.map((p, i) => {
            const { Icon } = p;
            return (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group relative flex min-h-[26rem] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-9 shadow-[0_12px_48px_rgba(15,23,42,0.06)] md:min-h-[28rem] lg:min-h-[30rem]"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sky-400/[0.04] via-transparent to-emerald-400/[0.05] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <div className="mb-6 inline-flex rounded-xl bg-sky-100 p-3.5 ring-1 ring-sky-200/60">
                    <Icon className="h-7 w-7 text-sky-600" strokeWidth={2} aria-hidden />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900 md:text-[1.375rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-sm font-semibold leading-snug text-sky-600 md:text-[0.9375rem]">
                    {p.audience}
                  </p>
                  <p className="mt-5 flex-1 text-[0.9375rem] leading-relaxed text-slate-600 md:text-base">{p.line}</p>
                  <MagneticButton
                    href={p.href}
                    strength={0}
                    className="relative mt-8 flex w-full shrink-0 items-center justify-center rounded-xl bg-sky-500 px-5 py-3.5 text-center text-sm font-semibold text-white shadow-md transition hover:bg-sky-600 active:bg-sky-700"
                  >
                    Learn More
                  </MagneticButton>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
