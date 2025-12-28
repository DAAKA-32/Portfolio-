"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { easing } from "@/lib/animations";

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-[#09090B]">
      <Header />

      {/* Section 1 : Texte gauche, Photo droite */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4541E]/5 to-transparent" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easing.outExpo }}
          className="absolute top-40 left-10 md:left-20 w-64 md:w-96 h-64 md:h-96 bg-[#D4541E]/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">
          {/* Section 1 : Texte gauche, Image droite */}
          <div className="grid grid-cols-2 gap-3 md:gap-12 items-center">
            {/* Texte à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: easing.outExpo }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: easing.outExpo }}
                className="font-display text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-8"
              >
                Emilien <span className="text-[#D4541E]">Nepveu</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easing.outExpo }}
                className="space-y-2 md:space-y-6"
              >
                <p className="text-sm md:text-xl text-[#FAFAFA] leading-relaxed">
                  Le trail n'est pas arrivé dans ma vie par hasard.
                </p>
                <p className="text-xs md:text-lg text-[#A1A1AA] leading-relaxed">
                  J'ai grandi loin de tout. Loin des villes, loin du bruit, loin de ce qui était
                  facile. Quand tu grandis dans un endroit aussi isolé, tu apprends vite une chose :
                  <span className="text-white font-medium"> si tu veux aller quelque part, tu y vas par tes propres moyens</span>.
                </p>
                <p className="text-xs md:text-lg text-[#A1A1AA] leading-relaxed">
                  Pour moi, ces moyens, c'était mes jambes. Pas de bus, pas de raccourcis.
                  Juste des kilomètres à avaler, quelles que soient les conditions.
                </p>
                <p className="text-xs md:text-lg text-[#A1A1AA] leading-relaxed">
                  C'est là que tout a commencé. <span className="text-[#D4541E] font-medium">La course n'était pas un choix,
                  c'était une nécessité</span>. Et cette nécessité est devenue ma force.
                </p>
              </motion.div>
            </motion.div>

            {/* Image à droite */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easing.outExpo }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden">
                <Image
                  src="/images/profile.jpg"
                  alt="Emilien Nepveu"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2 : Image gauche, Texte droite */}
      <section className="py-8 md:py-20 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 gap-3 md:gap-12 items-center">
            {/* Image à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -40, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: easing.outExpo }}
              className="relative"
            >
              <div className="relative aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden">
                <Image
                  src="/images/profile2.jpg"
                  alt="Emilien Nepveu - Discipline"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Badge discipline */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4, type: "spring", stiffness: 200, damping: 15 }}
                className="absolute -bottom-1 -right-1 md:-bottom-4 md:-right-4 max-w-[100px] md:max-w-[220px]"
              >
                <div className="p-1.5 md:p-4 rounded-lg md:rounded-xl bg-[#D4541E] text-white">
                  <p className="font-medium text-[8px] md:text-sm leading-tight">
                    "Je le fais quand je n'ai pas envie."
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Texte à droite */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: easing.outExpo }}
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: easing.outExpo }}
                className="font-display text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-2 md:mb-8"
              >
                Ce qui me <span className="text-[#D4541E]">différencie</span>
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2, ease: easing.outExpo }}
                className="space-y-2 md:space-y-6"
              >
                <p className="text-sm md:text-xl text-[#FAFAFA] leading-relaxed">
                  La plupart des gens font les choses quand ils sont motivés.
                </p>
                <p className="text-xs md:text-lg text-[#A1A1AA] leading-relaxed">
                  Moi, <span className="text-white font-medium">je les fais quand je n'ai pas envie</span>.
                </p>
                <p className="text-xs md:text-lg text-[#A1A1AA] leading-relaxed">
                  Quand il pleut, quand il fait -11°C... <span className="text-[#D4541E] font-medium">c'est là que je commence vraiment</span>.
                </p>
                <p className="text-xs md:text-xl text-white font-medium leading-relaxed bg-white/5 p-2 md:p-6 rounded-lg md:rounded-xl border-l-2 md:border-l-4 border-[#D4541E]">
                  La discipline bat la motivation.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lien vers Sorties */}
      <section className="py-8 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <Link href="/sorties" className="group inline-flex flex-col items-center gap-2 md:gap-4">
              <span className="text-sm md:text-lg text-[#A1A1AA] group-hover:text-white transition-colors">
                Veuillez voir la page Sorties
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: [0.65, 0, 0.35, 1],
                }}
              >
                <ArrowDown className="w-5 h-5 md:w-8 md:h-8 text-[#D4541E]" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
