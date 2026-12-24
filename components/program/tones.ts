export const programViewport = { once: true, amount: 0.25 } as const;

export const sectionScroll = "anchor-offset";

export const programTones = {
  sky: {
    icon: "bg-sky-tint text-sky-ink",
    edge: "border-sky-ink",
    pill: "bg-sky-tint text-deep ring-sky-ink",
  },
  teal: {
    icon: "bg-mint text-teal",
    edge: "border-teal",
    pill: "bg-mint text-deep ring-teal",
  },
  gold: {
    icon: "bg-butter text-gold-ink",
    edge: "border-gold-ink",
    pill: "bg-butter text-deep ring-gold-ink",
  },
  coral: {
    icon: "bg-peach text-coral-ink",
    edge: "border-coral",
    pill: "bg-peach text-deep ring-coral",
  },
} as const;

export type ProgramAccent = keyof typeof programTones;
