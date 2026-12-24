"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { aboutImage, whoWeAre } from "@/content/about";
import { fadeUp, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";
import { AboutPhoto } from "@/components/about/AboutPhoto";

export function WhoWeAre() {
  const reduce = useCalmMotion();
  const image = aboutImage("who-we-are.webp");

  return (
    <section className="bg-white section-y" aria-labelledby="about-who-title">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2">
        <motion.div variants={reduce ? stillParent : stagger} initial="hidden" whileInView="show" viewport={viewportOnce}>
          <motion.h2
            id="about-who-title"
            variants={reduce ? still : fadeUp}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {whoWeAre.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          <motion.p variants={reduce ? still : fadeUp} className="mt-6 text-lg text-deep">
            {whoWeAre.parts.map((part, i) =>
              part.strong ? (
                <strong key={`${i}-${part.text}`} className="font-bold text-teal">
                  {part.text}
                </strong>
              ) : (
                <span key={`${i}-${part.text}`}>{part.text}</span>
              ),
            )}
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
