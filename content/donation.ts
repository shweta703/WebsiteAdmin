/**
 * Donation page copy and image data from the original maithree.org/donation/ page.
 * Do not invent amounts, bank details, UPI IDs, tax claims or donor names.
 */

export type TextPart = {
  text: string;
  strong?: boolean;
};

export type DonationImage = {
  src: string;
  alt: string;
  objectPosition: string;
  width: number;
  height: number;
  blurDataURL: string;
  /** object-cover by default; use contain for graphics or text-heavy art. */
  fit?: "cover" | "contain";
};

/**
 * When `url` is set, every Donate Now button on this page opens it in a new tab.
 * While empty, buttons fall back to mailto:info@maithree.org with a pre-filled subject.
 */
export const donationPayment = {
  url: "",
};

export const donationImages = {
  educatingChild: {
    src: "/images/donation/educating-child.webp",
    alt: "Children and young people gathered with educators in a Maithree centre hallway",
    objectPosition: "center 28%",
    width: 1600,
    height: 1067,
    blurDataURL:
      "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAQCdASoMAAgAA4BaJQBOgBukhQNBiAD5TZaifxC5CmzhLR381PO2aPMIyWi9yXJqX/BGpLBQp2g+zbIIqdWig7kM+MOh4ZakZkbLaFYcAAAA",
  },
  vocationalTraining: {
    src: "/images/donation/vocational-training.webp",
    alt: "Learner weaving at a handloom with a special educator in a Maithree workshop",
    objectPosition: "center 22%",
    width: 1600,
    height: 1068,
    blurDataURL:
      "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoMAAgAA4BaJYgCdADbYwM4ZWAA/u7jAHmB27cqZ4o9hzrcZecouLqbNcIdeziuqrVVZcpjrNXvhpm6P/xo2azID8mfJB64AAA=",
  },
  generalContribution: {
    src: "/images/donation/general-contribution.webp",
    alt: "Young people doing craft work together at a table in a Maithree centre",
    objectPosition: "center center",
    width: 370,
    height: 257,
    blurDataURL:
      "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoMAAgAA4BaJbACdADcqdk2ygAA/rgh4IqMQNXe0RuF0oerO+Z2UfQvp3fVN74wMDta1ilpLWVMZctv2x3A33p7t+pZKhamdjhproQ3LxilYeXOgAA=",
  },
} as const satisfies Record<string, DonationImage>;

export const donationHeader = {
  title: "Donation",
  subtitle: "Support Maithree – Donate for Inclusive Child & Youth Development in India",
};

export const donationIntro = {
  title: "Donate to Maithree – Transform Lives in Chennai",
  paragraph1: {
    parts: [
      { text: "Your support can change the future of children and adults with intellectual and developmental disabilities. By donating to " },
      { text: "Maithree, a parent-driven NGO in Chennai", strong: true },
      { text: ", you help provide " },
      {
        text: "special education, vocational training, residential care, and livelihood opportunities",
        strong: true,
      },
      { text: " to those who need it most." },
    ] satisfies TextPart[],
  },
  paragraph2: "Every contribution builds inclusion, dignity, and independence.",
};

export const donationImpact = {
  title: "Impact in Numbers",
  intro: {
    parts: [
      { text: "For over three decades, Maithree has been creating " },
      { text: "inclusive opportunities", strong: true },
      { text: " for individuals with intellectual disabilities." },
    ] satisfies TextPart[],
  },
};

export type AmountTile = {
  amount: string;
  detail: string;
};

export type GiveIcon = "home" | "heartPulse" | "package" | "users";

export type GiveRow = {
  id: string;
  heading: string;
  subheading?: string;
  body: string;
  image: DonationImage;
  optionsLabel?: string;
  tiles?: AmountTile[];
  listLead?: string;
  listItems?: { icon: GiveIcon; label: string }[];
  closing?: string;
  buttonLabel: string;
  mailSubject: string;
};

export const waysToGive = {
  id: "ways-to-give",
  title: "Ways to Give",
  emailHint: "To donate, please write to us at info@maithree.org.",
  rows: [
    {
      id: "educating-a-child",
      heading: "Educating a Child",
      body: "Support special education for a child in Chennai through Individualised Education Plans (IEPs), therapies, learning materials, and daily skill development.",
      image: donationImages.educatingChild,
      optionsLabel: "Contribution Options",
      tiles: [
        {
          amount: "₹ 1,500 / Month",
          detail: "Provides continuous special education support.",
        },
        {
          amount: "₹ 18,000 / Year",
          detail: "Sponsors a child's education for a full academic year.",
        },
      ],
      buttonLabel: "Donate Now",
      mailSubject: "Donation: Educating a Child",
    },
    {
      id: "vocational-training",
      heading: "Vocational Training",
      body: "Empower children and adults with intellectual disabilities through structured vocational training, On-the-Job Training (OJT), adaptive tools, and assisted workshops.",
      image: donationImages.vocationalTraining,
      optionsLabel: "Contribution Options",
      tiles: [
        {
          amount: "₹ 1,200 / Month",
          detail: "Supports skill development and training programmes.",
        },
        {
          amount: "₹ 14,400 / Year",
          detail: "Funds vocational training for one individual for a full year.",
        },
      ],
      buttonLabel: "Donate Now",
      mailSubject: "Donation: Vocational Training",
    },
    {
      id: "general-contribution",
      heading: "General Contribution",
      subheading: "Support Where It's Needed Most",
      body: "",
      image: donationImages.generalContribution,
      listLead: "Your flexible donation helps Maithree provide:",
      listItems: [
        { icon: "home", label: "Residential care support" },
        { icon: "heartPulse", label: "Therapy & medical needs" },
        { icon: "package", label: "Infrastructure & learning materials" },
        { icon: "users", label: "Community inclusion programmes" },
      ],
      closing: "Every rupee strengthens dignity and independence.",
      buttonLabel: "Donate Now",
      mailSubject: "Donation: General Contribution",
    },
  ] satisfies GiveRow[],
};

export function donateButtonHref(mailSubject: string) {
  if (donationPayment.url.trim()) return donationPayment.url.trim();
  return `mailto:info@maithree.org?subject=${encodeURIComponent(mailSubject)}`;
}

export function donateButtonExternal() {
  return Boolean(donationPayment.url.trim());
}
