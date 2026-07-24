"use client";

import { motion } from "framer-motion";
import { Heart, Users, Sparkles } from "lucide-react";
import { easing } from "@/lib/animations";

const pillars = [
  {
    icon: Heart,
    title: "La discipline avant la motivation",
    description:
      "J'avance quand il pleut, quand il fait −11°C, quand l'envie n'y est pas. La course n'a jamais été un choix, mais une nécessité — et cette nécessité est devenue ma force.",
  },
  {
    icon: Users,
    title: "Transmettre l'envie",
    description:
      "Montrer que l'ultra-endurance se construit jeune, sans attendre la permission de personne. Prouver, sortie après sortie, que les limites n'existent que dans notre tête.",
  },
  {
    icon: Sparkles,
    title: "Construire, ensemble",
    description:
      "Le sport devient un levier quand il est partagé. Avec les bonnes marques, chaque défi se transforme en contenu concret, en visibilité et en inspiration.",
  },
];

export default function ImpactSection() {
  return (
    <section className="relative py-16 md:py-28 bg-[#16140F] overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#FFC93E] opacity-[0.04] blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#5E9B94] opacity-[0.04] blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4"
          >
            <Heart className="w-4 h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-sm font-semibold">L&apos;impact au-delà du sport</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Plus qu&apos;une <span className="text-[#FFC93E]">performance</span>, un message
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#B7B0A3] text-base md:text-lg leading-relaxed"
          >
            Je ne cours pas seulement pour les chronos. Je veux utiliser le sport
            comme un levier — pour parler de causes qui comptent, pour rendre
            quelque chose à ceux qui m&apos;ont inspiré, et pour montrer qu&apos;on peut
            faire du bien tout en se dépassant.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: easing.outExpo,
              }}
              whileHover={{ y: -6 }}
              className="relative p-6 md:p-8 rounded-2xl bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
            >
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#FFC93E]/10 border border-[#FFC93E]/20 flex items-center justify-center mb-4 md:mb-5">
                <pillar.icon className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
              </div>
              <h3 className="font-display text-lg md:text-xl font-bold text-white mb-2 md:mb-3">
                {pillar.title}
              </h3>
              <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center text-[#8F8A80] text-xs md:text-sm mt-10 md:mt-12 max-w-2xl mx-auto italic"
        >
          Les associations partenaires seront annoncées au lancement de chaque défi.
        </motion.p>
      </div>
    </section>
  );
}
