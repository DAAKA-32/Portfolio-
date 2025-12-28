import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Emilien Nepveu pour des opportunités de partenariat, collaborations ou demandes média.",
  openGraph: {
    title: "Contact | Emilien Nepveu",
    description:
      "Contactez Emilien Nepveu pour partenariats et collaborations.",
    url: "https://emilien-nepveu.fr/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
