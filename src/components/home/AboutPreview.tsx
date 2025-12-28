"use client";

import { motion } from "framer-motion";
import { ArrowRight, Quote } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function AboutPreview() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0F0F11] to-[#09090B] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF6B35]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF6B35]/3 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden group">
              <Image
                src="/images/profile.jpg"
                alt="Emilien Nepveu"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Floating quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 lg:right-8 max-w-xs"
            >
              <div className="p-6 rounded-2xl bg-[#FF6B35] text-white shadow-2xl">
                <Quote className="w-8 h-8 mb-3 opacity-50" />
                <p className="font-medium italic leading-relaxed">
                  "Les montagnes ne se conquièrent pas, elles se méritent."
                </p>
                <p className="mt-3 text-sm opacity-80">— Emilien Nepveu</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#FF6B35] text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
              À propos
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Passion, <span className="text-[#FF6B35]">performance</span> et persévérance
            </h2>

            <div className="space-y-4 text-[#A1A1AA] text-lg leading-relaxed mb-8">
              <p>
                Je suis Emilien Nepveu, athlète trail et ultra-trail basé dans les Alpes françaises.
                Ma passion pour les grands espaces et le dépassement de soi guide chacun de mes pas
                sur les sentiers les plus exigeants.
              </p>
              <p>
                Chaque course est une nouvelle aventure, chaque sommet une victoire sur soi-même.
                Mon objectif : repousser mes limites tout en inspirant d'autres à découvrir
                la beauté de l'effort et de la nature.
              </p>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-2xl font-display font-bold text-[#FF6B35]">5+</p>
                <p className="text-white/60 text-sm">Années d'expérience</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-2xl font-display font-bold text-[#FF6B35]">Alpes</p>
                <p className="text-white/60 text-sm">Terrain de jeu</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <p className="text-2xl font-display font-bold text-[#FF6B35]">100%</p>
                <p className="text-white/60 text-sm">Passionné</p>
              </div>
            </div>

            <Link
              href="/a-propos"
              className="inline-flex items-center gap-2 text-[#FF6B35] font-semibold hover:gap-4 transition-all duration-300"
            >
              En savoir plus sur mon parcours
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
