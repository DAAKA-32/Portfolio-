"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Instagram, Linkedin, Youtube, Mail, MapPin } from "lucide-react";

// Icône Strava
const StravaIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
  </svg>
);

export default function KitPressePDF() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.print();
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 10mm;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
        body {
          background: white !important;
        }
      `}</style>

      <main className="min-h-screen bg-white text-gray-900 p-6 max-w-4xl mx-auto print:p-0 print:max-w-none">
        {/* En-tête avec photo */}
        <header className="flex items-center justify-between border-b-4 border-[#D4541E] pb-4 mb-4">
          <div className="flex items-center gap-6">
            <div className="relative w-24 h-24 rounded-xl overflow-hidden border-4 border-[#D4541E]/30 flex-shrink-0">
              <Image
                src="/images/profile.jpg"
                alt="Emilien Nepveu"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                EMILIEN <span className="text-[#D4541E]">NEPVEU</span>
              </h1>
              <p className="text-lg text-gray-600">Athlète Trail & Ultra-Trail</p>
              <p className="text-xl font-medium text-gray-800 italic mt-1">
                "Là où d'autres s'arrêtent, <span className="text-[#D4541E] font-bold">je continue</span>."
              </p>
            </div>
          </div>
          <div className="text-right text-sm text-gray-500">
            <p className="font-medium">Kit Presse 2025</p>
            <p>emilien-nepveu.fr</p>
          </div>
        </header>

        {/* Contenu principal en 2 colonnes */}
        <div className="grid grid-cols-3 gap-6">
          {/* Colonne gauche - 2/3 */}
          <div className="col-span-2 space-y-4">
            {/* Biographie */}
            <section>
              <h2 className="text-lg font-bold text-[#D4541E] mb-2 border-b border-gray-200 pb-1">
                Biographie
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                Passionné de trail et d'ultra-trail, forgé par les montagnes et la discipline.
                Basé à Saint-Étienne, je parcours les sentiers avec une philosophie simple :
                la discipline bat la motivation. Chaque sortie est une occasion d'apprendre,
                de progresser et de repousser mes limites.
              </p>
            </section>

            {/* Statistiques Strava */}
            <section>
              <h2 className="text-lg font-bold text-[#D4541E] mb-2 border-b border-gray-200 pb-1">
                Chiffres Clés (Strava)
              </h2>
              <div className="grid grid-cols-4 gap-2">
                <div className="bg-gray-50 p-2 rounded-lg text-center border border-gray-200">
                  <p className="text-xl font-bold text-[#D4541E]">1 304</p>
                  <p className="text-gray-600 text-[10px]">Km parcourus</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg text-center border border-gray-200">
                  <p className="text-xl font-bold text-[#D4541E]">32 231 m</p>
                  <p className="text-gray-600 text-[10px]">Dénivelé D+</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg text-center border border-gray-200">
                  <p className="text-xl font-bold text-[#D4541E]">95</p>
                  <p className="text-gray-600 text-[10px]">Courses</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg text-center border border-gray-200">
                  <p className="text-xl font-bold text-[#D4541E]">543 h</p>
                  <p className="text-gray-600 text-[10px]">Temps d'effort</p>
                </div>
              </div>
            </section>

            {/* Exploits majeurs */}
            <section>
              <h2 className="text-lg font-bold text-[#D4541E] mb-2 border-b border-gray-200 pb-1">
                Exploits Majeurs
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <p className="font-bold text-gray-900 text-sm">Le Puy-en-Velay → Firminy</p>
                  <p className="text-[#D4541E] text-xs font-medium">Ultra-Trail • 70 km • -11°C • 3500 m D+</p>
                  <p className="text-gray-600 text-xs mt-1">Mon premier ultra en autonomie, de nuit par grand froid.</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <p className="font-bold text-gray-900 text-sm">Dôme des Écrins</p>
                  <p className="text-[#D4541E] text-xs font-medium">Alpinisme • 4015 m • 2 jours</p>
                  <p className="text-gray-600 text-xs mt-1">Mon premier 4000, lever de soleil depuis le sommet.</p>
                </div>
              </div>
            </section>

            {/* Ce que j'apporte */}
            <section>
              <h2 className="text-lg font-bold text-[#D4541E] mb-2 border-b border-gray-200 pb-1">
                Ce que j'apporte aux partenaires
              </h2>
              <ul className="grid grid-cols-2 gap-1 text-sm">
                {[
                  "Contenu authentique (photos + vidéos)",
                  "Visibilité réseaux et en course",
                  "Retours produits détaillés",
                  "Présence lors d'événements",
                  "Mise en avant sur mon site",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-700">
                    <span className="w-1.5 h-1.5 bg-[#D4541E] rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Colonne droite - 1/3 */}
          <div className="space-y-4">
            {/* 2ème photo */}
            <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden border-2 border-[#D4541E]/30">
              <Image
                src="/images/glacier-portrait.jpg"
                alt="Emilien Nepveu en montagne"
                fill
                className="object-cover"
              />
            </div>

            {/* Contact */}
            <section className="bg-gray-50 p-3 rounded-lg border border-gray-200">
              <h2 className="text-base font-bold text-[#D4541E] mb-2">Contact</h2>
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin size={14} className="text-[#D4541E]" />
                  <span>Saint-Étienne, France</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Mail size={14} className="text-[#D4541E]" />
                  <span className="text-xs">emilien.nepveu@gmail.com</span>
                </div>
              </div>
            </section>

            {/* Valeurs */}
            <section>
              <h2 className="text-base font-bold text-[#D4541E] mb-2 border-b border-gray-200 pb-1">
                Mes Valeurs
              </h2>
              <div className="flex flex-wrap gap-1">
                {["Authenticité", "Progression", "Nature", "Résilience", "Partage"].map(
                  (value) => (
                    <span
                      key={value}
                      className="px-2 py-0.5 bg-[#D4541E]/10 text-[#D4541E] rounded-full text-xs font-medium"
                    >
                      {value}
                    </span>
                  )
                )}
              </div>
            </section>

            {/* Réseaux sociaux */}
            <section>
              <h2 className="text-base font-bold text-[#D4541E] mb-2 border-b border-gray-200 pb-1">
                Réseaux Sociaux
              </h2>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm">
                  <Instagram size={14} className="text-[#E4405F]" />
                  <span className="text-gray-700">@emilien_n_</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Linkedin size={14} className="text-[#0A66C2]" />
                  <span className="text-gray-700">Emilien Nepveu</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Youtube size={14} className="text-[#FF0000]" />
                  <span className="text-gray-700">@Power_Growth_7</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <StravaIcon size={14} />
                  <span className="text-gray-700">Emilien Nepveu</span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Footer CTA */}
        <footer className="mt-4 bg-[#D4541E] text-white p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold">Intéressé par une collaboration ?</h2>
              <p className="text-white/90 text-sm">
                Contactez-moi pour discuter de vos projets de partenariat.
              </p>
            </div>
            <div className="text-right">
              <p className="font-medium">emilien.nepveu@gmail.com</p>
              <div className="flex items-center justify-end gap-1 mt-1">
                <Instagram size={12} />
                <span className="text-white/90 text-xs">@emilien_n_</span>
              </div>
            </div>
          </div>
        </footer>

        {/* Bouton imprimer */}
        <div className="fixed bottom-8 right-8 print:hidden">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-[#D4541E] text-white font-semibold rounded-full shadow-lg hover:bg-[#B84315] transition-colors"
          >
            Imprimer / Sauvegarder en PDF
          </button>
        </div>
      </main>
    </>
  );
}
