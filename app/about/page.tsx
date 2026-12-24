import type { Metadata } from "next";
import { AboutHeader } from "@/components/about/AboutHeader";
import { WhoWeAre } from "@/components/about/WhoWeAre";
import { VisionCard } from "@/components/about/VisionCard";
import { MissionCards } from "@/components/about/MissionCards";
import { JourneySticky } from "@/components/about/JourneySticky";
import { ObjectivesGrid } from "@/components/about/ObjectivesGrid";
import { HowWeDo } from "@/components/about/HowWeDo";
import { ClassroomGallery } from "@/components/about/ClassroomGallery";
import { PartnersMarquee } from "@/components/about/PartnersMarquee";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "About Us | Maithree",
  description:
    "Maithree is a parent-driven NGO in Chennai, founded in 1994, empowering individuals with intellectual and developmental disabilities through education, vocational training, residential care and social enterprise.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <AboutHeader />
      <WhoWeAre />
      <VisionCard />
      <MissionCards />
      <JourneySticky />
      <ObjectivesGrid />
      <HowWeDo />
      <ClassroomGallery />
      <PartnersMarquee />
      <CTA />
    </main>
  );
}
