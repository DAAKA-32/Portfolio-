"use client";

import { motion } from "framer-motion";
import { Sparkles, Handshake, Star } from "lucide-react";
import Link from "next/link";
import { easing } from "@/lib/animations";

// Soutiens actuels (équipementiers, clubs, médias).
// Mettre `visible: true` seulement quand le partenariat est confirmé.
const supporters = [
  // La place de partenaire titre est encore ouverte — cf. dossier « Opportunité fondatrice ».
  // Passer `visible: true` uniquement quand un partenariat est réellement signé, en nommant la marque.
  {
    name: "Équipementier outdoor",
    role: "Frontale & matériel de course",
    note: "Premier partenaire produit — accompagnement nuit & ultra",
    visible: false,
  },
];

const visibleSupporters = supporters.filter((s) => s.visible);
const hasSupporters = visibleSupporters.length > 0;

export default function CurrentSupportersSection() {
  return (
    <section className="relative py-16 md:py-20 bg-[#16140F] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: easing.outExpo }}
          className="text-center mb-10 md:mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4"
          >
            <Handshake className="w-4 h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">
              {hasSupporters ? "Premiers soutiens" : "Opportunité fondatrice"}
            </span>
          </motion.div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            {hasSupporters ? (
              <>
                Ils croient déjà en <span className="text-[#FFC93E]">l&apos;aventure</span>
              </>
            ) : (
              <>
                Soyez la <span className="text-[#FFC93E]">première marque</span> à écrire cette histoire
              </>
            )}
          </h2>
          <p className="text-[#B7B0A3] text-sm md:text-base max-w-2xl mx-auto">
            {hasSupporters
              ? "Les premiers partenaires qui m'accompagnent dans cette construction. Une place reste ouverte pour des marques alignées avec mes valeurs."
              : "Aucun partenaire titre à ce jour — et c'est une opportunité. La première marque à s'associer accompagne chaque course, chaque contenu et chaque objectif dès le départ, au moment où la communauté grandit le plus vite."}
          </p>
        </motion.div>

        {hasSupporters ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 max-w-5xl mx-auto">
            {visibleSupporters.map((supporter, i) => (
              <motion.div
                key={supporter.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: easing.outExpo }}
                whileHover={{ y: -4 }}
                className="relative p-5 md:p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 hover:border-[#FFC93E]/30 transition-colors"
              >
                <Star className="w-5 h-5 text-[#FFC93E] mb-3" fill="currentColor" />
                <h3 className="text-white font-display font-bold text-lg mb-1">
                  {supporter.name}
                </h3>
                <p className="text-[#8F8A80] text-xs uppercase tracking-wider mb-3">
                  {supporter.role}
                </p>
                {supporter.note && (
                  <p className="text-[#B7B0A3] text-sm leading-relaxed">{supporter.note}</p>
                )}
              </motion.div>
            ))}

            {/* Slot vacant — opportunité visible */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: visibleSupporters.length * 0.1,
                ease: easing.outExpo,
              }}
              className="relative p-5 md:p-6 rounded-2xl border-2 border-dashed border-[#FFC93E]/30 bg-[#FFC93E]/[0.03] flex flex-col items-center justify-center text-center"
            >
              <Sparkles className="w-6 h-6 text-[#FFC93E] mb-3" />
              <h3 className="text-white font-display font-bold text-base md:text-lg mb-2">
                Partenaire titre : ouvert
              </h3>
              <p className="text-[#B7B0A3] text-xs md:text-sm mb-4 leading-relaxed">
                La place principale est encore disponible pour la saison 2025-2026.
              </p>
              <Link
                href="/partenaires"
                className="inline-flex items-center gap-2 text-[#FFC93E] text-xs md:text-sm font-semibold hover:underline"
              >
                Discuter d&apos;un partenariat →
              </Link>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Link
              href="/partenaires"
              className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-[#FFC93E] text-[#17150F] text-sm md:text-base font-semibold rounded-full hover:shadow-xl hover:shadow-[#FFC93E]/30 transition-all duration-300"
            >
              Devenir partenaire fondateur
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
