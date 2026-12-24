"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { headOffice } from "@/content/contact";
import { Button } from "@/components/Button";
import { fadeUp, scaleIn, stagger, still, stillParent } from "@/lib/motion";

const view = { once: true, amount: 0.2 } as const;

export function HeadOffice() {
  const reduce = useCalmMotion();

  return (
    <section className="bg-gradient-to-br from-butter to-cream section-y" aria-labelledby="head-office-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.h2
            id="head-office-title"
            variants={reduce ? still : fadeUp}
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {headOffice.title}
            <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
          </motion.h2>
          <motion.p
            variants={reduce ? still : fadeUp}
            className="mt-3 font-heading text-xl font-semibold text-teal md:text-2xl"
          >
            {headOffice.subtitle}
          </motion.p>
        </motion.div>

        <motion.ul
          className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-3"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <motion.li
            variants={reduce ? still : scaleIn}
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="rounded-2xl bg-white p-5 shadow-soft"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal">
              <MapPin aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-deep">Address</h3>
            <p className="mt-2 text-lg text-deep">{headOffice.address}</p>
            <div className="mt-4">
              <Button href={headOffice.directionsUrl} external variant="teal" className="w-full sm:w-auto">
                {headOffice.directionsLabel}
              </Button>
            </div>
          </motion.li>

          <motion.li
            variants={reduce ? still : scaleIn}
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="rounded-2xl bg-white p-5 shadow-soft"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal">
              <Mail aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-deep">Email</h3>
            <a
              href={`mailto:${headOffice.email}`}
              className="mt-2 inline-flex min-h-11 items-center break-all text-lg font-semibold text-teal underline decoration-teal/40 underline-offset-4"
            >
              {headOffice.email}
            </a>
          </motion.li>

          <motion.li
            variants={reduce ? still : scaleIn}
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="rounded-2xl bg-white p-5 shadow-soft"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal">
              <Phone aria-hidden="true" className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-deep">Phone</h3>
            <ul className="mt-2 space-y-1">
              {headOffice.phones.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="inline-flex min-h-11 items-center whitespace-nowrap text-lg font-semibold text-teal underline decoration-teal/40 underline-offset-4"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </motion.li>
        </motion.ul>
      </div>
    </section>
  );
}
