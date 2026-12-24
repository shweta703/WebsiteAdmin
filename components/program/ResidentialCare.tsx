"use client";

import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { residentialCare } from "@/content/program";
import { fadeUp, scaleIn, still } from "@/lib/motion";
import { ProgramPhoto } from "@/components/program/ProgramPhoto";
import { SupportLine } from "@/components/program/SupportLine";
import { programTones, programViewport, sectionScroll } from "@/components/program/tones";

export function ResidentialCare() {
  const reduce = useCalmMotion();
  const tone = programTones.coral;

  return (
    <section
      id={residentialCare.id}
      aria-labelledby="residential-title"
      className={`bg-white section-y ${sectionScroll}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <motion.h2
              id="residential-title"
              className="font-heading text-3xl font-bold text-deep md:text-5xl"
              variants={reduce ? still : fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={programViewport}
            >
              {residentialCare.title}
              <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
            </motion.h2>
            <motion.p
              className="mt-6 text-lg text-deep"
              variants={reduce ? still : fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={programViewport}
            >
              {residentialCare.intro}
            </motion.p>
          </div>
          <motion.div
            variants={reduce ? still : scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <ProgramPhoto image={residentialCare.introImage} sizes="(min-width: 1024px) 50vw, 100vw" />
          </motion.div>
        </div>

        <motion.div
          className="mt-8 max-w-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <h3 className="font-heading text-2xl font-bold text-deep">{residentialCare.dailyTitle}</h3>
          <p className="mt-4 text-lg text-deep">{residentialCare.daily}</p>
        </motion.div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <motion.div
            className="lg:order-2"
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <h3 className="font-heading text-2xl font-bold text-deep">{residentialCare.beyondTitle}</h3>
            <p className="mt-4 text-lg text-deep">{residentialCare.beyond}</p>
          </motion.div>
          <motion.div
            className="lg:order-1"
            variants={reduce ? still : scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <ProgramPhoto image={residentialCare.beyondImage} sizes="(min-width: 1024px) 50vw, 100vw" />
          </motion.div>
        </div>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-2">
          <motion.div
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <h3 className="font-heading text-2xl font-bold text-deep">{residentialCare.homesTitle}</h3>
            <ul className="mt-6 grid gap-4">
              {residentialCare.homes.map((home) => (
                <li key={home.title} className={`rounded-3xl border-t-4 bg-cream p-6 shadow-soft ${tone.edge}`}>
                  <span className={`flex h-12 w-12 items-center justify-center rounded-full ${tone.icon}`}>
                    <MapPin aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h4 className="mt-4 font-heading text-xl font-bold text-deep">{home.title}</h4>
                  <p className="mt-3 text-lg text-deep">{home.body}</p>
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            variants={reduce ? still : scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={programViewport}
          >
            <ProgramPhoto
              image={residentialCare.homesImage}
              sizes="(min-width: 1024px) 50vw, 100vw"
              aspect="aspect-[5/6]"
            />
          </motion.div>
        </div>

        <motion.div
          className="mt-8 max-w-3xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={programViewport}
        >
          <h3 className="font-heading text-2xl font-bold text-deep">{residentialCare.whyTitle}</h3>
          <p className="mt-4 text-lg text-deep">{residentialCare.why}</p>
        </motion.div>
        <SupportLine text={residentialCare.support} />
      </div>
    </section>
  );
}
