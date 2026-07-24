import type { Metadata } from "next";
import { Inter, Anton, Oswald } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/layout/ScrollProgress";
import ErrorBoundary from "@/components/ErrorBoundary";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

// Display poster font — heavy condensed, "Dossier Sponsoring" headline identity
const anton = Anton({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  display: "swap",
});

// Condensed technical grotesque — eyebrows, labels, stats, handles
const oswald = Oswald({
  variable: "--font-condensed",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emilien-nepveu.fr"),
  title: {
    default: "Emilien Nepveu | Athlète Trail & Ultra-Trail",
    template: "%s | Emilien Nepveu",
  },
  description:
    "Emilien Nepveu - Athlète Trail & Ultra-Trail basé en France. Passionné par les montagnes, la performance et le dépassement de soi. Disponible pour des partenariats.",
  keywords: [
    "trail",
    "ultra-trail",
    "athlète",
    "course à pied",
    "montagne",
    "endurance",
    "France",
    "Emilien Nepveu",
    "sponsoring",
    "partenariat",
  ],
  authors: [{ name: "Emilien Nepveu" }],
  creator: "Emilien Nepveu",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://emilien-nepveu.fr",
    siteName: "Emilien Nepveu - Athlète Trail",
    title: "Emilien Nepveu | Athlète Trail & Ultra-Trail",
    description:
      "Athlète Trail & Ultra-Trail passionné. Là où d'autres s'arrêtent, je continue.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Emilien Nepveu - Athlète Trail",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emilien Nepveu | Athlète Trail & Ultra-Trail",
    description:
      "Athlète Trail & Ultra-Trail passionné. Là où d'autres s'arrêtent, je continue.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // google: "votre-code-verification-google",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${anton.variable} ${oswald.variable} antialiased`}>
        <ScrollProgress />
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  );
}
