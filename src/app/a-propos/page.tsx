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
} from "lucide-react";
import { easing } from "@/lib/animations";

const chapters = [
  {
    icon: Compass,
    title: "Le point de départ",
    text: "Saint-Étienne. Les Crêts du Pilat à portée de chaussures. Très tôt, le besoin d'aller voir ce qu'il y a au prochain sommet — pas par exploit, par curiosité.",
  },
  {
    icon: Flame,
    title: "Apprendre la longueur",
    text: "Premiers trails, premières erreurs, premières fatigues utiles. L'ultra arrive comme une suite logique : ce qui compte ce n'est plus la vitesse, c'est ce qu'on choisit de faire à la 12ᵉ heure.",
  },
  {
    icon: Mountain,
    title: "Élargir le terrain",
    text: "Ski de randonnée, alpinisme, vélo d'aventure. Les disciplines se croisent. Toutes parlent de la même chose : durer, lire le terrain, accepter ce qu'on ne peut pas changer.",
  },
  {
    icon: Target,
    title: "Donner du sens",
    text: "Le projet d'aujourd'hui : adosser chaque saison à un engagement concret, aux côtés de partenaires qui partagent mes valeurs. Construire pas à pas, sport et transmission mêlés.",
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
    text: "Tenir quand c'est dur, sous la pluie, à −11°C. La discipline avant la motivation.",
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

      {/* Hero */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden">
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
              À propos
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6"
          >
            Mon parcours, ma <span className="text-[#FFC93E]">passion</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#B7B0A3] text-base md:text-xl max-w-2xl mx-auto px-4"
          >
            Athlète Trail & Ultra-Trail basé à Saint-Étienne. Voici ce qui me
            met en mouvement.
          </motion.p>
        </div>
      </section>

      {/* Portrait + intro */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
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
              <div className="absolute inset-0 bg-gradient-to-t from-[#16140F]/40 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: easing.outExpo }}
            >
              <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">
                Ce qui me met en <span className="text-[#FFC93E]">mouvement</span>
              </h2>

              <div className="space-y-4 text-[#B7B0A3] text-sm md:text-base leading-relaxed">
                <p>
                  L&apos;endurance, pour moi, n&apos;est pas un talent : c&apos;est une
                  façon d&apos;être au monde. Décider lentement, tenir longtemps,
                  accepter qu&apos;il y aura des jours plus durs que d&apos;autres.
                </p>
                <p>
                  Quand je me suis mis à courir longtemps, j&apos;ai compris une
                  chose simple : on ne court pas{" "}
                  <span className="italic">contre</span> quelque chose. On court
                  avec ce qu&apos;on a, là où on en est, et on apprend en route.
                </p>
                <p>
                  Ce site rassemble ce qui en ressort : sorties, projets, notes.
                  Sans surenchère, dans l&apos;esprit du carnet de route.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chapitres */}
      <section className="py-12 md:py-20 bg-[#0D0D10]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-10 md:mb-14"
          >
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-3">
              Mon <span className="text-[#FFC93E]">histoire</span>
            </h2>
            <p className="text-[#B7B0A3] text-sm md:text-base max-w-xl mx-auto">
              Quatre temps, un fil continu.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {chapters.map((c, i) => (
              <motion.article
                key={c.title}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: easing.outExpo,
                }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="group p-5 md:p-7 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
              >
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
                  className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center mb-4 md:mb-5"
                >
                  <c.icon className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
                </motion.div>

                <h3 className="font-display text-lg md:text-xl font-bold text-white mb-2 md:mb-3">
                  {c.title}
                </h3>
                <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed">
                  {c.text}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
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
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: easing.outExpo,
                }}
                whileHover={{ y: -4, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
              >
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

      {/* CTA */}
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
              Suivre l&apos;aventure, soutenir la démarche, ou simplement discuter.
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
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-transparent text-white text-sm md:text-base font-semibold rounded-full border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                >
                  Me contacter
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
