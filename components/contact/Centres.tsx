"use client";

import { MapPinned, Mail, Phone } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import {
  centreGroups,
  centreMapUrl,
  centresSection,
  formatPhoneDisplay,
  formatPhoneTel,
  type Centre } from "@/content/contact";
import { Button } from "@/components/Button";
import { fadeUp, still } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;
const DESKTOP_COLS = 3;
const COLUMN_STAGGER = 0.2;

function tileVariants(column: number, reduce: boolean): Variants {
  if (reduce) return still;
  return {
    hidden: { opacity: 0, scale: 1.05 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.65, ease: "easeOut", delay: column * COLUMN_STAGGER } } };
}

function CentreCard({
  centre,
  column,
  reduce }: {
  centre: Centre;
  column: number;
  reduce: boolean;
}) {
  const phoneDisplay = formatPhoneDisplay(centre.phone);
  const phoneTel = formatPhoneTel(centre.phone);
  const mapHref = centreMapUrl(centre);

  return (
    <motion.li
      variants={tileVariants(column, reduce)}
      initial="hidden"
      whileInView="show"
      viewport={view}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex h-full min-h-0 flex-col rounded-2xl bg-white p-5 shadow-soft"
    >
      <div className="flex min-h-[3.5rem] flex-wrap items-start gap-2">
        <h4 className="font-heading text-lg font-bold leading-snug text-deep">{centre.name}</h4>
        <span className="inline-flex min-h-8 items-center rounded-full bg-mint px-2.5 py-1 text-xs font-bold tracking-wide text-teal">
          {centre.code}
        </span>
      </div>
      <p className="mt-3 text-base leading-snug text-deep">{centre.contact}</p>
      <a
        href={`tel:${phoneTel}`}
        className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4"
      >
        <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
        {phoneDisplay}
      </a>
      <a
        href={`mailto:${centre.email}`}
        className="mt-1 inline-flex min-h-11 items-start gap-2 text-base font-semibold text-teal underline decoration-teal/40 underline-offset-4"
      >
        <Mail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        <span className="break-words [overflow-wrap:anywhere]">{centre.email}</span>
      </a>
      <div className="mt-auto pt-4">
        <Button href={mapHref} external variant="teal" className="w-full">
          <MapPinned aria-hidden="true" className="h-5 w-5" />
          Google Map
        </Button>
      </div>
    </motion.li>
  );
}

export function Centres() {
  const reduce = useCalmMotion();

  return (
    <section id="centres" className="anchor-offset bg-cream section-y" aria-labelledby="centres-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="centres-title"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
        >
          {centresSection.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>

        <div className="mt-10 space-y-12 lg:mt-12 lg:space-y-14">
          {centreGroups.map((group) => (
            <div key={group.id}>
              <motion.h3
                variants={reduce ? still : fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={view}
                className="font-heading text-2xl font-bold text-deep md:text-3xl"
              >
                {group.title}
              </motion.h3>
              <ul className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.centres.map((centre, index) => (
                  <CentreCard
                    key={`${group.id}-${centre.code}-${centre.name}`}
                    centre={centre}
                    column={index % DESKTOP_COLS}
                    reduce={Boolean(reduce)}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
