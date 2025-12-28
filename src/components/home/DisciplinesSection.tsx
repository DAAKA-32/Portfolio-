"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Mountain, Snowflake, ChevronLeft, ChevronRight } from "lucide-react";
import { easing } from "@/lib/animations";

interface DisciplineSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  images: string[];
  video?: string;
  gradient: string;
  color: string;
  stats: { label: string; value: string }[];
}

const disciplines: DisciplineSlide[] = [
  {
    id: "ski-rando",
    title: "Ski de Randonnée",
    subtitle: "L'hiver en montagne",
    description: "Quand la neige arrive, je range les chaussures de trail et je sors les peaux. Monter pour mieux descendre, loin des pistes bondées.",
    icon: Snowflake,
    images: [
      "/images/disciplines/ski-rando/IMG_4848.JPEG",
      "/images/disciplines/ski-rando/IMG_6861 (1).JPG",
      "/images/disciplines/ski-rando/IMG_2836.JPG",
      "/images/disciplines/ski-rando/IMG_4865.JPEG",
    ],
    video: "/images/disciplines/ski-rando/copy_BEBA3531-1967-44B7-9271-72E7869DA664.MOV",
    gradient: "from-cyan-400 to-blue-600",
    color: "#22D3EE",
    stats: [
      { label: "Pratique", value: "Rando & Freeride" },
      { label: "Terrain", value: "Alpes" },
    ],
  },
  {
    id: "randonnee",
    title: "Randonnée & Alpinisme",
    subtitle: "Les sommets",
    description: "Grimper des 4000, dormir en refuge, voir le lever de soleil depuis une arête. C'est ça qui me fait vibrer. L'altitude, l'effort, la vue.",
    icon: Mountain,
    images: [
      "/images/disciplines/randonnee/IMG_2337.PNG",
      "/images/disciplines/randonnee/IMG_1011.jpg",
      "/images/disciplines/randonnee/IMG_0971.jpg",
      "/images/disciplines/randonnee/IMG_4167.JPG",
    ],
    gradient: "from-orange-500 to-red-600",
    color: "#D4541E",
    stats: [
      { label: "Altitude max", value: "4015 m" },
      { label: "Sommets 3000m+", value: "5+" },
    ],
  },
];

function DisciplineCarousel({
  discipline,
  isActive,
  onCarouselComplete,
  onSwipe
}: {
  discipline: DisciplineSlide;
  isActive: boolean;
  onCarouselComplete?: () => void;
  onSwipe?: (direction: 'left' | 'right') => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = !!discipline.video;
  // Images d'abord, puis vidéo à la fin
  const totalItems = hasVideo ? discipline.images.length + 1 : discipline.images.length;

  // Swipe handlers
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    { offset, velocity }: { offset: { x: number }; velocity: { x: number } }
  ) => {
    const swipe = swipePower(offset.x, velocity.x);

    if (swipe < -swipeConfidenceThreshold) {
      onSwipe?.('left');
    } else if (swipe > swipeConfidenceThreshold) {
      onSwipe?.('right');
    }
  };

  // Reset à 0 quand la discipline change
  useEffect(() => {
    setCurrentIndex(0);
  }, [discipline.id]);

  // Timer pour les images (1.5s)
  useEffect(() => {
    if (!isActive) return;

    const isShowingVideo = hasVideo && currentIndex === discipline.images.length;

    // Si on montre la vidéo, on laisse la vidéo gérer le timing
    if (isShowingVideo) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + 1;
        // Si on a fini toutes les images et pas de vidéo, signaler la fin
        if (next >= totalItems && !hasVideo) {
          // Utiliser setTimeout pour éviter l'erreur de setState pendant le rendu
          setTimeout(() => onCarouselComplete?.(), 0);
          return 0;
        }
        return next;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, [isActive, totalItems, hasVideo, currentIndex, discipline.images.length, onCarouselComplete]);

  // Quand la vidéo se termine
  const handleVideoEnd = () => {
    onCarouselComplete?.();
    setCurrentIndex(0);
  };

  // La vidéo est à la fin (après toutes les images)
  const showVideo = hasVideo && currentIndex === discipline.images.length;

  return (
    <div className="relative w-full h-full touch-pan-y">
      <AnimatePresence mode="wait">
        {showVideo && discipline.video ? (
          <motion.div
            key="video"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <video
              ref={videoRef}
              src={discipline.video}
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ) : (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={handleDragEnd}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          >
            <Image
              src={discipline.images[currentIndex]}
              alt={discipline.title}
              fill
              className="object-cover pointer-events-none"
              priority
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {Array.from({ length: totalItems }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentIndex
                ? "w-8 h-2 bg-white"
                : "w-2 h-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function DisciplinesSection() {
  const [activeDiscipline, setActiveDiscipline] = useState(0);

  const nextDiscipline = useCallback(() => {
    setActiveDiscipline((prev) => (prev + 1) % disciplines.length);
  }, []);

  const prevDiscipline = useCallback(() => {
    setActiveDiscipline((prev) => (prev - 1 + disciplines.length) % disciplines.length);
  }, []);

  // Le carrousel gère lui-même le timing, on passe à la discipline suivante quand il a fini
  const handleCarouselComplete = useCallback(() => {
    nextDiscipline();
  }, [nextDiscipline]);

  const current = disciplines[activeDiscipline];

  return (
    <section className="py-12 md:py-24 bg-[#09090B] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header avec animations fluides */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
            className="text-[#D4541E] text-sm font-semibold tracking-[0.2em] uppercase mb-4 block"
          >
            Mes Passions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Mes <span className="text-[#D4541E]">disciplines</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
            className="text-[#A1A1AA] text-sm md:text-lg max-w-2xl mx-auto px-4"
          >
            En dehors du trail, je suis athlète de ski de randonnée et alpiniste passionné.
          </motion.p>
        </motion.div>

        {/* Main Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: easing.outExpo }}
          className="relative"
        >
          {/* Carousel Container */}
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-[#18181B] border border-white/10">
            <div className="grid lg:grid-cols-2 min-h-[400px] sm:min-h-[500px] md:min-h-[600px]">
              {/* Image Side */}
              <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDiscipline}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                  >
                    <DisciplineCarousel
                      discipline={current}
                      isActive={true}
                      onCarouselComplete={handleCarouselComplete}
                      onSwipe={(direction) => {
                        if (direction === 'left') nextDiscipline();
                        else prevDiscipline();
                      }}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#18181B]/80 hidden lg:block z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-transparent lg:hidden z-10" />

                {/* Navigation arrows on image */}
                <motion.button
                  onClick={prevDiscipline}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white z-20"
                >
                  <ChevronLeft size={20} className="md:w-6 md:h-6" />
                </motion.button>
                <motion.button
                  onClick={nextDiscipline}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white z-20 lg:hidden"
                >
                  <ChevronRight size={20} className="md:w-6 md:h-6" />
                </motion.button>
              </div>

              {/* Content Side */}
              <div className="relative z-20 p-4 sm:p-6 lg:p-12 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDiscipline}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Icon Badge */}
                    <div
                      className="inline-flex items-center gap-1.5 md:gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full border w-fit mb-4 md:mb-6"
                      style={{
                        backgroundColor: `${current.color}20`,
                        borderColor: `${current.color}40`
                      }}
                    >
                      <current.icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: current.color }} />
                      <span className="text-xs md:text-sm font-semibold" style={{ color: current.color }}>
                        {current.subtitle}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4">
                      {current.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[#A1A1AA] text-sm md:text-lg leading-relaxed mb-4 md:mb-8">
                      {current.description}
                    </p>

                    {/* Stats */}
                    <div className="flex gap-4 md:gap-8 mb-4 md:mb-8">
                      {current.stats.map((stat) => (
                        <div key={stat.label}>
                          <p className="text-lg md:text-2xl font-bold text-white">{stat.value}</p>
                          <p className="text-[#71717A] text-xs md:text-sm">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Progress bar */}
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: current.color }}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 8, ease: "linear" }}
                        key={`progress-${activeDiscipline}`}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Arrow button on content side (desktop) */}
                <motion.button
                  onClick={nextDiscipline}
                  whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.4)", backgroundColor: "rgba(255,255,255,0.05)" }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-white/20 items-center justify-center text-white hidden lg:flex"
                >
                  <ChevronRight size={28} />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Discipline Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: easing.outExpo }}
            className="flex justify-center gap-2 md:gap-4 mt-6 md:mt-8"
          >
            {disciplines.map((discipline, index) => (
              <motion.button
                key={discipline.id}
                onClick={() => setActiveDiscipline(index)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`group flex items-center gap-2 md:gap-3 px-3 py-2 md:px-6 md:py-3 rounded-full border transition-colors duration-300 ${
                  index === activeDiscipline
                    ? "bg-white/10 border-white/30"
                    : "bg-transparent border-white/10 hover:border-white/20"
                }`}
              >
                <discipline.icon
                  className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${
                    index === activeDiscipline ? "" : "text-[#71717A] group-hover:text-white"
                  }`}
                  style={{ color: index === activeDiscipline ? discipline.color : undefined }}
                />
                <span className={`text-xs md:text-base font-medium transition-colors ${
                  index === activeDiscipline ? "text-white" : "text-[#71717A] group-hover:text-white"
                }`}>
                  {discipline.title}
                </span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
