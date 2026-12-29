"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { liveImpactIntro } from "@/content/liveImpact";
import { fadeUp, stagger, still, stillParent } from "@/lib/motion";

export function LiveImpactHeader() {
  const reduce = useCalmMotion();

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-cream to-mint">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 top-6 h-48 w-48 rounded-full bg-coral/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-teal/20 blur-3xl" />
      </div>
      <motion.div
        className="page-header relative mx-auto max-w-6xl px-4"
        variants={reduce ? stillParent : stagger}
        initial="hidden"
        animate="show"
      >
        <motion.h1 variants={reduce ? still : fadeUp} className="font-heading text-4xl font-bold text-deep sm:text-5xl">
          {liveImpactIntro.title}
        </motion.h1>
        <motion.p variants={reduce ? still : fadeUp} className="mt-3 max-w-3xl font-heading text-2xl font-semibold text-teal">
          {liveImpactIntro.subtitle}
        </motion.p>
        <motion.p variants={reduce ? still : fadeUp} className="mt-3 max-w-3xl text-lg text-deep">
          {liveImpactIntro.story}
        </motion.p>
        <motion.p variants={reduce ? still : fadeUp} className="mt-4">
          <Link href={liveImpactIntro.loginHref} className="text-sm font-semibold text-teal underline">
            {liveImpactIntro.loginLabel}
          </Link>
        </motion.p>
      </motion.div>
    </header>
  );
}
