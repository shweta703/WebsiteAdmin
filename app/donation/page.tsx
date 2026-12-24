import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { DonationImpact } from "@/components/donation/DonationImpact";
import { DonationHeader } from "@/components/donation/DonationHeader";
import { DonationIntro } from "@/components/donation/DonationIntro";
import { WaysToGive } from "@/components/donation/WaysToGive";

export const metadata: Metadata = {
  title: "Donate | Maithree",
  description:
    "Donate to Maithree, a parent-driven NGO in Chennai, to support special education, vocational training, residential care and livelihood opportunities for individuals with intellectual and developmental disabilities.",
};

export default function DonationPage() {
  return (
    <main id="main">
      <DonationHeader />
      <DonationIntro />
      <DonationImpact />
      <WaysToGive />
      <CTA showDonate={false} reachOutLabel="Reach out" />
    </main>
  );
}
