import { Link } from "react-router";
import { Search, BookOpen, FileText, Users, Calendar, ArrowRight, Mail, ChevronRight } from "lucide-react";

const HERO_IMAGE = "https://images.unsplash.com/photo-1638358001406-a95020437d1f?w=1600&h=900&fit=crop&auto=format";
const STUDENTS_IMAGE = "https://images.unsplash.com/photo-1514513452089-17f8a9771ee8?w=1200&h=700&fit=crop&auto=format";

const recentBooks = [
  {
    title: "Droit international humanitaire",
    author: "Jean-Marie Henckaerts",
    category: "Droit humanitaire",
    year: "2023",
    image: "https://images.unsplash.com/photo-1774898988393-5c752e4d55e9?w=400&h=300&fit=crop&auto=format",
    alt: "Statue de la justice et livre",
  },
  {
    title: "Les droits de l'homme en droit international",
    author: "Frédéric Sudre",
    category: "Droits de l'homme",
    year: "2022",
    image: "https://images.unsplash.com/photo-1767972159871-b9f5d320be2b?w=400&h=300&fit=crop&auto=format",
    alt: "Marteau de justice sur un livre",
  },
  {
    title: "Justice pénale internationale",
    author: "Antonio Cassese",
    category: "Droit pénal international",
    year: "2023",
    image: "https://images.unsplash.com/photo-1687289133469-b2a07a13b78b?w=400&h=300&fit=crop&auto=format",
    alt: "Balance de la justice dorée",
  },
];

const stats = [
  { number: "5 000+", label: "Ouvrages spécialisés", index: "01" },
  { number: "200+", label: "Revues juridiques", index: "02" },
  { number: "1 500+", label: "Ressources numériques", index: "03" },
  { number: "24/7", label: "Catalogue en ligne", index: "04" },
];

const services = [
  {
    icon: Search,
    title: "Catalogue documentaire",
    description: "Recherchez parmi plus de 5 000 ouvrages par titre, auteur ou thématique juridique.",
    link: "/catalog",
    cta: "Rechercher",
  },
  {
    icon: FileText,
    title: "Ressources numériques",
    description: "Accédez à notre collection de PDF, mémoires, rapports et supports pédagogiques.",
    link: "/resources",
    cta: "Accéder",
  },
  {
    icon: Calendar,
    title: "Actualités & Événements",
    description: "Conférences, colloques et séminaires organisés par l'ISDIH.",
    link: "/news",
    cta: "Découvrir",
  },
  {
    icon: Users,
    title: "Services aux lecteurs",
    description: "Prêt, consultation sur place, assistance documentaire et formation.",
    link: "/about",
    cta: "En savoir plus",
  },
];

export default function Home() {
  return (
    <div
      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
      className="bg-background text-foreground"
    >
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-end overflow-hidden bg-[#1B2A4A]">
        <img
          src={HERO_IMAGE}
          alt="Grande salle de bibliothèque avec étagères remplies de livres"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />

        {/* gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1829] via-[#1B2A4A]/60 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pb-20 pt-40">
          <div className="max-w-2xl">
            <p
              className="text-[#B8882E] tracking-[0.25em] uppercase text-xs mb-6"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Institut Supérieur de Droit International et des Droits de l'Homme
            </p>

            <h1
              className="text-white text-5xl lg:text-7xl leading-[1.08] mb-8 font-semibold"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Bibliothèque
              <br />
              <em className="italic font-normal text-[#D4A84B]">SOMA</em>
            </h1>

            <p className="text-slate-300 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl font-light">
              Centre de documentation spécialisé en droit international,
              droits de l'homme et justice pénale internationale.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2.5 bg-[#B8882E] text-white px-7 py-3.5 text-sm tracking-wide font-semibold hover:bg-[#9E7325] transition-colors"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Consulter le catalogue
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 border border-white/30 text-white px-7 py-3.5 text-sm tracking-wide hover:border-white/60 transition-colors"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                À propos de la bibliothèque
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────────── */}
      <section className="bg-[#1B2A4A] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {stats.map((s) => (
              <div key={s.index} className="py-10 px-8 first:pl-0 last:pr-0">
                <p
                  className="text-[#B8882E] text-xs mb-3 tracking-widest"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {s.index}
                </p>
                <p
                  className="text-4xl lg:text-5xl font-semibold mb-2 text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {s.number}
                </p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────────── */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-14 border-b border-border pb-6">
            <div>
              <p
                className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-3"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Services
              </p>
              <h2
                className="text-4xl lg:text-5xl font-semibold text-foreground leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Ce que nous offrons
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.title}
                  to={s.link}
                  className="group bg-card p-10 hover:bg-[#1B2A4A] transition-colors duration-300"
                >
                  <div className="flex items-start gap-6">
                    <div className="shrink-0 mt-1">
                      <div className="w-10 h-10 border border-[#B8882E] flex items-center justify-center group-hover:bg-[#B8882E] group-hover:border-[#B8882E] transition-colors">
                        <Icon className="size-4 text-[#B8882E] group-hover:text-white transition-colors" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3
                        className="text-xl font-semibold mb-3 text-foreground group-hover:text-white transition-colors"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {s.title}
                      </h3>
                      <p className="text-muted-foreground group-hover:text-slate-300 text-sm leading-relaxed mb-5 transition-colors">
                        {s.description}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-[#B8882E] text-xs tracking-wider uppercase group-hover:text-[#D4A84B] transition-colors"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        {s.cta}
                        <ChevronRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Dernières acquisitions ───────────────────────────────── */}
      <section className="py-24 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-14 border-b border-border pb-6">
            <div>
              <p
                className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-3"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Catalogue
              </p>
              <h2
                className="text-4xl lg:text-5xl font-semibold text-foreground leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Dernières acquisitions
              </h2>
            </div>
            <Link
              to="/catalog"
              className="hidden sm:inline-flex items-center gap-2 text-[#B8882E] text-sm tracking-wider hover:text-[#9E7325] transition-colors"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Voir tout le catalogue
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentBooks.map((book, i) => (
              <article key={i} className="group bg-card overflow-hidden border border-border hover:border-[#B8882E] transition-colors">
                <div className="h-52 overflow-hidden bg-[#1B2A4A]">
                  <img
                    src={book.image}
                    alt={book.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                </div>
                <div className="p-6">
                  <p
                    className="text-[#B8882E] text-xs tracking-widest uppercase mb-3"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {book.category} · {book.year}
                  </p>
                  <h3
                    className="text-lg font-semibold text-foreground mb-2 leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {book.title}
                  </h3>
                  <p className="text-muted-foreground text-sm italic">{book.author}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA avec image ──────────────────────────────────────── */}
      <section className="relative py-32 overflow-hidden bg-[#0D1829]">
        <img
          src={STUDENTS_IMAGE}
          alt="Étudiants qui travaillent en bibliothèque"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D1829] via-[#0D1829]/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-xl">
            <p
              className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-5"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Assistance documentaire
            </p>
            <h2
              className="text-white text-4xl lg:text-5xl font-semibold mb-6 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Notre équipe est à votre disposition
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Étudiants, enseignants, chercheurs — nos documentalistes vous accompagnent dans vos travaux de recherche en droit international.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#B8882E] text-white px-8 py-4 text-sm tracking-wide font-semibold hover:bg-[#9E7325] transition-colors"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <Mail className="size-4" />
              Nous contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
