/**
 * All homepage words live here so they are easy to edit or translate.
 * Do not add facts that are not already in this file.
 */

import { linkHref, siteLinks } from "@/lib/links";

export type TextPart = {
  text: string;
  strong?: boolean;
};

export type NavChild = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
  children?: NavChild[];
};

export const site = {
  name: "Maithree",
  tagline: "Enabling, Not Just Helping.",
  donationUrl: linkHref(siteLinks.donate),
  donationExternal: siteLinks.donate.external,
  email: "info@maithree.org",
  phoneDisplay: "+91 98400 34825",
  phoneTel: "+919840034825",
  whatsappUrl: "https://wa.me/919840034825",
  address: "No.4, Second Cross Street, Ganga Nagar, Kodambakkam, Chennai-600 024",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.4%2C%20Second%20Cross%20Street%2C%20Ganga%20Nagar%2C%20Kodambakkam%2C%20Chennai%20600024",
  copyright: "Copyright © 2026 maithree.org | Powered by Asteya Services",
  poweredByUrl: "https://asteyaservices.com/",
  logo: {
    src: "/images/logo.png",
    alt: "Maithree logo",
    width: 908,
    height: 748,
  },
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [{ label: "Our Team", href: "/our-team" }],
  },
  {
    label: "Program",
    href: linkHref(siteLinks.program),
    external: siteLinks.program.external,
    children: [
      {
        label: "Gallery",
        href: linkHref(siteLinks.gallery),
        external: siteLinks.gallery.external,
      },
    ],
  },
  { label: "Live Impact", href: "/live-impact" },
  {
    label: "Aakruti",
    href: linkHref(siteLinks.aakruti),
    external: siteLinks.aakruti.external,
  },
  {
    label: "Our Supporters",
    href: linkHref(siteLinks.ourDonor),
    external: siteLinks.ourDonor.external,
  },
  {
    label: "Contact",
    href: linkHref(siteLinks.contact),
    external: siteLinks.contact.external,
  },
];

export const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Maithree.Chennai/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/c/MaithreeChennai",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/maithree.chennai/",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/maithree-chennai",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919840034825",
  },
];

export const marquee = {
  label: "Educate. Empower. Community Development.",
  phrase: "Educate • Empower • Community Development •",
};

export const hero = {
  lines: [
    "Empowering Individuals.",
    "Enabling Families.",
    "Enriching Communities.",
  ],
  body: "At Maithree, every person with intellectual and developmental disabilities deserves dignity, opportunity, and inclusion. Since 1994, we have been building abilities, supporting families, and opening paths to a more independent life. We do this through education, training, care, and enterprise.",
  donate: "Donate Now",
  learnMore: "Learn More",
  learnMoreTarget: "who-we-are",
};

export const whoWeAre = {
  id: "who-we-are",
  title: "Who We Are",
  parts: [
    { text: "Maithree is a " },
    { text: "Chennai-based NGO", strong: true },
    {
      text: " founded and governed by parents of children with special needs. It is more than an organisation. It is a movement of ",
    },
    { text: "love, empathy and empowerment", strong: true },
    {
      text: ". We started with just three children. Today we are a community of ",
    },
    { text: "574+ individuals", strong: true },
    {
      text: ", supported by 75 professionals and 45 staff members across our centres. We focus on learning, and also on work, independent living, and family well-being. Maithree is a trusted partner for hundreds of families.",
    },
  ] as TextPart[],
  chips: [
    {
      icon: "growth" as const,
      tint: "mint" as const,
      text: "Started with 3 children → 574+ individuals today",
    },
    {
      icon: "people" as const,
      tint: "peach" as const,
      text: "75 professionals",
    },
    {
      icon: "staff" as const,
      tint: "sky" as const,
      text: "45 staff members",
    },
  ],
};

export const services = {
  title: "Our Services",
  intro:
    "See how Maithree supports people with intellectual disabilities and their families. These programmes are made for growth, independence, and inclusion.",
  items: [
    {
      icon: "education" as const,
      tint: "sky" as const,
      accent: "sky" as const,
      title: "Special Education",
      body: "Structured learning for children with intellectual disabilities, from birth to 18 years. We use IEPs, practical reading, writing and number skills, therapies, and parents take an active part.",
      helper: "IEP means Individualised Education Plan.",
      href: "/program#special-education",
      linkLabel: "Read more",
    },
    {
      icon: "work" as const,
      tint: "peach" as const,
      accent: "coral" as const,
      title: "Vocational Training & Employment",
      body: "Skill-building programmes with apprenticeships, sheltered workshops, and assisted employment. They build useful work, financial independence, and confidence.",
      href: "/program#vocational-training",
      linkLabel: "Read more",
    },
    {
      icon: "home" as const,
      tint: "mint" as const,
      accent: "teal" as const,
      title: "Residential Care",
      body: "Safe, caring group homes. They support daily needs: personal care, meals, medical support, and social skills. This helps people live more independently, and speaks to the parents' question, “Who after us?”",
      href: "/program#residential-care",
      linkLabel: "Read more",
    },
    {
      icon: "craft" as const,
      tint: "butter" as const,
      accent: "gold" as const,
      title: "Aakruti Social Enterprise",
      body: "Handcrafted products made by differently abled adults. Creativity becomes steady work through weaving, tailoring, arts and crafts, blending, and stringing.",
      href: linkHref(siteLinks.aakruti),
      linkLabel: "Visit Aakruti",
    },
    {
      icon: "family" as const,
      tint: "mint" as const,
      accent: "leaf" as const,
      title: "Parental Counselling",
      body: "Guidance and awareness programmes that support families, encourage acceptance, and help parents take an active part in their child's development.",
    },
    {
      icon: "community" as const,
      tint: "sky" as const,
      accent: "deep" as const,
      title: "Community Inclusion",
      body: "Events, campaigns, and activities that break barriers, spread awareness, and support inclusion at every level.",
    },
  ],
};

export const impact = {
  title: "Our Impact in Numbers",
  intro:
    "For more than 30 years, Maithree has been creating ways for people with intellectual disabilities to take part in community life.",
  stats: [
    {
      icon: "people" as const,
      accent: "sunshine" as const,
      value: 574,
      suffix: "+",
      label: "individuals empowered",
    },
    {
      icon: "centres" as const,
      accent: "mint" as const,
      value: 17,
      suffix: "+",
      label: "centres across Chennai",
    },
    {
      icon: "years" as const,
      accent: "peach" as const,
      value: 32,
      suffix: "+",
      label: "years of service and advocacy",
    },
  ],
};

export const quote = {
  image: {
    src: "/images/classroom.jpg",
    alt: "A teacher and students in a Maithree classroom. One student uses a large screen while others sit at their desks.",
    width: 1024,
    height: 683,
  },
  lines: [
    "At Maithree, every smile, every achievement, and every handmade product tells a story of strength and hope.",
    "Together, let us build a future where inclusion is the usual way, not a rare exception.",
  ],
  tagline: "Maithree: Enabling, Not Just Helping.",
};

export const whyChoose = {
  title: "Why Choose Maithree?",
  intro:
    "See why families and communities trust Maithree for strong care and support that lasts a lifetime.",
  donate: "Donate Now",
  points: [
    {
      id: "why-leadership",
      icon: "heart" as const,
      accent: "teal" as const,
      title: "Parent-Driven Leadership with Heart & Commitment",
      body: "Founded and governed by parents of children with intellectual and developmental disabilities (IDD). Our programmes are designed with empathy, lived experience, and care for the families we answer to. Families feel supported and understood. This makes us a trusted NGO in Chennai.",
    },
    {
      id: "why-impact",
      icon: "growth" as const,
      accent: "coral" as const,
      title: "Proven Impact: Transforming Lives Since 1994",
      body: "For more than 30 years, Maithree has empowered 3600+ people through special education, vocational training, residential care, and social enterprise.",
    },
    {
      id: "why-holistic",
      icon: "path" as const,
      accent: "sky" as const,
      title: "A Truly Holistic Approach to Empowerment",
      body: "From early intervention to work and independent living, we give support across a lifetime. People gain dignity, confidence, and inclusion at every stage.",
    },
    {
      id: "why-trust",
      icon: "badge" as const,
      accent: "leaf" as const,
      title: "Certified, Accountable & Transparent Operations",
      body: "Maithree is 80G and 12A certified. Every donation is used responsibly to create the greatest social impact.",
      badges: ["80G", "12A"],
    },
    {
      id: "why-community",
      icon: "hands" as const,
      accent: "gold" as const,
      title: "Inclusive Community that Celebrates Differences",
      body: "Differences are celebrated, not judged. Our centres are safe, supportive places where people grow, families find strength, and communities welcome inclusion and dignity.",
    },
  ],
};

export const cta = {
  title: "Be Part of the Change",
  body: "Support Maithree's mission to create an inclusive society for individuals with special needs.",
  donate: "Donate Now",
  email: "Email Us",
  partnerLead: "CSR partners and donors: write to us at",
};

export const footer = {
  contactTitle: "Get In Touch",
  linksTitle: "Quick Links",
  followTitle: "Follow Maithree",
};
