"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { galleryAlbums, imagesForAlbum } from "@/content/gallery";
import { Lightbox } from "@/components/Lightbox";
import { fadeUp, still, viewportOnce } from "@/lib/motion";

const defaultAlbum = galleryAlbums[0].id;
const firstRowCount = 5;

export function GalleryGrid() {
  const reduce = useCalmMotion();
  const router = useRouter();
  const params = useSearchParams();
  const requested = params.get("album");
  const album = galleryAlbums.some((item) => item.id === requested) ? requested! : defaultAlbum;
  const images = imagesForAlbum(album);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const slide = openIndex !== null ? images[openIndex] : null;

  useEffect(() => {
    if (!requested) {
      router.replace(`/gallery?album=${defaultAlbum}`, { scroll: false });
    }
  }, [requested, router]);

  useEffect(() => {
    setOpenIndex(null);
  }, [album]);

  const selectAlbum = (id: string, focus = false) => {
    const index = galleryAlbums.findIndex((item) => item.id === id);
    router.replace(`/gallery?album=${id}`, { scroll: false });
    if (focus) tabRefs.current[index]?.focus();
  };

  const onTabKey = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % galleryAlbums.length
        : (index - 1 + galleryAlbums.length) % galleryAlbums.length;
    selectAlbum(galleryAlbums[next].id, true);
  };

  return (
    <section className="section-y bg-cream" aria-labelledby="gallery-grid-title">
      <h2 id="gallery-grid-title" className="sr-only">
        Photographs
      </h2>
      <div className="mx-auto max-w-6xl px-4">
        <div
          role="tablist"
          aria-label="Gallery albums"
          className="sticky top-16 z-40 -mx-4 mb-4 flex flex-wrap gap-2 bg-cream px-4 py-1 lg:top-20 lg:mb-6"
        >
          {galleryAlbums.map((item, index) => {
            const count = imagesForAlbum(item.id).length;
            if (count === 0) return null;
            const selected = item.id === album;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`album-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="gallery-album-panel"
                tabIndex={selected ? 0 : -1}
                className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-teal focus-visible:ring-2 sm:text-sm ${
                  selected ? "bg-teal text-white" : "bg-white text-deep ring-1 ring-deep/15 hover:ring-2"
                }`}
                onClick={() => selectAlbum(item.id)}
                onKeyDown={(event) => onTabKey(event, index)}
              >
                {item.label}
                <span className={selected ? "ml-1.5 text-[11px] text-white/90" : "ml-1.5 text-[11px] text-teal"}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <ul
          id="gallery-album-panel"
          role="tabpanel"
          aria-labelledby={`album-tab-${album}`}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4 xl:grid-cols-5"
        >
          {images.map((image, index) => (
            <motion.li
              key={image.id}
              className="min-w-0"
              variants={reduce ? still : fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
            >
              <button
                type="button"
                aria-label={`Open photo: ${image.alt}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl shadow-soft ring-teal hover:ring-2 focus-visible:ring-2"
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setOpenIndex(index);
                }}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  quality={90}
                  placeholder="blur"
                  blurDataURL={image.blurDataURL}
                  priority={index < firstRowCount}
                  className={`object-cover object-[center_30%] ${reduce ? "" : "transition-transform duration-300 group-hover:scale-[1.03]"}`}
                />
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      {slide ? (
        <Lightbox
          slides={images.map((image) => ({
            src: image.hdSrc,
            alt: image.alt,
            width: image.width,
            height: image.height,
            caption: image.caption }))}
          index={openIndex ?? 0}
          onIndex={setOpenIndex}
          onClose={() => {
            setOpenIndex(null);
            triggerRef.current?.focus();
          }}
          label={`Photo: ${slide.alt}`}
        />
      ) : null}
    </section>
  );
}
