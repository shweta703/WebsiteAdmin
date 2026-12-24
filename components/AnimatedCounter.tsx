"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue, useTransform } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { motionTokens, viewportOnce } from "@/lib/motion";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  className?: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  className = "" }: AnimatedCounterProps) {
  const reduce = useCalmMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, viewportOnce);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) => Math.round(latest));
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration: motionTokens.counterDuration,
      ease: "easeOut" });
    return () => controls.stop();
  }, [inView, motionValue, reduce, value]);

  useEffect(() => {
    if (reduce) return;
    return rounded.on("change", (latest) => setDisplay(latest));
  }, [reduce, rounded]);

  useEffect(() => {
    if (reduce) setDisplay(value);
  }, [reduce, value]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      <span className="tabular-nums" aria-hidden="true">
        {display}
        {suffix}
      </span>
    </span>
  );
}
