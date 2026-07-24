"use client";

import { motion } from "framer-motion";
import { Eye, Camera, TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { easing } from "@/lib/animations";

const benefits = [
  {
    icon: Eye,
    title: "Visibilité",
    description: "Votre logo sur mon matériel, mes réseaux et ce dossier — en course comme à l'entraînement.",
  },
  {
    icon: Camera,
    title: "Contenu",
    description: "Des photos et vidéos terrain, en montagne et sur les trails, prêtes à réutiliser pour votre com'.",
  },
  {
    icon: TrendingUp,
    title: "Croissance",
    description: "Je progresse, vous gagnez en visibilité. Des objectifs ambitieux qui racontent une histoire.",
  },
];

export default function WhyPartnerSection() {
  // Container variants pour le stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: 30,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: easing.outExpo,
      },
    },
  };

  return (
    <section className="py-12 md:py-16 bg-[#16140F]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Title & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
              className="text-[#FFC93E] text-sm font-semibold tracking-[0.2em] uppercase mb-4 block"
            >
              Partenariat
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
              className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4"
            >
              Pourquoi me <span className="text-[#FFC93E]">soutenir</span> ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
              className="text-[#B7B0A3] text-sm md:text-lg mb-4 md:mb-6"
            >
              Les marques outdoor cherchent plus que de la visibilité : un athlète
              capable de créer du contenu concret, de tester le matériel en conditions
              réelles et de raconter une histoire authentique. C&apos;est exactement ce
              que je propose.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, ease: easing.outExpo }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Link
                href="/partenaires"
                className="inline-flex items-center gap-2 text-[#FFC93E] font-medium hover:gap-3 transition-all"
              >
                En savoir plus
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right - 3 Benefits */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-4"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                whileHover={{
                  y: -4,
                  scale: 1.02,
                  borderColor: "rgba(255, 201, 62, 0.3)",
                  transition: { duration: 0.25, ease: easing.outExpo }
                }}
                className="flex gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-white/5 border border-white/10 transition-colors duration-300"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.1,
                    type: "spring",
                    stiffness: 200,
                    damping: 15
                  }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-[#FFC93E]/10 flex items-center justify-center flex-shrink-0"
                >
                  <benefit.icon className="w-4 h-4 md:w-5 md:h-5 text-[#FFC93E]" />
                </motion.div>
                <div>
                  <h3 className="text-white font-semibold text-sm md:text-base mb-1">{benefit.title}</h3>
                  <p className="text-[#B7B0A3] text-xs md:text-sm">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
