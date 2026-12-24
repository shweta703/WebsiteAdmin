"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { useRef } from "react";
import { site, whyChoose } from "@/content/home";
import { slideInRight, still, viewportOnce } from "@/lib/motion";
import { whyIcons } from "@/components/iconMap";
import { Button } from "@/components/Button";

type Point = (typeof whyChoose.points)[number];

const pointTones = [
  { edge: "border-teal", icon: "text-teal" },
  { edge: "border-logo-blue", icon: "text-logo-blue" },
  { edge: "border-coral", icon: "text-coral-ink" },
  { edge: "border-leaf", icon: "text-leaf-ink" },
  { edge: "border-logo-blue", icon: "text-logo-blue" },
] as const;

export function WhyChooseSticky() {
  const reduce = useCalmMotion();
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const onActive = useCallback((index: number) => setActive(index), []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const current = whyChoose.points[active];

  return (
    <section className="bg-mint section-y" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-4 md:grid-cols-2 md:gap-16">
        <div className="md:sticky md:top-40 md:self-start lg:top-32">
          <h2
            id="why-title"
            className="gradient-text bg-gradient-to-r from-logo-blue to-teal bg-clip-text font-heading text-3xl font-bold text-transparent md:text-5xl"
          >
            {whyChoose.title}
          </h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-16 rounded-full bg-logo-blue" />
          <p className="mt-5 max-w-md text-lg text-deep">{whyChoose.intro}</p>
          <div className="mt-6 hidden items-center gap-4 md:flex">
            <p className="font-heading text-lg font-bold text-deep" aria-live="polite">
              <span className="sr-only">Showing point </span>
              {active + 1} / {whyChoose.points.length}
              <span className="sr-only">, {current.title}</span>
            </p>
            <ol className="flex items-center gap-2">
              {whyChoose.points.map((point, index) => (
                <li key={point.id}>
                  <button
                    type="button"
                    aria-current={index === active ? "true" : undefined}
                    aria-label={`Point ${index + 1}: ${point.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                    onClick={() => {
                      document.getElementById(point.id)?.scrollIntoView({
                        behavior: reduce ? "auto" : "smooth",
                        block: "center" });
                    }}
                  >
                    <span
                      className={`block rounded-full bg-teal ${
                        index === active ? "h-4 w-4" : "h-3 w-3 opacity-40"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-8 hidden md:block">
            <Button href={site.donationUrl} external={site.donationExternal} variant="donate">
              {whyChoose.donate}
            </Button>
          </div>
        </div>

        <ol className="flex flex-col gap-5 md:gap-0">
          {whyChoose.points.map((point, index) => (
            <WhyPoint
              key={point.id}
              point={point}
              index={index}
              active={active}
              desktop={desktop}
              calm={Boolean(reduce)}
              onActive={onActive}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhyPoint({
  point,
  index,
  active,
  desktop,
  calm,
  onActive }: {
  point: Point;
  index: number;
  active: number;
  desktop: boolean;
  calm: boolean;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inMiddle = useInView(ref, { margin: "-42% 0px -42% 0px", amount: "some" });
  const Icon = whyIcons[point.icon];
  const tone = pointTones[index % pointTones.length];
  const focused = !desktop || active === index;

  useEffect(() => {
    if (inMiddle) onActive(index);
  }, [inMiddle, index, onActive]);

  return (
    <li ref={ref} id={point.id} className="md:flex md:min-h-[70vh] md:items-center">
      <motion.article
        className="w-full"
        variants={calm ? still : slideInRight}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
      >
        <div
          className={`rounded-card border-l-8 p-6 shadow-soft md:p-8 ${tone.edge} ${
            focused && desktop ? "bg-butter" : "bg-white"
          } ${calm ? "" : "transition-opacity duration-500"}`}
          style={{ opacity: calm || !desktop || focused ? 1 : 0.4 }}
        >
          <div className="flex items-start gap-4">
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white ${tone.icon}`}
            >
              <Icon aria-hidden="true" className="h-7 w-7" />
            </span>
            <div>
              <h3 className="font-heading text-2xl font-bold text-deep">{point.title}</h3>
              <p className="mt-3 text-lg">{point.body}</p>
              {"badges" in point && point.badges ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {point.badges.map((badge) => (
                    <li key={badge}>
                      <span className="inline-flex min-h-10 items-center rounded-full bg-butter px-4 text-base font-bold text-deep">
                        {badge}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>
    </li>
  );
}
