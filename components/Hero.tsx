"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { hero, site } from "@/content/home";
import { fadeUp, motionTokens, scaleIn, stagger, still, stillParent } from "@/lib/motion";
import { Button } from "@/components/Button";

export function Hero() {
  const reduce = useCalmMotion();

  return (
    <section className="hero-section relative flex flex-col overflow-hidden bg-gradient-to-br from-cream to-butter md:block">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-8 h-64 w-64 rounded-full bg-coral/25 blur-3xl" />
        <div className="absolute -right-8 top-0 h-56 w-56 rounded-full bg-teal/25 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-sunshine/40 blur-3xl" />
        <div className="absolute right-[-4%] top-1/2 hidden h-[72%] w-[58%] -translate-y-1/2 rounded-full bg-gradient-to-l from-peach/50 via-coral/20 to-transparent blur-3xl md:block" />
        <div className="absolute right-[8%] top-[42%] hidden h-[40%] w-[36%] -translate-y-1/2 rounded-full bg-butter/60 blur-3xl md:block" />
      </div>

      {/*
        Positioning shell stays outside Framer Motion so scale/opacity
        animations cannot wipe the desktop translateY centering.
        Mobile: flow below text. Desktop: absolute right ~62%, vertically centered.
      */}
      <div
        className="hero-video-shell relative order-2 w-full px-4 pb-8 md:pointer-events-none md:absolute md:right-0 md:top-1/2 md:z-0 md:w-[62%] md:px-0 md:pb-0"
        onContextMenu={(event) => event.preventDefault()}
      >
        <motion.div variants={reduce ? still : scaleIn} initial="hidden" animate="show">
          <div className="hero-video-blend relative aspect-video w-full">
            <HeroVideo />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] bg-gradient-to-r from-cream via-cream/70 to-transparent md:block"
            />
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 order-1 flex w-full flex-1 items-center px-4 py-8 md:w-[45%] md:min-h-[min(80vh,calc(100vh-6.5rem))] md:max-w-[45%] md:px-8 md:py-10 lg:px-12">
        <motion.div
          variants={reduce ? stillParent : stagger}
          initial="hidden"
          animate="show"
          className="w-full"
        >
          <motion.h1
            variants={reduce ? stillParent : stagger}
            className="font-heading font-bold leading-[1.15] text-deep text-[clamp(2.25rem,1.6rem+1.5vw,3.5rem)]"
          >
            {hero.lines.map((line) => (
              <motion.span
                key={line}
                variants={reduce ? still : fadeUp}
                className="block md:whitespace-nowrap"
              >
                {line}
              </motion.span>
            ))}
          </motion.h1>
          <HeroParagraph text={hero.body} reduce={Boolean(reduce)} />
          <motion.div variants={reduce ? still : fadeUp} className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
            <Button href={site.donationUrl} external={site.donationExternal} variant="donate" className="w-full sm:w-auto">
              {hero.donate}
            </Button>
            <Button href={`#${hero.learnMoreTarget}`} variant="outline" className="w-full sm:w-auto">
              {hero.learnMore}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroParagraph({ text, reduce }: { text: string; reduce: boolean }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <p className="mt-5 max-w-xl text-base lg:mt-6 lg:text-lg" style={{ opacity: 0, transform: `translateY(${motionTokens.distance}px)` }}>
        {text}
      </p>
    );
  }

  return (
    <motion.p
      variants={reduce ? still : fadeUp}
      initial="hidden"
      animate="show"
      className="mt-5 max-w-xl text-base lg:mt-6 lg:text-lg"
    >
      {text}
    </motion.p>
  );
}

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPlayVideo(true);
  }, []);

  useEffect(() => {
    if (!playVideo || failed) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const pending = video.play();
    if (pending) pending.catch(() => setFailed(true));
  }, [playVideo, failed]);

  return (
    <>
      <Image
        src="/videos/hero-poster.jpg"
        alt=""
        width={1920}
        height={1080}
        priority
        quality={90}
        className="h-full w-full object-cover"
      />
      {playVideo && !failed ? (
        <video
          ref={videoRef}
          src="/videos/hero-video.mp4"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/videos/hero-poster.jpg"
          controlsList="nodownload nofullscreen noremoteplayback noplaybackrate"
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
          onError={() => setFailed(true)}
        />
      ) : null}
    </>
  );
}
