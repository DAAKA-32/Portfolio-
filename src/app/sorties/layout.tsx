import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mes Sorties",
  description:
    "Suivez les entraînements et sorties d'Emilien Nepveu. Statistiques Strava, kilomètres parcourus et dénivelé.",
  openGraph: {
    title: "Mes Sorties | Emilien Nepveu",
    description:
      "Suivez les entraînements et sorties d'Emilien Nepveu en temps réel.",
    url: "https://emilien-nepveu.fr/sorties",
  },
};

export default function SortiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
