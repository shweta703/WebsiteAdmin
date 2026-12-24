"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { quote } from "@/content/home";
import { fadeUp, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";

export function QuoteBanner() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-gradient-to-br from-peach to-cream section-y">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[18rem_1fr] md:gap-12">
        <motion.div
          variants={reduce ? still : scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto w-full max-w-xs overflow-hidden rounded-card shadow-soft"
        >
          <Image
            src={quote.image.src}
            alt={quote.image.alt}
            width={quote.image.width}
            height={quote.image.height}
            sizes="320px"
            quality={90}
            className="h-auto w-full"
          />
        </motion.div>
        <div className="relative">
          <span aria-hidden="true" className="font-heading text-7xl leading-none text-coral">
            “
          </span>
          <motion.blockquote
            variants={reduce ? stillParent : stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-2 space-y-3"
          >
            {quote.lines.map((line) => (
              <motion.p key={line} variants={reduce ? still : fadeUp} className="text-xl text-deep">
                {line}
              </motion.p>
            ))}
          </motion.blockquote>
          <motion.h2
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-6 font-heading text-2xl font-bold italic text-deep md:text-3xl"
          >
            {quote.tagline}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
        </div>
      </div>
    </section>
  );
}
