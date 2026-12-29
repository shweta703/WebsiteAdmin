import type { Metadata } from "next";
import { UserApp } from "@/components/user/UserApp";

export const metadata: Metadata = {
  title: "Contributor login | Maithree",
  robots: { index: false, follow: false },
};

export default function UserPage() {
  return <UserApp />;
}
