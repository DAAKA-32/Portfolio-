import { Metadata } from "next";

const baseUrl = "https://emilien-nepveu.fr";

export const pagesMetadata: Record<string, Metadata> = {
  "a-propos": {
    title: "À Propos",
    description:
      "Découvrez le parcours d'Emilien Nepveu, athlète Trail & Ultra-Trail passionné. Son histoire, ses valeurs et sa vision du sport.",
    openGraph: {
      title: "À Propos | Emilien Nepveu",
      description:
        "Découvrez le parcours d'Emilien Nepveu, athlète Trail & Ultra-Trail passionné.",
      url: `${baseUrl}/a-propos`,
    },
  },
  sorties: {
    title: "Mes Sorties",
    description:
      "Suivez les entraînements et sorties d'Emilien Nepveu. Statistiques Strava, kilomètres parcourus et dénivelé.",
    openGraph: {
      title: "Mes Sorties | Emilien Nepveu",
      description:
        "Suivez les entraînements et sorties d'Emilien Nepveu en temps réel.",
      url: `${baseUrl}/sorties`,
    },
  },
  partenaires: {
    title: "Partenaires & Sponsors",
    description:
      "Découvrez les opportunités de partenariat avec Emilien Nepveu. Collaboration, sponsoring et ambassadeur pour marques outdoor.",
    openGraph: {
      title: "Partenaires & Sponsors | Emilien Nepveu",
      description:
        "Opportunités de partenariat et sponsoring avec un athlète Trail passionné.",
      url: `${baseUrl}/partenaires`,
    },
  },
  calendrier: {
    title: "Calendrier des Courses",
    description:
      "Calendrier des prochaines courses et événements d'Emilien Nepveu. Trail, Ultra-Trail et compétitions à venir.",
    openGraph: {
      title: "Calendrier des Courses | Emilien Nepveu",
      description:
        "Prochaines courses et événements Trail & Ultra-Trail d'Emilien Nepveu.",
      url: `${baseUrl}/calendrier`,
    },
  },
  "kit-presse": {
    title: "Kit Presse & Média",
    description:
      "Kit presse d'Emilien Nepveu : biographie, photos, statistiques et ressources pour les médias et sponsors.",
    openGraph: {
      title: "Kit Presse & Média | Emilien Nepveu",
      description:
        "Ressources presse et média pour Emilien Nepveu, athlète Trail.",
      url: `${baseUrl}/kit-presse`,
    },
  },
  contact: {
    title: "Contact",
    description:
      "Contactez Emilien Nepveu pour des opportunités de partenariat, collaborations ou demandes média.",
    openGraph: {
      title: "Contact | Emilien Nepveu",
      description:
        "Contactez Emilien Nepveu pour partenariats et collaborations.",
      url: `${baseUrl}/contact`,
    },
  },
  "mentions-legales": {
    title: "Mentions Légales",
    description: "Mentions légales du site emilien-nepveu.fr",
    robots: {
      index: false,
      follow: true,
    },
  },
  "politique-confidentialite": {
    title: "Politique de Confidentialité",
    description: "Politique de confidentialité et protection des données du site emilien-nepveu.fr",
    robots: {
      index: false,
      follow: true,
    },
  },
};
