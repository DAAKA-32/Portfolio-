"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Instagram, Linkedin, Youtube, Mail, MapPin, Clock, Globe } from "lucide-react";

const StravaIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
  </svg>
);

const TikTokIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V9.42a8.16 8.16 0 0 0 5 1.7l-.07-3.43Z" />
  </svg>
);

const SITE = "portfolio4sponsors.vercel.app";

/* ---------- Données (source de vérité : dossier partenaire) ---------- */
const fiche = [
  { k: "Âge", v: "18 ans" },
  { k: "Taille", v: "1,75 m" },
  { k: "Poids", v: "60 kg" },
  { k: "Point fort", v: "Quadriceps" },
];

const disciplines = ["Trail", "Ultra-Trail", "Alpinisme", "Ski de randonnée", "Freeride"];

const palmares = [
  {
    an: "2024",
    titre: "Le Puy-en-Velay → Firminy",
    cat: "Ultra-Trail — premier ultra",
    stats: ["70 km", "3 500 m D+", "−11 °C"],
    desc: "Un premier ultra à travers les paysages volcaniques de Haute-Loire. Un défi mental autant que physique.",
  },
  {
    an: "2025",
    titre: "Dôme des Écrins",
    cat: "Alpinisme — haute montagne",
    stats: ["4 015 m", "2 jours", "Écrins"],
    desc: "Course glaciaire en cordée. Préparation, lecture des conditions et humilité face à la montagne.",
  },
];

const objectifs = [
  {
    an: "2027",
    titre: "Ascension du Mont-Blanc",
    desc: "Le toit de l'Europe — 4 808 m, l'aboutissement de plusieurs années de préparation.",
  },
  {
    an: "2027",
    titre: "Traversée de la France en courant",
    desc: "Relier la France à pied, d'un bout à l'autre. Un défi d'endurance absolu.",
  },
];

const volume = [
  { v: "1 304 km", k: "Distance cumulée" },
  { v: "32 231 m", k: "Dénivelé positif" },
  { v: "95", k: "Sorties enregistrées" },
  { v: "543 h", k: "Temps d'effort" },
];

const audience = [
  { res: "TikTok", handle: "@m1001__", chiffre: "170 000", label: "j'aime cumulés" },
  { res: "TikTok", handle: "@m1001__", chiffre: "1 M+", label: "vues générées" },
  { res: "YouTube", handle: "@E_milien", chiffre: "↗", label: "en pleine expansion" },
];

const apports = [
  ["Visibilité", "Votre logo sur mon matériel, mes réseaux et ce dossier — en course comme à l'entraînement."],
  ["Contenu", "Photos et vidéos terrain en montagne et sur les trails, réutilisables pour votre communication."],
  ["Croissance", "Je progresse, vous gagnez en visibilité. Des objectifs ambitieux qui racontent une histoire."],
];

const formats = [
  ["Tests produits", ["Matériel testé en conditions réelles", "Contenu créé autour du produit", "Feedback technique détaillé"]],
  ["Ambassadeur", ["Port de vos équipements en course", "Logo visible entraînements & défis", "Représentation authentique"]],
  ["Média", ["Photos & vidéos terrain", "Droits d'usage pour votre communication", "Storytelling autour des défis"]],
] as const;

const valeurs = ["Authenticité", "Progression", "Respect de la nature", "Résilience", "Partage"];

/* ---------- Petits composants ---------- */
function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-[13px] tracking-[0.14em] uppercase text-[#17150F] mb-2 pb-1 border-b-2 border-[#FFC93E]">
      {children}
    </h2>
  );
}

export default function KitPressePDF() {
  useEffect(() => {
    const timer = setTimeout(() => window.print(), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 11mm;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .page-break {
            break-before: page;
            page-break-before: always;
          }
        }
        body {
          background: white !important;
        }
      `}</style>

      <main className="bg-white text-[#17150F] p-6 max-w-[860px] mx-auto print:p-0 print:max-w-none">
        {/* ================= EN-TÊTE ================= */}
        <header className="flex items-stretch justify-between gap-5 border-b-4 border-[#FFC93E] pb-4 mb-4">
          <div className="flex items-center gap-5">
            <div className="relative w-[104px] h-[104px] rounded-lg overflow-hidden border-2 border-[#FFC93E] flex-shrink-0">
              <Image src="/images/profile.jpg" alt="Émilien Nepveu" fill className="object-cover" />
            </div>
            <div>
              <p className="font-display text-[10px] tracking-[0.24em] uppercase text-[#8F8A80]">
                Athlète Trail &amp; Ultra-Trail
              </p>
              <h1 className="font-display text-[40px] leading-[0.92] mt-1">
                EMILIEN <span className="text-[#FFC93E]">NEPVEU</span>
              </h1>
              <p className="text-[13px] italic text-[#4F4A42] mt-1.5">
                «&nbsp;Là où d&apos;autres s&apos;arrêtent, je continue.&nbsp;»
              </p>
            </div>
          </div>

          <div className="text-right text-[10.5px] text-[#4F4A42] flex flex-col justify-between py-0.5">
            <p className="font-display tracking-[0.14em] uppercase text-[#8F8A80]">
              Dossier athlète — 2026
            </p>
            <div className="space-y-0.5">
              <p className="flex items-center justify-end gap-1.5">
                <Mail size={11} className="text-[#FFC93E]" /> emilien.nepveu@gmail.com
              </p>
              <p className="flex items-center justify-end gap-1.5">
                <Globe size={11} className="text-[#FFC93E]" /> {SITE}
              </p>
              <p className="flex items-center justify-end gap-1.5">
                <MapPin size={11} className="text-[#FFC93E]" /> Saint-Étienne, France
              </p>
              <p className="flex items-center justify-end gap-1.5">
                <Clock size={11} className="text-[#FFC93E]" /> Réponse sous 24 h
              </p>
            </div>
          </div>
        </header>

        {/* ================= FICHE + DISCIPLINES ================= */}
        <section className="grid grid-cols-4 gap-2 mb-4">
          {fiche.map((f) => (
            <div key={f.k} className="border border-[#E5E0D6] rounded-md px-3 py-2">
              <p className="font-display text-[9px] tracking-[0.16em] uppercase text-[#8F8A80]">{f.k}</p>
              <p className="font-display text-[19px] leading-tight">{f.v}</p>
            </div>
          ))}
        </section>

        <section className="mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[9px] tracking-[0.16em] uppercase text-[#8F8A80] mr-1">
              Disciplines
            </span>
            {disciplines.map((d, i) => (
              <span
                key={d}
                className={`px-2 py-0.5 rounded text-[10.5px] font-medium ${
                  i < 3 ? "bg-[#FFC93E] text-[#17150F]" : "bg-[#F2EFE8] text-[#4F4A42]"
                }`}
              >
                {d}
              </span>
            ))}
            <span className="text-[10.5px] text-[#8F8A80] ml-1">
              · Terrain de jeu : Alpes &amp; Massif Central
            </span>
          </div>
        </section>

        {/* ================= PROFIL ================= */}
        <section className="mb-4">
          <H2>Profil</H2>
          <p className="text-[11.5px] leading-relaxed text-[#3A352E]">
            J&apos;ai grandi loin de tout. Loin des villes, loin du bruit, loin de la facilité. Là-bas, on
            apprend vite une chose : pour aller quelque part, on y va par ses propres moyens. Les miens,
            c&apos;étaient mes jambes. La course n&apos;a jamais été un choix, mais une nécessité — et cette
            nécessité est devenue ma force. Aujourd&apos;hui, je transforme chaque défi en contenu
            authentique pour les marques outdoor. <span className="font-semibold">La discipline bat la motivation.</span>
          </p>
        </section>

        {/* ================= PALMARÈS ================= */}
        <section className="mb-4">
          <H2>Palmarès &amp; expériences</H2>
          <div className="space-y-2">
            {palmares.map((p) => (
              <div key={p.titre} className="flex gap-3 border border-[#E5E0D6] rounded-md p-2.5">
                <div className="font-display text-[17px] text-[#2E5555] w-[42px] flex-shrink-0">{p.an}</div>
                <div className="flex-1">
                  <p className="font-display text-[9px] tracking-[0.16em] uppercase text-[#FFC93E]">{p.cat}</p>
                  <p className="font-display text-[16px] leading-tight">{p.titre}</p>
                  <p className="text-[10.5px] text-[#4F4A42] mt-0.5">{p.desc}</p>
                </div>
                <div className="flex flex-col justify-center gap-0.5 flex-shrink-0">
                  {p.stats.map((s) => (
                    <span
                      key={s}
                      className="font-display text-[12px] text-right leading-tight text-[#17150F]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= OBJECTIFS ================= */}
        <section className="mb-4">
          <H2>Objectifs</H2>
          <div className="grid grid-cols-2 gap-2">
            {objectifs.map((o) => (
              <div key={o.titre} className="border border-[#E5E0D6] rounded-md p-2.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[17px] text-[#2E5555]">{o.an}</span>
                  <span className="px-1.5 py-0.5 border border-[#FFC93E] text-[#8a6a12] rounded text-[8.5px] font-display tracking-[0.12em] uppercase">
                    En préparation
                  </span>
                </div>
                <p className="font-display text-[15px] leading-tight mt-1">{o.titre}</p>
                <p className="text-[10.5px] text-[#4F4A42] mt-0.5">{o.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= VOLUME ================= */}
        <section>
          <H2>Volume d&apos;entraînement (cumul Strava)</H2>
          <div className="grid grid-cols-4 gap-2">
            {volume.map((s) => (
              <div key={s.k} className="bg-[#F7F5F0] border border-[#E5E0D6] rounded-md py-2 text-center">
                <p className="font-display text-[20px] leading-none text-[#17150F]">{s.v}</p>
                <p className="text-[9.5px] text-[#8F8A80] mt-1">{s.k}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= AUDIENCE ================= */}
        <section className="mt-4">
          <H2>Audience &amp; communauté</H2>
          <p className="text-[11px] text-[#4F4A42] mb-2">
            Au-delà des exploits, une audience réelle et active qui suit chaque défi — un terrain idéal
            pour donner de la visibilité à votre marque.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {audience.map((a, i) => (
              <div key={i} className="border-t-2 border-[#FFC93E] bg-[#F7F5F0] px-3 py-2.5">
                <p className="font-display text-[9px] tracking-[0.16em] uppercase text-[#8F8A80]">
                  {a.res}
                </p>
                <p className="font-display text-[26px] leading-none mt-1">{a.chiffre}</p>
                <p className="text-[10px] text-[#4F4A42] mt-0.5">
                  {a.label} <span className="text-[#8F8A80]">· {a.handle}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ======================= PAGE 2 ======================= */}
        <div className="page-break pt-6 print:pt-0">
          {/* CE QUE J'APPORTE */}
          <section className="mb-4">
            <H2>Ce que j&apos;apporte</H2>
            <div className="grid grid-cols-3 gap-2">
              {apports.map(([t, d], i) => (
                <div key={t} className="border border-[#E5E0D6] rounded-md p-2.5">
                  <p className="font-display text-[15px] text-[#FFC93E] leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-display text-[14px] mt-1">{t}</p>
                  <p className="text-[10.5px] text-[#4F4A42] mt-1 leading-relaxed">{d}</p>
                </div>
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2.5">
              {[
                "Contenu authentique en conditions réelles — photos & vidéos",
                "Visibilité régulière sur les réseaux et en course",
                "Retours produits détaillés pour améliorer vos gammes",
                "Présence lors d'événements avec votre matériel",
                "Mise en avant sur mon site et mes plateformes",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2 text-[10.5px] text-[#3A352E]">
                  <span className="w-3 h-[2px] bg-[#FFC93E] mt-[7px] flex-shrink-0" />
                  {x}
                </li>
              ))}
            </ul>
          </section>

          {/* FORMATS */}
          <section className="mb-4">
            <H2>Formats de collaboration</H2>
            <div className="grid grid-cols-3 gap-2">
              {formats.map(([titre, items]) => (
                <div key={titre} className="border border-[#E5E0D6] rounded-md p-2.5">
                  <p className="font-display text-[14px] text-[#2E5555] mb-1.5">{titre}</p>
                  <ul className="space-y-1">
                    {items.map((it) => (
                      <li key={it} className="flex items-start gap-1.5 text-[10.5px] text-[#4F4A42]">
                        <span className="text-[#FFC93E]">›</span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-[#8F8A80] mt-1.5">
              Toutes mes collaborations sont flexibles, transparentes et adaptées à vos besoins.
            </p>
          </section>

          {/* VALEURS + RÉSEAUX */}
          <section className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <H2>Mes valeurs</H2>
              <div className="flex flex-wrap gap-1.5">
                {valeurs.map((v, i) => (
                  <span
                    key={v}
                    className={`px-2 py-0.5 rounded text-[10.5px] font-medium ${
                      i === 0 ? "bg-[#FFC93E] text-[#17150F]" : "bg-[#F2EFE8] text-[#4F4A42]"
                    }`}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <H2>Retrouvez-moi</H2>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                <span className="flex items-center gap-1.5 text-[10.5px] text-[#3A352E]">
                  <TikTokIcon size={12} /> @m1001__
                </span>
                <span className="flex items-center gap-1.5 text-[10.5px] text-[#3A352E]">
                  <Youtube size={12} className="text-[#FF0000]" /> @E_milien
                </span>
                <span className="flex items-center gap-1.5 text-[10.5px] text-[#3A352E]">
                  <Instagram size={12} className="text-[#E4405F]" /> @emilien_n_
                </span>
                <span className="flex items-center gap-1.5 text-[10.5px] text-[#3A352E]">
                  <StravaIcon size={12} /> E. Nepveu
                </span>
                <span className="flex items-center gap-1.5 text-[10.5px] text-[#3A352E]">
                  <Linkedin size={12} className="text-[#0A66C2]" /> E. Nepveu
                </span>
                <span className="flex items-center gap-1.5 text-[10.5px] text-[#3A352E]">
                  <Globe size={12} className="text-[#FFC93E]" /> {SITE}
                </span>
              </div>
            </div>
          </section>

          {/* CTA */}
          <footer className="bg-[#17150F] text-white rounded-lg p-4">
            <p className="font-display text-[9px] tracking-[0.2em] uppercase text-[#FFC93E]">
              On discute ?
            </p>
            <h2 className="font-display text-[22px] leading-tight mt-1">
              Construisons quelque chose ensemble
            </h2>
            <p className="text-[10.5px] text-[#C7C0B2] mt-1.5 max-w-[70%]">
              Si nos valeurs se rencontrent, je serais ravi de bâtir une collaboration utile, durable et
              bénéfique pour votre marque. Ensemble, transformons chaque défi en inspiration.
            </p>
            <div className="grid grid-cols-4 gap-3 mt-3 pt-3 border-t border-white/15">
              {[
                ["Email", "emilien.nepveu@gmail.com"],
                ["Site", SITE],
                ["Base", "Saint-Étienne, France"],
                ["Réponse", "Sous 24 h"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-display text-[8.5px] tracking-[0.16em] uppercase text-[#FFC93E]">{k}</p>
                  <p className="text-[10.5px] text-white mt-0.5 break-words">{v}</p>
                </div>
              ))}
            </div>
          </footer>

          <p className="text-center font-display text-[8.5px] tracking-[0.2em] uppercase text-[#8F8A80] mt-3">
            Emilien Nepveu — Dossier de partenariat 2026
          </p>
        </div>

        {/* Bouton imprimer (masqué à l'impression) */}
        <div className="fixed bottom-8 right-8 print:hidden">
          <button
            onClick={() => window.print()}
            className="px-6 py-3 bg-[#FFC93E] text-[#17150F] font-semibold rounded-full shadow-lg hover:bg-[#FFD666] transition-colors"
          >
            Imprimer / Enregistrer en PDF
          </button>
        </div>
      </main>
    </>
  );
}
