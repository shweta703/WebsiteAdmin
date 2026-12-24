import { Hero } from "@/components/Hero";
import { WhoWeAre } from "@/components/WhoWeAre";
import { OurServices } from "@/components/OurServices";
import { ImpactStats } from "@/components/ImpactStats";
import { QuoteBanner } from "@/components/QuoteBanner";
import { WhyChooseSticky } from "@/components/WhyChooseSticky";
import { CTA } from "@/components/CTA";

export default function HomePage() {
  return (
    <main id="main">
        <Hero />
        <WhoWeAre />
        <OurServices />
        <ImpactStats />
        <QuoteBanner />
        <WhyChooseSticky />
        <CTA />
    </main>
  );
}
