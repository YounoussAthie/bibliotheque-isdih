import { useState } from "react";
import { FileText, Download, ExternalLink, FolderOpen } from "lucide-react";

interface Resource {
  id: number;
  title: string;
  category: string;
  type: "PDF" | "Lien externe" | "Support pédagogique";
  description: string;
  size?: string;
}

const resources: Resource[] = [
  { id: 1, title: "Convention de Genève – Texte intégral", category: "Droit humanitaire", type: "PDF", description: "Texte complet des Conventions de Genève de 1949 et de leurs Protocoles additionnels", size: "2,4 Mo" },
  { id: 2, title: "Déclaration universelle des droits de l'homme", category: "Droits de l'homme", type: "PDF", description: "Document fondateur adopté par l'ONU en 1948", size: "450 Ko" },
  { id: 3, title: "Jurisprudence de la CPI", category: "Droit pénal international", type: "Lien externe", description: "Accès à la base de données des décisions de la Cour pénale internationale" },
  { id: 4, title: "Guide méthodologique – Recherche juridique", category: "Méthodologie", type: "Support pédagogique", description: "Guide pratique pour mener une recherche juridique efficace", size: "1,8 Mo" },
  { id: 5, title: "Statut de Rome", category: "Droit pénal international", type: "PDF", description: "Statut de la Cour pénale internationale", size: "780 Ko" },
  { id: 6, title: "Charte des Nations Unies", category: "Organisations internationales", type: "PDF", description: "Texte fondateur de l'Organisation des Nations Unies", size: "620 Ko" },
  { id: 7, title: "Base de données des traités", category: "Droit international public", type: "Lien externe", description: "Collection des traités des Nations Unies" },
  { id: 8, title: "Convention européenne des droits de l'homme", category: "Droits de l'homme", type: "PDF", description: "Texte de la Convention et ses protocoles", size: "1,2 Mo" },
  { id: 9, title: "Fiches thématiques – Droit de l'environnement", category: "Droit international public", type: "Support pédagogique", description: "Synthèses sur les grands enjeux du droit international de l'environnement", size: "3,1 Mo" },
  { id: 10, title: "Recueil de jurisprudence – CEDH", category: "Droits de l'homme", type: "Lien externe", description: "Accès aux arrêts de la Cour européenne des droits de l'homme" },
  { id: 11, title: "Convention de Vienne sur le droit des traités", category: "Droit international public", type: "PDF", description: "Convention de 1969 sur le droit des traités", size: "890 Ko" },
  { id: 12, title: "Modèles de citation juridique", category: "Méthodologie", type: "Support pédagogique", description: "Guide des normes de citation pour les travaux juridiques", size: "520 Ko" },
];

const typeConfig = {
  "PDF": { icon: FileText, label: "PDF", color: "text-[#B8882E]", bg: "bg-[#B8882E]/10", action: "Télécharger", ActionIcon: Download },
  "Lien externe": { icon: ExternalLink, label: "En ligne", color: "text-[#1B2A4A]", bg: "bg-[#1B2A4A]/10", action: "Accéder", ActionIcon: ExternalLink },
  "Support pédagogique": { icon: FolderOpen, label: "Pédagogique", color: "text-[#5C7A5A]", bg: "bg-[#5C7A5A]/10", action: "Télécharger", ActionIcon: Download },
};

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const categories = Array.from(new Set(resources.map((r) => r.category)));

  const filtered = activeCategory
    ? resources.filter((r) => r.category === activeCategory)
    : resources;

  return (
    <div style={{ fontFamily: "'Source Serif 4', Georgia, serif" }} className="bg-background text-foreground">

      {/* ── Page Hero ──────────────────────────────────────────── */}
      <section className="bg-[#1B2A4A] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Documentation
          </p>
          <h1 className="text-white text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Ressources numériques
          </h1>
          <p className="text-slate-400 mt-3">
            PDF, liens externes et supports pédagogiques en libre accès
          </p>
        </div>
      </section>

      {/* ── Bannière accès ─────────────────────────────────────── */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-start gap-4">
          <div className="w-1 self-stretch bg-[#B8882E] shrink-0" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="text-foreground font-semibold">Accès aux ressources —</span> Les ressources sont accessibles librement en consultation. Pour télécharger certains documents, une connexion avec votre compte ISDIH peut être nécessaire.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

        {/* ── Catégories ───────────────────────────────────────── */}
        <div className="mb-10">
          <p className="text-[#B8882E] text-xs tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Filtrer par catégorie
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-4 py-2 text-xs tracking-wide border transition-colors ${
                activeCategory === null
                  ? "bg-[#1B2A4A] text-white border-[#1B2A4A]"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Tout ({resources.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat === activeCategory ? null : cat)}
                className={`px-4 py-2 text-xs tracking-wide border transition-colors ${
                  activeCategory === cat
                    ? "bg-[#1B2A4A] text-white border-[#1B2A4A]"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Grille de ressources ─────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {filtered.map((resource) => {
            const cfg = typeConfig[resource.type];
            const Icon = cfg.icon;
            const ActionIcon = cfg.ActionIcon;
            return (
              <div key={resource.id} className="bg-card p-8 group hover:bg-secondary/30 transition-colors flex flex-col">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-10 h-10 flex items-center justify-center ${cfg.bg}`}>
                    <Icon className={`size-4 ${cfg.color}`} />
                  </div>
                  <span className={`text-xs px-2.5 py-1 border ${cfg.bg} ${cfg.color} border-current/20`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {cfg.label}
                  </span>
                </div>

                <h3 className="font-semibold text-base mb-2 leading-snug text-foreground group-hover:text-[#1B2A4A]"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  {resource.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                  <div>
                    <span className="text-xs text-[#B8882E]"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {resource.category}
                    </span>
                    {resource.size && (
                      <span className="text-xs text-muted-foreground ml-3"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {resource.size}
                      </span>
                    )}
                  </div>
                  <button className="flex items-center gap-1.5 text-xs text-foreground hover:text-[#B8882E] transition-colors"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {cfg.action}
                    <ActionIcon className="size-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Contact aide ─────────────────────────────────────── */}
        <div className="mt-16 bg-[#1B2A4A] text-white p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>Assistance</p>
              <h2 className="text-2xl font-semibold"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Besoin d'un document spécifique ?
              </h2>
              <p className="text-slate-400 mt-2 text-sm max-w-lg">
                Si vous ne trouvez pas la ressource recherchée, notre équipe peut vous aider à la localiser ou à vous orienter vers les bonnes sources.
              </p>
            </div>
            <div className="shrink-0 space-y-1 text-sm text-slate-300"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <p>bibliotheque@isdih.org</p>
              <p>+225 XX XX XX XX XX</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
