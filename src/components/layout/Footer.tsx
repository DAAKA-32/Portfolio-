"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Youtube, ArrowUp, Mail, MapPin } from "lucide-react";

// Icône Strava personnalisée
const StravaIcon = ({ size = 12, className = "" }: { size?: number; className?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
  </svg>
);

const navigationLinks = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/sorties", label: "Sorties" },
  { href: "/partenaires", label: "Partenaires" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  {
    href: "https://www.instagram.com/emilien_n_/",
    icon: Instagram,
    label: "Instagram",
    color: "#E4405F"
  },
  {
    href: "https://www.linkedin.com/in/emilien-nepveu-58a38127a/",
    icon: Linkedin,
    label: "LinkedIn",
    color: "#0A66C2"
  },
  {
    href: "https://www.youtube.com/@E_milien",
    icon: Youtube,
    label: "YouTube",
    color: "#FF0000"
  },
  {
    href: "https://www.strava.com/athletes/125363692",
    icon: StravaIcon,
    label: "Strava",
    color: "#FC4C02"
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#16140F] border-t border-white/10">
      {/* VERSION MOBILE - Compact */}
      <div className="md:hidden">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Réseaux sociaux mis en avant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="flex justify-center gap-3 mb-6"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                whileHover={{
                  scale: 1.1,
                  y: -4,
                  backgroundColor: social.color,
                  borderColor: social.color,
                }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#B7B0A3] hover:text-white transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </motion.div>

          {/* Séparateur */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="border-t border-white/10 pt-4"
          >
            <div className="flex flex-col items-center gap-3">
              {/* Logo & Copyright */}
              <div className="flex flex-col items-center gap-2">
                <Link href="/" className="inline-block">
                  <span className="text-sm font-display font-bold text-white">
                    E.<span className="text-[#FFC93E]">NEPVEU</span>
                  </span>
                </Link>
                <p className="text-[#8F8A80] text-[10px]">
                  © {new Date().getFullYear()} Tous droits réservés
                </p>
              </div>

              {/* Links */}
              <div className="flex items-center gap-3 text-[10px]">
                <Link
                  href="/mentions-legales"
                  className="text-[#8F8A80] hover:text-white transition-colors"
                >
                  Mentions légales
                </Link>
                <Link
                  href="/politique-confidentialite"
                  className="text-[#8F8A80] hover:text-white transition-colors"
                >
                  Confidentialité
                </Link>
              </div>

              {/* Scroll to top */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#8F8A80] hover:bg-[#FFC93E] hover:border-[#FFC93E] hover:text-[#17150F] transition-all duration-300"
                aria-label="Retour en haut"
              >
                <ArrowUp size={14} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* VERSION DESKTOP - Complet */}
      <div className="hidden md:block">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-2 lg:col-span-2"
            >
              <Link href="/" className="inline-block mb-6">
                <span className="text-2xl font-display font-bold text-white">
                  E.<span className="text-[#FFC93E]">NEPVEU</span>
                </span>
              </Link>
              <p className="text-[#B7B0A3] text-base leading-relaxed mb-6 max-w-md">
                Athlète Trail &amp; Ultra-Trail, forgé par les montagnes et la discipline.
                Je transforme chaque défi en contenu authentique pour les marques outdoor.
              </p>
              <div className="flex items-center gap-2 text-[#B7B0A3] text-sm mb-2">
                <MapPin size={16} className="text-[#FFC93E]" />
                <span>Saint-Étienne, France</span>
              </div>
              <div className="flex items-center gap-2 text-[#B7B0A3] text-sm">
                <Mail size={16} className="text-[#FFC93E]" />
                <a
                  href="mailto:emilien.nepveu@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  emilien.nepveu@gmail.com
                </a>
              </div>
            </motion.div>

            {/* Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-white font-semibold text-base mb-6">Navigation</h3>
              <ul className="space-y-3">
                {navigationLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="text-[#B7B0A3] text-sm hover:text-[#FFC93E] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Social */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-white font-semibold text-base mb-6">Suivez-moi</h3>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.08 }}
                    whileHover={{
                      scale: 1.1,
                      y: -4,
                      backgroundColor: social.color,
                      borderColor: social.color,
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#B7B0A3] hover:text-white transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-row justify-between items-center gap-4">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="text-[#B7B0A3] text-sm"
            >
              © {new Date().getFullYear()} Emilien Nepveu. Tous droits réservés.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.55 }}
              className="flex items-center gap-6"
            >
              <Link
                href="/mentions-legales"
                className="text-[#B7B0A3] text-sm hover:text-white transition-colors"
              >
                Mentions légales
              </Link>
              <Link
                href="/politique-confidentialite"
                className="text-[#B7B0A3] text-sm hover:text-white transition-colors"
              >
                Confidentialité
              </Link>
            </motion.div>

            {/* Scroll to top */}
            <motion.button
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.6 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#B7B0A3] hover:bg-[#FFC93E] hover:border-[#FFC93E] hover:text-[#17150F] transition-all duration-300"
              aria-label="Retour en haut"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
