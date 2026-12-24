"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { supportLine } from "@/content/program";
import { site } from "@/content/home";
import { newTabProps } from "@/lib/links";

export function SupportLine({ text }: { text: string }) {
  const reduce = useCalmMotion();
  const className =
    "inline-flex min-h-11 items-center justify-center rounded-full bg-sunshine px-5 py-2 text-base font-bold text-deep";
  const motionProps = {
    whileHover: reduce ? undefined : { scale: 1.03 },
    whileTap: reduce ? undefined : { scale: 0.97 },
    transition: { duration: 0.2, ease: "easeOut" as const },
  };

  return (
    <div className="mt-8 flex flex-col items-start gap-4 text-lg text-deep sm:flex-row sm:flex-wrap sm:items-center">
      <span>{text}</span>
      {!site.donationExternal && site.donationUrl.startsWith("/") ? (
        <motion.div className="inline-flex" {...motionProps}>
          <Link href={site.donationUrl} className={className}>
            {supportLine.donate}
          </Link>
        </motion.div>
      ) : (
        <motion.a
          href={site.donationUrl}
          {...newTabProps(site.donationExternal)}
          className={className}
          {...motionProps}
        >
          {supportLine.donate}
        </motion.a>
      )}
    </div>
  );
}
