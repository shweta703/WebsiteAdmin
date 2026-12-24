"use client";

import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxSlide = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  detail?: string;
};

const controlClass =
  "inline-flex h-12 w-12 items-center justify-center rounded-full bg-deep/70 text-white shadow-soft";

export function Lightbox({
  slides,
  index,
  onIndex,
  onClose,
  label,
  imageAreaClassName = "" }: {
  slides: LightboxSlide[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
  label: string;
  /** Optional background behind the image (e.g. bg-team-sky for team portraits). */
  imageAreaClassName?: string;
}) {
  const reduce = useCalmMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[index];
  const [loaded, setLoaded] = useState(false);
  const count = slides.length;
  const indexRef = useRef(index);
  const countRef = useRef(count);
  const onIndexRef = useRef(onIndex);
  const onCloseRef = useRef(onClose);
  indexRef.current = index;
  countRef.current = count;
  onIndexRef.current = onIndex;
  onCloseRef.current = onClose;

  const previous = () => onIndex((index - 1 + count) % count);
  const next = () => onIndex((index + 1) % count);

  useEffect(() => {
    setLoaded(false);
  }, [slide?.src]);

  useEffect(() => {
    if (!slide) return;
    const neighbors = [slides[index - 1], slides[index + 1]];
    const images = neighbors
      .map((item) => item?.src)
      .filter((src): src is string => Boolean(src))
      .map((src) => {
        const image = new Image();
        image.src = src;
        return image;
      });
    return () => {
      images.forEach((image) => {
        image.src = "";
      });
    };
  }, [index, slide, slides]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      const current = indexRef.current;
      const total = countRef.current;
      if (event.key === "Escape") onCloseRef.current();
      if (event.key === "ArrowRight") onIndexRef.current((current + 1) % total);
      if (event.key === "ArrowLeft") onIndexRef.current((current - 1 + total) % total);
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>("button, [href], [tabindex]:not([tabindex='-1'])"),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!slide) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-center justify-center bg-deep/90 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="relative flex max-h-[90vh] max-w-[90vw] flex-col items-center"
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={(event) => event.stopPropagation()}
          onTouchStart={(event) => {
            const touch = event.changedTouches[0];
            touchStart.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - touchStart.current.x;
            const dy = touch.clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
            if (dx < 0) next();
            else previous();
          }}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`absolute -top-2 right-0 z-10 ${controlClass}`}
          >
            <X aria-hidden="true" className="h-6 w-6" />
          </button>
          <div
            className={`flex min-h-40 min-w-40 items-center justify-center overflow-hidden rounded-xl ${imageAreaClassName}`}
          >
            {!loaded ? (
              <span
                aria-hidden="true"
                className="absolute h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
            ) : null}
            <NextImage
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              width={slide.width ?? 1600}
              height={slide.height ?? 1200}
              unoptimized
              onLoad={() => setLoaded(true)}
              className={`h-auto w-auto max-h-[90vh] max-w-[90vw] object-contain ${imageAreaClassName ? "" : "rounded-xl"} ${loaded ? "opacity-100" : "opacity-0"}`}
              style={{ width: "auto", height: "auto" }}
            />
          </div>
          <p className="mt-4 text-center text-base font-semibold text-white">
            {index + 1} / {count}
          </p>
          {slide.caption ? (
            <p className="mt-2 max-w-xl text-center text-base text-white">{slide.caption}</p>
          ) : null}
          {slide.detail ? <p className="mt-1 text-center text-base text-white/90">{slide.detail}</p> : null}
          {count > 1 ? (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                className={`absolute left-0 top-1/2 -translate-x-2 -translate-y-1/2 md:-translate-x-16 ${controlClass}`}
                onClick={previous}
              >
                <ChevronLeft aria-hidden="true" className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className={`absolute right-0 top-1/2 translate-x-2 -translate-y-1/2 md:translate-x-16 ${controlClass}`}
                onClick={next}
              >
                <ChevronRight aria-hidden="true" className="h-6 w-6" />
              </button>
            </>
          ) : null}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
