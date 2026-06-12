import { Clock, MapPin, Book, Users, FileCheck, Phone, Mail } from "lucide-react";

const LIBRARY_IMG = "https://images.unsplash.com/photo-1728954884318-05de3503ba81?w=1600&h=700&fit=crop&auto=format";
const READING_IMG = "https://images.unsplash.com/photo-1741699428220-65f37f3fbbcb?w=800&h=600&fit=crop&auto=format";

const hours = [
  { day: "Lundi – Vendredi", time: "8h00 – 18h00", open: true },
  { day: "Samedi", time: "9h00 – 13h00", open: true },
  { day: "Dimanche", time: "Fermé", open: false },
];

const rules = [
  "Le silence est de rigueur dans la salle de lecture",
  "Les ouvrages doivent être manipulés avec soin",
  "L'emprunt est limité à 3 ouvrages pour une durée de 15 jours",
  "La consultation sur place est libre et gratuite",
  "Les téléphones doivent être en mode silencieux",
  "Les boissons et la nourriture sont interdites en salle",
];

const stats = [
  { number: "5 000+", label: "Ouvrages spécialisés", index: "01" },
  { number: "200+", label: "Revues juridiques", index: "02" },
  { number: "1 000+", label: "Usagers actifs", index: "03" },
];

export default function About() {
  return (
    <div style={{ fontFamily: "'Source Serif 4', Georgia, serif" }} className="bg-background text-foreground">

      {/* ── Page Hero ──────────────────────────────────────────── */}
      <section className="relative h-72 lg:h-80 overflow-hidden bg-[#1B2A4A] flex items-end">
        <img
          src={LIBRARY_IMG}
          alt="Plafond d'une bibliothèque couverte de livres"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1829] via-[#1B2A4A]/50 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-12 w-full">
          <p className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            À propos
          </p>
          <h1 className="text-white text-4xl lg:text-5xl font-semibold leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            La Bibliothèque <em className="italic font-normal text-[#D4A84B]">SOMA</em>
          </h1>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────────────────── */}
      <section className="bg-[#1B2A4A] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-3 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.index} className="py-8 px-8 first:pl-0">
                <p className="text-[#B8882E] text-xs mb-2 tracking-widest"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>{s.index}</p>
                <p className="text-3xl lg:text-4xl font-semibold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}>{s.number}</p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission ────────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-4"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Notre mission
              </p>
              <h2 className="text-4xl font-semibold mb-8 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Soutenir l'excellence académique et la recherche juridique
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed">
                <p>
                  La bibliothèque SOMA de l'Institut Supérieur de Droit International et des
                  Droits de l'Homme (ISDIH) est un centre de documentation spécialisé qui met
                  à disposition de la communauté universitaire une collection riche en droit
                  international et droits de l'homme.
                </p>
                <p>
                  Notre mission est de favoriser l'accès à l'information juridique et de
                  soutenir les activités d'enseignement et de recherche de l'Institut. Nous
                  accompagnons nos usagers dans toutes leurs démarches documentaires.
                </p>
                <p>
                  La bibliothèque est ouverte aux étudiants, enseignants et chercheurs de
                  l'ISDIH ainsi qu'aux chercheurs externes sur présentation d'une autorisation.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#1B2A4A] aspect-[4/3] overflow-hidden">
                <img
                  src={READING_IMG}
                  alt="Étudiant qui étudie en bibliothèque entouré de livres"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-28 h-28 border-2 border-[#B8882E] pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Horaires + Localisation ────────────────────────────── */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="border-b border-border pb-6 mb-12">
            <p className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Informations pratiques
            </p>
            <h2 className="text-4xl font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Horaires & Localisation
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Hours */}
            <div className="bg-card border border-border p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 border border-[#B8882E] flex items-center justify-center">
                  <Clock className="size-3.5 text-[#B8882E]" />
                </div>
                <h3 className="font-semibold text-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Horaires d'ouverture
                </h3>
              </div>
              <div className="divide-y divide-border">
                {hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between py-4">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className={`font-semibold text-sm ${h.open ? "text-foreground" : "text-muted-foreground italic"}`}
                      style={{ fontFamily: h.open ? "'JetBrains Mono', monospace" : undefined }}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-l-2 border-[#B8882E] pl-4">
                <p className="text-sm text-muted-foreground">
                  Les horaires peuvent être modifiés pendant les périodes d'examens et les vacances universitaires.
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="bg-card border border-border p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 border border-[#B8882E] flex items-center justify-center">
                  <MapPin className="size-3.5 text-[#B8882E]" />
                </div>
                <h3 className="font-semibold text-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Localisation & Contact
                </h3>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>Adresse</p>
                  <p className="text-foreground leading-relaxed">
                    Institut Supérieur de Droit International<br />
                    et des Droits de l'Homme (ISDIH)<br />
                    Abidjan, Côte d'Ivoire
                  </p>
                </div>
                <div className="divide-y divide-border">
                  <div className="flex items-center gap-3 py-3">
                    <Phone className="size-3.5 text-[#B8882E] shrink-0" />
                    <span className="text-sm">+225 XX XX XX XX XX</span>
                  </div>
                  <div className="flex items-center gap-3 py-3">
                    <Mail className="size-3.5 text-[#B8882E] shrink-0" />
                    <span className="text-sm">bibliotheque@isdih.org</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Règlement ──────────────────────────────────────────── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="border-b border-border pb-6 mb-12">
            <p className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Usage
            </p>
            <h2 className="text-4xl font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Règlement intérieur
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {rules.map((rule, i) => (
              <div key={i} className="bg-background p-8 flex items-start gap-6">
                <span className="text-[#B8882E] text-sm font-semibold shrink-0 mt-0.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-foreground leading-relaxed">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
