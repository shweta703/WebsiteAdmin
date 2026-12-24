import media from "@/content/aakruti.media.json";

type MediaRecord = {
  name: string;
  original: string;
  final: string;
  quality: number;
  hd: { width: number; height: number } | null;
  blurDataURL: string;
};

const files = Object.fromEntries((media as MediaRecord[]).map((item) => [item.name, item]));

function photo(name: string, alt: string, objectPosition: string) {
  const item = files[name];
  const [width, height] = item.final.split("x").map(Number);
  return {
    src: `/images/aakruti/${name}.webp`,
    hdSrc: item.hd ? `/images/aakruti/hd/${name}.webp` : `/images/aakruti/${name}.webp`,
    width,
    height,
    alt,
    objectPosition,
    blurDataURL: item.blurDataURL,
  };
}

export const aakrutiHeader = {
  title: "Aakruti",
  subtitle: "Handmade with Heart, Crafted with Purpose",
  shop: "Shop on AakrutiLife.com",
  shopHref: "https://aakrutilife.com/",
  creations: "Our Creations",
  creationsTarget: "creations",
};

export const brandStory = {
  title: "The Brand Story",
  parts: [
    { text: "Aakruti (meaning “form” in Sanskrit) is Maithree’s " },
    { text: "social enterprise brand", strong: true },
    { text: " dedicated to turning creativity into livelihood. Each product is " },
    { text: "handcrafted by individuals with intellectual disabilities", strong: true },
    { text: ", blending " },
    { text: "innovation, skill, and passion", strong: true },
    {
      text: ". Every piece carries the warmth of human touch, a reminder that small imperfections are signs of uniqueness, not flaws.",
    },
  ],
  image: photo(
    "brand-story",
    "An artisan working coloured yarn on a wooden handloom outdoors.",
    "22% 28%",
  ),
};

export const philosophy = {
  title: "Our Philosophy: Enabling, Not Just Helping",
  parts: [
    { text: "Aakruti was created to give individuals more than an education: it gives them the " },
    { text: "power to create, be productive, and belong", strong: true },
    { text: ". By competing in the open market, our artisans gain " },
    { text: "confidence, dignity, and economic independence", strong: true },
    { text: ", while you get products that are meaningful and beautiful." },
  ],
  photos: [
    photo("weaving-stripes", "An artisan weaving a striped cloth on a green handloom.", "center 18%"),
    photo("hand-finishing", "An artisan hand-finishing a woven textile beside sewing machines.", "center 32%"),
    photo("loom-together", "Two artisans working together at a large green weaving loom.", "center 28%"),
  ],
};

export const process = {
  title: "Our Process: Crafted with Care & Skill",
  body: "Under the guidance of special educators, occupational therapists, and physiotherapists, every step of production is educative, therapeutic, and empowering. Each product is made by individuals aged 18 and above, many of whom are in their 30s to 60s: forever children to Maithree, forever creators in spirit.",
  chips: [
    { label: "Educative", icon: "book" as const },
    { label: "Therapeutic", icon: "heart" as const },
    { label: "Empowering", icon: "spark" as const },
  ],
};

export const creations = {
  id: "creations",
  title: "Our Creations",
  view: "View & Support",
  explore: "Explore Full Collection on AakrutiLife.com",
  exploreHref: "https://aakrutilife.com/",
  products: [
    {
      name: "Diya - Deluxe Festive",
      href: "https://aakrutilife.com/collections/festive-diya-hampers",
      image: photo("diya", "Hand-painted festive diyas and a brass bell on blue cloth.", "center"),
    },
    {
      name: "Lunch Towels / Napkins",
      href: "https://aakrutilife.com/collections/lunch-towel",
      image: photo("napkins", "Checkered lunch towels, one rolled and two folded.", "center"),
    },
    {
      name: "Handmade Sambrani",
      href: "https://aakrutilife.com/collections/sambrani",
      image: photo("sambrani", "A box of handmade sambrani sticks beside a lit stick.", "center"),
    },
    {
      name: "Car Seat Cover - Wooden beads",
      href: "https://aakrutilife.com/collections/accessories",
      image: photo("car-seat-cover", "A wooden-bead car seat cover fitted on a car seat.", "center"),
    },
    {
      name: "Hand Printed Cotton Masks",
      href: "https://aakrutilife.com/collections/mask",
      image: photo("masks", "Three orange hand-printed cotton masks with a sun motif.", "center"),
    },
    {
      name: "Hand Printed Cotton Tote Bag",
      href: "https://aakrutilife.com/collections/bags-accessories",
      image: photo("tote-bag", "A cream hand-printed cotton tote bag filled with fruit and vegetables.", "center"),
    },
    {
      name: "Indoor Plant - The Goosefoot",
      href: "https://aakrutilife.com/collections/indoor-plants",
      image: photo("goosefoot", "A small indoor plant with arrow-shaped leaves in a terracotta pot.", "center"),
    },
    {
      name: "Indoor Plant - The Burle Max",
      href: "https://aakrutilife.com/collections/indoor-plants",
      image: photo("burle-max", "A leafy indoor plant in a black pot on a wooden surface.", "center"),
    },
    {
      name: "Jute Bags - Kalamkari Patch",
      href: "https://aakrutilife.com/collections/bags-accessories",
      image: photo("jute-bag", "A mustard jute tote with a patterned kalamkari panel beside a small plant.", "center"),
    },
  ],
};

export const whyAakruti = {
  title: "Why Choose Aakruti Products?",
  cards: [
    {
      title: "Handcrafted with Purpose",
      body: "Made by skilled artisans with intellectual disabilities.",
      icon: "hands" as const,
      wash: "bg-mint",
      ink: "text-teal",
    },
    {
      title: "Eco-Friendly & Ethical",
      body: "Sustainable, responsible, and earth-friendly creations.",
      icon: "leaf" as const,
      wash: "bg-mint",
      ink: "text-leaf-ink",
    },
    {
      title: "Empowers Livelihoods",
      body: "Supports training and economic independence.",
      icon: "spark" as const,
      wash: "bg-butter",
      ink: "text-gold-ink",
    },
    {
      title: "Perfect for Every Occasion",
      body: "Great for gifts, bulk orders, and personal use.",
      icon: "gift" as const,
      wash: "bg-peach",
      ink: "text-coral-ink",
    },
  ],
};

export const aakrutiClose = {
  title: "Every purchase changes a life",
  body: "Bring home a piece of creativity and support our mission of inclusion.",
  support: "Support Aakruti",
  supportHref: "https://aakrutilife.com/",
  email: "Email Us",
  emailHref: "mailto:info@maithree.org",
  bulk: "For bulk orders and gifting, write to us at",
  emailAddress: "info@maithree.org",
};
