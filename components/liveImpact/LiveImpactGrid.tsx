"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { liveImpactIntro } from "@/content/liveImpact";
import { formatPhotoWhen } from "@/lib/photoCapture";
import { liveImpactApi, type LivePhoto } from "@/lib/userApi";
import { Lightbox } from "@/components/Lightbox";
import { fadeUp, still, viewportOnce } from "@/lib/motion";

export function LiveImpactGrid() {
  const reduce = useCalmMotion();
  const [items, setItems] = useState<LivePhoto[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    liveImpactApi
      .approved()
      .then((data) => setItems(data.items))
      .catch((err) => {
        setItems([]);
        setError(err instanceof Error ? err.message : "Photographs could not be loaded just now. Please try again in a moment.");
      });
  }, []);

  return (
    <section className="section-y bg-cream" aria-labelledby="live-impact-grid-title">
      <h2 id="live-impact-grid-title" className="sr-only">
        Live Impact photographs
      </h2>
      <div className="mx-auto max-w-6xl px-4">
        {items === null ? (
          <p className="text-lg text-deep">Loading photographs…</p>
        ) : error ? (
          <p className="rounded-2xl bg-white px-4 py-6 text-lg text-deep shadow-soft">{error}</p>
        ) : items.length === 0 ? (
          <p className="rounded-2xl bg-white px-4 py-6 text-lg text-deep shadow-soft">{liveImpactIntro.empty}</p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item, index) => (
              <motion.li
                key={item.id}
                variants={reduce ? still : fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
              >
                <button
                  type="button"
                  className="group block w-full overflow-hidden rounded-2xl bg-white text-left shadow-soft"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setOpenIndex(index);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width ?? undefined}
                    height={item.height ?? undefined}
                    loading="lazy"
                    className="aspect-square h-auto w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  {item.caption || item.capturedAt ? (
                    <span className="block px-3 py-2 text-sm text-deep">
                      {item.caption ? <span className="block">{item.caption}</span> : null}
                      {item.capturedAt ? <span className="mt-1 block text-xs text-slate-500">{formatPhotoWhen(item.capturedAt)}</span> : null}
                    </span>
                  ) : null}
                </button>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
      {openIndex !== null && items ? (
        <Lightbox
          slides={items.map((item) => ({
            src: item.src,
            alt: item.alt,
            width: item.width ?? undefined,
            height: item.height ?? undefined,
            caption: item.caption,
            detail: item.capturedAt ? formatPhotoWhen(item.capturedAt) : undefined,
          }))}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={() => {
            setOpenIndex(null);
            triggerRef.current?.focus();
          }}
          label="Live Impact photograph"
        />
      ) : null}
    </section>
  );
}
