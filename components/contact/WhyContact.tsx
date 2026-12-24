"use client";

import { HeartHandshake, ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { whyContact } from "@/content/contact";
import { fadeUp, scaleIn, stagger, still, stillParent } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;

const iconMap = {
  zap: Zap,
  smile: HeartHandshake,
  shield: ShieldCheck } satisfies Record<string, LucideIcon>;

const toneStyles = {
  teal: { card: "bg-mint", icon: "bg-teal/15 text-teal" },
  leaf: { card: "bg-leaf/10", icon: "bg-leaf/15 text-leaf-ink" },
  gold: { card: "bg-butter", icon: "bg-gold/15 text-gold-ink" } } as const;

export function WhyContact() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="why-contact-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="why-contact-title"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
        >
          {whyContact.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>

        <motion.ul
          className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-3"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          {whyContact.cards.map((card) => {
            const Icon = iconMap[card.icon];
            const tone = toneStyles[card.tone];
            return (
              <motion.li
                key={card.title}
                variants={reduce ? still : scaleIn}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={`rounded-2xl p-5 shadow-soft ${tone.card}`}
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-full ${tone.icon}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-deep">{card.title}</h3>
                <p className="mt-2 text-lg text-deep">{card.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
