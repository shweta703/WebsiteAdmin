"use client";

import { BookOpen, Briefcase, Home, Layers, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { programOverview } from "@/content/program";
import { fadeUp, stagger, still, stillParent } from "@/lib/motion";
import { programTones, programViewport, type ProgramAccent } from "@/components/program/tones";

const icons = {
  education: BookOpen,
  work: Briefcase,
  path: Layers,
  home: Home } satisfies Record<string, LucideIcon>;

export function ProgramOverview() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="overview-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="overview-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {programOverview.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.ul
          className="mt-6 lg:mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {programOverview.cards.map((card) => {
            const tone = programTones[card.accent as ProgramAccent];
            const Icon = icons[card.icon];
            return (
              <motion.li
                key={card.id}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`flex flex-col rounded-3xl border-t-4 bg-white p-6 shadow-soft ${tone.edge}`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-full ${tone.icon}`}>
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-deep">{card.title}</h3>
                <p className="mt-3 text-lg text-deep">{card.body}</p>
                <a
                  href={`#${card.id}`}
                  className="mt-4 inline-flex min-h-11 items-center font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
                >
                  {programOverview.readMore}
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
