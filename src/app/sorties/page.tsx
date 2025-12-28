"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Mountain, Bike, Snowflake, Clock, TrendingUp, Calendar, ExternalLink, Route, Heart, Zap, Loader2, Filter, Trophy, Thermometer, MapPin, ArrowDown } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import ImageCarousel from "@/components/ui/ImageCarousel";
import { easing } from "@/lib/animations";

// ============ EXPLOITS MAJEURS ============
const trailImages = [
  "/images/trail-70km.jpg",
  "/images/IMG_6703.jpg",
  "/images/IMG_6706.jpg",
  "/images/IMG_6718.jpg",
  "/images/IMG_6733.jpg",
  "/images/IMG_6991.jpg",
];

const domeEcrinsImages = [
  "/images/dome-ecrins.jpg",
  "/images/534992687_18057090356455063_6190324942391347211_n.jpeg",
  "/images/535002527_18057090347455063_6031688691525961746_n.jpeg",
  "/images/535232880_18057090365455063_6925761249662783904_n.jpeg",
  "/images/534992687_18057090374455063_5364577954233839879_n.jpeg",
  "/images/535683549_18057090383455063_9010041953357890416_n.jpeg",
];

const featuredExploits = [
  {
    id: 1,
    title: "Le Puy-en-Velay → Firminy",
    subtitle: "70km par -11°C",
    description: "Mon premier ultra en autonomie. Parti de nuit, arrivé de nuit. Le froid, les doigts gelés, mais t'avances. Un truc qui te change.",
    images: trailImages,
    stats: [
      { icon: Route, label: "Distance", value: "70 km" },
      { icon: Thermometer, label: "Temp", value: "-11°C" },
      { icon: TrendingUp, label: "D+", value: "3500 m" },
    ],
    badge: "Ultra-Trail",
    color: "#D4541E",
  },
  {
    id: 2,
    title: "Dôme des Écrins",
    subtitle: "4015m - Mon premier 4000",
    description: "Deux jours, nuit en refuge, lever de soleil depuis le sommet. Le genre de moment qui te rappelle pourquoi tu fais tout ça.",
    images: domeEcrinsImages,
    stats: [
      { icon: Mountain, label: "Altitude", value: "4015 m" },
      { icon: TrendingUp, label: "D+", value: "1800 m" },
      { icon: Clock, label: "Durée", value: "2 jours" },
    ],
    badge: "Alpinisme",
    color: "#22D3EE",
  },
];

// ============ STRAVA TYPES ============
interface Activity {
  id: number;
  name: string;
  type: string;
  sport_type: string;
  distance: number;
  moving_time: number;
  total_elevation_gain: number;
  start_date: string;
  average_speed: number;
  kudos_count: number;
  summary_polyline?: string;
}

interface StravaData {
  activities: Activity[];
  stats: {
    all_run_totals: { count: number; distance: number; elevation_gain: number };
    all_ride_totals: { count: number; distance: number; elevation_gain: number };
  };
}

// ============ HELPERS ============
function decodePolyline(encoded: string): [number, number][] {
  const points: [number, number][] = [];
  let index = 0, lat = 0, lng = 0;
  while (index < encoded.length) {
    let b, shift = 0, result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lat += result & 1 ? ~(result >> 1) : result >> 1;
    shift = 0; result = 0;
    do { b = encoded.charCodeAt(index++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    lng += result & 1 ? ~(result >> 1) : result >> 1;
    points.push([lat / 1e5, lng / 1e5]);
  }
  return points;
}

function ActivityMap({ polyline, color }: { polyline: string; color: string }) {
  const points = decodePolyline(polyline);
  if (points.length === 0) return null;
  const lats = points.map(p => p[0]), lngs = points.map(p => p[1]);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const padding = 10, width = 200, height = 150;
  const scaleX = (lng: number) => padding + ((lng - minLng) / (maxLng - minLng || 1)) * (width - 2 * padding);
  const scaleY = (lat: number) => height - padding - ((lat - minLat) / (maxLat - minLat || 1)) * (height - 2 * padding);
  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${scaleX(p[1]).toFixed(1)} ${scaleY(p[0]).toFixed(1)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
      <path d={pathData} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.7" />
      <circle cx={scaleX(points[0][1])} cy={scaleY(points[0][0])} r="4" fill="#22C55E" />
      <circle cx={scaleX(points[points.length - 1][1])} cy={scaleY(points[points.length - 1][0])} r="4" fill={color} />
    </svg>
  );
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours}h${minutes.toString().padStart(2, '0')}` : `${minutes}min`;
}

function formatDistance(meters: number): string {
  const km = meters / 1000;
  return km >= 10 ? `${km.toFixed(0)} km` : `${km.toFixed(1)} km`;
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

function getActivityStyle(type: string, sportType: string) {
  const t = type.toLowerCase(), s = sportType?.toLowerCase() || '';
  if (t.includes('ride') || s.includes('ride')) return { icon: Bike, color: '#22C55E', label: 'Vélo' };
  if (t.includes('ski') || s.includes('ski')) return { icon: Snowflake, color: '#22D3EE', label: 'Ski' };
  if (t.includes('hike') || s.includes('hike')) return { icon: Mountain, color: '#D4541E', label: 'Rando' };
  return { icon: Route, color: '#D4541E', label: 'Trail' };
}

type FilterType = 'all' | 'run' | 'ride' | 'hike';

export default function SortiesPage() {
  const [data, setData] = useState<StravaData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => {
    fetch('/api/strava')
      .then(res => res.ok ? res.json() : Promise.reject('Erreur'))
      .then(setData)
      .catch(() => setError('Impossible de charger les données Strava'))
      .finally(() => setLoading(false));
  }, []);

  const filteredActivities = data?.activities.filter(activity => {
    if (filter === 'all') return true;
    const t = activity.type.toLowerCase(), s = activity.sport_type?.toLowerCase() || '';
    if (filter === 'run') return t.includes('run') || s.includes('trail');
    if (filter === 'ride') return t.includes('ride');
    if (filter === 'hike') return t.includes('hike');
    return true;
  }) || [];

  return (
    <main className="min-h-screen bg-[#09090B]">
      <Header />

      {/* Hero */}
      <section className="relative pt-24 md:pt-32 pb-8 md:pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4541E]/5 to-transparent" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easing.outExpo }}
          className="absolute top-40 right-10 md:right-20 w-64 md:w-96 h-64 md:h-96 bg-[#D4541E]/5 rounded-full blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
              className="text-[#D4541E] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-3 md:mb-4 block"
            >
              Sorties
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-4"
            >
              Mes <span className="text-[#D4541E]">aventures</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
              className="text-base md:text-xl text-[#A1A1AA] max-w-2xl mx-auto px-4"
            >
              Exploits, sorties Strava, tout ce que je fais sur le terrain.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Exploits Majeurs */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: easing.outExpo }}
            className="flex items-center gap-2 md:gap-3 mb-6 md:mb-8"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            >
              <Trophy className="w-5 h-5 md:w-6 md:h-6 text-[#D4541E]" />
            </motion.div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-white">Exploits majeurs</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            {featuredExploits.map((exploit, index) => (
              <motion.div
                key={exploit.id}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: index * 0.15, ease: easing.outExpo }}
                whileHover={{ y: -8, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="group rounded-xl md:rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
              >
                {/* Images Carousel */}
                <div className="relative aspect-[16/10]">
                  <ImageCarousel images={exploit.images} alt={exploit.title} interval={5000} />
                  <div className="absolute top-3 left-3 md:top-4 md:left-4 z-20">
                    <span
                      className="px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-semibold text-white"
                      style={{ backgroundColor: exploit.color }}
                    >
                      {exploit.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1">{exploit.title}</h3>
                  <p className="text-xs md:text-sm font-medium mb-2 md:mb-3" style={{ color: exploit.color }}>{exploit.subtitle}</p>
                  <p className="text-[#A1A1AA] text-xs md:text-sm mb-3 md:mb-4">{exploit.description}</p>

                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {exploit.stats.map((stat) => (
                      <div key={stat.label} className="flex items-center gap-1.5 md:gap-2 px-2 py-1 md:px-3 md:py-1.5 rounded-lg bg-white/5">
                        <stat.icon className="w-3 h-3 md:w-4 md:h-4 text-[#71717A]" />
                        <span className="text-white text-xs md:text-sm font-medium">{stat.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Activités Strava */}
      <section className="py-8 md:py-12 bg-white/5">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          {/* Header + Filtres */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: easing.outExpo }}
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 md:mb-8"
          >
            <div className="flex items-center gap-2 md:gap-3">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[#FC4C02] flex items-center justify-center"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
                </svg>
              </motion.div>
              <h2 className="font-display text-xl md:text-2xl font-bold text-white">Dernières sorties</h2>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3, ease: easing.outExpo }}
              className="flex flex-wrap gap-2"
            >
              {[
                { key: 'all', label: 'Tout' },
                { key: 'run', label: 'Trail', icon: Route },
                { key: 'ride', label: 'Vélo', icon: Bike },
                { key: 'hike', label: 'Rando', icon: Mountain },
              ].map(({ key, label, icon: Icon }) => (
                <motion.button
                  key={key}
                  onClick={() => setFilter(key as FilterType)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`flex items-center gap-1.5 md:gap-2 px-2.5 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm transition-colors ${
                    filter === key
                      ? 'bg-[#D4541E] text-white'
                      : 'bg-white/10 text-[#A1A1AA] hover:bg-white/20'
                  }`}
                >
                  {Icon && <Icon className="w-3 h-3 md:w-3.5 md:h-3.5" />}
                  {label}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Liste */}
          {loading ? (
            <div className="flex flex-col items-center py-12 md:py-16">
              <Loader2 className="w-6 h-6 md:w-8 md:h-8 text-[#D4541E] animate-spin mb-3" />
              <p className="text-[#A1A1AA] text-sm md:text-base">Chargement...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 md:py-16">
              <p className="text-[#A1A1AA] mb-4 text-sm md:text-base">{error}</p>
              <a href="https://www.strava.com/athletes/125363692" target="_blank" rel="noopener noreferrer" className="text-[#FC4C02] text-sm md:text-base">
                Voir sur Strava →
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {filteredActivities.slice(0, 12).map((activity, index) => {
                const style = getActivityStyle(activity.type, activity.sport_type);
                const Icon = style.icon;
                return (
                  <motion.a
                    key={activity.id}
                    href={`https://www.strava.com/activities/${activity.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 30, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.05, ease: easing.outExpo }}
                    whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.25, ease: easing.outExpo } }}
                    className="group block rounded-lg md:rounded-xl overflow-hidden bg-[#18181B] border border-white/10 hover:border-white/20 transition-colors"
                  >
                    {/* Map */}
                    <div className="relative aspect-[4/3] bg-[#0F0F11]">
                      {activity.summary_polyline ? (
                        <div className="absolute inset-0 p-2 md:p-3">
                          <ActivityMap polyline={activity.summary_polyline} color={style.color} />
                        </div>
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Icon className="w-8 h-8 md:w-10 md:h-10 text-white/10" />
                        </div>
                      )}
                      <div className="absolute top-1.5 left-1.5 md:top-2 md:left-2 flex items-center gap-1 md:gap-1.5 px-1.5 py-0.5 md:px-2 md:py-1 rounded-full text-[10px] md:text-xs" style={{ backgroundColor: `${style.color}30`, color: style.color }}>
                        <Icon className="w-2.5 h-2.5 md:w-3 md:h-3" />
                        <span className="hidden sm:inline">{style.label}</span>
                      </div>
                      {activity.kudos_count > 0 && (
                        <div className="absolute top-1.5 right-1.5 md:top-2 md:right-2 flex items-center gap-1 px-1.5 py-0.5 md:px-2 md:py-1 rounded-full bg-black/50 text-white text-[10px] md:text-xs">
                          <Heart className="w-2.5 h-2.5 md:w-3 md:h-3 text-red-500 fill-red-500" />
                          {activity.kudos_count}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-2 md:p-3">
                      <p className="text-[#71717A] text-[10px] md:text-xs mb-0.5 md:mb-1">{formatDate(activity.start_date)}</p>
                      <h3 className="text-white font-medium text-xs md:text-sm mb-1 md:mb-2 line-clamp-1 group-hover:text-[#D4541E] transition-colors">
                        {activity.name}
                      </h3>
                      <div className="flex items-center gap-1.5 md:gap-3 text-[10px] md:text-xs text-[#A1A1AA]">
                        <span>{formatDistance(activity.distance)}</span>
                        <span className="hidden sm:inline">•</span>
                        <span className="hidden sm:inline">{Math.round(activity.total_elevation_gain)}m D+</span>
                        <span className="sm:hidden">{Math.round(activity.total_elevation_gain)}m</span>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          )}

          {/* Lien Strava */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easing.outExpo }}
            className="text-center mt-6 md:mt-8"
          >
            <motion.a
              href="https://www.strava.com/athletes/125363692"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-[#FC4C02] text-white text-sm md:text-base font-medium rounded-full hover:shadow-lg transition-shadow"
            >
              Voir tout sur Strava
              <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Lien vers Partenaires */}
      <section className="py-12 md:py-16 bg-[#09090B]">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <Link href="/partenaires" className="group inline-flex flex-col items-center gap-3 md:gap-4">
              <span className="text-base md:text-lg text-[#A1A1AA] group-hover:text-white transition-colors">
                Veuillez voir la page Partenaires
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: [0.65, 0, 0.35, 1],
                }}
              >
                <ArrowDown className="w-6 h-6 md:w-8 md:h-8 text-[#D4541E]" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
