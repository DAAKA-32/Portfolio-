"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { easing } from "@/lib/animations";

export default function MentionsLegalesPage() {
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
              Mentions <span className="text-[#FFC93E]">légales</span>
            </h1>

            <div className="space-y-8 text-[#B7B0A3] text-sm md:text-base leading-relaxed">
              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  1. Éditeur du site
                </h2>
                <p>
                  Ce site est édité par <span className="text-white">Emilien Nepveu</span>,
                  athlète Trail & Ultra-Trail.
                </p>
                <p className="mt-2">
                  Email : <a href="mailto:emilien.nepveu@gmail.com" className="text-[#FFC93E] hover:underline">emilien.nepveu@gmail.com</a>
                </p>
                <p className="mt-2">
                  Localisation : Saint-Étienne, France
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  2. Hébergement
                </h2>
                <p>
                  Ce site est hébergé par Vercel Inc.<br />
                  440 N Barranca Ave #4133<br />
                  Covina, CA 91723<br />
                  États-Unis
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  3. Propriété intellectuelle
                </h2>
                <p>
                  L&apos;ensemble du contenu de ce site (textes, images, vidéos, logos, graphismes)
                  est la propriété exclusive d&apos;Emilien Nepveu, sauf mention contraire.
                  Toute reproduction, distribution, modification ou utilisation de ces éléments
                  sans autorisation préalable est strictement interdite.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  4. Crédits photographiques
                </h2>
                <p>
                  Les photographies présentes sur ce site sont la propriété d&apos;Emilien Nepveu
                  ou utilisées avec l&apos;autorisation de leurs auteurs respectifs.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  5. Limitation de responsabilité
                </h2>
                <p>
                  Les informations contenues sur ce site sont fournies à titre indicatif.
                  Emilien Nepveu ne saurait être tenu responsable des erreurs, omissions ou
                  résultats qui pourraient être obtenus par un mauvais usage de ces informations.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  6. Liens hypertextes
                </h2>
                <p>
                  Ce site peut contenir des liens vers d&apos;autres sites. Emilien Nepveu n&apos;exerce
                  aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
                </p>
              </section>

              <section>
                <h2 className="text-white font-semibold text-lg md:text-xl mb-3">
                  7. Droit applicable
                </h2>
                <p>
                  Les présentes mentions légales sont régies par le droit français.
                  En cas de litige, les tribunaux français seront seuls compétents.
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
