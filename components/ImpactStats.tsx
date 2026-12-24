"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { impact } from "@/content/home";
import type { TextPart } from "@/content/donation";
import { fadeUp, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";
import { impactIcons } from "@/components/iconMap";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export function ImpactStats({
  title = impact.title,
  intro = impact.intro,
  introParts,
  tone = "dark" }: {
  title?: string;
  intro?: string;
  introParts?: TextPart[];
  tone?: "dark" | "light";
} = {}) {
  const reduce = useCalmMotion();
  const light = tone === "light";

  return (
    <section
      className={
        light
          ? "bg-gradient-to-br from-butter to-cream section-y text-deep"
          : "bg-gradient-to-br from-logo-blue to-teal section-y text-white"
      }
      aria-labelledby="impact-title"
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="impact-title"
          className="font-heading text-3xl font-bold md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {title}
          <span
            aria-hidden="true"
            className={`mt-3 block h-1 w-16 rounded-full ${light ? "bg-logo-blue" : "bg-white"}`}
          />
        </motion.h2>
        <motion.p
          className={`mt-6 max-w-3xl text-lg ${light ? "text-deep" : "text-white"}`}
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {introParts
            ? introParts.map((part, i) =>
                part.strong ? (
                  <strong key={`${i}-${part.text}`} className="font-bold text-teal">
                    {part.text}
                  </strong>
                ) : (
                  <span key={`${i}-${part.text}`}>{part.text}</span>
                ),
              )
            : intro}
        </motion.p>
        <motion.ul
          className="mt-6 lg:mt-8 grid gap-5 md:grid-cols-3"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {impact.stats.map((stat, index) => {
            const Icon = impactIcons[stat.icon];
            const badge = index === 1 ? "bg-mint text-teal" : "bg-sunshine text-deep";
            return (
              <motion.li
                key={stat.label}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className={
                  light
                    ? "rounded-card border border-teal/10 bg-white p-6 text-deep shadow-soft"
                    : "rounded-card border border-white/20 bg-white/10 p-6 text-white shadow-soft"
                }
              >
                <motion.span
                  variants={reduce ? still : scaleIn}
                  className={`flex h-14 w-14 items-center justify-center rounded-full ${badge}`}
                >
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </motion.span>
                <p className="mt-4 font-heading text-5xl font-bold">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-lg font-semibold">{stat.label}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
