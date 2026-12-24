import media from "@/content/gallery.media.json";

type MediaRecord = {
  id: string;
  album: string;
  src: string;
  hdSrc: string;
  width: number;
  height: number;
  blurDataURL: string;
};

export type GalleryImage = {
  id: string;
  src: string;
  hdSrc: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  album: string;
  blurDataURL: string;
};

export const galleryIntro = {
  title: "Gallery",
  subtitle: "Moments of Care, Growth & Inclusion",
  storyTitle: "Every Image Tells a Story",
  story:
    "Behind every smile in our gallery is a journey of perseverance and hope. These moments are made possible through the support of our donors, volunteers, and partners, who believe in creating an inclusive world for individuals with special needs.",
};

export const galleryAlbums = [
  { id: "maithree-students", label: "Maithree Students" },
  { id: "vocational-photo", label: "Vocational Photo" },
  { id: "annual-day-2023", label: "Annual Day 2023" },
  { id: "annual-day-2025", label: "Annual Day 2025" },
  { id: "sports-day-2023", label: "Sports Day 2023" },
  { id: "sports-day-2024", label: "Sports Day 2024" },
  { id: "sports-day-2025", label: "Sports Day 2025" },
] as const;

const albumAlt: Record<string, string> = {
  "maithree-students": "Maithree students taking part in an activity at a centre.",
  "vocational-photo": "A learner and a trainer at a vocational activity.",
  "annual-day-2023": "Students performing at a Maithree annual day celebration.",
  "annual-day-2025": "Students at a Maithree annual day celebration.",
  "sports-day-2023": "A student taking part in a track event at a Maithree sports day.",
  "sports-day-2024": "Students and families gathered at a Maithree sports day.",
  "sports-day-2025": "Students taking part in a game at a Maithree sports day.",
};

export const galleryImages: GalleryImage[] = (media as MediaRecord[]).map((item) => ({
  id: item.id,
  src: item.src,
  hdSrc: item.hdSrc,
  width: item.width,
  height: item.height,
  alt: albumAlt[item.album],
  album: item.album,
  blurDataURL: item.blurDataURL,
}));

export function imagesForAlbum(albumId: string) {
  return galleryImages.filter((image) => image.album === albumId);
}
