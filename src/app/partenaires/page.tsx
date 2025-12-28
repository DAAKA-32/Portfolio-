"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Handshake,
  Camera,
  Eye,
  MessageSquare,
  ArrowRight,
  Mountain,
  Heart,
  Leaf,
  Shield,
  Users,
  TestTube,
  Award,
  Video,
  Download,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { easing } from "@/lib/animations";

// 2. Proposition de valeur claire
const valueProposition = [
  {
    icon: Camera,
    text: "Contenu authentique en conditions réelles (photos + vidéos)",
  },
  {
    icon: Eye,
    text: "Visibilité régulière sur les réseaux et en course",
  },
  {
    icon: MessageSquare,
    text: "Retours produits détaillés pour améliorer vos gammes",
  },
  {
    icon: Users,
    text: "Présence lors d'événements avec votre matériel",
  },
  {
    icon: Award,
    text: "Mise en avant sur mon site et mes plateformes",
  },
];

// 3. Valeurs
const values = [
  { icon: Heart, label: "Authenticité" },
  { icon: Mountain, label: "Progression" },
  { icon: Leaf, label: "Respect de la nature" },
  { icon: Shield, label: "Résilience" },
  { icon: Users, label: "Partage" },
];

// 6. Types de collaborations
const collaborationTypes = [
  {
    icon: TestTube,
    title: "Tests produits + contenus",
    description: "Je teste votre matériel en conditions réelles et je crée du contenu autour.",
  },
  {
    icon: Award,
    title: "Ambassadeur / visibilité en course",
    description: "Port de vos équipements et logo lors de mes courses et entraînements.",
  },
  {
    icon: Video,
    title: "Collaboration média",
    description: "Photos et vidéos terrain utilisables pour votre communication.",
  },
];

export default function PartenairesPage() {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: easing.outExpo,
      },
    },
  };

  return (
    <main className="min-h-screen bg-[#09090B]">
      <Header />

      {/* Hero Section - 1. But orienté marque */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4541E]/5 to-transparent" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easing.outExpo }}
          className="absolute top-40 left-10 md:left-20 w-64 md:w-96 h-64 md:h-96 bg-[#D4541E]/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Texte */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easing.outExpo }}
              className="text-center md:text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
                className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#D4541E]/10 border border-[#D4541E]/20 mb-4 md:mb-6"
              >
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                >
                  <Handshake className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#D4541E]" />
                </motion.div>
                <span className="text-[#D4541E] text-xs md:text-sm font-semibold">
                  Collaborations
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
                className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6"
              >
                Créons une <span className="text-[#D4541E]">collaboration</span> qui a du sens
              </motion.h1>

              {/* 1. Objectif orienté marque */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
                className="text-sm md:text-lg text-[#A1A1AA] leading-relaxed"
              >
                Mon objectif est de créer des collaborations qui apportent une{" "}
                <span className="text-white">visibilité authentique</span> et du{" "}
                <span className="text-white">contenu terrain</span> aux marques qui
                partagent mes valeurs : performance, nature, endurance et innovation.
              </motion.p>
            </motion.div>

            {/* Photo */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: easing.outExpo }}
              className="flex justify-center"
            >
              <div className="relative w-44 h-56 md:w-full md:h-auto md:aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden">
                <Image
                  src="/images/glacier-portrait.jpg"
                  alt="Emilien Nepveu sur glacier"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 176px, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Proposition de valeur */}
      <section className="py-12 md:py-16 bg-white/5 border-y border-white/10">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-8 md:mb-10"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
              Ce que je vous <span className="text-[#D4541E]">apporte</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-3 md:space-y-4"
          >
            {valueProposition.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 10, scale: 1.01, transition: { duration: 0.25, ease: easing.outExpo } }}
                className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-[#09090B] border border-white/10 hover:border-[#D4541E]/30 transition-colors cursor-default"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, type: "spring", stiffness: 200, damping: 15 }}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#D4541E]/10 flex items-center justify-center flex-shrink-0"
                >
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 text-[#D4541E]" />
                </motion.div>
                <span className="text-white text-sm md:text-base">{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Valeurs */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-8 md:mb-10"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
              Mes <span className="text-[#D4541E]">valeurs</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-wrap justify-center gap-2 md:gap-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.label}
                variants={itemVariants}
                whileHover={{ scale: 1.08, y: -3, transition: { duration: 0.25, ease: easing.outExpo } }}
                className="flex items-center gap-2 md:gap-3 px-3 py-2 md:px-5 md:py-3 rounded-full bg-white/5 border border-white/10 hover:border-[#D4541E]/30 transition-colors cursor-default"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.08, type: "spring", stiffness: 200, damping: 15 }}
                >
                  <value.icon className="w-4 h-4 md:w-5 md:h-5 text-[#D4541E]" />
                </motion.div>
                <span className="text-white text-sm md:text-base font-medium">{value.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. Compréhension des besoins marques */}
      <section className="py-12 md:py-16 bg-white/5 border-y border-white/10">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: easing.outExpo }}
              className="text-sm md:text-lg text-[#A1A1AA] leading-relaxed"
            >
              Je sais que les marques outdoor recherchent aujourd'hui plus que de la visibilité :
              elles cherchent des athlètes capables de{" "}
              <span className="text-white">créer du contenu concret</span>, de montrer le matériel{" "}
              <span className="text-white">en conditions réelles</span> et de raconter{" "}
              <span className="text-white">une histoire authentique</span>.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: easing.outExpo }}
              className="text-lg md:text-xl text-white font-medium mt-4"
            >
              C'est exactement ce que je propose.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* 6. Types de collaborations */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center mb-8 md:mb-10"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
              Types de <span className="text-[#D4541E]">collaborations</span>
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            {collaborationTypes.map((collab, index) => (
              <motion.div
                key={collab.title}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-center hover:border-[#D4541E]/30 transition-colors"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1, type: "spring", stiffness: 200, damping: 15 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#D4541E]/10 flex items-center justify-center mx-auto mb-3 md:mb-4"
                >
                  <collab.icon className="w-5 h-5 md:w-6 md:h-6 text-[#D4541E]" />
                </motion.div>
                <h3 className="text-white font-semibold text-sm md:text-base mb-1 md:mb-2">{collab.title}</h3>
                <p className="text-[#A1A1AA] text-xs md:text-sm">{collab.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* 7. Phrase réduction du risque */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: easing.outExpo }}
            className="text-center text-[#A1A1AA] text-sm md:text-base mt-6 md:mt-8"
          >
            Toutes mes collaborations sont <span className="text-white">flexibles</span>,{" "}
            <span className="text-white">transparentes</span> et{" "}
            <span className="text-white">adaptées à vos besoins</span>.
          </motion.p>
        </div>
      </section>

      {/* Kit Presse */}
      <section className="py-12 md:py-16 bg-white/5 border-y border-white/10">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
              className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#D4541E]/10 flex items-center justify-center mx-auto mb-4"
            >
              <FileText className="w-6 h-6 md:w-7 md:h-7 text-[#D4541E]" />
            </motion.div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
              Kit <span className="text-[#D4541E]">Presse</span>
            </h2>
            <p className="text-[#A1A1AA] text-sm md:text-base max-w-xl mx-auto mb-6">
              Téléchargez mon kit presse complet avec biographie, statistiques,
              photos et informations pour vos publications.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="/kit-presse/pdf"
                target="_blank"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4541E] text-white font-semibold rounded-full hover:bg-[#B84315] transition-colors"
              >
                <Download size={18} />
                Télécharger le Kit Presse
              </motion.a>
              <motion.a
                href="/kit-presse/pdf"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                className="text-[#A1A1AA] hover:text-white text-sm transition-colors"
              >
                Voir en ligne →
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Appel à collaboration + 8. CTA professionnel */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-[#D4541E] to-[#B84315] overflow-hidden relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: "32px 32px",
            }}
          />
        </motion.div>
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            >
              <Handshake className="w-10 h-10 md:w-14 md:h-14 text-white/80 mx-auto mb-4 md:mb-6" />
            </motion.div>

            {/* 5. Appel à collaboration */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
              className="text-base md:text-xl text-white/90 leading-relaxed mb-4 md:mb-6"
            >
              Si nos valeurs se rencontrent, je serais ravi de construire une collaboration{" "}
              <span className="text-white font-semibold">utile</span>,{" "}
              <span className="text-white font-semibold">durable</span> et{" "}
              <span className="text-white font-semibold">bénéfique pour votre marque</span>.
            </motion.p>

            {/* 8. CTA professionnel */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
              className="text-white/80 text-sm md:text-base mb-6 md:mb-8"
            >
              Ensemble, transformons chaque défi en inspiration.<br />
              <span className="text-white font-medium">Contactez-moi directement, je réponds sous 24h.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, ease: easing.outExpo }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-white text-[#D4541E] text-sm md:text-base font-semibold rounded-full transition-shadow duration-300 hover:shadow-xl group"
              >
                Discutons ensemble
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform md:w-[18px] md:h-[18px]" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
