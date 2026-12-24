"use client";

import { BookOpen, Briefcase, HandHeart, Home } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { objectives } from "@/content/about";
import { fadeUp, stagger, still, viewportOnce } from "@/lib/motion";

const accents = {
  teal: { number: "text-teal/20", icon: "bg-mint text-teal", edge: "border-teal" },
  coral: { number: "text-coral/25", icon: "bg-peach text-coral-ink", edge: "border-coral" },
  sky: { number: "text-sky/30", icon: "bg-sky-tint text-sky-ink", edge: "border-sky-ink" },
  gold: { number: "text-gold/30", icon: "bg-butter text-gold-ink", edge: "border-gold-ink" } } as const;

const icons = [BookOpen, Briefcase, HandHeart, Home];

export function ObjectivesGrid() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="objectives-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="objectives-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {objectives.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.ul
          className="mt-6 lg:mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={reduce ? still : stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {objectives.cards.map((card, index) => {
            const tone = accents[card.accent as keyof typeof accents];
            const Icon = icons[index];
            return (
              <motion.li
                key={card.number}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`relative overflow-hidden rounded-3xl border-t-4 bg-cream p-6 shadow-soft ${tone.edge}`}
              >
                <span aria-hidden="true" className={`font-heading text-6xl font-bold leading-none ${tone.number}`}>
                  {card.number}
                </span>
                <span className={`mt-4 flex h-12 w-12 items-center justify-center rounded-full ${tone.icon}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-deep">{card.title}</h3>
                <p className="mt-2 text-lg text-deep">{card.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
