"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Gift, HandHeart, Heart, Leaf, Sparkles } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import {
  aakrutiClose,
  aakrutiHeader,
  brandStory,
  creations,
  philosophy,
  process,
  whyAakruti } from "@/content/aakruti";
import { Button } from "@/components/Button";
import { CTA } from "@/components/CTA";
import { Lightbox } from "@/components/Lightbox";
import { fadeUp, motionTokens, scaleIn, stagger, still, stillParent } from "@/lib/motion";

const view = { once: true, amount: 0.25 } as const;

const cards: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } };

const chipIcons = {
  book: BookOpen,
  heart: Heart,
  spark: Sparkles,
  hands: HandHeart,
  leaf: Leaf,
  gift: Gift } as const;

function Parts({ parts }: { parts: { text: string; strong?: boolean }[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.strong ? (
          <strong key={index} className="font-bold">
            {part.text}
          </strong>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </>
  );
}

function Heading({ id, children }: { id: string; children: string }) {
  const reduce = useCalmMotion();
  return (
    <motion.h2
      id={id}
      variants={reduce ? still : fadeUp}
      className="font-heading text-3xl font-bold text-deep md:text-5xl"
    >
      {children}
      <span aria-hidden="true" className="mt-3 block h-1 w-16 rounded-full bg-logo-blue" />
    </motion.h2>
  );
}

export function AakrutiPage() {
  const reduce = useCalmMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const slide = openIndex !== null ? philosophy.photos[openIndex] : null;

  return (
    <>
      <header className="relative overflow-hidden bg-gradient-to-br from-cream to-butter">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-8 top-4 h-48 w-48 rounded-full bg-gold/25 blur-3xl" />
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-coral/20 blur-3xl" />
          <div className="absolute bottom-0 right-1/3 h-36 w-36 rounded-full bg-teal/20 blur-3xl" />
        </div>
        <motion.div
          className="page-header relative mx-auto max-w-6xl px-4"
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          animate="show"
        >
          <motion.h1 variants={reduce ? still : fadeUp} className="font-heading text-4xl font-bold text-deep sm:text-5xl">
            {aakrutiHeader.title}
          </motion.h1>
          <motion.p variants={reduce ? still : fadeUp} className="mt-3 max-w-3xl font-heading text-2xl font-semibold text-teal">
            {aakrutiHeader.subtitle}
          </motion.p>
          <motion.div variants={reduce ? still : fadeUp} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href={aakrutiHeader.shopHref} external variant="teal" className="w-full sm:w-auto">
              {aakrutiHeader.shop}
            </Button>
            <Button href={`#${aakrutiHeader.creationsTarget}`} variant="outline" className="w-full sm:w-auto">
              {aakrutiHeader.creations}
            </Button>
          </motion.div>
        </motion.div>
      </header>

      <section className="bg-white section-y" aria-labelledby="brand-story-title">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 md:grid-cols-2 lg:gap-8">
          <motion.div variants={reduce ? stillParent : stagger} initial="hidden" whileInView="show" viewport={view}>
            <Heading id="brand-story-title">{brandStory.title}</Heading>
            <motion.p variants={reduce ? still : fadeUp} className="mt-6 text-lg text-deep lg:mt-8">
              <Parts parts={brandStory.parts} />
            </motion.p>
          </motion.div>
          <motion.div
            variants={reduce ? still : scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="overflow-hidden rounded-3xl shadow-soft"
          >
            <Image
              src={brandStory.image.src}
              alt={brandStory.image.alt}
              width={brandStory.image.width}
              height={brandStory.image.height}
              quality={90}
              sizes="(min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              blurDataURL={brandStory.image.blurDataURL}
              className="h-auto w-full object-cover"
              style={{ objectPosition: brandStory.image.objectPosition }}
            />
          </motion.div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-butter to-cream section-y" aria-labelledby="philosophy-title">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 md:grid-cols-2 lg:gap-8">
          <motion.div
            variants={reduce ? stillParent : stagger}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="md:order-2"
          >
            <Heading id="philosophy-title">{philosophy.title}</Heading>
            <motion.p variants={reduce ? still : fadeUp} className="mt-6 text-lg text-deep lg:mt-8">
              <Parts parts={philosophy.parts} />
            </motion.p>
          </motion.div>
          <motion.ul
            variants={reduce ? stillParent : cards}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="grid grid-cols-2 gap-6 md:order-1 [--gap:1.5rem]"
          >
            {philosophy.photos.map((image, index) => (
              <motion.li
                key={image.src}
                variants={reduce ? still : scaleIn}
                className={index === 2 ? "col-span-2 w-[calc(50%-0.5*var(--gap))] justify-self-center" : undefined}
              >
                <button
                  type="button"
                  aria-label={`Open photo: ${image.alt}`}
                  className="group block w-full overflow-hidden rounded-3xl shadow-soft ring-teal focus-visible:ring-2"
                  onClick={() => setOpenIndex(index)}
                >
                  <Image
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    quality={90}
                    sizes="(min-width: 768px) 25vw, 50vw"
                    placeholder="blur"
                    blurDataURL={image.blurDataURL}
                    className={`h-auto w-full object-cover ${reduce ? "" : "transition-transform duration-300 group-hover:scale-[1.03]"}`}
                    style={{ objectPosition: image.objectPosition }}
                  />
                </button>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="bg-white section-y" aria-labelledby="process-title">
        <div className="mx-auto max-w-6xl px-4">
          <motion.div variants={reduce ? stillParent : stagger} initial="hidden" whileInView="show" viewport={view}>
            <Heading id="process-title">{process.title}</Heading>
            <motion.p variants={reduce ? still : fadeUp} className="mt-6 max-w-3xl text-lg text-deep lg:mt-8">
              {process.body}
            </motion.p>
          </motion.div>
          <motion.ul
            variants={reduce ? stillParent : cards}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mt-6 flex flex-col gap-4 sm:flex-row lg:mt-8"
          >
            {process.chips.map((chip) => {
              const Icon = chipIcons[chip.icon];
              return (
                <motion.li
                  key={chip.label}
                  variants={reduce ? still : fadeUp}
                  className="inline-flex items-center gap-3 rounded-full bg-butter px-5 py-3 font-heading text-lg font-bold text-deep"
                >
                  <Icon aria-hidden="true" className="h-6 w-6 text-teal" />
                  {chip.label}
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      <section id={creations.id} className="anchor-offset bg-cream section-y" aria-labelledby="creations-title">
        <div className="mx-auto max-w-6xl px-4">
          <motion.div variants={reduce ? stillParent : stagger} initial="hidden" whileInView="show" viewport={view} className="mb-6 lg:mb-8">
            <Heading id="creations-title">{creations.title}</Heading>
          </motion.div>
          <motion.ul
            variants={reduce ? stillParent : cards}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          >
            {creations.products.map((product) => (
              <motion.li
                key={product.name}
                variants={reduce ? still : fadeUp}
                whileHover={reduce ? undefined : { y: -motionTokens.lift }}
                className="flex flex-col rounded-card bg-white p-5 shadow-soft"
              >
                <div className="flex aspect-square items-center justify-center rounded-2xl bg-cream p-4">
                  <Image
                    src={product.image.src}
                    alt={product.image.alt}
                    width={product.image.width}
                    height={product.image.height}
                    quality={90}
                    unoptimized={product.name === "Handmade Sambrani"}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    placeholder="blur"
                    blurDataURL={product.image.blurDataURL}
                    className="h-auto w-auto max-h-full max-w-full object-contain"
                    style={{ maxWidth: `min(100%, ${product.image.width}px)`, maxHeight: `min(100%, ${product.image.height}px)` }}
                  />
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-deep">{product.name}</h3>
                <Button href={product.href} external variant="teal" className="mt-4 w-full">
                  {creations.view}
                </Button>
              </motion.li>
            ))}
          </motion.ul>
          <div className="mt-8 text-center">
            <Button href={creations.exploreHref} external variant="teal">
              {creations.explore}
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-mint to-white section-y" aria-labelledby="why-aakruti-title">
        <div className="mx-auto max-w-6xl px-4">
          <motion.div variants={reduce ? stillParent : stagger} initial="hidden" whileInView="show" viewport={view} className="mb-6 lg:mb-8">
            <Heading id="why-aakruti-title">{whyAakruti.title}</Heading>
          </motion.div>
          <motion.ul
            variants={reduce ? stillParent : cards}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
          >
            {whyAakruti.cards.map((card) => {
              const Icon = chipIcons[card.icon];
              return (
                <motion.li
                  key={card.title}
                  variants={reduce ? still : fadeUp}
                  whileHover={reduce ? undefined : { y: -motionTokens.lift }}
                  className="rounded-card bg-white p-5 shadow-soft"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-full ${card.wash} ${card.ink}`}>
                    <Icon aria-hidden="true" className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 font-heading text-2xl font-bold text-deep">{card.title}</h3>
                  <p className="mt-3 text-lg text-deep">{card.body}</p>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </section>

      <CTA
        title={aakrutiClose.title}
        body={aakrutiClose.body}
        primary={{ href: aakrutiClose.supportHref, label: aakrutiClose.support, variant: "teal", external: true }}
        secondary={{ href: aakrutiClose.emailHref, label: aakrutiClose.email, variant: "outline" }}
        noteClassName="mt-4 text-base text-deep"
        note={
          <>
            {aakrutiClose.bulk}{" "}
            <a
              className="font-bold text-teal underline decoration-teal decoration-2 underline-offset-4"
              href={aakrutiClose.emailHref}
            >
              {aakrutiClose.emailAddress}
            </a>
          </>
        }
      />

      {slide ? (
        <Lightbox
          slides={philosophy.photos.map((image) => ({
            src: image.hdSrc,
            alt: image.alt,
            width: image.width,
            height: image.height }))}
          index={openIndex ?? 0}
          onIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
          label={`Photo: ${slide.alt}`}
        />
      ) : null}
    </>
  );
}
