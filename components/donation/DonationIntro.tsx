"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { donationIntro } from "@/content/donation";
import { fadeUp, stagger, still, stillParent, viewportOnce } from "@/lib/motion";

export function DonationIntro() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="donation-intro-title">
      <motion.div
        className="mx-auto max-w-3xl px-4 text-center"
        variants={reduce ? stillParent : stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <motion.h2
          id="donation-intro-title"
          variants={reduce ? still : fadeUp}
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
        >
          {donationIntro.title}
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p variants={reduce ? still : fadeUp} className="mt-6 text-lg text-deep">
          {donationIntro.paragraph1.parts.map((part, i) =>
            part.strong ? (
              <strong key={`${i}-${part.text}`} className="font-bold text-teal">
                {part.text}
              </strong>
            ) : (
              <span key={`${i}-${part.text}`}>{part.text}</span>
            ),
          )}
        </motion.p>
        <motion.p variants={reduce ? still : fadeUp} className="mt-4 text-lg font-semibold text-deep">
          {donationIntro.paragraph2}
        </motion.p>
      </motion.div>
    </section>
  );
}
