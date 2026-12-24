import type { Metadata } from "next";
import { DonorsHeader } from "@/components/donors/DonorsHeader";
import { PartnersInImpact } from "@/components/donors/PartnersInImpact";
import { WellWishersPartners } from "@/components/donors/WellWishersPartners";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Our Supporters & CSR Partners | Maithree",
  description:
    "Maithree is grateful to its supporters and CSR partners whose support provides special education, vocational training, residential care and livelihood opportunities in Chennai.",
};

export default function OurDonorPage() {
  return (
    <main id="main">
      <DonorsHeader />
      <PartnersInImpact />
      <WellWishersPartners />
      <CTA />
    </main>
  );
}
