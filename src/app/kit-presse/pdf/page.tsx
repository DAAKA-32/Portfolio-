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

/* ---------------- Données (source de vérité : dossier partenaire) --------------- */
const fiche = [
  { k: "Âge", v: "18 ans" },
  { k: "Taille", v: "1,75 m" },
  { k: "Poids", v: "60 kg" },
  { k: "Point fort", v: "Quadriceps" },
];

const disciplines = ["Trail", "Ultra-Trail", "Alpinisme", "Ski de randonnée", "Freeride"];

const audience = [
  { chiffre: "170 000", label: "j'aime cumulés", src: "TikTok @m1001__" },
  { chiffre: "1 M+", label: "vues générées", src: "TikTok @m1001__" },
  { chiffre: "↗", label: "en pleine expansion", src: "YouTube @E_milien" },
];

const mosaique = [
  { src: "/images/glacier-portrait.jpg", cls: "col-span-1 row-span-2", alt: "Sur le glacier" },
  { src: "/images/trail-70km.jpg", cls: "col-span-2 row-span-1", alt: "En course" },
  { src: "/images/dome-ecrins.jpg", cls: "col-span-1 row-span-1", alt: "Dôme des Écrins" },
  { src: "/images/disciplines/ski-rando/ski-rando-sommet-01.jpg", cls: "col-span-1 row-span-1", alt: "Ski de randonnée" },
  { src: "/images/mountain-selfie.jpg", cls: "col-span-1 row-span-1", alt: "En montagne" },
  { src: "/images/disciplines/randonnee/randonnee-alpes-03.jpg", cls: "col-span-2 row-span-1", alt: "Alpes" },
  { src: "/images/hero-ski.jpg", cls: "col-span-1 row-span-1", alt: "Hiver" },
  { src: "/images/disciplines/randonnee/randonnee-sommet-01.jpg", cls: "col-span-1 row-span-1", alt: "Sommet" },
  { src: "/images/hero-rando.jpg", cls: "col-span-1 row-span-1", alt: "Randonnée d'altitude" },
];

const palmares = [
  {
    an: "2024",
    cat: "Ultra-Trail — premier ultra",
    titre: "Le Puy-en-Velay → Firminy",
    stats: ["70 km", "3 500 m D+", "−11 °C"],
    desc: "Un premier ultra à travers les paysages volcaniques de Haute-Loire. Un défi mental autant que physique — celui qui a forgé ma détermination.",
  },
  {
    an: "2025",
    cat: "Alpinisme — haute montagne",
    titre: "Dôme des Écrins",
    stats: ["4 015 m", "2 jours", "Écrins"],
    desc: "À 4 015 m, la communion entre l'homme et la montagne. Une expédition en cordée qui demande préparation, humilité et détermination.",
  },
];

const objectifs = [
  { an: "2027", titre: "Ascension du Mont-Blanc", desc: "Le toit de l'Europe — 4 808 m, l'aboutissement de plusieurs années de préparation." },
  { an: "2027", titre: "Traversée de la France en courant", desc: "Relier la France à pied, d'un bout à l'autre. Un défi d'endurance absolu." },
];

const apports = [
  ["Visibilité", "Votre logo sur mon matériel, mes réseaux et ce dossier — en course comme à l'entraînement."],
  ["Contenu", "Photos et vidéos terrain en montagne et sur les trails, réutilisables pour votre communication."],
  ["Croissance", "Je progresse, vous gagnez en visibilité. Des objectifs ambitieux qui racontent une histoire."],
];

const concret = [
  "Contenu authentique en conditions réelles — photos & vidéos",
  "Visibilité régulière sur les réseaux et en course",
  "Retours produits détaillés pour améliorer vos gammes",
  "Présence lors d'événements avec votre matériel",
  "Mise en avant sur mon site et mes plateformes",
];

const formats = [
  ["Tests produits", ["Matériel testé en conditions réelles", "Contenu créé autour du produit", "Feedback technique détaillé"]],
  ["Ambassadeur", ["Port de vos équipements en course", "Logo visible entraînements & défis", "Représentation authentique"]],
  ["Média", ["Photos & vidéos terrain", "Droits d'usage pour votre communication", "Storytelling autour des défis"]],
] as const;

const valeurs = ["Authenticité", "Progression", "Respect de la nature", "Résilience", "Partage"];

/* ------------------------------ Composants ------------------------------ */
function Section({ n, titre, children }: { n: string; titre: string; children: React.ReactNode }) {
  return (
    <section className="mb-[14px]">
      <div className="flex items-baseline gap-2 mb-2 pb-1 border-b-2 border-[#FFC93E]">
        <span className="font-display text-[11px] text-[#FFC93E] leading-none">{n}</span>
        <h2 className="font-display text-[12.5px] tracking-[0.16em] uppercase text-[#17150F] leading-none">
          {titre}
        </h2>
      </div>
      {children}
    </section>
  );
}

function PageFooter({ n }: { n: number }) {
  return (
    <div className="flex items-center justify-between border-t border-[#E5E0D6] pt-2 mt-auto">
      <span className="font-display text-[8px] tracking-[0.18em] uppercase text-[#8F8A80]">
        Emilien Nepveu — Dossier partenaire 2026
      </span>
      <span className="font-display text-[8px] tracking-[0.18em] uppercase text-[#8F8A80]">
        {String(n).padStart(2, "0")} / 03
      </span>
    </div>
  );
}

export default function KitPressePDF() {
  useEffect(() => {
    const timer = setTimeout(() => window.print(), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <style jsx global>{`
        @media print {
          @page {
            size: A4;
            margin: 0;
          }
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .sheet {
            break-after: page;
            page-break-after: always;
          }
          .sheet:last-child {
            break-after: auto;
            page-break-after: auto;
          }
        }
        body {
          background: #e9e6e0 !important;
        }
        .sheet {
          width: 210mm;
          min-height: 297mm;
          background: #fff;
          margin: 0 auto 10mm;
          padding: 12mm 13mm 10mm;
          display: flex;
          flex-direction: column;
        }
        @media print {
          .sheet {
            margin: 0;
            box-shadow: none;
          }
        }
      `}</style>

      {/* ============================ PAGE 1 ============================ */}
      <main className="sheet text-[#17150F] shadow-lg">
        {/* Couverture */}
        <div className="relative h-[290px] rounded-lg overflow-hidden mb-4">
          <Image src="/images/hero-mountain.jpg" alt="Montagne" fill sizes="760px" className="object-cover" priority />
          {/* Voile global + dégradés : garantit la lisibilité sur la neige claire */}
          <div className="absolute inset-0 bg-[#17150F]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17150F] via-[#17150F]/35 to-[#17150F]/70" />
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <span className="font-display text-[9px] tracking-[0.26em] uppercase text-[#FFC93E]">
                Dossier partenaire — 2026
              </span>
              <span className="font-display text-[9px] tracking-[0.2em] uppercase text-white/85">
                Athlète Trail &amp; Ultra-Trail
              </span>
            </div>
            <div>
              <h1 className="font-display text-[58px] leading-[0.88] text-white">
                EMILIEN <span className="text-[#FFC93E]">NEPVEU</span>
              </h1>
              <p className="text-[13px] italic text-white mt-2">
                «&nbsp;Là où d&apos;autres s&apos;arrêtent, je continue.&nbsp;»
              </p>
              <p className="text-[10.5px] text-[#C7C0B2] mt-2 max-w-[80%] leading-relaxed">
                18 ans, forgé par les montagnes et la discipline. Je transforme chaque défi en contenu
                authentique pour les marques outdoor.
              </p>
            </div>
          </div>
        </div>

        {/* Bandeau contact */}
        <div className="grid grid-cols-4 gap-0 border border-[#E5E0D6] rounded-md overflow-hidden mb-4">
          {[
            [Mail, "Email", "emilien.nepveu@gmail.com"],
            [Globe, "Site", SITE],
            [MapPin, "Base", "Saint-Étienne, France"],
            [Clock, "Réponse", "Sous 24 h"],
          ].map(([Icon, k, v], i) => {
            const I = Icon as typeof Mail;
            return (
              <div key={k as string} className={`px-3 py-2 ${i < 3 ? "border-r border-[#E5E0D6]" : ""}`}>
                <p className="font-display text-[8px] tracking-[0.16em] uppercase text-[#8F8A80] flex items-center gap-1">
                  <I size={9} className="text-[#FFC93E]" /> {k as string}
                </p>
                <p className="text-[10px] mt-0.5 break-words leading-tight">{v as string}</p>
              </div>
            );
          })}
        </div>

        {/* L'audience en premier : c'est la question n°1 d'une marque */}
        <Section n="01" titre="L'audience en un coup d'œil">
          <div className="grid grid-cols-3 gap-2.5">
            {audience.map((a, i) => (
              <div key={i} className="bg-[#17150F] rounded-md px-3.5 py-3">
                <p className="font-display text-[32px] leading-none text-[#FFC93E]">{a.chiffre}</p>
                <p className="text-[10.5px] text-white mt-1.5">{a.label}</p>
                <p className="font-display text-[8px] tracking-[0.14em] uppercase text-[#8F8A80] mt-0.5">
                  {a.src}
                </p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-[#4F4A42] mt-2">
            Une audience réelle et active qui suit chaque défi — un terrain idéal pour donner de la
            visibilité à votre marque, et une communauté avec laquelle nous pouvons construire ensemble.
          </p>
        </Section>

        {/* Profil */}
        <Section n="02" titre="Le profil">
          <div className="grid grid-cols-4 gap-2 mb-2.5">
            {fiche.map((f) => (
              <div key={f.k} className="border border-[#E5E0D6] rounded-md px-3 py-2">
                <p className="font-display text-[8px] tracking-[0.16em] uppercase text-[#8F8A80]">{f.k}</p>
                <p className="font-display text-[19px] leading-tight">{f.v}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
            {disciplines.map((d, i) => (
              <span
                key={d}
                className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                  i < 3 ? "bg-[#FFC93E] text-[#17150F]" : "bg-[#F2EFE8] text-[#4F4A42]"
                }`}
              >
                {d}
              </span>
            ))}
            <span className="text-[10px] text-[#8F8A80]">· Alpes &amp; Massif Central</span>
          </div>

          <p className="text-[11px] leading-relaxed text-[#3A352E]">
            J&apos;ai grandi loin de tout. Loin des villes, loin du bruit, loin de la facilité. Là-bas, on
            apprend vite une chose : pour aller quelque part, on y va par ses propres moyens. Les miens,
            c&apos;étaient mes jambes. La course n&apos;a jamais été un choix, mais une nécessité — et cette
            nécessité est devenue ma force. Aujourd&apos;hui, je transforme chaque défi en contenu
            authentique pour les marques outdoor.
          </p>
          <p className="font-display text-[13px] text-[#2E5555] mt-2">
            « La discipline bat la motivation. »
          </p>
        </Section>

        {/* Différenciation : la question implicite « pourquoi lui ? » */}
        <Section n="03" titre="Pourquoi moi">
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            {[
              ["Jeune, déjà aguerri", "18 ans et déjà rompu aux conditions extrêmes : −11 °C sur mon premier ultra, 4 015 m en cordée."],
              ["Une audience déjà là", "170 000 j'aime et plus d'un million de vues : la visibilité existe avant même le partenariat."],
              ["Place de fondateur", "Aucun partenaire titre à ce jour. La première marque construit toute l'histoire avec moi."],
            ].map(([t, d]) => (
              <div key={t} className="border-l-2 border-[#FFC93E] pl-2.5">
                <p className="font-display text-[13px] leading-tight">{t}</p>
                <p className="text-[10px] text-[#4F4A42] mt-1 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              ["1 304 km", "Distance cumulée"],
              ["32 231 m", "Dénivelé positif"],
              ["95", "Sorties enregistrées"],
              ["543 h", "Temps d'effort"],
            ].map(([v, k]) => (
              <div key={k} className="bg-[#F7F5F0] border border-[#E5E0D6] rounded-md py-2 text-center">
                <p className="font-display text-[19px] leading-none">{v}</p>
                <p className="text-[9px] text-[#8F8A80] mt-1">{k}</p>
              </div>
            ))}
          </div>
          <p className="font-display text-[8px] tracking-[0.14em] uppercase text-[#8F8A80] mt-1.5">
            Cumul enregistré sur Strava
          </p>
        </Section>

        <PageFooter n={1} />
      </main>

      {/* ============================ PAGE 2 ============================ */}
      <main className="sheet text-[#17150F] shadow-lg">
        <Section n="04" titre="Ce que je produis">
          <p className="text-[10.5px] text-[#4F4A42] mb-2.5">
            Photos et vidéos tournées en conditions réelles — en course, en cordée, à la peau de phoque.
            C&apos;est ce matériau que vous récupérez, réutilisable pour votre communication.
          </p>
          <div className="grid grid-cols-4 grid-flow-row-dense auto-rows-[150px] gap-1.5">
            {mosaique.map((m) => (
              <div key={m.src} className={`relative ${m.cls} rounded-md overflow-hidden`}>
                <Image src={m.src} alt={m.alt} fill sizes="260px" className="object-cover" />
              </div>
            ))}
          </div>
        </Section>

        <Section n="05" titre="Palmarès &amp; expériences">
          <div className="space-y-2">
            {palmares.map((p) => (
              <div key={p.titre} className="flex gap-3 border border-[#E5E0D6] rounded-md p-2.5">
                <div className="font-display text-[17px] text-[#2E5555] w-[40px] flex-shrink-0">{p.an}</div>
                <div className="flex-1">
                  <p className="font-display text-[8.5px] tracking-[0.16em] uppercase text-[#FFC93E]">{p.cat}</p>
                  <p className="font-display text-[16px] leading-tight">{p.titre}</p>
                  <p className="text-[10px] text-[#4F4A42] mt-0.5 leading-relaxed">{p.desc}</p>
                </div>
                <div className="flex flex-col justify-center gap-0.5 flex-shrink-0 pl-2">
                  {p.stats.map((s) => (
                    <span key={s} className="font-display text-[12.5px] text-right leading-tight">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section n="06" titre="Prochains défis">
          <div className="grid grid-cols-2 gap-2">
            {objectifs.map((o) => (
              <div key={o.titre} className="border border-[#E5E0D6] rounded-md p-2.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[17px] text-[#2E5555]">{o.an}</span>
                  <span className="px-1.5 py-0.5 border border-[#FFC93E] text-[#8a6a12] rounded text-[8px] font-display tracking-[0.12em] uppercase">
                    En préparation
                  </span>
                </div>
                <p className="font-display text-[15px] leading-tight mt-1">{o.titre}</p>
                <p className="text-[10px] text-[#4F4A42] mt-0.5 leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-[#4F4A42] mt-2">
            Ces objectifs structurent les prochaines saisons : chacun est une histoire à raconter, du
            départ à l&apos;arrivée, avec les marques qui m&apos;accompagnent.
          </p>
        </Section>

        <PageFooter n={2} />
      </main>

      {/* ============================ PAGE 3 ============================ */}
      <main className="sheet text-[#17150F] shadow-lg">
        <Section n="07" titre="Ce que j'apporte">
          <p className="text-[10.5px] text-[#4F4A42] mb-2.5">
            Les marques outdoor cherchent plus que de la visibilité : un athlète capable de créer du contenu
            concret, de tester le matériel en conditions réelles et de raconter une histoire authentique.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {apports.map(([t, d], i) => (
              <div key={t} className="border-t-2 border-[#FFC93E] bg-[#F7F5F0] p-2.5">
                <p className="font-display text-[15px] text-[#FFC93E] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="font-display text-[14px] mt-1">{t}</p>
                <p className="text-[10px] text-[#4F4A42] mt-1 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2.5">
            {concret.map((x) => (
              <li key={x} className="flex items-start gap-2 text-[10px] text-[#3A352E]">
                <span className="w-3 h-[2px] bg-[#FFC93E] mt-[6px] flex-shrink-0" />
                {x}
              </li>
            ))}
          </ul>
        </Section>

        <Section n="08" titre="Formats de collaboration">
          <div className="grid grid-cols-3 gap-2">
            {formats.map(([titre, items]) => (
              <div key={titre} className="border border-[#E5E0D6] rounded-md p-2.5">
                <p className="font-display text-[14px] text-[#2E5555] mb-1.5">{titre}</p>
                <ul className="space-y-1">
                  {items.map((it) => (
                    <li key={it} className="flex items-start gap-1.5 text-[10px] text-[#4F4A42] leading-relaxed">
                      <span className="text-[#FFC93E]">›</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-[9.5px] text-[#8F8A80] mt-1.5">
            Toutes mes collaborations sont flexibles, transparentes et adaptées à vos besoins.
          </p>
        </Section>

        <Section n="09" titre="Mes valeurs &amp; mes plateformes">
          <div className="grid grid-cols-2 gap-5">
            <div className="flex flex-wrap gap-1.5 content-start">
              {valeurs.map((v, i) => (
                <span
                  key={v}
                  className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                    i === 0 ? "bg-[#FFC93E] text-[#17150F]" : "bg-[#F2EFE8] text-[#4F4A42]"
                  }`}
                >
                  {v}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              <span className="flex items-center gap-1.5 text-[10px]"><TikTokIcon size={11} /> @m1001__</span>
              <span className="flex items-center gap-1.5 text-[10px]"><Youtube size={11} className="text-[#FF0000]" /> @E_milien</span>
              <span className="flex items-center gap-1.5 text-[10px]"><Instagram size={11} className="text-[#E4405F]" /> @emilien_n_</span>
              <span className="flex items-center gap-1.5 text-[10px]"><StravaIcon size={11} /> E. Nepveu</span>
              <span className="flex items-center gap-1.5 text-[10px]"><Linkedin size={11} className="text-[#0A66C2]" /> E. Nepveu</span>
            </div>
          </div>
        </Section>

        {/* Bande visuelle de clôture */}
        <div className="grid grid-cols-3 gap-1.5 mt-1 mb-2.5">
          {[
            "/images/disciplines/randonnee/randonnee-sommet-01.jpg",
            "/images/mont-blanc.jpg",
            "/images/disciplines/ski-rando/ski-rando-poudreuse-03.jpg",
          ].map((src) => (
            <div key={src} className="relative h-[132px] rounded-md overflow-hidden">
              <Image src={src} alt="Terrain" fill sizes="260px" className="object-cover" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="relative rounded-lg overflow-hidden">
          <div className="bg-[#17150F] p-5">
            <p className="font-display text-[9px] tracking-[0.22em] uppercase text-[#FFC93E]">On discute ?</p>
            <h2 className="font-display text-[26px] leading-tight text-white mt-1">
              Construisons quelque chose ensemble
            </h2>
            <p className="text-[10.5px] text-[#C7C0B2] mt-2 max-w-[78%] leading-relaxed">
              Si nos valeurs se rencontrent, je serais ravi de bâtir une collaboration utile, durable et
              bénéfique pour votre marque. Ensemble, transformons chaque défi en inspiration.
            </p>
            <div className="grid grid-cols-4 gap-3 mt-3.5 pt-3 border-t border-white/15">
              {[
                ["Email", "emilien.nepveu@gmail.com"],
                ["Site", SITE],
                ["Base", "Saint-Étienne"],
                ["Réponse", "Sous 24 h"],
              ].map(([k, v]) => (
                <div key={k}>
                  <p className="font-display text-[8px] tracking-[0.16em] uppercase text-[#FFC93E]">{k}</p>
                  <p className="text-[10px] text-white mt-0.5 break-words leading-tight">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <PageFooter n={3} />
      </main>

      {/* Bouton imprimer */}
      <div className="fixed bottom-8 right-8 print:hidden">
        <button
          onClick={() => window.print()}
          className="px-6 py-3 bg-[#FFC93E] text-[#17150F] font-semibold rounded-full shadow-lg hover:bg-[#FFD666] transition-colors"
        >
          Imprimer / Enregistrer en PDF
        </button>
      </div>
    </>
  );
}
