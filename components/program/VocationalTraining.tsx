"use client";

import { Briefcase, CalendarDays, ClipboardCheck, Target, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { vocationalTraining } from "@/content/program";
import { fadeUp, scaleIn, stagger, still, stillParent } from "@/lib/motion";
import { ProgramPhoto } from "@/components/program/ProgramPhoto";
import { SupportLine } from "@/components/program/SupportLine";
import { programTones, programViewport, sectionScroll } from "@/components/program/tones";

const icons = {
  calendar: CalendarDays,
  target: Target,
  work: Briefcase,
  check: ClipboardCheck } satisfies Record<string, LucideIcon>;

export function VocationalTraining() {
  const reduce = useCalmMotion();
  const tone = programTones.teal;

  return (
    <section
      id={vocationalTraining.id}
      aria-labelledby="vocational-title"
      className={`bg-mint section-y ${sectionScroll}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="vocational-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {vocationalTraining.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p
          className="mt-6 max-w-3xl text-lg text-deep"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {vocationalTraining.intro}
        </motion.p>

        <div className="mt-6 lg:mt-8 grid gap-6 md:grid-cols-2">
          {vocationalTraining.photos.map((image) => (
            <motion.div
              key={image.src}
              variants={reduce ? still : scaleIn}
              initial="hidden"
              whileInView="show"
              viewport={programViewport}
            >
              <ProgramPhoto image={image} sizes="(min-width: 768px) 45vw, 100vw" />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-8 max-w-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <h3 className="font-heading text-2xl font-bold text-deep">{vocationalTraining.approachTitle}</h3>
          <p className="mt-4 text-lg text-deep">{vocationalTraining.approach}</p>
        </motion.div>

        <motion.h3
          className="mt-8 font-heading text-2xl font-bold text-deep md:text-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {vocationalTraining.goalsTitle}
        </motion.h3>
        <motion.ul
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          {vocationalTraining.goals.map((goal) => {
            const Icon = icons[goal.icon];
            return (
              <motion.li
                key={goal.title}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`rounded-3xl border-t-4 bg-white p-6 shadow-soft ${tone.edge}`}
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-full ${tone.icon}`}>
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h4 className="mt-4 font-heading text-xl font-bold text-deep">{goal.title}</h4>
                <p className="mt-3 text-lg text-deep">{goal.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <motion.div
            className="lg:order-2"
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <h3 className="font-heading text-2xl font-bold text-deep">{vocationalTraining.transitionTitle}</h3>
            <p className="mt-4 text-lg text-deep">{vocationalTraining.transition}</p>
          </motion.div>
          <motion.div
            className="lg:order-1"
            variants={reduce ? still : scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <ProgramPhoto image={vocationalTraining.goalsImage} sizes="(min-width: 1024px) 50vw, 100vw" aspect="aspect-[5/6]" />
          </motion.div>
        </div>

        <motion.div
          className="mt-8 max-w-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <h3 className="font-heading text-2xl font-bold text-deep">{vocationalTraining.whyTitle}</h3>
          <p className="mt-4 text-lg text-deep">{vocationalTraining.why}</p>
        </motion.div>
        <SupportLine text={vocationalTraining.support} />
      </div>
    </section>
  );
}
