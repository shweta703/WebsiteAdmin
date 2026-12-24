"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { galleryIntro } from "@/content/gallery";
import { fadeUp, stagger, still, stillParent } from "@/lib/motion";

export function GalleryHeader() {
  const reduce = useCalmMotion();

  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-cream to-mint">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-8 top-6 h-48 w-48 rounded-full bg-coral/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-teal/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 h-36 w-36 rounded-full bg-sunshine/30 blur-3xl" />
      </div>
      <motion.div
        className="page-header relative mx-auto max-w-6xl px-4"
        variants={reduce ? stillParent : stagger}
        initial="hidden"
        animate="show"
      >
        <motion.h1
          variants={reduce ? still : fadeUp}
          className="font-heading text-4xl font-bold text-deep sm:text-5xl"
        >
          {galleryIntro.title}
        </motion.h1>
        <motion.p variants={reduce ? still : fadeUp} className="mt-3 max-w-3xl font-heading text-2xl font-semibold text-teal">
          {galleryIntro.subtitle}
        </motion.p>
        <motion.h2
          variants={reduce ? still : fadeUp}
          className="mt-3 font-heading text-2xl font-bold text-deep"
        >
          {galleryIntro.storyTitle}
        </motion.h2>
        <motion.p variants={reduce ? still : fadeUp} className="mt-3 max-w-3xl text-lg text-deep">
          {galleryIntro.story}
        </motion.p>
      </motion.div>
    </header>
  );
}
