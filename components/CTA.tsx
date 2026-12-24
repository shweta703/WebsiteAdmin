"use client";

import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { cta, site } from "@/content/home";
import { fadeUp, still, viewportOnce } from "@/lib/motion";
import { Button } from "@/components/Button";

type CTAAction = {
  href: string;
  label: string;
  variant: "donate" | "teal" | "outline";
  external?: boolean;
};

export function CTA({
  title = cta.title,
  body = cta.body,
  primary,
  secondary,
  note,
  noteClassName = "mt-6 text-lg text-deep",
  showDonate = true,
  reachOutLabel }: {
  title?: string;
  body?: string;
  primary?: CTAAction;
  secondary?: CTAAction;
  note?: React.ReactNode;
  noteClassName?: string;
  /** When false, hide the Donate Now button (e.g. on the donation page). */
  showDonate?: boolean;
  /** Label for the mailto button when showDonate is false. Defaults to "Email Us". */
  reachOutLabel?: string;
} = {}) {
  const reduce = useCalmMotion();
  const main = primary ?? {
    href: site.donationUrl,
    label: cta.donate,
    variant: "donate" as const,
    external: site.donationExternal };
  const side = secondary ?? {
    href: `mailto:${site.email}`,
    label: reachOutLabel ?? cta.email,
    variant: "teal" as const };
  const footnote = note ?? (
    <>
      {cta.partnerLead}{" "}
      <a
        className="font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
        href={`mailto:${site.email}`}
      >
        {site.email}
      </a>
    </>
  );

  return (
    <section className="bg-white px-4 section-y" aria-labelledby="cta-title">
      <motion.div
        className="mx-auto max-w-6xl rounded-card bg-gradient-to-r from-butter to-peach px-6 py-8 text-center shadow-soft md:px-12 md:py-10"
        variants={reduce ? still : fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <h2 id="cta-title" className="font-heading text-3xl font-bold text-deep md:text-5xl">
          {title}
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-deep">{body}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {showDonate ? (
            <Button href={main.href} external={main.external} variant={main.variant} className="w-full sm:w-auto">
              {main.label}
            </Button>
          ) : null}
          <Button href={side.href} external={side.external} variant={side.variant} className="w-full sm:w-auto">
            {side.label}
          </Button>
        </div>
        <p className={noteClassName}>{footnote}</p>
      </motion.div>
    </section>
  );
}
