import type { Metadata } from "next";
import { AakrutiPage } from "@/components/aakruti/AakrutiPage";

export const metadata: Metadata = {
  title: "Aakruti | Maithree",
  description:
    "Aakruti is Maithree's social enterprise brand: handcrafted products made by individuals with intellectual disabilities, turning creativity into livelihood.",
};

export default function Page() {
  return (
    <main id="main">
      <AakrutiPage />
    </main>
  );
}
