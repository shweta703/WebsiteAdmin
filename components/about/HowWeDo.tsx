"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { aboutImage, howWeDo } from "@/content/about";
import { newTabProps } from "@/lib/links";
import { fadeUp, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";
import { serviceIcons } from "@/components/iconMap";
import { AboutPhoto } from "@/components/about/AboutPhoto";

const washes = ["bg-white", "bg-mint", "bg-peach", "bg-butter", "bg-white"] as const;

export function HowWeDo() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-cream section-y" aria-labelledby="how-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.h2
            id="how-title"
            variants={reduce ? still : fadeUp}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {howWeDo.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          <motion.p variants={reduce ? still : fadeUp} className="mt-4 max-w-3xl text-lg text-deep">
            {howWeDo.subtitle}
          </motion.p>
        </motion.div>
        <div className="mt-6 lg:mt-8 flex flex-col gap-6">
          {howWeDo.rows.map((row, index) => {
            const Icon = serviceIcons[row.icon as keyof typeof serviceIcons];
            const image = aboutImage(row.image);
            const flipped = index % 2 === 1;
            return (
              <motion.article
                key={row.title}
                variants={reduce ? still : fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className={`grid items-center gap-6 rounded-3xl p-6 shadow-soft md:grid-cols-2 md:p-8 ${washes[index]}`}
              >
                <div className={flipped ? "md:order-2" : ""}>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint text-teal">
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-deep">{row.title}</h3>
                  <p className="mt-3 text-lg text-deep">{row.body}</p>
                  {"href" in row && row.href ? (
                    row.href.startsWith("/") ? (
                      <Link
                        href={row.href}
                        className="mt-4 inline-flex min-h-12 items-center font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
                      >
                        {howWeDo.visitAakruti}
                      </Link>
                    ) : (
                      <a
                        href={row.href}
                        {...newTabProps(row.href.startsWith("http"))}
                        className="mt-4 inline-flex min-h-12 items-center font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
                      >
                        {howWeDo.visitAakruti}
                      </a>
                    )
                  ) : null}
                </div>
                <motion.div
                  variants={reduce ? still : scaleIn}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportOnce}
                  className={`mx-auto w-full overflow-hidden rounded-3xl shadow-soft ${flipped ? "md:order-1" : ""}`}
                  style={{ maxWidth: image.width }}
                >
                  <AboutPhoto image={image} sizes="(max-width: 768px) 100vw, 50vw" />
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
