"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Mountain,
  Heart,
  Target,
  Compass,
  Flame,
  ArrowRight,
  Quote,
} from "lucide-react";
import { easing } from "@/lib/animations";

const fiche = [
  { k: "Âge", v: "18 ans" },
  { k: "Taille", v: "1,75 m" },
  { k: "Poids", v: "60 kg" },
  { k: "Point fort", v: "Quadriceps" },
];

const disciplines = ["Trail", "Ultra-Trail", "Alpinisme", "Ski de randonnée", "Freeride"];

const chapters = [
  {
    icon: Compass,
    title: "Le déclic",
    text: "Un endroit isolé, et les jambes pour seul moyen d'aller quelque part. Très tôt, l'envie d'aller voir plus loin, plus haut — pas par exploit, par curiosité.",
  },
  {
    icon: Flame,
    title: "Apprendre la longueur",
    text: "Premiers trails, premières erreurs, premières fatigues utiles. L'ultra arrive comme une suite logique : ce qui compte, ce n'est plus la vitesse, c'est ce qu'on choisit de faire à la douzième heure.",
  },
  {
    icon: Mountain,
    title: "Élargir le terrain",
    text: "Alpinisme, ski de randonnée, freeride. Les disciplines se croisent et parlent de la même chose : durer, lire le terrain, accepter ce qu'on ne peut pas changer.",
  },
  {
    icon: Target,
    title: "Donner du sens",
    text: "Aujourd'hui : adosser chaque saison à un projet concret, aux côtés de marques qui partagent mes valeurs. Construire pas à pas — sport, contenu et transmission mêlés.",
  },
];

const values = [
  {
    title: "Authenticité",
    text: "Je ne parle que de ce que je vis et de ce que j'utilise vraiment. Aucun récit surjoué.",
  },
  {
    title: "Progression",
    text: "Avancer par étapes, saison après saison. Se comparer à hier, pas aux autres.",
  },
  {
    title: "Respect de la nature",
    text: "La montagne dicte ses règles. On la lit, on l'écoute, on s'efface devant elle.",
  },
  {
    title: "Résilience",
    text: "Tenir quand c'est dur, sous la pluie, à −11 °C. La discipline avant la motivation.",
  },
  {
    title: "Partage",
    text: "Documenter, transmettre, prendre le temps de répondre à chacun.",
  },
];

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-[#16140F]">
      <Header />

      {/* ===================== HERO ===================== */}
      <section className="relative pt-24 md:pt-32 pb-10 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFC93E]/5 to-transparent" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easing.outExpo }}
          className="absolute top-40 left-10 md:left-20 w-64 md:w-96 h-64 md:h-96 bg-[#FFC93E]/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4 md:mb-6"
          >
            <User className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
              Qui suis-je
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6"
          >
            Une nécessité devenue une <span className="text-[#FFC93E]">force</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#B7B0A3] text-base md:text-xl max-w-2xl mx-auto px-4"
          >
            Athlète trail, ultra-trail et alpinisme. 18 ans, basé à Saint-Étienne,
            entre Massif Central et Alpes — forgé par les montagnes et la discipline.
          </motion.p>
        </div>
      </section>

      {/* ===================== LE PROFIL ===================== */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: easing.outExpo }}
              className="relative aspect-[4/5] rounded-xl md:rounded-2xl overflow-hidden border border-white/10"
            >
              <Image
                src="/images/profile2.JPG"
                alt="Emilien Nepveu"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16140F]/50 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: easing.outExpo }}
            >
              <span className="text-[#FFC93E] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-3 block">
                Le profil
              </span>
              <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 md:mb-5">
                Taillé pour le <span className="text-[#FFC93E]">dénivelé</span>
              </h2>
              <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed mb-6">
                Un athlète jeune, déjà rompu aux conditions extrêmes. Un gabarit léger
                et puissant, taillé pour le D+ et l&apos;endurance longue, et un
                potentiel de progression rare.
              </p>

              {/* Fiche */}
              <div className="grid grid-cols-4 gap-2 md:gap-3 mb-6">
                {fiche.map((f) => (
                  <div
                    key={f.k}
                    className="rounded-lg md:rounded-xl bg-white/5 border border-white/10 px-2 py-2.5 md:px-3 md:py-3"
                  >
                    <p className="text-[#8F8A80] text-[9px] md:text-[10px] uppercase tracking-wider">
                      {f.k}
                    </p>
                    <p className="font-display text-base md:text-xl font-bold text-white leading-tight mt-0.5">
                      {f.v}
                    </p>
                  </div>
                ))}
              </div>

              {/* Disciplines */}
              <div className="flex flex-wrap items-center gap-1.5 md:gap-2">
                {disciplines.map((d, i) => (
                  <span
                    key={d}
                    className={`px-2.5 py-1 rounded-md text-[11px] md:text-xs font-medium ${
                      i < 3
                        ? "bg-[#FFC93E] text-[#17150F]"
                        : "bg-white/5 border border-white/10 text-[#B7B0A3]"
                    }`}
                  >
                    {d}
                  </span>
                ))}
                <span className="text-[#8F8A80] text-[11px] md:text-xs ml-1">
                  · Alpes &amp; Massif Central
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== MON HISTOIRE ===================== */}
      <section className="py-12 md:py-20 bg-[#0D0D10]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center max-w-3xl mx-auto mb-10 md:mb-14"
          >
            <span className="text-[#FFC93E] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-3 block">
              Mon histoire
            </span>
            <p className="text-white text-lg md:text-2xl leading-relaxed font-light">
              J&apos;ai grandi loin de tout. Loin des villes, loin du bruit, loin de la
              facilité. Dans un endroit isolé, on apprend vite une chose : pour aller
              quelque part, on y va par ses propres moyens.{" "}
              <span className="text-[#FFC93E]">Les miens, c&apos;étaient mes jambes.</span>
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6 mb-12 md:mb-16">
            {chapters.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: easing.outExpo }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="group p-5 md:p-7 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + i * 0.1,
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                    }}
                    className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center flex-shrink-0"
                  >
                    <c.icon className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
                  </motion.div>
                  <span className="font-display text-[10px] md:text-xs tracking-[0.16em] uppercase text-[#8F8A80]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-lg md:text-xl font-bold text-white mb-2 md:mb-3">
                  {c.title}
                </h3>
                <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed">
                  {c.text}
                </p>
              </motion.article>
            ))}
          </div>

          {/* Citation signature (dossier) */}
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="relative max-w-4xl mx-auto rounded-2xl bg-[#17150F] border border-[#FFC93E]/20 p-6 md:p-10"
          >
            <Quote className="w-8 h-8 md:w-10 md:h-10 text-[#FFC93E]/40 mb-3 md:mb-4" />
            <p className="text-white text-lg md:text-2xl leading-relaxed font-light">
              Les gens font les choses quand ils sont motivés. Moi, je les fais quand
              je n&apos;ai pas envie. Quand il pleut, quand il fait −11 °C, c&apos;est
              là que je commence vraiment.{" "}
              <span className="font-display text-[#FFC93E] not-italic">
                La discipline bat la motivation.
              </span>
            </p>
            <footer className="text-[#8F8A80] text-xs md:text-sm mt-4 md:mt-5">
              — Emilien Nepveu
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* ===================== VALEURS ===================== */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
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
              <Heart className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
              <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
                Valeurs
              </span>
            </motion.div>
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white">
              Cinq repères qui ne <span className="text-[#FFC93E]">bougent pas</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: easing.outExpo }}
                whileHover={{ y: -4, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
              >
                <span className="font-display text-sm text-[#FFC93E]/60 block mb-1.5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base md:text-xl font-bold text-white mb-2">
                  {v.title}
                </h3>
                <p className="text-[#B7B0A3] text-xs md:text-sm leading-relaxed">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="py-12 md:py-20 bg-[#0D0D10]">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">
              Et la <span className="text-[#FFC93E]">suite</span> ?
            </h2>
            <p className="text-[#B7B0A3] text-sm md:text-lg mb-6 md:mb-8">
              Suivre l&apos;aventure, tester du matériel en conditions réelles, ou
              construire un partenariat qui a du sens.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Link
                  href="/sorties"
                  className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-[#FFC93E] text-[#17150F] text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:bg-[#FFD666] hover:shadow-xl hover:shadow-[#FFC93E]/30 group"
                >
                  Voir mes sorties
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Link
                  href="/partenaires"
                  className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-transparent text-white text-sm md:text-base font-semibold rounded-full border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                >
                  Devenir partenaire
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
