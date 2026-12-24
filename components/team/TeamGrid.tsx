"use client";

import { motion, type Variants } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import type { TeamPerson } from "@/content/team";
import { executiveLeadership } from "@/content/team";
import { fadeUp, still, viewportOnce } from "@/lib/motion";
import { TeamCard, type TeamCardSize } from "@/components/team/TeamCard";

const tones = {
  white: "bg-white",
  butter: "bg-gradient-to-br from-butter to-cream",
  mint: "bg-mint",
  cream: "bg-cream" } as const;

const ringByTone = {
  white: "ring-mint",
  butter: "ring-teal/25",
  mint: "ring-teal/30",
  cream: "ring-peach" } as const;

const sizePresets = {
  /** Row 1 — ~136px mobile, ~176px desktop */
  row1: {
    sizeClass: "w-[8.5rem] lg:w-[11rem]",
    sizes: "(min-width: 1024px) 176px, 136px" },
  /** Row 2 — ~128px mobile, ~160px desktop */
  row2: {
    sizeClass: "w-32 lg:w-40",
    sizes: "(min-width: 1024px) 160px, 128px" },
  /** Row 3 — ~112px mobile, ~144px desktop */
  row3: {
    sizeClass: "w-28 lg:w-36",
    sizes: "(min-width: 1024px) 144px, 112px" },
  /** Other sections — ~112px mobile, ~128px desktop */
  section: {
    sizeClass: "w-28 lg:w-32",
    sizes: "(min-width: 1024px) 128px, 112px" } } as const;

const viewOnce = { once: true, amount: 0.2 } as const;

function cardVariants(column: number, reduce: boolean): Variants {
  if (reduce) return still;
  return {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: "easeOut", delay: column * 0.06 } } };
}

function itemClassForColumns(columns: 2 | 3 | 4): string {
  if (columns === 2) {
    return "w-full max-w-sm md:w-[calc(50%-0.75rem)]";
  }
  if (columns === 3) {
    return "w-full max-w-sm md:w-[calc(33.333%-1rem)]";
  }
  return "w-full max-w-sm sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]";
}

function CardRow({
  people,
  size,
  ringClass,
  itemClass,
  priorityCount = 0,
  maxWidthClass = "max-w-5xl",
  columnsPerRow = 4,
  bioAlign = "justify" }: {
  people: TeamPerson[];
  size: TeamCardSize;
  ringClass: string;
  /** Width classes per card; flex-wrap + justify-center centres incomplete rows. */
  itemClass: string;
  priorityCount?: number;
  maxWidthClass?: string;
  /** Used so stagger delay repeats by column, not raw index. */
  columnsPerRow?: number;
  bioAlign?: "justify" | "left";
}) {
  const reduce = useCalmMotion();

  return (
    <ul className={`mx-auto flex w-full ${maxWidthClass} flex-wrap items-stretch justify-center gap-6`}>
      {people.map((person, index) => {
        const column = index % columnsPerRow;
        return (
          <motion.li
            key={person.slug}
            className={`min-w-0 ${itemClass}`}
            variants={cardVariants(column, Boolean(reduce))}
            initial="hidden"
            whileInView="show"
            viewport={viewOnce}
          >
            <TeamCard
              person={person}
              priority={index < priorityCount}
              size={size}
              ringClass={ringClass}
              bioAlign={bioAlign}
            />
          </motion.li>
        );
      })}
    </ul>
  );
}

function ExecutiveHierarchy({ ringClass, priorityCount }: { ringClass: string; priorityCount: number }) {
  const row1 = [...executiveLeadership.row1];
  const row2 = [...executiveLeadership.row2];
  const row3 = [...executiveLeadership.row3];

  return (
    <div className="mt-6 space-y-8 lg:mt-8">
      {/*
        Mobile: 1 col (President → Secretary → Treasurer).
        Tablet: 2 cols (2 + 1 centred via flex-wrap).
        Desktop: 3 centred.
      */}
      {/* Bios left-aligned: justify left large word gaps in these narrow cards. */}
      <CardRow
        people={row1}
        size={sizePresets.row1}
        ringClass={ringClass}
        itemClass="w-full max-w-sm md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
        priorityCount={priorityCount}
        maxWidthClass="max-w-4xl"
        columnsPerRow={3}
        bioAlign="left"
      />

      <CardRow
        people={row2}
        size={sizePresets.row2}
        ringClass={ringClass}
        itemClass="w-full max-w-sm md:w-[calc(50%-0.75rem)]"
        priorityCount={Math.max(priorityCount - 3, 0)}
        maxWidthClass="max-w-2xl"
        columnsPerRow={2}
        bioAlign="left"
      />

      <CardRow
        people={row3}
        size={sizePresets.row3}
        ringClass={ringClass}
        itemClass="w-full max-w-sm md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
        priorityCount={0}
        maxWidthClass="max-w-5xl"
        columnsPerRow={4}
        bioAlign="left"
      />
    </div>
  );
}

export function TeamGrid({
  id,
  title,
  subtitle,
  people,
  tone,
  kind = "grid",
  centred = false,
  columns = 4,
  priorityCount = 0 }: {
  id: string;
  title: string;
  subtitle?: string;
  people: TeamPerson[];
  tone: keyof typeof tones;
  kind?: "executive" | "grid";
  centred?: boolean;
  columns?: 2 | 3 | 4;
  priorityCount?: number;
}) {
  const reduce = useCalmMotion();
  const ringClass = ringByTone[tone];
  const headingAlign = centred ? "text-center" : "";
  const accentAlign = centred ? "mx-auto" : "";
  const subtitleAlign = centred ? "mx-auto text-center" : "";

  return (
    <section id={id} className={`anchor-offset section-y ${tones[tone]}`} aria-labelledby={`${id}-title`}>
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id={`${id}-title`}
          className={`font-heading text-3xl font-bold text-deep md:text-5xl ${headingAlign}`}
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {title}
          <span aria-hidden="true" className={`mt-3 block h-1 w-16 rounded-full bg-logo-blue ${accentAlign}`} />
        </motion.h2>
        {subtitle ? (
          <motion.p
            className={`mt-4 max-w-3xl text-lg text-deep ${subtitleAlign}`}
            variants={reduce ? still : fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {subtitle}
          </motion.p>
        ) : null}

        {kind === "executive" ? (
          <ExecutiveHierarchy ringClass={ringClass} priorityCount={Math.max(priorityCount, 5)} />
        ) : (
          <div className="mt-6 lg:mt-8">
            <CardRow
              people={people}
              size={sizePresets.section}
              ringClass={ringClass}
              itemClass={itemClassForColumns(columns)}
              priorityCount={Math.max(priorityCount, 4)}
              maxWidthClass={columns === 3 ? "max-w-4xl" : columns === 2 ? "max-w-2xl" : "max-w-5xl"}
              columnsPerRow={columns}
            />
          </div>
        )}
      </div>
    </section>
  );
}
