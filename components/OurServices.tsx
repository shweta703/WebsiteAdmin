"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { services } from "@/content/home";
import { fadeUp, stagger, still, stillParent, viewportOnce } from "@/lib/motion";
import { ServiceCard } from "@/components/ServiceCard";

export function OurServices() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-cream section-y" aria-labelledby="services-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="services-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {services.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p
          className="mt-6 max-w-3xl text-lg"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {services.intro}
        </motion.p>
        <motion.ul
          className="mt-6 lg:mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {services.items.map((item, index) => (
            <ServiceCard key={item.title} item={item} index={index} />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
