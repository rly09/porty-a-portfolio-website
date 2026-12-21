import type { Metadata } from "next";

// The page is a client component, which can't export metadata itself.
export const metadata: Metadata = {
  title: "Journey",
  description: "Roshan Lal Yogi's internships at Samsung R&D Institute India, Trucxo Logistics and Spazorlabs, plus education and growth as a developer.",
};

export default function JourneyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
