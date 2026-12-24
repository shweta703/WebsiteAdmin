"use client";

import { ImpactStats } from "@/components/ImpactStats";
import { donationImpact } from "@/content/donation";

export function DonationImpact() {
  return <ImpactStats title={donationImpact.title} introParts={donationImpact.intro.parts} tone="light" />;
}
