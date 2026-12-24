"use client";

import { GraduationCap, Heart, Layers, Sprout, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { whyPrograms } from "@/content/program";
import { fadeUp, stagger, still, stillParent } from "@/lib/motion";
import { programViewport } from "@/components/program/tones";

const icons = [Layers, Heart, GraduationCap, Sprout] satisfies LucideIcon[];
const tones = [
  "border-logo-blue bg-logo-blue-tint text-logo-blue",
  "border-teal bg-mint text-teal",
  "border-sky-ink bg-sky-tint text-sky-ink",
  "border-leaf bg-mint text-leaf-ink",
] as const;

export function WhyProgramsMatter() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-gradient-to-b from-mint to-white section-y" aria-labelledby="why-programs-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="why-programs-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {whyPrograms.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.ul
          className="mt-6 lg:mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {whyPrograms.cards.map((card, index) => {
            const Icon = icons[index];
            const [edge, wash, ink] = tones[index].split(" ");
            return (
              <motion.li
                key={card.title}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`rounded-3xl border-t-4 bg-white p-6 shadow-soft ${edge}`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-full ${wash} ${ink}`}>
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-deep">{card.title}</h3>
                <p className="mt-3 text-lg text-deep">{card.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
