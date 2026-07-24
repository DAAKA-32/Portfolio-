"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Instagram, Youtube } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { easing } from "@/lib/animations";
import { heroSocials } from "@/data/social";

const StravaIcon = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
  </svg>
);

const TikTokIcon = ({ size = 18, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V9.42a8.16 8.16 0 0 0 5 1.7l-.07-3.43Z" />
  </svg>
);

const heroIcons: Record<string, typeof Instagram> = {
  instagram: Instagram,
  tiktok: TikTokIcon as typeof Instagram,
  youtube: Youtube,
  strava: StravaIcon as typeof Instagram,
};

const socialLinks = heroSocials.map((s) => ({
  href: s.href,
  icon: heroIcons[s.key],
  label: s.label,
  color: s.color,
}));

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax effect sur l'image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden">
      {/* Background Image avec parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('/images/hero-mountain.jpg')`,
          }}
        />
        {/* Overlay gradient sombre */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      </motion.div>

      {/* Effets décoratifs arrivant des côtés */}
      {/* Lignes horizontales gauche */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: easing.outExpo }}
        className="absolute left-0 top-1/4 w-24 md:w-40 h-[2px] bg-gradient-to-r from-[#FFC93E] to-transparent"
      />
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.7, ease: easing.outExpo }}
        className="absolute left-0 top-1/3 w-16 md:w-28 h-[1px] bg-gradient-to-r from-white/30 to-transparent"
      />
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.9, ease: easing.outExpo }}
        className="absolute left-0 bottom-1/3 w-20 md:w-32 h-[1px] bg-gradient-to-r from-[#FFC93E]/50 to-transparent"
      />

      {/* Lignes horizontales droite */}
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: easing.outExpo }}
        className="absolute right-0 top-1/3 w-24 md:w-40 h-[2px] bg-gradient-to-l from-[#FFC93E] to-transparent"
      />
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8, ease: easing.outExpo }}
        className="absolute right-0 top-1/2 w-16 md:w-28 h-[1px] bg-gradient-to-l from-white/30 to-transparent"
      />
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.4, delay: 1, ease: easing.outExpo }}
        className="absolute right-0 bottom-1/4 w-20 md:w-32 h-[1px] bg-gradient-to-l from-[#FFC93E]/50 to-transparent"
      />

      {/* Cercles décoratifs */}
      <motion.div
        initial={{ x: "-50%", opacity: 0, scale: 0.5 }}
        animate={{ x: 0, opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.8, ease: easing.outExpo }}
        className="absolute left-[-50px] md:left-[-100px] top-1/2 -translate-y-1/2 w-32 h-32 md:w-64 md:h-64 rounded-full border border-[#FFC93E]/30"
      />
      <motion.div
        initial={{ x: "50%", opacity: 0, scale: 0.5 }}
        animate={{ x: 0, opacity: 0.1, scale: 1 }}
        transition={{ duration: 1.5, delay: 1, ease: easing.outExpo }}
        className="absolute right-[-30px] md:right-[-80px] top-1/3 w-24 h-24 md:w-48 md:h-48 rounded-full border border-white/20"
      />

      {/* Points lumineux */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2, ease: easing.outExpo }}
        className="absolute left-8 md:left-16 top-1/4 w-2 h-2 rounded-full bg-[#FFC93E] shadow-lg shadow-[#FFC93E]/50"
      />
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3, ease: easing.outExpo }}
        className="absolute right-8 md:right-16 bottom-1/3 w-2 h-2 rounded-full bg-[#FFC93E] shadow-lg shadow-[#FFC93E]/50"
      />
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4, ease: easing.outExpo }}
        className="absolute left-12 md:left-24 bottom-1/4 w-1.5 h-1.5 rounded-full bg-white/60"
      />
      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.5, ease: easing.outExpo }}
        className="absolute right-12 md:right-24 top-1/2 w-1.5 h-1.5 rounded-full bg-white/60"
      />

      {/* Photos de profil - visibles sur tablette et desktop */}
      {/* Photo gauche */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: easing.outExpo }}
        className="hidden md:block absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 z-20"
      >
        <motion.div
          whileHover={{ scale: 1.05, rotate: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative w-32 h-40 lg:w-40 lg:h-52 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl"
        >
          <Image
            src="/images/profile.jpg"
            alt="Emilien Nepveu"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 128px, 160px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Photo droite */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1, ease: easing.outExpo }}
        className="hidden md:block absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 z-20"
      >
        <motion.div
          whileHover={{ scale: 1.05, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="relative w-32 h-40 lg:w-40 lg:h-52 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl"
        >
          <Image
            src="/images/mountain-selfie.jpg"
            alt="Emilien Nepveu en montagne"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 128px, 160px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>
      </motion.div>

      {/* Content avec fade out au scroll */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        {/* Main Title avec effet de reveal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: easing.outExpo }}
          className="mb-4 md:mb-6"
        >
          <h1 className="leading-none">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: easing.outExpo }}
              className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white"
            >
              EMILIEN
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: easing.outExpo }}
              className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-gradient-accent"
            >
              NEPVEU
            </motion.span>
          </h1>
        </motion.div>

        {/* Introduction dynamique */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: easing.outExpo }}
          className="max-w-2xl mb-6 md:mb-8 px-4"
        >
          <p className="text-lg sm:text-xl md:text-2xl text-[#F5F2EA] font-light leading-relaxed">
            Là où d&apos;autres s&apos;arrêtent, <span className="text-[#FFC93E] font-medium">je continue</span>.
          </p>
          <p className="text-base sm:text-lg md:text-xl text-white/90 mt-2 md:mt-3">
            Athlète Trail & Ultra-Trail, forgé par les montagnes et la discipline.
          </p>
        </motion.div>

        {/* CTA vers À propos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9, ease: easing.outExpo }}
        >
          <motion.div
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <Link
              href="/a-propos"
              className="inline-flex items-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 bg-[#FFC93E] text-[#17150F] text-sm md:text-base font-semibold rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-[#FFC93E]/30 group"
            >
              Découvrir mon histoire
              <ChevronDown
                size={18}
                className="transition-transform duration-300 group-hover:translate-y-1 md:w-5 md:h-5"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Réseaux sociaux */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1, ease: easing.outExpo }}
          className="mt-8 md:mt-10"
        >
          <p className="text-[#B7B0A3] text-xs md:text-sm mb-4">Suivez-moi</p>
          <div className="flex items-center justify-center gap-3 md:gap-4">
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 1.2 + index * 0.1 }}
                whileHover={{
                  scale: 1.15,
                  y: -4,
                  backgroundColor: social.color,
                  borderColor: social.color,
                }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all duration-300 backdrop-blur-sm"
                aria-label={social.label}
              >
                <social.icon size={20} className="md:w-[22px] md:h-[22px]" />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>


      {/* Bottom Left Logo/Initial avec hover */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-8"
      >
        <motion.span
          whileHover={{ scale: 1.1, opacity: 0.4 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="text-2xl font-display font-bold text-white/20 cursor-default"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          N
        </motion.span>
      </motion.div>
    </section>
  );
}
