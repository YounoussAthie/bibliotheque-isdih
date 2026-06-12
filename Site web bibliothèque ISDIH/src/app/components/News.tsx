import { Calendar, Clock, MapPin, Users, BookOpen, Video, ArrowRight } from "lucide-react";
import { useState } from "react";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: "Actualité" | "Événement";
  description: string;
}

interface Event {
  id: number;
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  location: string;
  type: string;
  description: string;
  speaker?: string;
}

const news: NewsItem[] = [
  { id: 1, title: "Nouvelle acquisition: Collection complète sur le droit de la mer", date: "10 juin 2026", category: "Actualité", description: "La bibliothèque vient d'acquérir une collection complète d'ouvrages consacrés au droit international de la mer, incluant les dernières analyses de la Convention de Montego Bay." },
  { id: 2, title: "Extension des horaires d'ouverture", date: "5 juin 2026", category: "Actualité", description: "À compter du 15 juin, la bibliothèque sera ouverte jusqu'à 20h00 du lundi au vendredi pour faciliter l'accès aux étudiants en période d'examens." },
  { id: 3, title: "Nouvelle base de données en ligne accessible", date: "1 juin 2026", category: "Actualité", description: "Nous sommes heureux d'annoncer l'accès à la base de données Lexis Nexis pour tous les étudiants et chercheurs de l'ISDIH." },
  { id: 4, title: "Atelier: Méthodologie de la recherche documentaire", date: "28 mai 2026", category: "Événement", description: "Un atelier pratique pour apprendre à optimiser vos recherches documentaires et utiliser efficacement nos ressources." },
];

const events: Event[] = [
  { id: 1, title: "Les défis du droit international humanitaire contemporain", date: "20 juin 2026", day: "20", month: "Juin", time: "14h00 – 17h00", location: "Amphithéâtre ISDIH", type: "Conférence", description: "Une conférence animée par le Professeur Marie-Claude Chartier sur les enjeux actuels du droit international humanitaire face aux nouveaux conflits.", speaker: "Prof. Marie-Claude Chartier" },
  { id: 2, title: "Initiation aux bases de données juridiques", date: "25 juin 2026", day: "25", month: "Juin", time: "10h00 – 12h00", location: "Salle de formation – Bibliothèque", type: "Atelier", description: "Formation pratique à l'utilisation des principales bases de données juridiques disponibles à la bibliothèque." },
  { id: 3, title: "La Cour pénale internationale: bilan et perspectives", date: "2 juillet 2026", day: "02", month: "Juil.", time: "9h00 – 13h00", location: "Salle de conférence", type: "Séminaire", description: "Séminaire sur l'évolution de la jurisprudence de la CPI et ses défis futurs, avec la participation de praticiens internationaux." },
  { id: 4, title: "Exposition: 75 ans de la Convention de Genève", date: "1–30 juillet 2026", day: "01", month: "Juil.", time: "Horaires bibliothèque", location: "Hall de la bibliothèque", type: "Exposition", description: "Exposition documentaire retraçant l'histoire et l'impact de la Convention de Genève sur le droit humanitaire moderne." },
];

const typeIcon: Record<string, React.ReactNode> = {
  "Conférence": <Users className="size-3.5" />,
  "Atelier": <BookOpen className="size-3.5" />,
  "Séminaire": <Video className="size-3.5" />,
  "Exposition": <Calendar className="size-3.5" />,
};

export default function News() {
  const [email, setEmail] = useState("");

  return (
    <div style={{ fontFamily: "'Source Serif 4', Georgia, serif" }} className="bg-background text-foreground">

      {/* ── Page Hero ──────────────────────────────────────────── */}
      <section className="bg-[#1B2A4A] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Vie de l'Institut
          </p>
          <h1 className="text-white text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Actualités & Événements
          </h1>
          <p className="text-slate-400 mt-3">
            Suivez les dernières nouvelles et événements de la bibliothèque SOMA
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

        {/* ── Actualités ───────────────────────────────────────── */}
        <section className="mb-20">
          <div className="border-b border-border pb-6 mb-10">
            <p className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Nouvelles
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Dernières actualités
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-border">
            {news.map((item) => (
              <article key={item.id} className="bg-card p-8 hover:bg-secondary/30 transition-colors group cursor-pointer">
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-xs px-2.5 py-1 border ${
                    item.category === "Actualité"
                      ? "border-[#B8882E]/30 text-[#B8882E] bg-[#B8882E]/5"
                      : "border-green-700/30 text-green-700 bg-green-50"
                  }`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-muted-foreground text-xs"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    <Calendar className="size-3" />
                    {item.date}
                  </div>
                </div>

                <h3 className="font-semibold text-lg leading-snug mb-3 text-foreground group-hover:text-[#1B2A4A] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {item.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.description}</p>

                <span className="inline-flex items-center gap-1.5 text-[#B8882E] text-xs tracking-wider"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Lire la suite <ArrowRight className="size-3" />
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* ── Événements ───────────────────────────────────────── */}
        <section>
          <div className="border-b border-border pb-6 mb-10 flex items-end justify-between">
            <div>
              <p className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-3"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Agenda
              </p>
              <h2 className="text-3xl lg:text-4xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Événements à venir
              </h2>
            </div>
            <span className="hidden sm:flex items-center gap-2 text-muted-foreground text-xs"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <Calendar className="size-3.5 text-[#B8882E]" />
              Juin – Juillet 2026
            </span>
          </div>

          <div className="space-y-px bg-border">
            {events.map((event) => (
              <article key={event.id} className="bg-card hover:bg-secondary/30 transition-colors group">
                <div className="flex flex-col lg:flex-row">
                  {/* Date block */}
                  <div className="lg:w-32 bg-[#1B2A4A] text-white flex flex-row lg:flex-col items-center lg:items-start justify-start gap-4 lg:gap-1 px-6 py-5 shrink-0">
                    <span className="text-3xl font-semibold leading-none"
                      style={{ fontFamily: "'Playfair Display', serif" }}>{event.day}</span>
                    <span className="text-[#D4A84B] text-xs tracking-widest uppercase"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>{event.month}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-6 lg:p-8">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs border border-border px-2.5 py-1 text-muted-foreground"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {typeIcon[event.type]}
                        {event.type}
                      </span>
                    </div>

                    <h3 className="font-semibold text-xl leading-snug mb-2 text-foreground"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      {event.title}
                    </h3>

                    {event.speaker && (
                      <p className="text-[#B8882E] text-sm italic mb-3">{event.speaker}</p>
                    )}

                    <p className="text-muted-foreground text-sm leading-relaxed mb-5">{event.description}</p>

                    <div className="flex flex-wrap gap-5 text-xs text-muted-foreground"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      <div className="flex items-center gap-2">
                        <Clock className="size-3 text-[#B8882E]" />
                        {event.time}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="size-3 text-[#B8882E]" />
                        {event.location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border px-6 lg:px-8 py-3">
                  <button className="text-xs text-[#B8882E] hover:text-[#9E7325] transition-colors flex items-center gap-1.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    Plus d'informations <ArrowRight className="size-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Newsletter ───────────────────────────────────────── */}
        <section className="mt-20 bg-[#1B2A4A] text-white p-10 lg:p-14">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-4"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              Newsletter
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Restez informé
            </h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Recevez les dernières actualités et événements de la bibliothèque SOMA directement dans votre boîte mail.
            </p>
            <div className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
              <input
                type="email"
                placeholder="votre.email@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 text-white placeholder:text-slate-500 focus:outline-none focus:border-[#B8882E] text-sm"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              />
              <button className="px-6 py-3.5 bg-[#B8882E] hover:bg-[#9E7325] text-white text-xs tracking-widest uppercase font-semibold transition-colors shrink-0"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                S'inscrire
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
