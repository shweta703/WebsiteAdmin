"use client";

import { BadgeCheck, HandHeart, ShieldCheck, Users, Wrench, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { assistedEmployment } from "@/content/program";
import { fadeUp, scaleIn, stagger, still, stillParent } from "@/lib/motion";
import { ProgramPhoto } from "@/components/program/ProgramPhoto";
import { SupportLine } from "@/components/program/SupportLine";
import { programTones, programViewport, sectionScroll } from "@/components/program/tones";

const icons = {
  shield: ShieldCheck,
  users: Users,
  decision: HandHeart,
  tools: Wrench,
  badge: BadgeCheck } satisfies Record<string, LucideIcon>;

export function AssistedEmployment() {
  const reduce = useCalmMotion();
  const tone = programTones.gold;

  return (
    <section
      id={assistedEmployment.id}
      aria-labelledby="assisted-title"
      className={`bg-gradient-to-br from-butter to-cream section-y ${sectionScroll}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="assisted-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {assistedEmployment.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p
          className="mt-6 max-w-3xl text-lg text-deep"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {assistedEmployment.intro}
        </motion.p>
        <motion.div
          className="mt-6 lg:mt-8 max-w-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <h3 className="font-heading text-2xl font-bold text-deep">{assistedEmployment.approachTitle}</h3>
          <p className="mt-4 text-lg text-deep">{assistedEmployment.approach}</p>
        </motion.div>

        <div className="mt-6 lg:mt-8 grid gap-6 md:grid-cols-3">
          {assistedEmployment.photos.map((image) => (
            <motion.div
              key={image.src}
              variants={reduce ? still : scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={programViewport}
            >
              <ProgramPhoto image={image} sizes="(min-width: 768px) 30vw, 100vw" aspect="aspect-[4/5]" />
            </motion.div>
          ))}
        </div>

        <motion.h3
          className="mt-8 font-heading text-2xl font-bold text-deep md:text-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {assistedEmployment.featuresTitle}
        </motion.h3>
        <motion.ul
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {assistedEmployment.features.map((feature) => {
            const Icon = icons[feature.icon];
            return (
              <motion.li
                key={feature.title}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`rounded-3xl border-t-4 bg-white p-6 shadow-soft ${tone.edge}`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-full ${tone.icon}`}>
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h4 className="mt-4 font-heading text-xl font-bold text-deep">{feature.title}</h4>
                <p className="mt-3 text-lg text-deep">{feature.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>

        <motion.div
          className="mt-8 max-w-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <h3 className="font-heading text-2xl font-bold text-deep">{assistedEmployment.transitionTitle}</h3>
          <p className="mt-4 text-lg text-deep">{assistedEmployment.transition}</p>
          <h3 className="mt-8 font-heading text-2xl font-bold text-deep">{assistedEmployment.whyTitle}</h3>
          <p className="mt-4 text-lg text-deep">{assistedEmployment.why}</p>
        </motion.div>
        <SupportLine text={assistedEmployment.support} />
      </div>
    </section>
  );
}
