"use client";

import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { site } from "@/content/home";
import { WhatsAppIcon } from "@/components/SocialIcons";

export function FloatingHelpers() {
  const reduce = useCalmMotion();
  const motionProps = {
    whileHover: reduce ? undefined : { scale: 1.03 },
    whileTap: reduce ? undefined : { scale: 0.97 },
    transition: { duration: 0.2, ease: "easeOut" as const } };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <motion.a
        href={`tel:${site.phoneTel}`}
        aria-label="Call Us"
        className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-teal bg-white px-5 py-3 font-heading text-base font-bold text-teal shadow-lg lg:hidden"
        {...motionProps}
      >
        <Phone aria-hidden="true" className="h-5 w-5" />
        Call Us
      </motion.a>
      <motion.a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-heading text-base font-bold text-white shadow-lg"
        {...motionProps}
      >
        <WhatsAppIcon className="h-5 w-5" />
        WhatsApp
      </motion.a>
    </div>
  );
}
