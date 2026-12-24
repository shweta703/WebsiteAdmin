"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { aboutImage, vision } from "@/content/about";
import { fadeUp, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";
import { AboutPhoto } from "@/components/about/AboutPhoto";

export function VisionCard() {
  const reduce = useCalmMotion();
  const image = aboutImage("about-1.webp");

  return (
    <section className="bg-white section-y" aria-labelledby="vision-title">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="rounded-3xl bg-gradient-to-br from-logo-blue to-teal p-8 text-white shadow-soft md:p-10"
        >
          <motion.h2 id="vision-title" variants={reduce ? still : fadeUp} className="font-heading text-3xl font-bold md:text-5xl">
            {vision.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-white" />
          </motion.h2>
          <motion.blockquote variants={reduce ? still : fadeUp} className="mt-6">
            <span aria-hidden="true" className="font-heading text-6xl leading-none text-coral">
              “
            </span>
            <p className="text-xl font-semibold leading-snug">{vision.quote}</p>
          </motion.blockquote>
          <motion.p variants={reduce ? still : fadeUp} className="mt-5 text-base text-white">
            {vision.helper}
          </motion.p>
        </motion.div>
        <motion.div
          variants={reduce ? still : scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="overflow-hidden rounded-3xl shadow-soft"
        >
          <AboutPhoto image={image} sizes="(max-width: 768px) 100vw, 50vw" />
        </motion.div>
      </div>
    </section>
  );
}
