import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partenaires & Sponsors",
  description:
    "Découvrez les opportunités de partenariat avec Emilien Nepveu. Collaboration, sponsoring et ambassadeur pour marques outdoor.",
  openGraph: {
    title: "Partenaires & Sponsors | Emilien Nepveu",
    description:
      "Opportunités de partenariat et sponsoring avec un athlète Trail passionné.",
    url: "https://emilien-nepveu.fr/partenaires",
  },
};

export default function PartenairesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
