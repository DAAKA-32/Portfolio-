import { Metadata } from "next";

export const metadata: Metadata = {
  title: "À Propos",
  description:
    "Découvrez le parcours d'Emilien Nepveu, athlète Trail & Ultra-Trail passionné. Son histoire, ses valeurs et sa vision du sport.",
  openGraph: {
    title: "À Propos | Emilien Nepveu",
    description:
      "Découvrez le parcours d'Emilien Nepveu, athlète Trail & Ultra-Trail passionné.",
    url: "https://emilien-nepveu.fr/a-propos",
  },
};

export default function AProposLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
