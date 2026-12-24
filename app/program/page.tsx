import type { Metadata } from "next";
import { ProgramHeader } from "@/components/program/ProgramHeader";
import { ProgramOverview } from "@/components/program/ProgramOverview";
import { SpecialEducation } from "@/components/program/SpecialEducation";
import { VocationalTraining } from "@/components/program/VocationalTraining";
import { AssistedEmployment } from "@/components/program/AssistedEmployment";
import { ResidentialCare } from "@/components/program/ResidentialCare";
import { WhyProgramsMatter } from "@/components/program/WhyProgramsMatter";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Programs | Maithree",
  description:
    "Maithree's programmes: special education, vocational training, assisted employment and residential care for individuals with intellectual and developmental disabilities in Chennai.",
};

export default function ProgramPage() {
  return (
    <main id="main">
      <ProgramHeader />
      <ProgramOverview />
      <SpecialEducation />
      <VocationalTraining />
      <AssistedEmployment />
      <ResidentialCare />
      <WhyProgramsMatter />
      <CTA />
    </main>
  );
}
