"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { newTabProps } from "@/lib/links";

const styles = {
  donate: "bg-sunshine text-deep shadow-soft",
  teal: "bg-teal text-white shadow-soft",
  outline: "border-2 border-teal bg-white text-teal",
  deep: "bg-deep text-white shadow-soft" } as const;

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
  external?: boolean;
  "aria-label"?: string;
};

export function Button({
  href,
  children,
  variant = "teal",
  className = "",
  external = false,
  "aria-label": ariaLabel }: ButtonProps) {
  const reduce = useCalmMotion();
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-center font-heading text-lg font-bold no-underline ${styles[variant]} ${className}`;
  const motionProps = {
    whileHover: reduce ? undefined : { scale: 1.03 },
    whileTap: reduce ? undefined : { scale: 0.97 },
    transition: { duration: 0.2, ease: "easeOut" as const } };

  if (!external && href.startsWith("/")) {
    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link href={href} aria-label={ariaLabel} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      {...newTabProps(external)}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.a>
  );
}
