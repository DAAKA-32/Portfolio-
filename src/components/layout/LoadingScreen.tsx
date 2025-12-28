"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [showLoader, setShowLoader] = useState(false);
  const [isPageReady, setIsPageReady] = useState(false);

  useEffect(() => {
    // Timer pour afficher le loader seulement si le chargement prend trop de temps
    const showTimer = setTimeout(() => {
      if (!isPageReady) {
        setShowLoader(true);
      }
    }, 300); // Affiche le loader après 300ms si pas encore prêt

    // Vérifier quand la page est complètement chargée
    const checkReady = () => {
      if (document.readyState === "complete") {
        setIsPageReady(true);
        // Petit délai pour animation de sortie fluide si le loader était affiché
        setTimeout(() => setShowLoader(false), showLoader ? 500 : 0);
      }
    };

    // Vérifier immédiatement
    checkReady();

    // Écouter les changements d'état
    document.addEventListener("readystatechange", checkReady);
    window.addEventListener("load", checkReady);

    return () => {
      clearTimeout(showTimer);
      document.removeEventListener("readystatechange", checkReady);
      window.removeEventListener("load", checkReady);
    };
  }, [isPageReady, showLoader]);

  // Ne rien afficher si la page charge rapidement
  if (!showLoader) return null;

  return (
    <AnimatePresence>
      {showLoader && !isPageReady && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090B]"
        >
          {/* Logo / Initiales animées */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-8"
          >
            <motion.span
              className="text-5xl md:text-6xl font-bold text-white"
              style={{ fontFamily: "var(--font-display)" }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              EN
            </motion.span>

            {/* Spinner autour du logo */}
            <svg
              className="absolute -inset-3 w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)]"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="url(#loader-gradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="70 200"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center" }}
              />
              <defs>
                <linearGradient id="loader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6B35" />
                  <stop offset="100%" stopColor="#FF9F75" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Points animés */}
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-2 h-2 rounded-full bg-white/40"
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
