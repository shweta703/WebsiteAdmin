"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { wallPartners, wellWishers } from "@/content/donors";
import { fadeUp, still, stillParent } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;
/** Desktop has 5 columns; stagger by column so the wall finishes within ~0.5s. */
const DESKTOP_COLS = 5;
const COLUMN_STAGGER = 0.1;

function tileVariants(column: number, reduce: boolean): Variants {
  if (reduce) return still;
  return {
    hidden: { opacity: 0, scale: 1.05 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.65, ease: "easeOut", delay: column * COLUMN_STAGGER } } };
}

export function WellWishersPartners() {
  const reduce = useCalmMotion();

  return (
    <section
      id="partners"
      className="anchor-offset bg-gradient-to-br from-butter to-cream section-y"
      aria-labelledby="well-wishers-title"
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          variants={reduce ? stillParent : undefined}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h2
            id="well-wishers-title"
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {wellWishers.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          <motion.p
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mt-5 max-w-3xl text-lg text-deep"
          >
            {wellWishers.parts.map((part, i) =>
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

        {wallPartners.length > 0 ? (
          <ul className="mt-8 flex flex-wrap justify-center gap-4 lg:mt-10">
            {wallPartners.map((logo, index) => {
              const column = index % DESKTOP_COLS;
              const eager = index < DESKTOP_COLS;
              return (
                <motion.li
                  key={logo.src}
                  variants={tileVariants(column, Boolean(reduce))}
                  initial="hidden"
                  whileInView="show"
                  viewport={view}
                  whileHover={reduce ? undefined : { y: -4 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex h-[104px] w-[calc(50%-0.5rem)] max-w-[170px] items-center justify-center rounded-2xl border border-deep/10 bg-white p-2.5 shadow-soft hover:shadow-lift md:h-[140px] md:w-[220px] md:max-w-none md:p-3"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    sizes="(min-width: 768px) 196px, 150px"
                    quality={90}
                    priority={eager}
                    className="h-full w-full object-contain"
                  />
                </motion.li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
