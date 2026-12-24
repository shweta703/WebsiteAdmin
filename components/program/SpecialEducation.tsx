"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { specialEducation } from "@/content/program";
import { fadeUp, scaleIn, stagger, still, stillParent } from "@/lib/motion";
import { ProgramPhoto } from "@/components/program/ProgramPhoto";
import { SupportLine } from "@/components/program/SupportLine";
import { programTones, programViewport, sectionScroll } from "@/components/program/tones";

export function SpecialEducation() {
  const reduce = useCalmMotion();
  const tone = programTones.sky;

  return (
    <section
      id={specialEducation.id}
      aria-labelledby="special-education-title"
      className={`bg-white section-y ${sectionScroll}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="special-education-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {specialEducation.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p
          className="mt-6 max-w-3xl text-lg text-deep"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {specialEducation.intro}
        </motion.p>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <motion.div
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <h3 className="font-heading text-2xl font-bold text-deep">{specialEducation.approachTitle}</h3>
            <p className="mt-4 text-lg text-deep">{specialEducation.approach}</p>
          </motion.div>
          <motion.div
            variants={reduce ? still : scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <ProgramPhoto image={specialEducation.approachImage} sizes="(min-width: 1024px) 50vw, 100vw" />
          </motion.div>
        </div>

        <motion.h3
          className="mt-8 font-heading text-2xl font-bold text-deep md:text-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {specialEducation.componentsTitle}
        </motion.h3>
        <motion.ul
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {specialEducation.components.map((item) => (
            <motion.li
              key={item.title}
              variants={reduce ? still : fadeUp}
              whileHover={reduce ? undefined : { y: -6 }}
              className={`overflow-hidden rounded-3xl border-t-4 bg-white shadow-soft ${tone.edge}`}
            >
              <ProgramPhoto image={item.image} sizes="(min-width: 768px) 45vw, 100vw" framed={false} />
              <div className="p-6">
                <h4 className="font-heading text-2xl font-bold text-deep">{item.title}</h4>
                <p className="mt-3 text-lg text-deep">{item.body}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <motion.figure
          className="mt-8 rounded-3xl border-l-4 border-sky-ink bg-sky-tint px-6 py-8 shadow-soft"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <figcaption className="font-heading text-lg font-bold text-deep">{specialEducation.impactTitle}</figcaption>
          <blockquote className="mt-3 text-xl font-medium text-deep">{specialEducation.impact}</blockquote>
        </motion.figure>
        <p className="mt-4 text-base text-deep">{specialEducation.helper}</p>
        <SupportLine text={specialEducation.support} />
      </div>
    </section>
  );
}
