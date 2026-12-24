"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  animate,
  motion,
  useMotionValue,
  type AnimationPlaybackControls,
} from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { partners, partnersSection } from "@/content/about";
import { fadeUp, still, viewportOnce } from "@/lib/motion";

const logoSpeed = 22;

const tileClass =
  "flex h-[100px] w-[170px] items-center justify-center rounded-2xl border border-deep/10 bg-white p-4 shadow-soft hover:shadow-lift md:h-[130px] md:w-[220px]";

function LogoTile({
  logo,
  priority = false,
  calm = false }: {
  logo: (typeof partners)[number];
  priority?: boolean;
  calm?: boolean;
}) {
  return (
    <motion.div
      className={tileClass}
      whileHover={calm ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        sizes="220px"
        quality={90}
        priority={priority}
        className="h-full w-full bg-white object-contain"
      />
    </motion.div>
  );
}

function LogoGroup({
  logos,
  groupRef,
  priority = false,
  "aria-hidden": ariaHidden }: {
  logos: typeof partners;
  groupRef?: React.Ref<HTMLUListElement>;
  priority?: boolean;
  "aria-hidden"?: boolean;
}) {
  return (
    <ul ref={groupRef} aria-hidden={ariaHidden} className="flex shrink-0 items-center gap-6 pr-6">
      {logos.map((logo) => (
        <li key={logo.src}>
          <LogoTile logo={logo} priority={priority} />
        </li>
      ))}
    </ul>
  );
}

function LogoRow({ logos, reverse, priority = false }: { logos: typeof partners; reverse?: boolean; priority?: boolean }) {
  const reduce = useCalmMotion();
  const x = useMotionValue(0);
  const groupRef = useRef<HTMLUListElement>(null);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);
  const pausedRef = useRef(false);
  const [copies, setCopies] = useState(6);

  useLayoutEffect(() => {
    if (reduce) {
      controlsRef.current?.stop();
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
      const from = reverse ? -width : 0;
      const to = reverse ? 0 : -width;
      x.set(from);
      const controls = animate(x, [from, to], {
        ease: "linear",
        duration: width / logoSpeed,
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
  }, [copies, reduce, reverse, x]);

  const pause = () => {
    pausedRef.current = true;
    controlsRef.current?.pause();
  };
  const play = () => {
    pausedRef.current = false;
    if (!reduce) controlsRef.current?.play();
  };

  if (reduce || logos.length === 0) return null;

  return (
    <div
      className="overflow-hidden"
      style={{
        maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}
      onMouseEnter={pause}
      onMouseLeave={play}
      onFocus={pause}
      onBlur={play}
    >
      <motion.div style={{ x }} className="flex w-max">
        {Array.from({ length: copies }, (_, index) => (
          <LogoGroup
            key={index}
            logos={logos}
            groupRef={index === 0 ? groupRef : undefined}
            priority={priority && index === 0}
            aria-hidden={index > 0}
          />
        ))}
      </motion.div>
    </div>
  );
}

export function PartnersMarquee() {
  const reduce = useCalmMotion();
  const midpoint = Math.ceil(partners.length / 2);
  const first = partners.slice(0, midpoint);
  const second = partners.slice(midpoint);
  const rowB = second.length > 0 ? second : first;

  return (
    <section className="bg-mint section-y" aria-labelledby="partners-title">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          id="partners-title"
          className="font-heading text-3xl font-bold text-deep md:text-5xl"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {partnersSection.title}
          <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
        </motion.h2>
        <motion.p
          className="mt-5 max-w-3xl text-lg text-deep"
          variants={reduce ? still : fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {partnersSection.body}
        </motion.p>
      </div>
      {partners.length > 0 ? (
        reduce ? (
          <ul className="mx-auto mt-6 lg:mt-8 flex max-w-6xl flex-wrap justify-center gap-4 px-4">
            {partners.map((logo) => (
              <li key={logo.src}>
                <LogoTile logo={logo} calm />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 lg:mt-8 flex flex-col gap-6">
            <LogoRow logos={first} priority />
            <LogoRow logos={rowB} reverse />
          </div>
        )
      ) : null}
    </section>
  );
}
