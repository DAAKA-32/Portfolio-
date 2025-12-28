"use client";

import { motion } from "framer-motion";
import { Calendar, Mountain, Timer, Bike, MapPin } from "lucide-react";
import Image from "next/image";
import { easing } from "@/lib/animations";

const goals = [
  {
    icon: Mountain,
    title: "Alpinisme",
    target: "Ascension du Mont-Blanc",
    date: "2025",
    description: "Le toit de l'Europe. 4 808 mètres d'altitude, l'aboutissement d'années de préparation en haute montagne.",
    image: "/images/mont-blanc.jpg",
    location: "Chamonix, France",
    color: "#D4541E",
  },
  {
    icon: Timer,
    title: "Endurance",
    target: "Backyard Ultra",
    date: "2025",
    description: "Courir jusqu'à ce qu'il n'en reste qu'un. 6,7km toutes les heures, sans limite de temps.",
    image: "/images/backyard.jpg",
    location: "France",
    color: "#22D3EE",
  },
  {
    icon: Bike,
    title: "Aventure",
    target: "Traversée de la France",
    date: "2026",
    description: "Relier Saint-Étienne à Troyes à vélo en 1 à 2 jours. Un défi d'endurance et de découverte.",
    image: "/images/velo.jpg",
    location: "France",
    color: "#22C55E",
  },
];

export default function GoalsSection() {
  return (
    <section className="py-12 md:py-24 bg-[#09090B]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4541E]/10 border border-[#D4541E]/20 mb-4"
          >
            <Calendar className="w-4 h-4 text-[#D4541E]" />
            <span className="text-[#D4541E] text-sm font-semibold">Prochains défis</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Mes <span className="text-[#D4541E]">objectifs</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#A1A1AA] text-sm md:text-lg max-w-2xl mx-auto px-4"
          >
            Les défis qui m'attendent. Chaque objectif est une étape vers le dépassement de soi.
          </motion.p>
        </motion.div>

        {/* Goals Cards - Layout immersif */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: easing.outExpo
              }}
              className="group relative"
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.4, ease: easing.outExpo }}
                className="relative h-[350px] sm:h-[400px] md:h-[450px] rounded-2xl md:rounded-3xl overflow-hidden"
              >
                {/* Image de fond */}
                <div className="absolute inset-0">
                  <Image
                    src={goal.image}
                    alt={goal.target}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
                </div>

                {/* Contenu */}
                <div className="relative h-full flex flex-col justify-end p-4 md:p-6 z-10">
                  {/* Badge année */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="absolute top-4 left-4 md:top-6 md:left-6"
                  >
                    <span
                      className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-bold backdrop-blur-sm"
                      style={{
                        backgroundColor: `${goal.color}30`,
                        color: goal.color,
                        border: `1px solid ${goal.color}50`
                      }}
                    >
                      <goal.icon className="w-3 h-3 md:w-4 md:h-4" />
                      {goal.date}
                    </span>
                  </motion.div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 md:gap-2 text-white/70 text-xs md:text-sm mb-2 md:mb-3">
                    <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                    {goal.location}
                  </div>

                  {/* Titre */}
                  <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1.5 md:mb-2">
                    {goal.target}
                  </h3>

                  {/* Description */}
                  <p className="text-white/80 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">
                    {goal.description}
                  </p>

                  {/* Barre de progression stylisée */}
                  <div className="relative h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "30%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.15, ease: "easeOut" }}
                      className="absolute h-full rounded-full"
                      style={{ backgroundColor: goal.color }}
                    />
                  </div>
                  <p className="text-white/50 text-[10px] md:text-xs mt-1.5 md:mt-2">En préparation</p>
                </div>

                {/* Bordure hover */}
                <div
                  className="absolute inset-0 rounded-2xl md:rounded-3xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ borderColor: goal.color }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
