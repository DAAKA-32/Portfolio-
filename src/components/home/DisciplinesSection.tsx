"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Mountain, Snowflake, MountainSnow, Footprints } from "lucide-react";
import { easing } from "@/lib/animations";

type Discipline = {
  icon: typeof Mountain;
  title: string;
  description: string;
  image: string;
  stats: string;
  color: string;
};

const disciplines: Discipline[] = [
  {
    icon: Footprints,
    title: "Trail & Ultra-Trail",
    description:
      "Distances longues, dénivelés exigeants, conditions variables. La discipline qui structure la saison — et là où je commence vraiment.",
    image: "/images/disciplines/randonnee/randonnee-trail-02.jpg",
    stats: "70 km · 3 500 m D+",
    color: "#FFC93E",
  },
  {
    icon: Mountain,
    title: "Alpinisme",
    description:
      "Lire un sommet, peser une cordée, choisir la bonne fenêtre météo. L'apprentissage de la patience et de l'humilité en haute montagne.",
    image: "/images/dome-ecrins.jpg",
    stats: "Dôme des Écrins · Mont-Blanc",
    color: "#5E9B94",
  },
  {
    icon: Snowflake,
    title: "Ski de randonnée",
    description:
      "Monter à la peau, descendre dans la neige fraîche. L'hiver à la verticale, en silence, à la lumière froide.",
    image: "/images/disciplines/ski-rando/ski-rando-sommet-01.jpg",
    stats: "Alpes · Massif Central",
    color: "#7FA9A3",
  },
  {
    icon: MountainSnow,
    title: "Freeride",
    description:
      "Chercher la ligne, engager, lâcher prise. La montagne comme terrain de jeu, quand la neige et l'instinct s'accordent.",
    image: "/images/hero-ski.jpg",
    stats: "Hors-piste · Poudreuse",
    color: "#C7C0B2",
  },
];

export default function DisciplinesSection() {
  return (
    <section className="relative py-16 md:py-24 bg-[#16140F]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFC93E]/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4"
          >
            <Mountain className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
              Disciplines
            </span>
          </motion.div>

          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Mes terrains de <span className="text-[#FFC93E]">jeu</span>
          </h2>
          <p className="text-[#B7B0A3] text-base md:text-lg max-w-2xl mx-auto px-4">
            Quatre disciplines complémentaires, une même quête d&apos;endurance,
            de précision et de respect du terrain.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {disciplines.map((d, index) => (
            <motion.article
              key={d.title}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: easing.outExpo,
              }}
              whileHover={{ y: -6, transition: { duration: 0.3, ease: easing.outExpo } }}
              className="group relative overflow-hidden rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
            >
              {/* Image */}
              <div className="relative h-56 md:h-72 overflow-hidden">
                <Image
                  src={d.image}
                  alt={d.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16140F] via-[#16140F]/40 to-transparent" />

                {/* Icon badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.1,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                  className="absolute top-4 left-4 w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center backdrop-blur-md"
                  style={{
                    backgroundColor: `${d.color}20`,
                    borderColor: `${d.color}40`,
                    borderWidth: 1,
                  }}
                >
                  <d.icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: d.color }} />
                </motion.div>

                {/* Stats badge */}
                <div className="absolute top-4 right-4 status-badge text-xs md:text-sm">
                  {d.stats}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-7">
                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
                  {d.title}
                </h3>
                <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed">
                  {d.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
