"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { gallery } from "@/content/about";
import { fadeUp, still, viewportOnce } from "@/lib/motion";

export function ClassroomGallery() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="gallery-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          className="flex flex-col items-center gap-4 rounded-card bg-cream px-6 py-5 text-center shadow-soft sm:flex-row sm:justify-between sm:text-left"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <h2 id="gallery-title" className="font-heading text-2xl font-bold text-deep md:text-3xl">
            {gallery.title}
          </h2>
          <Link
            href={gallery.href}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-6 font-heading text-lg font-bold text-white shadow-soft"
          >
            {gallery.button}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
