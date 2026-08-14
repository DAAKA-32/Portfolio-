// Réseaux sociaux — source unique utilisée dans Hero, Footer, SocialFeed.
// Update ici met à jour le site partout.

export type SocialKey = "instagram" | "tiktok" | "youtube" | "strava" | "linkedin";

export type SocialLink = {
  key: SocialKey;
  label: string;
  handle: string;
  href: string;
  color: string;
  preview?: { title: string; description: string };
};

export const socials: SocialLink[] = [
  {
    key: "instagram",
    label: "Instagram",
    handle: "@emilien_n_",
    href: "https://www.instagram.com/emilien_n_/",
    color: "#E4405F",
    preview: {
      title: "Coulisses & courses",
      description: "Photos en course, préparation, vie d'athlète.",
    },
  },
  {
    key: "tiktok",
    label: "TikTok",
    handle: "@m1001__",
    href: "https://www.tiktok.com/@m1001__",
    color: "#FF0050",
    preview: {
      title: "466,4K j'aime · 2 M+ de vues (3 sem.)",
      description: "Le trail et l'ultra en format court — une audience déjà conquise et fidèle.",
    },
  },
  {
    key: "strava",
    label: "Strava",
    handle: "Emilien Nepveu",
    href: "https://www.strava.com/athletes/125363692",
    color: "#FC4C02",
    preview: {
      title: "Toutes mes sorties",
      description: "Tracé GPS, dénivelé, allure : transparence totale.",
    },
  },
  {
    key: "youtube",
    label: "YouTube",
    handle: "@E_milien",
    href: "https://www.youtube.com/@E_milien",
    color: "#FF0000",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    handle: "Emilien Nepveu",
    href: "https://www.linkedin.com/in/emilien-nepveu-58a38127a/",
    color: "#0A66C2",
  },
];

export function getSocialByKey(key: SocialKey) {
  return socials.find((s) => s.key === key);
}

export const heroSocials: SocialLink[] = socials.filter((s) =>
  ["instagram", "tiktok", "youtube", "strava"].includes(s.key)
);
