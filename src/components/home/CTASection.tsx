"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Handshake } from "lucide-react";
import { easing } from "@/lib/animations";

export default function CTASection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[#16140F]">
      {/* Décor */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: easing.outExpo }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] md:w-[60rem] md:h-[60rem] bg-[#FFC93E]/10 rounded-full blur-3xl pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFC93E]/[0.04] to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easing.outExpo }}
          className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4 md:mb-6"
        >
          <Handshake className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
          <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
            Travaillons ensemble
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: easing.outExpo }}
          className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight"
        >
          Construisons quelque chose <span className="text-[#FFC93E]">ensemble</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: easing.outExpo }}
          className="text-[#B7B0A3] text-base md:text-xl max-w-2xl mx-auto mb-8 md:mb-10 px-4 leading-relaxed"
        >
          Si nos valeurs se rencontrent, bâtissons une collaboration utile, durable
          et bénéfique pour votre marque. Partenariat, test produit, demande média
          ou simple échange — je réponds personnellement à chaque message.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: easing.outExpo }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4"
        >
          <motion.div
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 bg-[#FFC93E] text-[#17150F] text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-[#FFC93E]/30 hover:bg-[#FFD666] group"
            >
              <Mail size={18} />
              <span>M&apos;envoyer un message</span>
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
              className="inline-flex items-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 bg-transparent text-white text-sm md:text-base font-semibold rounded-full border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              <span>Découvrir les partenariats</span>
            </Link>
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-[#B7B0A3] text-xs md:text-sm mt-8 md:mt-10"
        >
          Saint-Étienne · France · Réponse sous 24 h
        </motion.p>
      </div>
    </section>
  );
}
