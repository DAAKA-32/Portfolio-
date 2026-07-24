// Calendrier des courses à venir (visible côté athlète ET côté sponsors).
// Mettre à jour dès qu'une inscription est confirmée.

export type RaceType = "ultra" | "trail" | "alpinisme" | "endurance" | "aventure";

export type UpcomingRace = {
  id: string;
  name: string;
  date: string; // ISO ; "TBD" si pas encore fixée
  location: string;
  type: RaceType;
  distance?: number; // km
  elevation?: number; // m D+
  description: string;
  // Argument commercial pour les sponsors
  expectedAudience?: { onSite?: number; livestream?: number };
  officialUrl?: string;
};

export const upcomingRaces: UpcomingRace[] = [
  {
    id: "mont-blanc-2025",
    name: "Ascension du Mont-Blanc",
    date: "2025-08-01",
    location: "Chamonix, France",
    type: "alpinisme",
    elevation: 3800,
    description: "Le toit de l'Europe à 4 808m. L'aboutissement d'années en haute montagne.",
  },
  {
    id: "backyard-2025",
    name: "Backyard Ultra",
    date: "2025-10-01",
    location: "France",
    type: "endurance",
    distance: 6.7,
    description: "6,7 km toutes les heures, jusqu'à ce qu'il n'en reste qu'un. Sans limite.",
  },
  {
    id: "saint-etienne-troyes-2026",
    name: "Traversée Saint-Étienne → Troyes",
    date: "2026-07-01",
    location: "France",
    type: "aventure",
    distance: 500,
    description: "Relier Saint-Étienne à Troyes à vélo en 1 à 2 jours. Endurance et solitude.",
  },
];

export function getNextRace(): UpcomingRace | null {
  const future = upcomingRaces
    .filter((r) => r.date !== "TBD" && new Date(r.date).getTime() > Date.now())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  return future[0] ?? upcomingRaces[0] ?? null;
}

export function formatRaceDate(iso: string): string {
  if (iso === "TBD") return "Date à confirmer";
  return new Date(iso).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Brand-aligned category palette — gold / petrol teal / warm neutrals
export const raceTypeStyle: Record<RaceType, { label: string; color: string }> = {
  ultra: { label: "Ultra-Trail", color: "#FFC93E" },
  trail: { label: "Trail", color: "#5E9B94" },
  alpinisme: { label: "Alpinisme", color: "#C7C0B2" },
  endurance: { label: "Endurance", color: "#F0B429" },
  aventure: { label: "Aventure", color: "#7FA9A3" },
};
