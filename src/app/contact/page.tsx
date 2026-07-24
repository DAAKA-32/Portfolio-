"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import Image from "next/image";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Instagram,
  Linkedin,
  Youtube,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { easing } from "@/lib/animations";

// Configuration EmailJS - Variables d'environnement
// Pour configurer : créer un fichier .env.local avec :
// NEXT_PUBLIC_EMAILJS_SERVICE_ID=ton_service_id
// NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=ton_template_id
// NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=ta_public_key
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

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

const subjectOptions = [
  { value: "", label: "Sélectionnez un sujet" },
  { value: "partnership", label: "Proposition de partenariat" },
  { value: "collaboration", label: "Collaboration ponctuelle" },
  { value: "media", label: "Demande média / Interview" },
  { value: "event", label: "Invitation événement" },
  { value: "other", label: "Autre demande" },
];

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Vérifier que EmailJS est configuré
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      console.error("EmailJS non configuré. Veuillez ajouter les variables d'environnement.");
      setStatus("error");
      return;
    }

    // Trouver le label du sujet sélectionné
    const subjectLabel = subjectOptions.find(opt => opt.value === formData.subject)?.label || formData.subject;

    // Formater la date/heure actuelle
    const now = new Date();
    const time = now.toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    // Construire le message complet
    const fullMessage = `
Sujet : ${subjectLabel}
Entreprise : ${formData.company || "Non spécifié"}
Email : ${formData.email}

${formData.message}
    `.trim();

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          time: time,
          message: fullMessage,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("success");
      setFormData({ name: "", email: "", company: "", subject: "", message: "" });
    } catch (error) {
      console.error("Erreur EmailJS:", error);
      setStatus("error");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
                  Envoyez-moi un message
                </h2>
                <p className="text-[#B7B0A3] text-sm md:text-base">
                  Remplissez le formulaire ci-dessous et je vous répondrai dans les plus brefs délais.
                </p>
              </motion.div>

              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-white text-xs md:text-sm font-medium mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 md:px-4 md:py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm md:text-base placeholder:text-[#B7B0A3] focus:outline-none focus:border-[#FFC93E] transition-colors"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-white text-xs md:text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 md:px-4 md:py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm md:text-base placeholder:text-[#B7B0A3] focus:outline-none focus:border-[#FFC93E] transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="company" className="block text-white text-xs md:text-sm font-medium mb-2">
                      Entreprise / Marque
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-3 py-2.5 md:px-4 md:py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm md:text-base placeholder:text-[#B7B0A3] focus:outline-none focus:border-[#FFC93E] transition-colors"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-white text-xs md:text-sm font-medium mb-2">
                      Sujet *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2.5 md:px-4 md:py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm md:text-base focus:outline-none focus:border-[#FFC93E] transition-colors appearance-none cursor-pointer"
                    >
                      {subjectOptions.map((option) => (
                        <option
                          key={option.value}
                          value={option.value}
                          className="bg-[#16140F] text-white"
                        >
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-white text-xs md:text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-3 py-2.5 md:px-4 md:py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm md:text-base placeholder:text-[#B7B0A3] focus:outline-none focus:border-[#FFC93E] transition-colors resize-none"
                    placeholder="Décrivez votre projet ou votre demande..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="w-full btn-primary text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4 md:h-5 md:w-5" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Envoi en cours...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Send size={16} className="md:w-[18px] md:h-[18px]" />
                      Envoyer le message
                    </span>
                  )}
                </motion.button>

                {/* Status messages */}
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 md:gap-3 p-3 md:p-4 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/30"
                  >
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-[#22C55E]" />
                    <p className="text-[#22C55E] text-sm md:text-base">
                      Message envoyé avec succès ! Je vous répondrai rapidement.
                    </p>
                  </motion.div>
                )}

                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 md:gap-3 p-3 md:p-4 rounded-xl bg-red-500/10 border border-red-500/30"
                  >
                    <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
                    <p className="text-red-500 text-sm md:text-base">
                      Une erreur est survenue. Veuillez réessayer.
                    </p>
                  </motion.div>
                )}
              </form>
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
