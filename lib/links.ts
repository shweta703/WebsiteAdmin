/**
 * Pages that are not built yet stay on maithree.org.
 * Set `external` to false to use `internal`. One line per page.
 */
export type SiteLink = {
  external: boolean;
  internal: string;
  live: string;
};

export const siteLinks = {
  aakruti: {
    external: false,
    internal: "/aakruti",
    live: "https://maithree.org/aakruti/",
  },
  ourDonor: {
    external: false,
    internal: "/our-donor",
    live: "https://maithree.org/our-donor/",
  },
  contact: {
    external: false,
    internal: "/contact",
    live: "https://maithree.org/contact/",
  },
  gallery: {
    external: false,
    internal: "/gallery",
    live: "https://maithree.org/gallery-2/",
  },
  program: {
    external: false,
    internal: "/program",
    live: "https://maithree.org/program/",
  },
  donate: {
    external: false,
    internal: "/donation",
    live: "https://maithree.org/donation/",
  },
} as const satisfies Record<string, SiteLink>;

export function linkHref(link: SiteLink) {
  return link.external ? link.live : link.internal;
}

export function newTabProps(external: boolean) {
  if (!external) return {};
  return { target: "_blank" as const, rel: "noopener noreferrer" as const };
}
