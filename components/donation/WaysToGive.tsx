"use client";

import { HeartPulse, Home, Package, Users, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import {
  donateButtonExternal,
  donateButtonHref,
  waysToGive,
  type GiveIcon } from "@/content/donation";
import { Button } from "@/components/Button";
import { DonationPhoto } from "@/components/donation/DonationPhoto";
import { fadeUp, motionTokens, scaleIn, stagger, still, stillParent, viewportOnce } from "@/lib/motion";

const giveIcons: Record<GiveIcon, LucideIcon> = {
  home: Home,
  heartPulse: HeartPulse,
  package: Package,
  users: Users };

export function WaysToGive() {
  const reduce = useCalmMotion();
  const external = donateButtonExternal();

  return (
    <section id={waysToGive.id} className="anchor-offset bg-white section-y" aria-labelledby="ways-to-give-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.h2
            id="ways-to-give-title"
            variants={reduce ? still : fadeUp}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {waysToGive.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          {!donateButtonExternal() ? (
            <motion.p variants={reduce ? still : fadeUp} className="mt-4 text-lg text-deep">
              {waysToGive.emailHint}
            </motion.p>
          ) : null}
        </motion.div>

        <div className="mt-6 lg:mt-8 flex flex-col gap-10 md:gap-14">
          {waysToGive.rows.map((row, index) => {
            const photoLeft = index % 2 === 0;
            return (
              <motion.article
                key={row.id}
                variants={reduce ? still : fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid items-center gap-6 md:grid-cols-2 md:gap-10"
              >
                <div className={photoLeft ? "md:order-2" : "md:order-1"}>
                  <h3 className="font-heading text-2xl font-bold text-deep md:text-3xl">{row.heading}</h3>
                  {row.subheading ? (
                    <p className="mt-2 font-heading text-xl font-semibold text-teal">{row.subheading}</p>
                  ) : null}
                  {row.body ? <p className="mt-3 text-lg text-deep">{row.body}</p> : null}

                  {row.listLead ? <p className="mt-3 text-lg text-deep">{row.listLead}</p> : null}
                  {row.listItems ? (
                    <ul className="mt-4 space-y-3">
                      {row.listItems.map((item) => {
                        const Icon = giveIcons[item.icon];
                        return (
                          <li key={item.label} className="flex items-start gap-3 text-lg text-deep">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint text-teal">
                              <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
                            </span>
                            <span>{item.label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                  {row.closing ? (
                    <p className="mt-4 text-lg font-semibold text-deep">{row.closing}</p>
                  ) : null}

                  {row.optionsLabel && row.tiles ? (
                    <>
                      <p className="mt-5 font-heading text-lg font-bold text-deep">{row.optionsLabel}</p>
                      <motion.ul
                        className="mt-3 grid gap-3 sm:grid-cols-2"
                        variants={reduce ? stillParent : stagger}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                      >
                        {row.tiles.map((tile) => (
                          <motion.li
                            key={tile.amount}
                            variants={reduce ? still : fadeUp}
                            whileHover={reduce ? undefined : { y: -motionTokens.lift }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="rounded-3xl border border-teal/15 bg-butter/60 p-5 shadow-soft"
                          >
                            <p className="font-heading text-xl font-bold text-deep">{tile.amount}</p>
                            <p className="mt-2 text-base text-deep">{tile.detail}</p>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </>
                  ) : null}

                  <div className="mt-6">
                    <Button
                      href={donateButtonHref(row.mailSubject)}
                      external={external}
                      variant="donate"
                      className="w-full sm:w-auto"
                    >
                      {row.buttonLabel}
                    </Button>
                  </div>
                </div>

                <motion.div
                  variants={reduce ? still : scaleIn}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewportOnce}
                  className={`mx-auto w-full ${photoLeft ? "md:order-1" : "md:order-2"}`}
                  style={{ maxWidth: row.image.width }}
                >
                  <DonationPhoto
                    image={row.image}
                    sizes={
                      row.image.width < 500
                        ? `${row.image.width}px`
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                  />
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
