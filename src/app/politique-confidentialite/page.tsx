"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { easing } from "@/lib/animations";

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="min-h-screen bg-[#16140F]">
      <Header />

      <section className="pt-24 md:pt-32 pb-12 md:pb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easing.outExpo }}
          >
            <h1 className="font-display text-2xl md:text-4xl font-bold text-white mb-8">
              Politique de <span className="text-[#FFC93E]">confidentialité</span>
            </h1>

            <div className="space-y-8 text-[#B7B0A3] text-sm md:text-base leading-relaxed">
              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  1. Introduction
                </h2>
                <p>
                  La protection de vos données personnelles est une priorité. Cette politique
                  de confidentialité explique comment vos informations sont collectées, utilisées
                  et protégées lorsque vous visitez ce site.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  2. Données collectées
                </h2>
                <p>
                  Ce site peut collecter les données suivantes :
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                  <li>Données de navigation (adresse IP, navigateur, pages visitées)</li>
                  <li>Informations fournies volontairement via le formulaire de contact (nom, email, message)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  3. Utilisation des données
                </h2>
                <p>
                  Les données collectées sont utilisées pour :
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                  <li>Répondre à vos demandes de contact</li>
                  <li>Améliorer l&apos;expérience utilisateur du site</li>
                  <li>Analyser le trafic et les performances du site</li>
                </ul>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  4. Cookies
                </h2>
                <p>
                  Ce site peut utiliser des cookies pour améliorer votre expérience de navigation.
                  Les cookies sont de petits fichiers stockés sur votre appareil. Vous pouvez
                  configurer votre navigateur pour refuser les cookies, mais certaines
                  fonctionnalités du site pourraient ne pas fonctionner correctement.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  5. Partage des données
                </h2>
                <p>
                  Vos données personnelles ne sont jamais vendues à des tiers. Elles peuvent
                  être partagées uniquement avec :
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                  <li>Les prestataires d&apos;hébergement (Vercel)</li>
                  <li>Les services d&apos;analyse (si applicable)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  6. Sécurité des données
                </h2>
                <p>
                  Des mesures de sécurité appropriées sont mises en place pour protéger vos
                  données contre tout accès non autorisé, modification, divulgation ou destruction.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  7. Vos droits (RGPD)
                </h2>
                <p>
                  Conformément au Règlement Général sur la Protection des Données (RGPD),
                  vous disposez des droits suivants :
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 ml-4">
                  <li>Droit d&apos;accès à vos données</li>
                  <li>Droit de rectification</li>
                  <li>Droit à l&apos;effacement</li>
                  <li>Droit à la limitation du traitement</li>
                  <li>Droit à la portabilité</li>
                  <li>Droit d&apos;opposition</li>
                </ul>
                <p className="mt-3">
                  Pour exercer ces droits, contactez-moi à : {" "}
                  <a href="mailto:emilien.nepveu@gmail.com" className="text-[#FFC93E] hover:underline">
                    emilien.nepveu@gmail.com
                  </a>
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  8. Conservation des données
                </h2>
                <p>
                  Les données collectées sont conservées pendant une durée raisonnable
                  nécessaire aux finalités pour lesquelles elles ont été collectées,
                  et conformément aux obligations légales.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  9. Modifications
                </h2>
                <p>
                  Cette politique de confidentialité peut être mise à jour à tout moment.
                  Les modifications seront publiées sur cette page avec une date de mise à jour.
                </p>
              </section>

              <p className="text-[#8F8A80] text-xs md:text-sm pt-4 border-t border-white/10">
                Dernière mise à jour : Décembre 2025
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
