"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Mail,
  MapPin,
  Phone,
  Instagram,
  Linkedin,
  Youtube,
  MessageSquare,
  Clock,
  CheckCircle,
} from "lucide-react";
import { easing } from "@/lib/animations";


const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    value: "emilien.nepveu@gmail.com",
    href: "mailto:emilien.nepveu@gmail.com",
    description: "Pour toute demande de partenariat",
  },
  {
    icon: MapPin,
    title: "Localisation",
    value: "Saint-Étienne, France",
    href: null,
    description: "Entre Massif Central et Alpes",
  },
  {
    icon: Clock,
    title: "Disponibilité",
    value: "Sous 24h",
    href: null,
    description: "Temps de réponse moyen",
  },
];

// Icône Strava personnalisée
const StravaIcon = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
  </svg>
);

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/emilien_n_/", color: "#E4405F" },
  { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/in/emilien-nepveu-58a38127a/", color: "#0A66C2" },
  { name: "YouTube", icon: Youtube, href: "https://www.youtube.com/@E_milien", color: "#FF0000" },
  { name: "Strava", icon: StravaIcon, href: "https://www.strava.com/athletes/125363692", color: "#FC4C02" },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#16140F]">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFC93E]/5 to-transparent" />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: easing.outExpo }}
          className="absolute top-40 right-10 md:right-20 w-64 md:w-96 h-64 md:h-96 bg-[#FFC93E]/5 rounded-full blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easing.outExpo }}
              className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-[#FFC93E]/10 border border-[#FFC93E]/20 mb-4 md:mb-6"
            >
              <motion.div
                initial={{ rotate: -180, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
              >
                <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#FFC93E]" />
              </motion.div>
              <span className="text-[#FFC93E] text-xs md:text-sm font-semibold">Contact</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: easing.outExpo }}
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6"
            >
              Écrivons l&apos;histoire <span className="text-[#FFC93E]">ensemble</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
              className="text-[#B7B0A3] text-base md:text-xl max-w-2xl mx-auto px-4"
            >
              Partenaire potentiel, média ou simple curieux : si nos valeurs se
              rencontrent, bâtissons une collaboration utile et durable. Je réponds
              personnellement, sous 24 h.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: easing.outExpo }}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 text-center hover:bg-white/10 hover:border-[#FFC93E]/30 transition-colors duration-300"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1, type: "spring", stiffness: 200, damping: 15 }}
                  className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center mx-auto mb-3 md:mb-4"
                >
                  <method.icon className="w-5 h-5 md:w-7 md:h-7 text-[#FFC93E]" />
                </motion.div>
                <h3 className="text-white font-semibold text-base md:text-lg mb-1">{method.title}</h3>
                {method.href ? (
                  <a
                    href={method.href}
                    className="text-[#FFC93E] hover:underline font-medium text-sm md:text-base"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-white font-medium text-sm md:text-base">{method.value}</p>
                )}
                <p className="text-[#B7B0A3] text-xs md:text-sm mt-1 md:mt-2">{method.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-12 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: easing.outExpo }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: easing.outExpo }}
                className="mb-6 md:mb-8"
              >
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4">
                  Contactez-moi directement
                </h2>
                <p className="text-[#B7B0A3] text-sm md:text-base">
                  Le plus simple : un appel ou un email. Je réponds personnellement, sous 24 h.
                </p>
              </motion.div>

              <div className="space-y-3 md:space-y-4">
                <a
                  href="tel:+33754362634"
                  className="flex items-center gap-4 p-4 md:p-5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/40 hover:bg-white/[0.07] transition-colors group"
                >
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
                  </div>
                  <div>
                    <p className="text-[#B7B0A3] text-xs md:text-sm">Téléphone</p>
                    <p className="text-white font-semibold text-base md:text-lg group-hover:text-[#FFC93E] transition-colors">
                      07 54 36 26 34
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:emilien.nepveu@gmail.com"
                  className="flex items-center gap-4 p-4 md:p-5 rounded-xl bg-white/5 border border-white/10 hover:border-[#FFC93E]/40 hover:bg-white/[0.07] transition-colors group"
                >
                  <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-[#FFC93E]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#FFC93E]" />
                  </div>
                  <div>
                    <p className="text-[#B7B0A3] text-xs md:text-sm">Email</p>
                    <p className="text-white font-semibold text-base md:text-lg group-hover:text-[#FFC93E] transition-colors break-all">
                      emilien.nepveu@gmail.com
                    </p>
                  </div>
                </a>

                <p className="text-[#8F8A80] text-xs md:text-sm pt-1">
                  Un simple retour par mail ou un appel suffit — pas de formulaire à remplir.
                </p>
              </div>
            </motion.div>

            {/* Side Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: easing.outExpo }}
              className="space-y-4 md:space-y-8"
            >
              {/* Photo Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25, ease: easing.outExpo }}
                className="flex justify-center"
              >
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden">
                  <Image
                    src="/images/mountain-selfie.jpg"
                    alt="Emilien Nepveu en montagne"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </motion.div>

              {/* Why Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: easing.outExpo }}
                whileHover={{ y: -5, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-8 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#FFC93E]/10 to-transparent border border-[#FFC93E]/20"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 200, damping: 15 }}
                >
                  <MessageSquare className="w-8 h-8 md:w-10 md:h-10 text-[#FFC93E] mb-3 md:mb-4" />
                </motion.div>
                <h3 className="text-white font-semibold text-lg md:text-xl mb-3 md:mb-4">
                  Pourquoi me contacter ?
                </h3>
                <ul className="space-y-2 md:space-y-3 text-[#B7B0A3] text-sm md:text-base">
                  {[
                    "Proposition de partenariat ou sponsoring",
                    "Collaboration pour un événement",
                    "Demande d'interview ou couverture média",
                    "Invitation à un événement sportif",
                    "Toute autre opportunité de collaboration"
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.08, ease: easing.outExpo }}
                      className="flex items-start gap-2 md:gap-3"
                    >
                      <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#22C55E] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4, ease: easing.outExpo }}
                whileHover={{ y: -5, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-8 rounded-xl md:rounded-2xl bg-white/5 border border-white/10"
              >
                <h3 className="text-white font-semibold text-lg md:text-xl mb-4 md:mb-6">
                  Suivez mon actualité
                </h3>
                <div className="space-y-3 md:space-y-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1, ease: easing.outExpo }}
                      whileHover={{ x: 8, transition: { duration: 0.25, ease: easing.outExpo } }}
                      className="flex items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group"
                    >
                      <div
                        className="w-8 h-8 md:w-10 md:h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${social.color}20` }}
                      >
                        <social.icon
                          className="w-4 h-4 md:w-5 md:h-5"
                          style={{ color: social.color }}
                        />
                      </div>
                      <div>
                        <p className="text-white font-medium text-sm md:text-base group-hover:text-[#FFC93E] transition-colors">
                          {social.name}
                        </p>
                        <p className="text-[#B7B0A3] text-xs md:text-sm">Suivez-moi</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Response Time */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5, ease: easing.outExpo }}
                whileHover={{ y: -5, transition: { duration: 0.3, ease: easing.outExpo } }}
                className="p-4 md:p-8 rounded-xl md:rounded-2xl bg-white/5 border border-white/10"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 200, damping: 15 }}
                >
                  <Clock className="w-8 h-8 md:w-10 md:h-10 text-[#FFC93E] mb-3 md:mb-4" />
                </motion.div>
                <h3 className="text-white font-semibold text-lg md:text-xl mb-2">
                  Temps de réponse
                </h3>
                <p className="text-[#B7B0A3] text-sm md:text-base">
                  Je m&apos;engage à répondre à toutes les demandes sous{" "}
                  <span className="text-[#FFC93E] font-semibold">24 heures</span>.
                  Pour les demandes urgentes, n&apos;hésitez pas à me contacter via
                  les réseaux sociaux.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-12 md:py-16 bg-[#16140F]">
        <div className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <p className="text-base md:text-xl text-[#B7B0A3] leading-relaxed mb-3 md:mb-4">
              Merci d&apos;avoir pris le temps de découvrir mon parcours.
            </p>
            <p className="text-sm md:text-lg text-white font-medium">
              Chaque message compte. <span className="text-[#FFC93E]">À bientôt sur les sentiers.</span>
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
