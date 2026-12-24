"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { whoWeAre } from "@/content/home";
import { fadeUp, still, viewportOnce } from "@/lib/motion";
import { StatChips } from "@/components/StatChips";

export function WhoWeAre() {
  const reduce = useCalmMotion();

  return (
    <section id={whoWeAre.id} className="anchor-offset bg-white section-y">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {whoWeAre.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p
          className="mt-6 max-w-3xl text-lg"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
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
        <StatChips />
      </div>
    </section>
  );
}
