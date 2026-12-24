import type { Transition, Variants } from "framer-motion";

/**
 * Shared motion settings. Change these numbers to speed the page up or slow it down.
 * Animations use only opacity and transform.
 */
export const motionTokens = {
  /** Default fade / slide time, in seconds. Keep between 0.5 and 0.8. */
  duration: 0.65,
  /** Slightly slower time for images. */
  durationSlow: 0.75,
  /** How long the impact numbers take to count up. */
  counterDuration: 2,
  /** Delay between cards in a group. */
  stagger: 0.1,
  /** Vertical travel for fade-up, in pixels. */
  distance: 24,
  /** Horizontal travel for the "Why Choose" cards. */
  slide: 40,
  /** Hover lift, in pixels. */
  lift: 6,
  /** Marquee speed, in pixels per second. Lower is slower. */
  marqueeSpeed: 46,
};

export const easeOutSoft: Transition["ease"] = "easeOut";

export const viewportOnce = { once: true, amount: 0.3 } as const;

const showTransition: Transition = {
  duration: motionTokens.duration,
  ease: easeOutSoft,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: motionTokens.distance },
  show: { opacity: 1, y: 0, transition: showTransition },
};

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: motionTokens.stagger,
      delayChildren: 0.05,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 1.05 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: motionTokens.durationSlow, ease: easeOutSoft },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: motionTokens.slide },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: motionTokens.durationSlow, ease: easeOutSoft },
  },
};

/** No movement. Content is fully visible at once. */
export const still: Variants = {
  hidden: { opacity: 1, y: 0, x: 0, scale: 1 },
  show: { opacity: 1, y: 0, x: 0, scale: 1 },
};

export const stillParent: Variants = {
  hidden: {},
  show: {},
};
