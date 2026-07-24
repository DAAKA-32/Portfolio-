"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Mountain,
  Timer,
  ExternalLink,
  Route
} from "lucide-react";

interface StravaActivity {
  id: number;
  name: string;
  type: string;
  sport_type: string;
  distance: number;
  moving_time: number;
  total_elevation_gain: number;
  start_date: string;
  average_speed: number;
  average_heartrate?: number;
  kudos_count: number;
  summary_polyline?: string;
}

interface StravaStats {
  all_run_totals: {
    count: number;
    distance: number;
    elevation_gain: number;
    moving_time: number;
  };
  ytd_run_totals: {
    count: number;
    distance: number;
    elevation_gain: number;
  };
}

interface StravaData {
  athlete: {
    firstname: string;
    lastname: string;
  };
  activities: StravaActivity[];
  stats: StravaStats;
}

// Formatage des données
function formatDistance(meters: number): string {
  return (meters / 1000).toFixed(1);
}

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours}h${minutes.toString().padStart(2, "0")}`;
  }
  return `${minutes}min`;
}

function formatPace(metersPerSecond: number): string {
  if (metersPerSecond <= 0) return "-";
  const minPerKm = 1000 / metersPerSecond / 60;
  const minutes = Math.floor(minPerKm);
  const seconds = Math.round((minPerKm - minutes) * 60);
  return `${minutes}'${seconds.toString().padStart(2, "0")}"`;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

function getActivityIcon(type: string) {
  switch (type.toLowerCase()) {
    case "run":
      return "🏃";
    case "trail run":
    case "trailrun":
      return "🏔️";
    case "hike":
      return "🥾";
    case "ride":
      return "🚴";
    default:
      return "🏃";
  }
}

// Décoder la polyline Strava en coordonnées
function decodePolyline(encoded: string): [number, number][] {
  const points: [number, number][] = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push([lat / 1e5, lng / 1e5]);
  }

  return points;
}

// Composant pour afficher la carte SVG
function ActivityMap({ polyline, className }: { polyline: string; className?: string }) {
  if (!polyline) return null;

  const points = decodePolyline(polyline);
  if (points.length < 2) return null;

  // Calculer les limites
  const lats = points.map(p => p[0]);
  const lngs = points.map(p => p[1]);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  // Ajouter un padding
  const padding = 0.1;
  const latRange = (maxLat - minLat) || 0.01;
  const lngRange = (maxLng - minLng) || 0.01;

  // Convertir en coordonnées SVG
  const svgPoints = points.map(([lat, lng]) => {
    const x = ((lng - minLng) / lngRange) * 100;
    const y = 100 - ((lat - minLat) / latRange) * 100;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="-5 -5 110 110"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Fond avec gradient */}
        <defs>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FC4C02" />
            <stop offset="100%" stopColor="#FFC93E" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Trace avec effet glow */}
        <polyline
          points={svgPoints}
          fill="none"
          stroke="url(#routeGradient)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#glow)"
        />

        {/* Point de départ */}
        <circle
          cx={svgPoints.split(" ")[0].split(",")[0]}
          cy={svgPoints.split(" ")[0].split(",")[1]}
          r="4"
          fill="#22c55e"
          stroke="white"
          strokeWidth="2"
        />

        {/* Point d'arrivée */}
        <circle
          cx={svgPoints.split(" ").slice(-1)[0].split(",")[0]}
          cy={svgPoints.split(" ").slice(-1)[0].split(",")[1]}
          r="4"
          fill="#FC4C02"
          stroke="white"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export default function StravaActivities() {
  const [data, setData] = useState<StravaData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStrava() {
      try {
        const response = await fetch("/api/strava");
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Erreur API");
        }
        const result = await response.json();
        if (result.error) {
          throw new Error(result.error);
        }
        setData(result);
      } catch (err: any) {
        setError(err.message || "Impossible de charger les données Strava");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchStrava();
  }, []);

  if (loading) {
    return (
      <section className="py-24 bg-gradient-to-b from-[#16140F] to-[#0F0F11]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="animate-pulse space-y-4">
              <div className="h-6 w-32 bg-white/10 rounded-full mx-auto"></div>
              <div className="h-10 w-64 bg-white/10 rounded mx-auto"></div>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse aspect-square bg-white/5 rounded-2xl"></div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || !data) {
    if (process.env.NODE_ENV === "development") {
      return (
        <section className="py-24 bg-gradient-to-b from-[#16140F] to-[#0F0F11]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center p-8 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-[#B7B0A3]">Strava: {error || "Données non disponibles"}</p>
            </div>
          </div>
        </section>
      );
    }
    return null;
  }

  // Filtrer uniquement les activités de course/trail (exclure musculation, etc.)
  const runActivities = data.activities.filter(activity => {
    const type = (activity.sport_type || activity.type).toLowerCase();
    return type.includes("run") || type.includes("trail") || type.includes("hike");
  });

  const recentActivities = runActivities.slice(0, 5);
  const stats = data.stats;

  return (
    <section className="py-24 bg-gradient-to-b from-[#16140F] to-[#0F0F11] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FC4C02]/10 border border-[#FC4C02]/20 mb-6">
            <div className="w-2 h-2 bg-[#FC4C02] rounded-full animate-pulse"></div>
            <span className="text-[#FC4C02] text-sm font-semibold tracking-wide uppercase">
              En direct de Strava
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Mes dernières <span className="text-[#FC4C02]">sorties trail</span>
          </h2>
          <p className="text-[#B7B0A3] text-lg max-w-xl mx-auto">
            La discipline forge les champions. Chaque sortie compte.
          </p>
        </motion.div>

        {/* Stats compactes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-8 mb-16"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#FC4C02]/10">
              <Activity className="w-5 h-5 text-[#FC4C02]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{stats.all_run_totals?.count || 0}</p>
              <p className="text-[#B7B0A3] text-sm">courses</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#FC4C02]/10">
              <Route className="w-5 h-5 text-[#FC4C02]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{formatDistance(stats.all_run_totals?.distance || 0)} km</p>
              <p className="text-[#B7B0A3] text-sm">parcourus</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#FC4C02]/10">
              <Mountain className="w-5 h-5 text-[#FC4C02]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{Math.round(stats.all_run_totals?.elevation_gain || 0).toLocaleString()} m</p>
              <p className="text-[#B7B0A3] text-sm">de D+</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#FC4C02]/10">
              <Timer className="w-5 h-5 text-[#FC4C02]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{Math.round((stats.all_run_totals?.moving_time || 0) / 3600)}h</p>
              <p className="text-[#B7B0A3] text-sm">d'effort</p>
            </div>
          </div>
        </motion.div>

        {/* Grille des activités avec cartes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentActivities.map((activity, index) => (
            <motion.a
              key={activity.id}
              href={`https://www.strava.com/activities/${activity.id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl bg-white/5 border border-white/10 hover:border-[#FC4C02]/40 transition-all duration-300 overflow-hidden">
                {/* Carte SVG */}
                <div className="aspect-square bg-gradient-to-br from-[#0F0F11] to-[#1a1a1f] p-4 relative">
                  {activity.summary_polyline ? (
                    <ActivityMap
                      polyline={activity.summary_polyline}
                      className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl opacity-20">{getActivityIcon(activity.sport_type || activity.type)}</span>
                    </div>
                  )}

                  {/* Badge date */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-sm font-medium">
                    {formatDate(activity.start_date)}
                  </div>

                  {/* Icône externe */}
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={16} className="text-white" />
                  </div>
                </div>

                {/* Infos */}
                <div className="p-5">
                  <div className="flex items-start gap-3 mb-4">
                    <span className="text-2xl">{getActivityIcon(activity.sport_type || activity.type)}</span>
                    <div className="flex-grow min-w-0">
                      <h3 className="text-white font-semibold truncate group-hover:text-[#FC4C02] transition-colors">
                        {activity.name}
                      </h3>
                      <p className="text-[#B7B0A3] text-sm capitalize">
                        {(activity.sport_type || activity.type).replace("Run", "Course").replace("TrailRun", "Trail")}
                      </p>
                    </div>
                  </div>

                  {/* Stats de l'activité */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                    <div className="text-center">
                      <p className="text-white font-bold">{formatDistance(activity.distance)}</p>
                      <p className="text-[#B7B0A3] text-xs">km</p>
                    </div>
                    <div className="text-center">
                      <p className="text-white font-bold">{formatDuration(activity.moving_time)}</p>
                      <p className="text-[#B7B0A3] text-xs">durée</p>
                    </div>
                    <div className="text-center">
                      <p className="text-white font-bold">{Math.round(activity.total_elevation_gain)}</p>
                      <p className="text-[#B7B0A3] text-xs">m D+</p>
                    </div>
                  </div>

                  {/* Allure */}
                  {activity.average_speed > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-center gap-2">
                      <span className="text-[#B7B0A3] text-sm">Allure:</span>
                      <span className="text-[#FC4C02] font-semibold">{formatPace(activity.average_speed)}/km</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Lien vers Strava */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.strava.com/athletes/125363692"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#FC4C02] text-white font-semibold hover:bg-[#E34402] hover:scale-105 transition-all duration-300 shadow-lg shadow-[#FC4C02]/20"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
            </svg>
            Suivre sur Strava
          </a>
        </motion.div>
      </div>
    </section>
  );
}
