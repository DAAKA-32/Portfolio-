"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { easing } from "@/lib/animations";

const photos = [
  { src: "/images/glacier-portrait.jpg", alt: "Sur le glacier — préparation alpinisme", category: "Alpinisme" },
  { src: "/images/trail-70km.jpg", alt: "Trail 70km — fin de course", category: "Course" },
  { src: "/images/dome-ecrins.jpg", alt: "Dôme des Écrins", category: "Montagne" },
  { src: "/images/hero-rando.jpg", alt: "Randonnée d'altitude", category: "Préparation" },
  { src: "/images/hero-ski.jpg", alt: "Ski de rando", category: "Cross-training" },
  { src: "/images/mountain-selfie.jpg", alt: "Sommet conquis", category: "Sommet" },
  { src: "/images/IMG_6991.jpg", alt: "Trail running", category: "Course" },
  { src: "/images/IMG_6733.jpg", alt: "Entraînement", category: "Préparation" },
];

export default function GallerySection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative py-16 md:py-24 bg-[#16140F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-10 md:mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4"
          >
            <Camera className="w-4 h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-sm font-semibold">Sur le terrain</span>
          </motion.div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3">
            Quelques <span className="text-[#FFC93E]">moments</span> capturés
          </h2>
          <p className="text-[#B7B0A3] text-sm md:text-base max-w-2xl mx-auto">
            Le quotidien d&apos;un athlète en construction — du dossard aux sommets, du seuil de douleur à la joie d&apos;arriver.
          </p>
        </motion.div>

        {/* Bento-style mosaic — responsive et premium */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 auto-rows-[140px] md:auto-rows-[180px]">
          {photos.map((photo, i) => {
            // Pattern: certaines images sont 2x large ou 2x haut pour le rythme
            const pattern = [
              "col-span-2 row-span-2",
              "col-span-1 row-span-1",
              "col-span-1 row-span-2",
              "col-span-2 row-span-1",
              "col-span-1 row-span-1",
              "col-span-1 row-span-1",
              "col-span-2 row-span-1",
              "col-span-2 row-span-1",
            ][i] || "col-span-1 row-span-1";

            return (
              <motion.div
                key={photo.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.06,
                  ease: easing.outExpo,
                }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`relative ${pattern} rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className={`object-cover transition-all duration-700 ${
                    hovered === i ? "scale-110" : "scale-100"
                  } ${hovered !== null && hovered !== i ? "brightness-50" : "brightness-100"}`}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block text-[10px] md:text-xs font-semibold uppercase tracking-widest text-[#FFC93E] mb-1">
                    {photo.category}
                  </span>
                  <p className="text-white text-xs md:text-sm font-medium leading-tight opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                    {photo.alt}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
