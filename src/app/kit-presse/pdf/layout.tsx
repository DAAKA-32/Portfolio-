import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kit Presse PDF",
  description: "Version imprimable du kit presse d'Emilien Nepveu",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PDFLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
