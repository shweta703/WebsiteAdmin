/**
 * Our Supporters page copy.
 * Logo wall uses trimmed copies in /public/images/partners-wall/
 * (same order as About partners; About still uses the originals).
 */

import wallMedia from "@/content/donors.partners-wall.json";
import { partnerOrder, type PartnerLogo } from "@/content/about";

export const wallPartners = partnerOrder
  .map((file) =>
    (wallMedia as PartnerLogo[]).find((logo) => logo.src.endsWith(`/${file}`)),
  )
  .filter((logo): logo is PartnerLogo => Boolean(logo));

export const donorsHeader = {
  title: "Our Supporters & CSR Partners",
  body: "Together with our supporters and corporate partners, Maithree continues to create opportunities, dignity, and independence for individuals with intellectual and developmental disabilities.",
};

export const partnersInImpact = {
  title: "Partners in Impact",
  paragraph1: {
    parts: [
      {
        text: "At Maithree, every step forward in the lives of our children and adults with intellectual disabilities is made possible through the generosity of our supporters and CSR partners. Their support helps us provide ",
      },
      { text: "special education, vocational training, residential care, and livelihood opportunities", strong: true },
      { text: " across our centres in Chennai." },
    ],
  },
  chips: [
    { label: "Special education", icon: "education" as const },
    { label: "Vocational training", icon: "work" as const },
    { label: "Residential care", icon: "home" as const },
    { label: "Livelihood opportunities", icon: "craft" as const },
  ],
  paragraph2:
    "Through their belief in our mission, small moments of progress become powerful milestones: a child learning to communicate, a young adult gaining vocational skills, and individuals discovering their confidence and independence.",
  moments: [
    { title: "A child learning to communicate", icon: "community" as const },
    { title: "A young adult gaining vocational skills", icon: "work" as const },
    { title: "Individuals discovering their confidence and independence", icon: "family" as const },
  ],
  quote:
    "We are deeply grateful to our partners who walk beside us in building a more inclusive and compassionate society.",
};

export const wellWishers = {
  title: "Our Well-Wishers & Partners",
  parts: [
    { text: "At Maithree, we are deeply grateful to our " },
    { text: "corporate partners, supporters, and well-wishers", strong: true },
    {
      text: " whose support makes our mission possible. Your contributions help us provide ",
    },
    {
      text: "special education, vocational training, residential care, and livelihood opportunities",
      strong: true,
    },
    { text: " for persons with intellectual disabilities. Together, we are building a world where " },
    {
      text: "differences are celebrated and every individual lives with dignity and independence",
      strong: true,
    },
    { text: "." },
  ],
};
