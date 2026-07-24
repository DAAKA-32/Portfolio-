"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Handshake,
  Target,
  Eye,
  Heart,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { easing } from "@/lib/animations";

const stats = [
  {
    icon: Heart,
    value: "170K",
    label: "J'aime cumulés sur TikTok — une audience déjà conquise",
  },
  {
    icon: Eye,
    value: "1M+",
    label: "Vues générées sur du contenu outdoor",
  },
  {
    icon: TrendingUp,
    value: "100 %",
    label: "Taux de réponse personnelle aux messages",
  },
  {
    icon: Clock,
    value: "24 h",
    label: "Délai moyen de réponse à une proposition",
  },
];

const principles = [
  {
    icon: Eye,
    title: "Authenticité",
    text: "Je ne parle d'un produit que si je l'utilise réellement. Pas de mise en scène déconnectée du quotidien.",
  },
  {
    icon: Target,
    title: "Cohérence",
    text: "Une marque par catégorie (chaussures, vêtements, nutrition, optique…). Pas de recouvrement, pas de conflit implicite.",
  },
  {
    icon: Heart,
    title: "Durée",
    text: "Je préfère un engagement de saison à dix posts ponctuels. Le temps permet d'éprouver et de raconter mieux.",
  },
];

const formats = [
  {
    title: "Ambassadeur saison",
    description:
      "Engagement long. Test produit en conditions réelles, narration éditoriale sur 6 à 12 mois, présence cohérente sur les sorties phares.",
    pricing: "Sur mesure",
  },
  {
    title: "Édition d'objectif",
    description:
      "Un événement, une course, un projet d'aventure. Captation visuelle complète, retours produits documentés, post-event narratif.",
    pricing: "Par projet",
  },
  {
    title: "Contenu sponsorisé",
    description:
      "Une vidéo, un carrousel, un article. Format unitaire pour tester la collaboration, dans le respect du ton éditorial.",
    pricing: "Au format",
  },
];

const yes = [
  "Marques outdoor, sport et endurance",
  "Marques engagées sur le climat, la sobriété, la transmission",
  "Acteurs locaux (Loire, Auvergne-Rhône-Alpes)",
  "Médias et publications spécialisées",
];

const no = [
  "Produits dont je ne me servirais pas dans la vraie vie",
  "Compléments alimentaires sans transparence",
  "Marques exigeant un récit faussement enthousiaste",
  "Surcharge calendaire (plus de 4 partenaires actifs)",
];

export default function PartenairesPage() {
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
            <Handshake className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
              Partenaires
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6"
          >
            Construire <span className="text-[#FFC93E]">ensemble</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#B7B0A3] text-base md:text-xl max-w-2xl mx-auto px-4"
          >
            Les marques outdoor cherchent plus que de la visibilité : du contenu concret,
            du matériel testé en conditions réelles, une histoire authentique. Je travaille
            avec un nombre limité de partenaires — pour préserver la cohérence et l&apos;honnêteté du récit.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: easing.outExpo,
                }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300 text-center"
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
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center mx-auto mb-3"
                >
                  <s.icon className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
                </motion.div>
                <div className="font-display text-xl md:text-3xl font-bold text-white mb-1">
                  {s.value}
                </div>
                <div className="text-[#B7B0A3] text-[11px] md:text-xs leading-relaxed">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principes */}
      <section className="py-12 md:py-20 bg-[#0D0D10]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: easing.outExpo }}
              className="relative aspect-[4/5] rounded-xl md:rounded-2xl overflow-hidden border border-white/10 max-w-md mx-auto lg:max-w-none"
            >
              <Image
                src="/images/mont-blanc.jpg"
                alt="Sommet en montagne"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16140F]/50 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: easing.outExpo }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4">
                <Target className="w-3.5 h-3.5 text-[#FFC93E]" />
                <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
                  Démarche
                </span>
              </div>

              <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-6 md:mb-8">
                Trois principes que je ne <span className="text-[#FFC93E]">négocie pas</span>
              </h2>

              <div className="space-y-4 md:space-y-6">
                {principles.map((p, i) => (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + i * 0.1,
                      ease: easing.outExpo,
                    }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center flex-shrink-0">
                      <p.icon className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg md:text-xl font-bold text-white mb-1">
                        {p.title}
                      </h3>
                      <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-10 md:mb-14"
          >
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-3">
              Trois formats de <span className="text-[#FFC93E]">collaboration</span>
            </h2>
            <p className="text-[#B7B0A3] text-sm md:text-base max-w-2xl mx-auto">
              Du test ponctuel à l&apos;engagement saison.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {formats.map((f, i) => (
              <motion.article
                key={f.title}
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: easing.outExpo,
                }}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-6 md:p-8 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300 flex flex-col"
              >
                <div className="text-[#FFC93E] text-xs uppercase tracking-wider font-bold mb-3">
                  Format {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-3">
                  {f.title}
                </h3>
                <p className="text-[#B7B0A3] text-sm md:text-base leading-relaxed flex-1 mb-6">
                  {f.description}
                </p>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm">
                  <span className="text-[#B7B0A3]">Tarif</span>
                  <span className="text-white font-semibold">{f.pricing}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Oui / Non */}
      <section className="py-12 md:py-20 bg-[#0D0D10]">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-10 md:mb-14"
          >
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white">
              Ce que je dis <span className="text-[#22C55E]">oui</span>, ou{" "}
              <span className="text-[#FFC93E]">non</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: easing.outExpo }}
              className="p-5 md:p-7 rounded-xl md:rounded-2xl bg-[#22C55E]/[0.05] border border-[#22C55E]/20"
            >
              <h3 className="font-display text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-[#22C55E]" />
                Je dis oui
              </h3>
              <ul className="space-y-3">
                {yes.map((y) => (
                  <li
                    key={y}
                    className="flex items-start gap-3 text-[#B7B0A3] text-sm md:text-base"
                  >
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
                    <span>{y}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: easing.outExpo }}
              className="p-5 md:p-7 rounded-xl md:rounded-2xl bg-[#FFC93E]/[0.05] border border-[#FFC93E]/20"
            >
              <h3 className="font-display text-lg md:text-xl font-bold text-white mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-[#FFC93E]" />
                Je préfère décliner
              </h3>
              <ul className="space-y-3">
                {no.map((n) => (
                  <li
                    key={n}
                    className="flex items-start gap-3 text-[#B7B0A3] text-sm md:text-base"
                  >
                    <XCircle className="w-4 h-4 md:w-5 md:h-5 text-[#FFC93E] flex-shrink-0 mt-0.5" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-4 md:mb-6">
              Une idée à <span className="text-[#FFC93E]">discuter</span> ?
            </h2>
            <p className="text-[#B7B0A3] text-sm md:text-lg mb-6 md:mb-8">
              Envoyez-moi un brief. Je réponds personnellement sous 24 h.
            </p>
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-block"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-[#FFC93E] text-[#17150F] text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:bg-[#FFD666] hover:shadow-xl hover:shadow-[#FFC93E]/30 group"
              >
                Envoyer un brief
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
