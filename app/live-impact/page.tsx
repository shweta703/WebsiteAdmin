import type { Metadata } from "next";
import { LiveImpactHeader } from "@/components/liveImpact/LiveImpactHeader";
import { LiveImpactGrid } from "@/components/liveImpact/LiveImpactGrid";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Live Impact | Maithree",
  description:
    "Approved photographs from Maithree centres, shared by staff and volunteers and published after review.",
};

export default function LiveImpactPage() {
  return (
    <main id="main">
      <LiveImpactHeader />
      <LiveImpactGrid />
      <CTA />
    </main>
  );
}
