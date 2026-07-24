"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mountain,
  MapPin,
  Calendar,
  ArrowRight,
  Activity,
} from "lucide-react";
import { easing } from "@/lib/animations";
import {
  upcomingRaces,
  formatRaceDate,
  raceTypeStyle,
} from "@/data/upcoming-races";

type Outing = {
  date: string;
  title: string;
  type: string;
  location: string;
  distance?: string;
  elevation?: string;
  duration?: string;
  image: string;
  description: string;
};

const outings: Outing[] = [
  {
    date: "2024 — Été",
    title: "Traversée du Vercors en autonomie",
    type: "Aventure",
    location: "Vercors, France",
    distance: "180 km",
    elevation: "7 800 m D+",
    duration: "4 jours",
    image: "/images/hero-vdr.jpg",
    description:
      "Quatre jours en autonomie complète, des hauts plateaux jusqu'à la combe de l'Oursière.",
  },
  {
    date: "2024 — Sept.",
    title: "70 km du Pilat",
    type: "Ultra-Trail",
    location: "Pilat, France",
    distance: "70 km",
    elevation: "4 200 m D+",
    duration: "≈ 11 h",
    image: "/images/trail-70km.jpg",
    description:
      "Un tracé connu, repoussé volontairement vers l'inconfort, pour valider ce qu'on écrit sur l'endurance.",
  },
  {
    date: "2025 — Juin",
    title: "Dôme des Écrins",
    type: "Alpinisme",
    location: "Écrins, France",
    elevation: "4 015 m",
    duration: "2 jours",
    image: "/images/dome-ecrins.jpg",
    description:
      "Course glaciaire devenue une vraie leçon de patience et de lecture de créneau.",
  },
  {
    date: "2024 — Hiver",
    title: "Boucle ski rando Pilat",
    type: "Ski de randonnée",
    location: "Pilat, France",
    distance: "18 km",
    elevation: "1 600 m D+",
    image: "/images/disciplines/ski-rando/ski-rando-sommet-01.jpg",
    description:
      "Première vraie journée de l'hiver, neige dense, lumière froide. Une discipline qui régule.",
  },
  {
    date: "2024",
    title: "Sortie longue Alpes",
    type: "Randonnée",
    location: "Alpes du Nord",
    distance: "32 km",
    elevation: "2 100 m D+",
    image: "/images/disciplines/randonnee/randonnee-alpes-03.jpg",
    description:
      "Format à mi-chemin entre course et randonnée, pensé pour rouler longtemps sans trop creuser.",
  },
  {
    date: "2024",
    title: "Sortie vélo route — Pilat",
    type: "Vélo",
    location: "Pilat, France",
    distance: "120 km",
    elevation: "2 400 m D+",
    image: "/images/disciplines/velo/velo-route-01.jpg",
    description:
      "Boucle hivernale calme. Le vélo me sert de récupération active et de variation.",
  },
];

export default function SortiesPage() {
  return (
    <main className="min-h-screen bg-[#16140F]">
      <Header />

      {/* Hero */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFC93E]/5 to-transparent" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easing.outExpo }}
          className="absolute top-40 right-10 md:right-20 w-64 md:w-96 h-64 md:h-96 bg-[#FFC93E]/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4 md:mb-6"
          >
            <Activity className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
              Sorties
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6"
          >
            Le carnet de <span className="text-[#FFC93E]">route</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#B7B0A3] text-base md:text-xl max-w-2xl mx-auto px-4"
          >
            Une sélection de sorties marquantes, par discipline. Pas un palmarès
            — un journal de saison.
          </motion.p>
        </div>
      </section>

      {/* Grille de sorties */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {outings.map((o, i) => (
              <motion.article
                key={o.title}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: (i % 3) * 0.1,
                  ease: easing.outExpo,
                }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="group rounded-xl md:rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
              >
                <div className="relative h-52 md:h-56 overflow-hidden">
                  <Image
                    src={o.image}
                    alt={o.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#16140F]/70 to-transparent" />
                  <div className="absolute top-3 left-3 status-badge text-[10px] md:text-xs">
                    <Calendar className="w-3 h-3 text-[#FFC93E]" />
                    <span>{o.date}</span>
                  </div>
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-[#FFC93E]/90 text-[#17150F] text-[10px] md:text-xs font-semibold">
                    {o.type}
                  </div>
                </div>

                <div className="p-5 md:p-6">
                  <h3 className="font-display text-lg md:text-xl font-bold text-white mb-2 group-hover:text-[#FFC93E] transition-colors">
                    {o.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[#B7B0A3] text-xs md:text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5 text-[#FFC93E]" />
                    <span>{o.location}</span>
                  </div>
                  <p className="text-[#B7B0A3] text-sm leading-relaxed mb-4">
                    {o.description}
                  </p>

                  <div className="flex flex-wrap gap-2 text-[11px] md:text-xs">
                    {o.distance && (
                      <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white">
                        {o.distance}
                      </span>
                    )}
                    {o.elevation && (
                      <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white">
                        {o.elevation}
                      </span>
                    )}
                    {o.duration && (
                      <span className="px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white">
                        {o.duration}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Calendrier à venir */}
      <section className="py-12 md:py-20 bg-[#0D0D10]">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-10 md:mb-14"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
              className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-3"
            >
              <Mountain className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
              <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
                À venir
              </span>
            </motion.div>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white">
              Les prochains <span className="text-[#FFC93E]">rendez-vous</span>
            </h2>
          </motion.div>

          <div className="space-y-3 md:space-y-4">
            {upcomingRaces.map((race, i) => {
              const style = raceTypeStyle[race.type];
              return (
                <motion.div
                  key={race.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08,
                    ease: easing.outExpo,
                  }}
                  whileHover={{ x: 4, transition: { duration: 0.3, ease: easing.outExpo } }}
                  className="grid md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center p-4 md:p-5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
                >
                  <div className="md:col-span-3 flex items-center gap-2 text-[#B7B0A3] text-sm">
                    <Calendar className="w-4 h-4 text-[#FFC93E]" />
                    <span>{formatRaceDate(race.date)}</span>
                  </div>
                  <div className="md:col-span-6">
                    <h3 className="font-display text-base md:text-lg font-bold text-white mb-1">
                      {race.name}
                    </h3>
                    <p className="text-[#B7B0A3] text-xs md:text-sm">
                      {race.description}
                    </p>
                  </div>
                  <div className="md:col-span-3 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className="px-2 py-1 rounded-full font-semibold"
                      style={{
                        backgroundColor: `${style.color}20`,
                        color: style.color,
                      }}
                    >
                      {style.label}
                    </span>
                    {race.distance && (
                      <span className="text-[#B7B0A3]">{race.distance} km</span>
                    )}
                    {race.elevation && (
                      <span className="text-[#B7B0A3]">
                        {race.elevation.toLocaleString("fr-FR")} m D+
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Strava */}
      <section className="py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">
              Suivre chaque sortie en <span className="text-[#FFC93E]">direct</span>
            </h2>
            <p className="text-[#B7B0A3] text-sm md:text-lg mb-6 md:mb-8">
              Toutes les sorties sont publiées sur Strava : trace GPS, dénivelé,
              allure — transparence totale.
            </p>
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-block"
            >
              <a
                href="https://www.strava.com/athletes/125363692"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-[#FC4C02] text-white text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-[#FC4C02]/30 group"
              >
                <span>Voir sur Strava</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
