"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { journey } from "@/content/about";
import { slideInRight, still, viewportOnce } from "@/lib/motion";
import { AnimatedCounter } from "@/components/AnimatedCounter";

type Milestone = (typeof journey.milestones)[number];

export function JourneySticky() {
  const reduce = useCalmMotion();
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const onActive = useCallback((index: number) => setActive(index), []);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start center", "end center"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const current = journey.milestones[active];

  return (
    <section className="bg-mint section-y" aria-labelledby="journey-title">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 md:grid-cols-2 md:gap-16">
        <div className="md:sticky md:top-[136px] md:self-start">
          <h2
            id="journey-title"
            className="font-heading text-3xl font-bold text-deep md:text-5xl"
          >
            {journey.title}
            <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-logo-blue" />
          </h2>
          <div className="mt-6 hidden items-center gap-4 md:flex">
            <p className="font-heading text-lg font-bold text-deep" aria-live="polite">
              <span className="sr-only">Showing milestone </span>
              {active + 1} / {journey.milestones.length}
              <span className="sr-only">, {current.title}</span>
            </p>
            <ol className="flex items-center gap-2">
              {journey.milestones.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={index === active ? "true" : undefined}
                    aria-label={`Milestone ${index + 1}: ${item.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    onClick={() => {
                      document.getElementById(item.id)?.scrollIntoView({
                        behavior: reduce ? "auto" : "smooth",
                        block: "center" });
                    }}
                  >
                    <span className={`block rounded-full bg-logo-blue ${index === active ? "h-4 w-4" : "h-3 w-3 opacity-40"}`} />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute bottom-8 left-4 top-8 hidden w-1 rounded-full bg-logo-blue/20 md:block" />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-8 left-4 top-8 hidden w-1 origin-top rounded-full bg-logo-blue md:block"
            style={{ scaleY: reduce ? 1 : lineScale }}
          />
          <ol ref={listRef} className="flex flex-col gap-5 md:gap-0">
            {journey.milestones.map((item, index) => (
              <JourneyCard
                key={item.id}
                item={item}
                index={index}
                active={active}
                desktop={desktop}
                calm={Boolean(reduce)}
                onActive={onActive}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function JourneyCard({
  item,
  index,
  active,
  desktop,
  calm,
  onActive }: {
  item: Milestone;
  index: number;
  active: number;
  desktop: boolean;
  calm: boolean;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inMiddle = useInView(ref, { margin: "-42% 0px -42% 0px", amount: "some" });
  const focused = !desktop || active === index;

  useEffect(() => {
    if (inMiddle) onActive(index);
  }, [inMiddle, index, onActive]);

  return (
    <li ref={ref} id={item.id} className="md:flex md:min-h-[70vh] md:items-center">
      <motion.article
        className="w-full md:pl-14"
        variants={calm ? still : slideInRight}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <div
          className={`rounded-3xl border-l-8 border-logo-blue bg-white p-6 shadow-soft md:p-8 ${
            calm ? "" : "transition-opacity duration-500"
          }`}
          style={{ opacity: calm || !desktop || focused ? 1 : 0.4 }}
        >
          <span className="inline-flex min-h-10 items-center rounded-full bg-logo-blue px-4 font-heading text-base font-bold text-white">
            {item.year}
          </span>
          <h3 className="mt-4 font-heading text-2xl font-bold text-deep">{item.title}</h3>
          {"body" in item ? <p className="mt-3 text-lg text-deep">{item.body}</p> : null}
          {"stats" in item && item.stats ? (
            <ul className="mt-5 grid gap-3">
              {item.stats.map((stat) => (
                <li key={stat.label} className="rounded-2xl bg-mint p-4">
                  <p className="font-heading text-4xl font-bold text-deep">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-lg text-deep">{stat.label}</p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </motion.article>
    </li>
  );
}
