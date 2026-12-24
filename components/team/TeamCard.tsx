"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import type { TeamPerson } from "@/content/team";
import { scaleIn, still } from "@/lib/motion";

export type TeamCardSize = {
  /** Tailwind width classes for the circle. */
  sizeClass: string;
  /** next/image sizes matching the rendered circle. */
  sizes: string;
};

export function TeamCard({
  person,
  priority = false,
  size,
  ringClass,
  bioAlign = "justify" }: {
  person: TeamPerson;
  priority?: boolean;
  size: TeamCardSize;
  /** Thin accent ring that matches the section tint. */
  ringClass: string;
  /** Description alignment. Use left when justify leaves wide word gaps. */
  bioAlign?: "justify" | "left";
}) {
  const reduce = useCalmMotion();
  // Zoom below 1: contain + bottom anchor so the photo's bottom sits on the circle (no flat edge / blue band under it).
  const zoomOut = person.zoom < 1;
  const objectFitClass = zoomOut ? "object-contain" : "object-cover";
  const transformOrigin = zoomOut ? "center bottom" : "center top";
  // Horizontal framing uses translateX on the scaled wrapper (object-position x is a no-op for tall cover crops).
  const objectPosition = zoomOut
    ? `50% calc(100% + ${person.y}%)`
    : `50% calc(10% + ${person.y}%)`;
  const bioAlignClass =
    bioAlign === "left"
      ? "text-left"
      : "text-justify [text-align-last:left] [text-justify:inter-word]";

  return (
    <article className="group flex h-full w-full flex-col rounded-2xl border border-deep/10 bg-white px-6 py-5 text-center shadow-soft transition-transform duration-300 hover:-translate-y-1.5">
      <motion.span
        variants={reduce ? still : scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className={`relative mx-auto block aspect-square shrink-0 overflow-hidden rounded-full border-4 border-white bg-team-sky shadow-soft ring-2 ${ringClass} ${size.sizeClass}`}
      >
        <span
          className="absolute inset-0"
          style={{
            transform: `translateX(${person.x}%) scale(${person.zoom})`,
            transformOrigin }}
        >
          <Image
            src={person.card}
            alt={person.alt}
            width={person.cardWidth}
            height={person.cardHeight}
            sizes={size.sizes}
            quality={90}
            priority={priority}
            placeholder="blur"
            blurDataURL={person.blurDataURL}
            className={`pointer-events-none h-full w-full ${objectFitClass}`}
            style={{ objectPosition }}
            draggable={false}
          />
        </span>
      </motion.span>

      <div className="mt-4 flex min-w-0 flex-1 flex-col">
        <h3 className="break-words font-heading text-base font-bold text-deep sm:text-lg">{person.name}</h3>
        {person.role ? <p className="mt-1 break-words text-sm text-teal">{person.role}</p> : null}
        {person.qualification ? <p className="mt-1 break-words text-sm text-deep/70">{person.qualification}</p> : null}
        {person.focus ? (
          <p className="mt-2 break-words text-sm font-semibold text-deep">{person.focus}</p>
        ) : null}
        {person.bio ? (
          <p
            className={`-mx-3 mt-2 w-auto self-stretch break-words text-[15px] leading-[1.6] text-deep/80 text-pretty hyphens-manual [overflow-wrap:break-word] ${bioAlignClass}`}
          >
            {person.bio}
          </p>
        ) : null}
      </div>
    </article>
  );
}
