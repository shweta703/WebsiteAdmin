"use client";

import { Clock, HandHeart, Heart, BadgeCheck, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { reachOut } from "@/content/contact";
import { RichText } from "@/components/contact/RichText";
import { fadeUp, scaleIn, stagger, still, stillParent } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;

const iconMap = {
  heart: Heart,
  hands: HandHeart,
  badge: BadgeCheck } satisfies Record<string, LucideIcon>;

const toneStyles = {
  coral: { card: "bg-peach", icon: "bg-coral/15 text-coral-ink" },
  teal: { card: "bg-mint", icon: "bg-teal/15 text-teal" },
  gold: { card: "bg-butter", icon: "bg-gold/15 text-gold-ink" } } as const;

export function ReachOut() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="reach-out-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h2
            id="reach-out-title"
            variants={reduce ? still : fadeUp}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {reachOut.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          <motion.div variants={reduce ? still : fadeUp} className="mt-5 max-w-3xl">
            <RichText parts={reachOut.body.parts} />
          </motion.div>
        </motion.div>

        <motion.ul
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          {reachOut.cards.map((card) => {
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
                <div className="mt-3">
                  <RichText parts={card.parts} className="text-base text-deep sm:text-lg" />
                </div>
              </motion.li>
            );
          })}
        </motion.ul>

        <motion.div
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mt-8 flex gap-4 rounded-2xl bg-butter px-5 py-5 shadow-soft sm:items-start sm:px-6"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-ink">
            <Clock aria-hidden="true" className="h-6 w-6" />
          </span>
          <div>
            <p className="font-heading text-lg font-bold text-deep">Office Timings</p>
            <p className="mt-1 text-lg text-deep">{reachOut.timings.lead}</p>
            <p className="mt-1 text-lg font-semibold text-deep">{reachOut.timings.hours}</p>
            <p className="mt-1 text-base text-deep">{reachOut.timings.closed}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
