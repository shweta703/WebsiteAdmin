import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://maithree.org";

const paths = ["/", "/about/", "/program/", "/live-impact/", "/aakruti/", "/gallery/", "/our-team/", "/our-donor/", "/donation/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
