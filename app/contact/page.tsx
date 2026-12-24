import type { Metadata } from "next";
import { ContactHeader } from "@/components/contact/ContactHeader";
import { ReachOut } from "@/components/contact/ReachOut";
import { HeadOffice } from "@/components/contact/HeadOffice";
import { WhyContact } from "@/components/contact/WhyContact";
import { Centres } from "@/components/contact/Centres";
import { FollowUs } from "@/components/contact/FollowUs";
import { CTA } from "@/components/CTA";

export const metadata: Metadata = {
  title: "Contact Us | Maithree",
  description:
    "Contact Maithree, a parent-led NGO in Kodambakkam, Chennai. Find our head office, special education schools, vocational centres and residential homes, or write to us about donating, volunteering and CSR partnerships.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <ContactHeader />
      <ReachOut />
      <HeadOffice />
      <WhyContact />
      <Centres />
      <FollowUs />
      <CTA />
    </main>
  );
}
