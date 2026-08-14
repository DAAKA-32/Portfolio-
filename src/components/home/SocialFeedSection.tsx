"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";
import { easing } from "@/lib/animations";
import { socials } from "@/data/social";

// Icônes custom
const TikTokIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V9.42a8.16 8.16 0 0 0 5 1.7l-.07-3.43Z" />
  </svg>
);

const StravaIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
  </svg>
);

const featured = socials
  .filter((s) => ["instagram", "tiktok", "strava"].includes(s.key))
  .map((s) => ({
    ...s,
    Icon: s.key === "tiktok" ? TikTokIcon : s.key === "strava" ? StravaIcon : Instagram,
  }));

export default function SocialFeedSection() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#16140F] via-[#0a0a0c] to-[#16140F] overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#FFC93E] text-sm font-semibold tracking-[0.2em] uppercase mb-4 block">
            Réseaux sociaux
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Le journal de bord <span className="text-[#FFC93E]">en direct</span>
          </h2>
          <p className="text-[#B7B0A3] text-base md:text-lg max-w-2xl mx-auto">
            Au-delà des exploits, une audience réelle et active qui suit chaque défi —
            un terrain idéal pour donner de la visibilité à votre marque. Aucun filtre,
            jour après jour.
          </p>
        </motion.div>

        {/* Preuves d'audience — cf. dossier partenaire */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: easing.outExpo }}
          className="grid grid-cols-3 gap-3 md:gap-5 max-w-3xl mx-auto mb-12 md:mb-16"
        >
          {[
            { value: "466,4K", label: "J'aime cumulés sur TikTok" },
            { value: "2 M+", label: "Vues (3 dernières semaines)" },
            { value: "↗", label: "YouTube en pleine expansion" },
          ].map((m) => (
            <div
              key={m.label}
              className="text-center p-4 md:p-6 rounded-2xl bg-white/5 border border-white/10"
            >
              <div className="font-display text-3xl md:text-5xl text-[#FFC93E] leading-none">
                {m.value}
              </div>
              <p className="text-[#8F8A80] text-[10px] md:text-xs uppercase tracking-wider mt-2 md:mt-3">
                {m.label}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {featured.map((social, index) => (
            <motion.a
              key={social.key}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: easing.outExpo,
              }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 hover:border-white/20 transition-colors duration-300 block"
              style={{ "--accent": social.color } as React.CSSProperties}
            >
              {/* Glow effect */}
              <div
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                style={{ backgroundColor: social.color }}
              />

              <div className="relative p-5 md:p-6">
                <div className="flex items-start justify-between mb-5 md:mb-6">
                  <div
                    className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${social.color}20`, color: social.color }}
                  >
                    <social.Icon size={24} className="md:w-7 md:h-7" />
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-white/40 group-hover:text-white transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <h3 className="font-display text-lg md:text-xl font-bold text-white mb-1">
                  {social.label}
                </h3>
                <p className="text-xs md:text-sm text-[#8F8A80] mb-3 md:mb-4">{social.handle}</p>

                {social.preview && (
                  <>
                    <p className="text-sm md:text-base text-white/90 font-medium mb-1">
                      {social.preview.title}
                    </p>
                    <p className="text-xs md:text-sm text-[#B7B0A3] leading-relaxed">
                      {social.preview.description}
                    </p>
                  </>
                )}

                <div
                  className="mt-5 md:mt-6 pt-4 md:pt-5 border-t border-white/10 flex items-center gap-2 text-xs md:text-sm font-medium transition-colors"
                  style={{ color: social.color }}
                >
                  Découvrir
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
