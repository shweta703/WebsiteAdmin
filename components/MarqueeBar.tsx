"use client";

import { Fragment, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  type AnimationPlaybackControls,
} from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { marquee } from "@/content/home";

const marqueeItems = ["Educate", "Empower", "Community Development"] as const;
const loopSeconds = 35;

function MarqueeGroup({
  id,
  groupRef }: {
  id: string;
  groupRef?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={groupRef} className="flex shrink-0 items-center gap-10 pr-10 md:gap-14 md:pr-14">
      {marqueeItems.map((item) => (
        <Fragment key={`${id}-${item}`}>
          <span className="whitespace-nowrap tracking-wide">{item}</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
        </Fragment>
      ))}
    </div>
  );
}

export function MarqueeBar() {
  const reduce = useCalmMotion();
  const x = useMotionValue(0);
  const groupRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);
  const pausedRef = useRef(false);
  const [copies, setCopies] = useState(8);

  useLayoutEffect(() => {
    if (reduce) {
      controlsRef.current?.stop();
      x.set(0);
      return;
    }

    const group = groupRef.current;
    if (!group) return;

    const start = () => {
      const width = group.offsetWidth;
      if (width <= 0) return;
      const needed = Math.max(4, Math.ceil((window.innerWidth * 2) / width) + 1);
      setCopies((current) => (current < needed ? needed : current));
      controlsRef.current?.stop();
      x.set(0);
      const controls = animate(x, [0, -width], {
        ease: "linear",
        duration: loopSeconds,
        repeat: Infinity,
        repeatType: "loop" });
      if (pausedRef.current) controls.pause();
      controlsRef.current = controls;
    };

    start();
    const observer = new ResizeObserver(start);
    observer.observe(group);
    return () => {
      observer.disconnect();
      controlsRef.current?.stop();
    };
  }, [copies, reduce, x]);

  const pause = () => {
    pausedRef.current = true;
    controlsRef.current?.pause();
  };
  const play = () => {
    pausedRef.current = false;
    if (!reduce) controlsRef.current?.play();
  };

  if (reduce) {
    return (
      <div
        role="region"
        aria-label={marquee.label}
        className="marquee-bar bg-gradient-to-r from-logo-blue to-teal px-4 py-2"
      >
        <div className="flex flex-wrap items-center justify-center gap-10 text-sm font-bold text-white md:gap-14 md:text-base">
          <MarqueeGroup id="static" />
        </div>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label={marquee.label}
      tabIndex={0}
      className="marquee-bar marquee-fade overflow-hidden bg-gradient-to-r from-logo-blue to-teal py-2"
      onMouseEnter={pause}
      onMouseLeave={play}
      onFocus={pause}
      onBlur={play}
    >
      <motion.div
        style={{ x }}
        aria-hidden="true"
        className="flex w-max text-sm font-bold text-white md:text-base"
      >
        {Array.from({ length: copies }, (_, index) => (
          <MarqueeGroup
            key={index}
            id={`g${index}`}
            groupRef={index === 0 ? groupRef : undefined}
          />
        ))}
      </motion.div>
    </div>
  );
}
