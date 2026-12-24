"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { partnersInImpact } from "@/content/donors";
import { serviceIcons } from "@/components/iconMap";
import { fadeUp, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;

export function PartnersInImpact() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="partners-impact-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h2
            id="partners-impact-title"
            variants={reduce ? still : fadeUp}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {partnersInImpact.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>

          <motion.p variants={reduce ? still : fadeUp} className="mt-6 text-lg text-deep">
            {partnersInImpact.paragraph1.parts.map((part, i) =>
              part.strong ? (
                <strong key={`${i}-${part.text}`} className="font-bold text-teal">
                  {part.text}
                </strong>
              ) : (
                <span key={`${i}-${part.text}`}>{part.text}</span>
              ),
            )}
          </motion.p>

          <motion.ul
            variants={reduce ? stillParent : stagger}
            className="mt-5 flex flex-wrap gap-3"
            aria-label="Areas of support"
          >
            {partnersInImpact.chips.map((chip) => {
              const Icon = serviceIcons[chip.icon];
              return (
                <motion.li
                  key={chip.label}
                  variants={reduce ? still : fadeUp}
                  className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1.5 text-sm font-semibold text-teal"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {chip.label}
                </motion.li>
              );
            })}
          </motion.ul>

          <motion.p variants={reduce ? still : fadeUp} className="mt-6 text-lg text-deep">
            {partnersInImpact.paragraph2}
          </motion.p>
        </motion.div>

        <motion.ul
          className="flex flex-col gap-4"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          {partnersInImpact.moments.map((moment) => {
            const Icon = serviceIcons[moment.icon];
            return (
              <motion.li
                key={moment.title}
                variants={reduce ? still : scaleIn}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="flex items-start gap-4 rounded-card bg-cream p-5 shadow-soft"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mint text-teal">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <p className="pt-2 font-heading text-base font-semibold text-deep sm:text-lg">{moment.title}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      <motion.blockquote
        className="mx-auto mt-10 max-w-6xl px-4 lg:mt-12"
        variants={reduce ? still : fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <div className="flex gap-4 rounded-card bg-peach/70 px-5 py-5 shadow-soft sm:px-8 sm:py-6">
          <Quote aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-coral" strokeWidth={1.75} />
          <p className="font-heading text-lg font-semibold text-deep sm:text-xl">{partnersInImpact.quote}</p>
        </div>
      </motion.blockquote>
    </section>
  );
}
