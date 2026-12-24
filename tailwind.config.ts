import type { Config } from "tailwindcss";

/**
 * Change the palette here. Components use these names
 * (bg-teal, text-deep, bg-sunshine, and so on).
 *
 * Ink colours are the same hues, darkened so icons and borders
 * stay readable on white and on the light tints (WCAG).
 * sky-deep is a darker sky so white text can sit on a sky accent.
 * The bright sky (#4BA3D9) is still used for tints and large shapes.
 *
 * Logo blue is a supporting accent, sampled from public/images/logo.png.
 * The solid ink is #273C8B. logo-blue-light is for focus rings only.
 * logo-blue-tint is that blue mixed with white. Do not use periwinkle
 * or lavender as a section or button colour.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: "#0E8388",
        deep: "#0B3C49",
        sunshine: "#FFC857",
        coral: "#F2674A",
        sky: "#4BA3D9",
        "team-sky": "#0CB9F6",
        leaf: "#5FAF6E",
        gold: "#C98A00",
        cream: "#FFF7EA",
        mint: "#E6F6F3",
        peach: "#FFEBE3",
        butter: "#FFF4D6",
        "sky-tint": "#E8F3FA",
        "coral-ink": "#BC513A",
        "sky-ink": "#37779F",
        "leaf-ink": "#468151",
        "gold-ink": "#9D6C00",
        "sky-deep": "#14708A",
        "logo-blue": "#273C8B",
        "logo-blue-light": "#4C5BC0",
        "logo-blue-tint": "#E8EBFA",
        whatsapp: "#25D366",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Poppins", "sans-serif"],
        body: ["var(--font-body)", "Noto Sans", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 24px rgba(11, 60, 73, 0.08)",
        lift: "0 16px 32px rgba(11, 60, 73, 0.14)",
      },
      borderRadius: {
        card: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
