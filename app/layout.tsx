import type { Metadata } from "next";
import { Noto_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { MarqueeBar } from "@/components/MarqueeBar";
import { Footer } from "@/components/Footer";
import { FloatingHelpers } from "@/components/FloatingHelpers";
import { ImpactReportPopup } from "@/components/ImpactReportPopup";
import { Providers, SiteChrome } from "@/components/Providers";

const heading = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const body = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://maithree.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "./" },
  title: "Maithree | Enabling, Not Just Helping",
  description:
    "Maithree is a Chennai-based NGO for people with intellectual and developmental disabilities. Since 1994, we have supported families through education, training, care, and enterprise.",
  openGraph: {
    url: "./",
    title: "Maithree | Enabling, Not Just Helping",
    description:
      "Maithree is a Chennai-based NGO for people with intellectual and developmental disabilities. Since 1994, we have supported families through education, training, care, and enterprise.",
    siteName: "Maithree",
    type: "website",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    apple: "/images/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${heading.variable} ${body.variable}`}>
      <body className="font-body text-deep antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-deep"
        >
          Skip to content
        </a>
        <Providers>
          <SiteChrome>
            <Header />
            <MarqueeBar />
          </SiteChrome>
          {children}
          <SiteChrome>
            <Footer />
            <FloatingHelpers />
            <ImpactReportPopup />
          </SiteChrome>
        </Providers>
      </body>
    </html>
  );
}
