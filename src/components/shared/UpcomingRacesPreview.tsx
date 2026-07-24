"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Route, Mountain, Users, Radio } from "lucide-react";
import { upcomingRaces, formatRaceDate, raceTypeStyle } from "@/data/upcoming-races";
import { easing } from "@/lib/animations";

interface Props {
  /**
   * Mode "sponsor" affiche les chiffres d'audience attendus (argument commercial).
   * Mode "athlete" est plus sobre, orienté narration personnelle.
   */
  variant?: "sponsor" | "athlete";
  title?: string;
  subtitle?: string;
  badge?: string;
  limit?: number;
}

export default function UpcomingRacesPreview({
  variant = "athlete",
  title = "Prochaines courses",
  subtitle = "Les défis qui m'attendent dans les prochains mois.",
  badge = "Calendrier",
  limit,
}: Props) {
  const races = limit ? upcomingRaces.slice(0, limit) : upcomingRaces;
  const isSponsor = variant === "sponsor";

  return (
    <section className="relative py-16 md:py-24 bg-[#16140F] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: easing.outExpo }}
          className="text-center mb-10 md:mb-14 max-w-2xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4"
          >
            <Calendar className="w-4 h-4 text-[#FFC93E]" />
            <span className="text-[#FFC93E] text-sm font-semibold">{badge}</span>
          </motion.div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {title}
          </h2>
          <p className="text-[#B7B0A3] text-sm md:text-base">{subtitle}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {races.map((race, i) => {
            const style = raceTypeStyle[race.type];
            return (
              <motion.div
                key={race.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: easing.outExpo }}
                whileHover={{ y: -6 }}
                className="relative p-5 md:p-6 rounded-2xl bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 hover:border-[#FFC93E]/30 transition-colors"
              >
                <div
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
                  style={{ backgroundColor: `${style.color}20`, color: style.color }}
                >
                  {style.label}
                </div>

                <h3 className="font-display text-lg md:text-xl font-bold text-white mb-2">
                  {race.name}
                </h3>

                <div className="space-y-2 text-sm text-[#B7B0A3] mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#FFC93E]" />
                    {formatRaceDate(race.date)}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#8F8A80]" />
                    {race.location}
                  </div>
                </div>

                {(race.distance || race.elevation) && (
                  <div className="flex flex-wrap gap-3 pb-4 border-b border-white/10 mb-4">
                    {race.distance && (
                      <div className="flex items-center gap-1.5 text-xs">
                        <Route className="w-3.5 h-3.5 text-[#8F8A80]" />
                        <span className="text-white font-semibold">{race.distance}</span>
                        <span className="text-[#8F8A80]">km</span>
                      </div>
                    )}
                    {race.elevation && (
                      <div className="flex items-center gap-1.5 text-xs">
                        <Mountain className="w-3.5 h-3.5 text-[#8F8A80]" />
                        <span className="text-white font-semibold">
                          {race.elevation.toLocaleString("fr-FR")}
                        </span>
                        <span className="text-[#8F8A80]">m D+</span>
                      </div>
                    )}
                  </div>
                )}

                <p className="text-[#B7B0A3] text-xs md:text-sm leading-relaxed">
                  {race.description}
                </p>

                {isSponsor && race.expectedAudience && (
                  <div className="mt-4 pt-4 border-t border-white/10 space-y-1.5">
                    {race.expectedAudience.onSite && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 text-[#B7B0A3]">
                          <Users className="w-3 h-3" /> Sur site
                        </span>
                        <span className="text-white font-semibold">
                          {race.expectedAudience.onSite.toLocaleString("fr-FR")}
                        </span>
                      </div>
                    )}
                    {race.expectedAudience.livestream && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5 text-[#B7B0A3]">
                          <Radio className="w-3 h-3" /> Livestream
                        </span>
                        <span className="text-white font-semibold">
                          {race.expectedAudience.livestream.toLocaleString("fr-FR")}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
