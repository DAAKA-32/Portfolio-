"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Créer l'audio une seule fois
  const getAudio = () => {
    if (!audioRef.current) {
      const audio = new Audio("/background-music.mp3");
      audio.loop = true;
      audio.volume = 0.05; // Volume à 5%
      audioRef.current = audio;
    }
    return audioRef.current;
  };

  // Jouer automatiquement après la première interaction utilisateur
  useEffect(() => {
    const playOnInteraction = () => {
      const audio = getAudio();
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay bloqué, l'utilisateur devra cliquer sur le bouton
      });
    };

    // Écouter le premier clic ou scroll
    document.addEventListener("click", playOnInteraction, { once: true });
    document.addEventListener("scroll", playOnInteraction, { once: true });
    document.addEventListener("touchstart", playOnInteraction, { once: true });

    return () => {
      document.removeEventListener("click", playOnInteraction);
      document.removeEventListener("scroll", playOnInteraction);
      document.removeEventListener("touchstart", playOnInteraction);
    };
  }, []);

  const togglePlay = () => {
    const audio = getAudio();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Lecture audio bloquée:", err);
      });
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, duration: 0.3 }}
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-50 w-11 h-11 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/60 hover:border-white/20 transition-all duration-300"
      aria-label={isPlaying ? "Couper le son" : "Activer le son"}
    >
      {isPlaying ? (
        <Volume2 size={18} className="md:w-5 md:h-5" />
      ) : (
        <VolumeX size={18} className="md:w-5 md:h-5" />
      )}
    </motion.button>
  );
}
