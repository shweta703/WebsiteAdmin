"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { followUs } from "@/content/contact";
import { FacebookIcon, YouTubeIcon } from "@/components/SocialIcons";
import { Button } from "@/components/Button";
import { fadeUp, stagger, still, stillParent } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;

const icons = {
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon } as const;

export function FollowUs() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-white section-y" aria-labelledby="follow-us-title">
      <motion.div
        className="mx-auto max-w-6xl px-4 text-center"
        variants={reduce ? stillParent : stagger}
        initial="hidden"
        whileInView="show"
        viewport={view}
      >
        <motion.h2
          id="follow-us-title"
          variants={reduce ? still : fadeUp}
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
        >
          {followUs.title}
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.div
          variants={reduce ? still : fadeUp}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          {followUs.links.map((link) => {
            const Icon = icons[link.label as keyof typeof icons];
            return (
              <Button
                key={link.label}
                href={link.href}
                external
                variant="outline"
                className="w-full min-w-[12rem] sm:w-auto"
                aria-label={link.ariaLabel}
              >
                {Icon ? <Icon className="h-5 w-5" /> : null}
                {link.label}
              </Button>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
