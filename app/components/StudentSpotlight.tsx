"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const students = [
  {
    name: "Priya Sharma",
    role: "Community lead",
    quote: "We turned one workshop into a chain reaction across schools.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&q=85",
    gradient: "from-teal-500/80 to-cyan-600/40",
  },
  {
    name: "Arjun Patel",
    role: "Facilitator",
    quote: "Leading circles taught me that courage is contagious.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=85",
    gradient: "from-cyan-500/70 to-blue-900/40",
  },
  {
    name: "Ananya Reddy",
    role: "Impact designer",
    quote: "Design isn’t decoration — it’s how young people feel invited in.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&q=85",
    gradient: "from-emerald-500/70 to-teal-900/40",
  },
  {
    name: "Karan Singh",
    role: "Chapter builder",
    quote: "Every city needs a room where youth ideas don’t get laughed off.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&q=85",
    gradient: "from-sky-500/70 to-indigo-900/40",
  },
];

export function StudentSpotlight() {
  return (
    <section className="relative z-[10] -mt-12 scroll-mt-24 pb-28 pt-8">
      <div className="absolute inset-0 bg-gradient-to-b from-[#04060c] via-[#060a12] to-[#03050a]" />

      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-teal-400/75">
            Faces of the movement
          </p>
          <h2 className="font-[family-name:var(--font-display)] mt-4 text-4xl font-extrabold text-white md:text-6xl lg:text-7xl">
            Students{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              rewriting
            </span>{" "}
            what’s possible.
          </h2>
        </motion.div>

        <div className="mt-14 flex gap-8 overflow-x-auto pb-6 pt-4 hide-scrollbar snap-x snap-mandatory md:gap-10">
          {students.map((s, i) => (
            <motion.article
              key={s.name}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -8 }}
              className="group relative w-[min(92vw,440px)] flex-shrink-0 snap-center overflow-hidden rounded-[2rem] glass-dark"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(max-width:768px) 92vw, 440px"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${s.gradient} mix-blend-multiply opacity-90`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060a12] via-[#060a12]/40 to-transparent" />
              </div>
              <div className="relative p-8 md:p-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-teal-300/90">
                  {s.role}
                </span>
                <h3 className="font-[family-name:var(--font-display)] mt-3 text-2xl font-bold text-white md:text-3xl">
                  {s.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 md:text-base">
                  “{s.quote}”
                </p>
                <div className="pointer-events-none absolute -bottom-6 left-10 right-10 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs uppercase tracking-[0.25em] text-slate-600 md:text-left">
          ← Drag or scroll →
        </p>
      </div>
    </section>
  );
}
