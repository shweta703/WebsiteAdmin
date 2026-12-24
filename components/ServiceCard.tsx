"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { services } from "@/content/home";
import { newTabProps } from "@/lib/links";
import { motionTokens, still } from "@/lib/motion";
import { serviceIcons } from "@/components/iconMap";

const serviceTones = [
  { icon: "text-logo-blue", hover: "hover:border-logo-blue", wash: "bg-logo-blue-tint" },
  { icon: "text-teal", hover: "hover:border-teal", wash: "bg-mint" },
  { icon: "text-coral-ink", hover: "hover:border-coral", wash: "bg-peach" },
  { icon: "text-gold-ink", hover: "hover:border-gold-ink", wash: "bg-butter" },
  { icon: "text-leaf-ink", hover: "hover:border-leaf", wash: "bg-mint" },
  { icon: "text-logo-blue", hover: "hover:border-logo-blue", wash: "bg-logo-blue-tint" },
] as const;

type ServiceItem = (typeof services.items)[number];

const iconVariants: Variants = {
  hidden: { scale: 1 },
  show: { scale: 1 },
  hover: { scale: 1.08, transition: { duration: 0.35, ease: "easeOut" } } };

function cardVariants(calm: boolean): Variants {
  if (calm) return still;
  return {
    hidden: { opacity: 0, y: motionTokens.distance },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: motionTokens.duration, ease: "easeOut" } },
    hover: {
      y: -motionTokens.lift,
      opacity: 1,
      transition: { duration: 0.35, ease: "easeOut" } } };
}

export function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const reduce = useCalmMotion();
  const Icon = serviceIcons[item.icon];
  const tone = serviceTones[index % serviceTones.length];

  return (
    <motion.li
      variants={cardVariants(Boolean(reduce))}
      whileHover={reduce ? undefined : "hover"}
      className={`rounded-card border-2 border-transparent bg-white p-6 shadow-soft hover:shadow-lift ${tone.hover}`}
    >
      <motion.span
        variants={reduce ? undefined : iconVariants}
        className={`flex h-14 w-14 items-center justify-center rounded-full ${tone.wash} ${tone.icon}`}
      >
        <Icon aria-hidden="true" className="h-7 w-7" />
      </motion.span>
      <h3 className="mt-4 font-heading text-2xl font-bold text-deep">{item.title}</h3>
      <p className="mt-3 text-lg">{item.body}</p>
      {"helper" in item && item.helper ? (
        <p className="mt-3 text-base font-medium">{item.helper}</p>
      ) : null}
      {"href" in item && item.href && item.linkLabel ? (
        item.href.startsWith("/") ? (
          <Link
            href={item.href}
            className="mt-4 inline-flex min-h-12 items-center font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
          >
            {item.linkLabel}
          </Link>
        ) : (
          <a
            href={item.href}
            {...newTabProps(item.href.startsWith("http"))}
            className="mt-4 inline-flex min-h-12 items-center font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
          >
            {item.linkLabel}
          </a>
        )
      ) : null}
    </motion.li>
  );
}
