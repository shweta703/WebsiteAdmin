"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { whoWeAre } from "@/content/home";
import { fadeUp, stagger, still, stillParent, viewportOnce } from "@/lib/motion";
import { chipIcons } from "@/components/iconMap";

export function StatChips() {
  const reduce = useCalmMotion();

  return (
    <motion.ul
      className="mt-8 grid gap-4 md:grid-cols-3"
      variants={reduce ? stillParent : stagger}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {whoWeAre.chips.map((chip, index) => {
        const Icon = chipIcons[chip.icon];
        const tones = [
          { tint: "bg-mint", icon: "text-teal" },
          { tint: "bg-peach", icon: "text-coral-ink" },
          { tint: "bg-butter", icon: "text-gold-ink" },
        ] as const;
        const tone = tones[index % tones.length];
        return (
          <motion.li
            key={`${index}-${chip.text}`}
            variants={reduce ? still : fadeUp}
            className={`flex items-center gap-3 rounded-card p-4 shadow-soft ${tone.tint}`}
          >
            <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white ${tone.icon}`}>
              <Icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <p className="font-semibold leading-snug">{chip.text}</p>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
