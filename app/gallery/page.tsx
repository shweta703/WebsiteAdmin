import { Suspense } from "react";
import type { Metadata } from "next";
import { GalleryHeader } from "@/components/gallery/GalleryHeader";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CTA } from "@/components/CTA";
import { galleryImages, galleryIntro } from "@/content/gallery";

const description = galleryIntro.story;

const cover = galleryImages[0];

export const metadata: Metadata = {
  title: "Gallery | Maithree",
  description,
  openGraph: {
    title: "Gallery | Maithree",
    description,
    images: [
      {
        url: cover.src,
        width: cover.width,
        height: cover.height,
        alt: cover.alt,
      },
    ],
  },
};

export default function GalleryPage() {
  return (
    <main id="main">
      <GalleryHeader />
      <Suspense fallback={null}>
        <GalleryGrid />
      </Suspense>
      <CTA />
    </main>
  );
}
