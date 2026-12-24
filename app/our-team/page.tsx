import type { Metadata } from "next";
import { TeamHeader } from "@/components/team/TeamHeader";
import { TeamSections } from "@/components/team/TeamSections";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Our Team | Maithree",
  description:
    "Meet the trustees, advisors, educators and centre leaders who lead Maithree, a parent-driven NGO in Chennai supporting individuals with intellectual and developmental disabilities.",
};

export default function OurTeamPage() {
  return (
    <main id="main">
      <TeamHeader />
      <TeamSections />
      <CTA />
    </main>
  );
}
