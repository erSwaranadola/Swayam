"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Globe, Mail, Send, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  teaser: string;
  story: string;
  focus: string;
  image: string;
  accent: string;
  links: { label: string; href: string; icon: "globe" | "mail" | "send" }[];
};

const team: TeamMember[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    role: "Community lead",
    teaser: "Peer rituals that feel like invitations — not induction packets.",
    story:
      "Priya architects onboarding journeys where new members feel held through their first thirty days: cohort rituals, buddy pairs, and gentle accountability that builds trust before tactics.",
    focus: "Chapter rituals · belonging systems · facilitation coaching",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=85",
    accent: "from-sky-400 to-cyan-500",
    links: [
      { label: "Web", href: "#", icon: "globe" },
      { label: "Email", href: "mailto:hello@swayam.example", icon: "mail" },
      { label: "Updates", href: "#", icon: "send" },
    ],
  },
  {
    id: "arjun",
    name: "Arjun Patel",
    role: "Lead facilitator",
    teaser: "Dialogue arcs that turn tension into curiosity — fast.",
    story:
      "Arjun designs facilitation arcs for tough topics: breakout rhythms, prompts that land, and closure rituals so rooms leave energized instead of drained.",
    focus: "Dialogue design · conflict-aware facilitation · youth councils",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=85",
    accent: "from-teal-400 to-emerald-500",
    links: [
      { label: "Web", href: "#", icon: "globe" },
      { label: "Email", href: "mailto:hello@swayam.example", icon: "mail" },
      { label: "Updates", href: "#", icon: "send" },
    ],
  },
  {
    id: "ananya",
    name: "Ananya Reddy",
    role: "Impact designer",
    teaser: "Visual language that whispers ‘you belong’ before the manifesto.",
    story:
      "Ananya shapes brand and spatial cues — from chapter kits to digital surfaces — so inclusion reads as felt experience, not a bullet list.",
    focus: "Brand systems · spatial storytelling · accessibility",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85",
    accent: "from-indigo-400 to-violet-500",
    links: [
      { label: "Web", href: "#", icon: "globe" },
      { label: "Email", href: "mailto:hello@swayam.example", icon: "mail" },
      { label: "Updates", href: "#", icon: "send" },
    ],
  },
  {
    id: "karan",
    name: "Karan Singh",
    role: "Chapter builder",
    teaser: "Grassroots pilots that stitch schools, cafes, and mentors into one plot.",
    story:
      "Karan ships neighborhood experiments — micro-events, partner cafes, and mentor bridges — then scales what learns fastest across chapters.",
    focus: "Partnerships · pilots · chapter growth",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85",
    accent: "from-cyan-400 to-blue-600",
    links: [
      { label: "Web", href: "#", icon: "globe" },
      { label: "Email", href: "mailto:hello@swayam.example", icon: "mail" },
      { label: "Updates", href: "#", icon: "send" },
    ],
  },
];

const iconMap = {
  globe: Globe,
  mail: Mail,
  send: Send,
} as const;

function SocialIcon({ type }: { type: keyof typeof iconMap }) {
  const Icon = iconMap[type];
  return <Icon className="h-[15px] w-[15px] text-slate-600" strokeWidth={2} />;
}

export function StudentSpotlight() {
  const [active, setActive] = useState<TeamMember | null>(null);
  const dialogTitleId = useId();

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close]);

  useEffect(() => {
    if (active) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <section
        id="team"
        className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#e0f7ff]/95 via-[#e0f2fe] to-[#d1fae5]/85 py-24 md:py-32"
      >
        <div className="pointer-events-none absolute inset-0 bg-noise opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-sky-300/20 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-10 right-[12%] h-64 w-64 rounded-full bg-emerald-300/25 blur-[90px]" />

        <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-10 lg:px-14">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="text-center"
          >
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4.5vw,2.75rem)] font-extrabold uppercase tracking-[0.08em] text-slate-900">
              Minds behind Swayam.
            </h2>
            <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-slate-400/45 to-transparent" />
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              The people shaping rituals, design, and chapters — tap a card to read how they build the movement day to day.
            </p>
          </motion.header>

          <div className="mx-auto mt-16 grid max-w-[1040px] grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {team.map((member, index) => {
              const tilt =
                index % 4 === 0
                  ? "-rotate-[2deg] md:-translate-y-2"
                  : index % 4 === 1
                    ? "rotate-[1.5deg] md:translate-y-3"
                    : index % 4 === 2
                      ? "-rotate-[1deg] md:-translate-y-1"
                      : "rotate-[2deg] md:translate-y-2";

              return (
                <motion.article
                  key={member.id}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8%" }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className={`relative flex flex-col ${tilt} [@media(prefers-reduced-motion:reduce)]:rotate-0 [@media(prefers-reduced-motion:reduce)]:translate-y-0`}
                >
                  <div
                    className="relative flex min-h-[420px] flex-col rounded-[2.75rem] border border-white/55 bg-white/50 px-5 pb-6 pt-9 shadow-[0_20px_60px_rgba(14,165,233,0.1)] backdrop-blur-xl transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(45,212,191,0.14)] md:min-h-[460px] md:rounded-[3rem] md:px-6 md:pb-7 md:pt-11"
                  >
                    <button
                      type="button"
                      onClick={() => setActive(member)}
                      className="group flex w-full flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#e0f7ff]"
                      aria-haspopup="dialog"
                      aria-expanded={active?.id === member.id}
                    >
                      <div className="relative mb-5 md:mb-6">
                        <div
                          className={`pointer-events-none absolute left-1/2 top-1/2 h-[7.5rem] w-[7.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br ${member.accent} opacity-35 blur-2xl`}
                        />
                        <div className="relative mx-auto h-[104px] w-[104px] overflow-hidden rounded-full border-[3px] border-white/90 shadow-lg ring-2 ring-white/70 md:h-[118px] md:w-[118px]">
                          <Image
                            src={member.image}
                            alt={member.name}
                            width={236}
                            height={236}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      <p className="font-[family-name:var(--font-display)] text-[0.72rem] font-bold uppercase tracking-[0.18em] text-slate-800 md:text-xs">
                        {member.name.replace(/\s+/g, " ").toUpperCase()}
                      </p>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-700">
                        {member.role}
                      </p>
                      <p className="mt-4 max-w-[220px] text-sm leading-snug text-slate-600">{member.teaser}</p>
                      <span className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-600 opacity-0 transition group-hover:opacity-100">
                        View profile →
                      </span>
                    </button>

                    <div
                      className="mt-auto flex justify-center gap-2.5 border-t border-sky-100/80 pt-6"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {member.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-slate-100/90 text-slate-700 shadow-sm transition hover:border-sky-300/80 hover:bg-white hover:text-sky-800"
                          aria-label={link.label}
                        >
                          <SocialIcon type={link.icon} />
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active ? (
          <motion.div
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-md md:p-8"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[min(90vh,720px)] w-full max-w-lg overflow-y-auto rounded-[1.75rem] border border-white/60 bg-white/90 p-6 shadow-[0_40px_100px_rgba(15,23,42,0.2)] backdrop-blur-2xl md:p-9"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-4 rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                aria-label="Close"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>

              <div className="relative mx-auto mb-6 h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-xl ring-2 ring-sky-200/60">
                <Image src={active.image} alt={active.name} width={224} height={224} className="h-full w-full object-cover" />
              </div>

              <p className="text-center text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700">
                {active.role}
              </p>
              <h3
                id={dialogTitleId}
                className="font-[family-name:var(--font-display)] mt-2 text-center text-2xl font-bold text-slate-900 md:text-3xl"
              >
                {active.name}
              </h3>

              <p className="mt-6 text-base leading-relaxed text-slate-700">{active.story}</p>
              <p className="mt-6 rounded-xl border border-sky-100/90 bg-sky-50/80 px-4 py-3 text-sm leading-relaxed text-slate-600">
                <span className="font-semibold text-slate-800">Focus · </span>
                {active.focus}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {active.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-sky-300 hover:text-sky-900"
                  >
                    <SocialIcon type={link.icon} />
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
