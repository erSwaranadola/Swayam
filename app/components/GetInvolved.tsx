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
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 items-stretch gap-8 md:mt-16 lg:grid-cols-3 lg:gap-6 xl:gap-8">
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
                className="group relative flex min-h-[26rem] flex-col overflow-hidden rounded-[1.85rem] border border-white/50 bg-white/45 shadow-[0_24px_80px_rgba(14,165,233,0.12),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-xl md:min-h-[28rem] lg:min-h-[30rem]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/55 to-transparent" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-400/10 via-transparent to-emerald-400/12 opacity-60 transition-opacity duration-500 group-hover:opacity-[0.92]" />

                <div className="relative flex h-full flex-col p-9">
                  <Icon
                    className="mb-6 h-8 w-8 shrink-0 text-sky-600 transition-colors group-hover:text-sky-700"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900 md:text-[1.375rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-sm font-semibold leading-snug text-sky-700 md:text-[0.9375rem]">
                    {p.audience}
                  </p>
                  <p className="mt-5 flex-1 text-[0.9375rem] leading-relaxed text-slate-600 md:text-base">{p.line}</p>

                  <MagneticButton
                    href={p.href}
                    strength={0}
                    className="group/btn relative mt-8 inline-flex w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/55 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04))] px-5 py-3.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5),inset_0_-1px_0_rgba(14,165,233,0.18),0_16px_48px_rgba(14,165,233,0.22)] backdrop-blur-2xl backdrop-saturate-150 transition hover:border-white/75 hover:bg-[linear-gradient(135deg,rgba(255,255,255,0.24),rgba(255,255,255,0.07))] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_20px_56px_rgba(45,212,191,0.26)] active:translate-y-[0.5px]"
                  >
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-600/58 via-teal-600/38 to-emerald-700/50" />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-white/5 to-transparent opacity-58" />
                    <span className="pointer-events-none absolute inset-x-3 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                    <span className="relative z-[1] tracking-wide drop-shadow-[0_1px_10px_rgba(8,47,73,0.45)]">
                      Learn More
                    </span>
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
