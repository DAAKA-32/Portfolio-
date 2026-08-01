"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Mountain, Route, Timer } from "lucide-react";
import { easing } from "@/lib/animations";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  subtext: string;
  icon: React.ElementType;
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white whitespace-nowrap">
      {count.toLocaleString("fr-FR")}
      <span className="text-[#FFC93E]"> {suffix}</span>
    </span>
  );
}

// Cumul Strava — trail, rando et vélo (mis à jour manuellement)
const stats: StatItem[] = [
  { value: 5049, suffix: "km", label: "Distance cumulée", subtext: "Trail, rando & vélo", icon: Route },
  { value: 110946, suffix: "m", label: "Dénivelé positif", subtext: "Cumulé sur toutes les sorties", icon: Mountain },
  { value: 523, suffix: "h", label: "Temps d'effort", subtext: "Passées sur le terrain", icon: Timer },
];

export default function StatsSection() {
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
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: easing.outExpo },
    },
  };

  return (
    <section className="relative py-12 md:py-24 bg-[#16140F] overflow-hidden">
      {/* Background pattern avec fade-in */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.05 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="text-[#FFC93E] text-sm font-semibold tracking-[0.2em] uppercase">
              Performances
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#FC4C02]/10 text-[#FC4C02] text-xs font-medium">
              Cumul Strava
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Les chiffres qui <span className="text-[#FFC93E]">parlent</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#B7B0A3] text-sm md:text-lg max-w-2xl mx-auto px-4"
          >
            Chaque kilomètre, chaque mètre de dénivelé raconte une histoire de dépassement et de persévérance.
          </motion.p>
        </motion.div>

        {/* Stats grid avec stagger */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-8 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.3, ease: easing.outExpo },
              }}
              className="relative group"
            >
              <div className="text-center p-4 sm:p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 hover:border-[#FFC93E]/30">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + index * 0.1,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                  className="mb-4 flex justify-center"
                >
                  <div className="p-3 rounded-xl bg-[#FFC93E]/10 group-hover:bg-[#FFC93E]/20 transition-colors duration-300">
                    <stat.icon className="w-6 h-6 text-[#FFC93E]" />
                  </div>
                </motion.div>
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="text-white font-semibold mt-2 md:mt-3 text-base md:text-lg">{stat.label}</p>
                <p className="text-[#B7B0A3] text-xs md:text-sm mt-1 hidden sm:block">{stat.subtext}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
