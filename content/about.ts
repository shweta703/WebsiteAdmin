import media from "@/content/about.media.json";
import { linkHref, siteLinks } from "@/lib/links";

export type AboutImage = {
  /** Original file name. Components look photos up by this, so it survives a replaced `src`. */
  key: string;
  src: string;
  alt: string;
  objectPosition: string;
  width: number;
  height: number;
  blurDataURL: string;
};

const blankBlur =
  "data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==";

export type PartnerLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const aboutImages: AboutImage[] = media.images.map((item) => ({
  key: item.src.split("/").pop() ?? item.src,
  ...item,
}));

/** Accepts a file name from this list, or a full path set in the admin panel. */
export function aboutImage(filename: string): AboutImage {
  const image = aboutImages.find((item) => item.key === filename || item.src === filename);
  if (image) return image;
  return {
    key: filename,
    src: filename.startsWith("/") || filename.startsWith("http") ? filename : `/images/about/${filename}`,
    alt: "",
    objectPosition: "center",
    width: 1600,
    height: 1067,
    blurDataURL: blankBlur,
  };
}

/**
 * Partner logos, in display order. Reorder this list to change the marquee.
 * File details (size and alt text) live in content/about.media.json.
 */
export const partnerOrder = [
  "6.png",
  "7.png",
  "8.png",
  "9.png",
  "10.png",
  "11.png",
  "12.png",
  "13.png",
  "14.png",
  "15.png",
  "16.png",
  "18.png",
  "20.png",
  "21.png",
  "22.png",
  "23.png",
  "24.png",
  "25.png",
  "26.png",
  "17.png",
  "19.png",
  "Arche-Maithree.png",
  "Chola-Maithree.png",
  "TechM-logo.png",
  "Black-and-White-Circle-Global-Tech-Logo-512-x-512-px.png",
  "Black-and-White-Circle-Global-Tech-Logo-512-x-512-px-1.png",
  "PIP-Logo-e1775129963746.png",
  "2026-18.png",
  "2026-20.png",
  "2026-21.png",
  "2026-22.png",
  "2026-23.png",
  "2026-24.png",
];

export const partners = partnerOrder
  .map((file) => (media.partners as PartnerLogo[]).find((logo) => logo.src.endsWith(`/${file}`)))
  .filter((logo): logo is PartnerLogo => Boolean(logo));

export const aboutHeader = {
  title: "About Us",
  subtitle: "Maithree: Empowering Lives with Dignity",
  tagline: "A Parent-Led Movement Empowering Lives through Special Education, Skills & Care",
};

export const whoWeAre = {
  title: "Who We Are",
  parts: [
    { text: "Maithree is a " },
    { text: "parent-driven NGO in Chennai", strong: true },
    {
      text: " dedicated to empowering children and adults with intellectual and developmental disabilities. Founded in 1994 by a group of passionate parents, we have grown into a trusted community organisation supporting ",
    },
    { text: "574+ individuals", strong: true },
    { text: " through " },
    { text: "education", strong: true },
    { text: ", " },
    { text: "vocational training", strong: true },
    { text: ", " },
    { text: "residential care", strong: true },
    { text: ", and " },
    { text: "social enterprises", strong: true },
    {
      text: ". At Maithree, we believe that every individual deserves dignity, inclusion, and equal opportunity to thrive.",
    },
  ],
};

export const vision = {
  title: "Our Vision",
  quote:
    "To Integrate the Persons with Intellectual & Developmental Disabilities (PwIDD) into the mainstream thereby bringing dignity to their lives.",
  helper: "PwIDD = Persons with Intellectual & Developmental Disabilities",
};

export const mission = {
  title: "Our Mission",
  helper: "IDD = Intellectual and Developmental Disabilities",
  cards: [
    {
      number: "1",
      body: "To reach the Persons with IDD by providing an array of services duly supported with appropriate infrastructure and qualified personnel.",
    },
    {
      number: "2",
      body: "To create an awareness and acceptance both in the society and the families of such persons by providing necessary support.",
    },
  ],
};

export const journey = {
  title: "Our Journey: How We Began & Where We Stand",
  milestones: [
    {
      id: "journey-roots",
      year: "1993",
      title: "Roots in Connection",
      body: "The idea of Maithree sprouted from regular coffee-table conversations among parents of exceptional children in 1993. By January 15, 1994, Maithree was formally inaugurated, and soon registered under the Societies Act in February that year.",
    },
    {
      id: "journey-first-steps",
      year: "1994",
      title: "First Steps in Service",
      body: "On August 15, 1994, our first school was born in Perambur, functioning out of a family home with one special educator and three children. Over the years, we grew steadily, opening new centres, launching fundraising efforts, and expanding our footprint. A vocational lab, satellite centres, summer camps, and fundraising drives marked the evolution from a small association to a structured, impactful movement.",
    },
    {
      id: "journey-today",
      year: "Today",
      title: "Today",
      /**
       * The About page says 18 satellite centres while the homepage says 17+.
       * Confirm the current number with Maithree before changing either page.
       */
      stats: [
        {
          value: 574,
          suffix: "+",
          label: "beneficiaries reached through 18 satellite centres across Chennai",
        },
        {
          value: 75,
          suffix: "+",
          label: "professionals and dedicated caregivers who bring expertise and empathy to every step of our work",
        },
      ],
    },
  ],
};

export const objectives = {
  title: "Objectives at Work",
  cards: [
    {
      number: "01",
      title: "Education",
      body: "Foster functional competence through an Individualised Education Plan tailored to each child's abilities.",
      accent: "teal",
    },
    {
      number: "02",
      title: "Skilling",
      body: "Smooth transitions from education to vocational training for greater independence.",
      accent: "coral",
    },
    {
      number: "03",
      title: "Vocation",
      body: "Encourage individuals to actively contribute to society, leveraging their talents meaningfully.",
      accent: "sky",
    },
    {
      number: "04",
      title: "Independent Living",
      body: "Provide nurturing residential care for families concerned about the future.",
      accent: "gold",
    },
  ],
};

export const howWeDo = {
  title: "How We Do",
  subtitle: "Empowering Through Care, Education & Inclusion",
  visitAakruti: "Visit Aakruti",
  rows: [
    {
      title: "Special Education: Learning Tailored to Every Child",
      body: "Our special education programmes use Individualised Education Plans (IEPs), functional academics, and therapies to nurture every child's abilities. Parents are active partners, making learning meaningful and inclusive.",
      icon: "education",
      image: "special-education.webp",
    },
    {
      title: "Vocational Training & Employment: Pathway to Independence",
      body: "We provide competency-based vocational training with real-world apprenticeship models. Graduates are placed in sheltered workshops or assisted employment, helping them build confidence and financial independence.",
      icon: "work",
      image: "vocational-weaving.webp",
    },
    {
      title: "Residential Care: Safe, Supportive Homes",
      body: "Our group homes are designed for comfort, safety, and independence. With personalised care covering hygiene, meals, health, and social life, residents thrive in a nurturing, family-like environment.",
      icon: "home",
      image: "residential-home.webp",
    },
    {
      title: "Aakruti Social Enterprise: Creativity into Livelihood",
      body: "Through Aakruti, our social enterprise, adults with disabilities design and handcraft eco-friendly products utilising their skills in Weaving, Tailoring, Paper products, Arts & Crafts, Stringing and Blending. Each product carries the spirit of dignity and empowerment.",
      icon: "craft",
      href: linkHref(siteLinks.aakruti),
      image: "brand-story.webp",
    },
    {
      title: "Parental Counselling & Awareness: Strengthening Families",
      body: "We empower parents with counselling, workshops, and awareness programmes that build acceptance, resilience, and community inclusion. Parents become not just caregivers but co-educators and advocates.",
      icon: "family",
      image: "parental-counselling.webp",
    },
  ],
};

export const gallery = {
  title: "See more moments from Maithree",
  button: "View Gallery",
  href: "/gallery",
};

export const partnersSection = {
  title: "Our Well-Wishers & Partners",
  body: "At Maithree, we are deeply grateful to our corporate partners, donors, and well-wishers whose support makes our mission possible. Your contributions help us provide special education, vocational training, residential care, and livelihood opportunities for persons with intellectual disabilities. Together, we are building a world where differences are celebrated and every individual lives with dignity and independence.",
};
