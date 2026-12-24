"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { donationHeader } from "@/content/donation";
import { fadeUp, stagger, still, stillParent } from "@/lib/motion";

export function DonationHeader() {
  const reduce = useCalmMotion();

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-cream to-peach">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 top-6 h-48 w-48 rounded-full bg-coral/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-gold/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 h-36 w-36 rounded-full bg-teal/20 blur-3xl" />
      </div>
      <motion.div
        className="page-header relative mx-auto max-w-6xl px-4"
        variants={reduce ? stillParent : stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={reduce ? still : fadeUp} className="mb-4 inline-flex text-coral">
          <Heart aria-hidden="true" className="h-8 w-8" strokeWidth={1.75} />
        </motion.div>
        <motion.h1
          variants={reduce ? still : fadeUp}
          className="font-heading text-4xl font-bold text-deep sm:text-5xl"
        >
          {donationHeader.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h1>
        <motion.p variants={reduce ? still : fadeUp} className="mt-5 max-w-3xl text-lg text-deep">
          {donationHeader.subtitle}
        </motion.p>
      </motion.div>
    </header>
  );
}
