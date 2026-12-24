"use client";

import { Building2, Users } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { aboutImage, mission } from "@/content/about";
import { fadeUp, motionTokens, slideInRight, stagger, still, viewportOnce } from "@/lib/motion";
import { AboutPhoto } from "@/components/about/AboutPhoto";

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -motionTokens.slide },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: motionTokens.durationSlow, ease: "easeOut" } } };

const icons = [Users, Building2];

export function MissionCards() {
  const reduce = useCalmMotion();
  const image = aboutImage("about-2.webp");

  return (
    <section className="bg-gradient-to-br from-butter to-cream section-y" aria-labelledby="mission-title">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <motion.div
          className="order-1 lg:order-2"
          variants={reduce ? still : slideInRight}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.h2
            id="mission-title"
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {mission.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          <motion.ol
            className="mt-8 grid gap-4"
            variants={reduce ? still : stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {mission.cards.map((card, index) => {
              const Icon = icons[index];
              return (
                <motion.li
                  key={card.number}
                  variants={reduce ? still : fadeUp}
                  whileHover={reduce ? undefined : { y: -6 }}
                  className="rounded-3xl bg-white p-6 shadow-soft"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-logo-blue font-heading text-xl font-bold text-white">
                      {card.number}
                    </span>
                    <div>
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal">
                        <Icon aria-hidden="true" className="h-6 w-6" />
                      </span>
                      <p className="mt-3 text-lg text-deep">{card.body}</p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </motion.ol>
          <p className="mt-4 text-left text-base text-deep">{mission.helper}</p>
        </motion.div>
        <motion.div
          variants={reduce ? still : slideInLeft}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="order-2 overflow-hidden rounded-3xl shadow-soft lg:order-1"
        >
          <AboutPhoto image={image} sizes="(max-width: 768px) 100vw, 50vw" />
        </motion.div>
      </div>
    </section>
  );
}
