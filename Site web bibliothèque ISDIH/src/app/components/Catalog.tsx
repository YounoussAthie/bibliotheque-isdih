import { useState } from "react";
import { Search, Filter, BookOpen, CheckCircle, XCircle, X } from "lucide-react";

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  year: number;
  cote: string;
  location: string;
  available: boolean;
  summary: string;
}

const books: Book[] = [
  { id: 1, title: "Droit international humanitaire", author: "Jean-Marie Henckaerts", category: "Droit humanitaire", year: 2024, cote: "DIH-2024-001", location: "Salle A – Rayon 3", available: true, summary: "Étude complète du droit international humanitaire contemporain, incluant les règles de conduite des hostilités et la protection des personnes en temps de conflit armé." },
  { id: 2, title: "Les droits de l'homme", author: "Frédéric Sudre", category: "Droits de l'homme", year: 2023, cote: "DH-2023-045", location: "Salle A – Rayon 1", available: true, summary: "Analyse approfondie des mécanismes internationaux de protection des droits de l'homme et de leur application au niveau régional et national." },
  { id: 3, title: "Justice pénale internationale", author: "Antonio Cassese", category: "Droit pénal international", year: 2023, cote: "DPI-2023-012", location: "Salle B – Rayon 2", available: false, summary: "Présentation des juridictions pénales internationales et de leur jurisprudence, de Nuremberg à la Cour pénale internationale." },
  { id: 4, title: "Droit international public", author: "Pierre-Marie Dupuy", category: "Droit international public", year: 2024, cote: "DIP-2024-008", location: "Salle A – Rayon 2", available: true, summary: "Manuel de référence couvrant l'ensemble du droit international public, des sources aux sujets, en passant par la responsabilité internationale." },
  { id: 5, title: "La Cour internationale de Justice", author: "Jean Combacau", category: "Juridictions internationales", year: 2023, cote: "JI-2023-019", location: "Salle B – Rayon 1", available: true, summary: "Étude détaillée de l'organisation, de la compétence et de la jurisprudence de la Cour internationale de Justice." },
  { id: 6, title: "Droit des réfugiés", author: "Catherine Teitgen-Colly", category: "Droit humanitaire", year: 2024, cote: "DIH-2024-023", location: "Salle A – Rayon 3", available: true, summary: "Analyse du statut juridique des réfugiés et des mécanismes de protection internationale mis en place par la Convention de Genève." },
  { id: 7, title: "Droit de l'organisation mondiale du commerce", author: "Laurence Boisson de Chazournes", category: "Droit international économique", year: 2023, cote: "DIE-2023-031", location: "Salle C – Rayon 1", available: false, summary: "Présentation du système juridique de l'OMC et des mécanismes de règlement des différends commerciaux internationaux." },
  { id: 8, title: "Protection européenne des droits de l'homme", author: "Marc-André Eissen", category: "Droits de l'homme", year: 2024, cote: "DH-2024-007", location: "Salle A – Rayon 1", available: true, summary: "Étude approfondie du système européen de protection des droits de l'homme et de la jurisprudence de la Cour européenne." },
  { id: 9, title: "Droit international de l'environnement", author: "Alexandre Kiss", category: "Droit international public", year: 2023, cote: "DIP-2023-042", location: "Salle C – Rayon 2", available: true, summary: "Analyse des principes et instruments juridiques internationaux de protection de l'environnement et de lutte contre les changements climatiques." },
  { id: 10, title: "Les Nations Unies et le maintien de la paix", author: "Jean-Marc Sorel", category: "Organisations internationales", year: 2024, cote: "OI-2024-015", location: "Salle B – Rayon 3", available: true, summary: "Étude du rôle des Nations Unies dans le maintien de la paix et de la sécurité internationales, incluant les opérations de maintien de la paix." },
];

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const categories = ["all", ...Array.from(new Set(books.map((b) => b.category)))];

  const filteredBooks = books.filter((book) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q) || book.category.toLowerCase().includes(q);
    const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ fontFamily: "'Source Serif 4', Georgia, serif" }} className="bg-background text-foreground">

      {/* ── Page Hero ──────────────────────────────────────────── */}
      <section className="bg-[#1B2A4A] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Collection documentaire
          </p>
          <h1 className="text-white text-4xl lg:text-5xl font-semibold mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Catalogue en ligne
          </h1>
          <p className="text-slate-400 mt-3">
            {books.length} ouvrages spécialisés en droit international
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

        {/* ── Filtres ──────────────────────────────────────────── */}
        <div className="bg-card border border-border p-6 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <label className="block text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Recherche
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Titre, auteur, thème..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#B8882E] transition-colors text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Catégorie
              </label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-border bg-background text-foreground focus:outline-none focus:border-[#B8882E] transition-colors appearance-none text-sm"
                >
                  <option value="all">Toutes les catégories</option>
                  {categories.slice(1).map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <span className="text-foreground font-semibold">{filteredBooks.length}</span> résultat{filteredBooks.length !== 1 ? "s" : ""} trouvé{filteredBooks.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* ── Résultats + Détails ──────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Liste */}
          <div className="lg:col-span-2 space-y-0 border border-border divide-y divide-border">
            {filteredBooks.map((book) => (
              <button
                key={book.id}
                onClick={() => setSelectedBook(book)}
                className={`w-full text-left p-6 transition-colors flex items-start gap-5 group ${
                  selectedBook?.id === book.id
                    ? "bg-[#1B2A4A] text-white"
                    : "bg-card hover:bg-secondary/40"
                }`}
              >
                <div className={`shrink-0 mt-1 w-10 h-10 border flex items-center justify-center transition-colors ${
                  selectedBook?.id === book.id
                    ? "border-[#B8882E] bg-[#B8882E]"
                    : "border-border group-hover:border-[#B8882E]"
                }`}>
                  <BookOpen className={`size-4 ${selectedBook?.id === book.id ? "text-white" : "text-muted-foreground group-hover:text-[#B8882E]"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h3 className={`font-semibold text-base leading-snug ${selectedBook?.id === book.id ? "text-white" : "text-foreground"}`}
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      {book.title}
                    </h3>
                    <span className={`shrink-0 text-xs px-2 py-1 border ${
                      book.available
                        ? selectedBook?.id === book.id ? "border-green-400 text-green-400" : "border-green-700 text-green-700"
                        : selectedBook?.id === book.id ? "border-red-400 text-red-400" : "border-red-700 text-red-700"
                    }`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {book.available ? "Disponible" : "Emprunté"}
                    </span>
                  </div>
                  <p className={`text-sm mb-2 italic ${selectedBook?.id === book.id ? "text-slate-300" : "text-muted-foreground"}`}>
                    {book.author}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className={`text-xs tracking-wider ${selectedBook?.id === book.id ? "text-[#D4A84B]" : "text-[#B8882E]"}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {book.category}
                    </span>
                    <span className={`text-xs ${selectedBook?.id === book.id ? "text-slate-400" : "text-muted-foreground"}`}
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      · {book.year} · {book.cote}
                    </span>
                  </div>
                </div>
              </button>
            ))}

            {filteredBooks.length === 0 && (
              <div className="p-16 text-center bg-card">
                <Search className="size-10 text-muted-foreground mx-auto mb-4" />
                <p className="text-foreground font-semibold mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Aucun résultat trouvé
                </p>
                <p className="text-muted-foreground text-sm">Essayez de modifier vos critères de recherche</p>
              </div>
            )}
          </div>

          {/* Détails */}
          <div className="lg:sticky lg:top-24 h-fit">
            {selectedBook ? (
              <div className="bg-card border border-border">
                <div className="bg-[#1B2A4A] p-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-2"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      Fiche documentaire
                    </p>
                    <h3 className="text-white font-semibold text-lg leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      {selectedBook.title}
                    </h3>
                  </div>
                  <button onClick={() => setSelectedBook(null)}
                    className="text-slate-400 hover:text-white transition-colors shrink-0">
                    <X className="size-4" />
                  </button>
                </div>
                <div className="p-6 divide-y divide-border">
                  {[
                    { label: "Auteur", value: selectedBook.author, italic: true },
                    { label: "Catégorie", value: selectedBook.category },
                    { label: "Année", value: String(selectedBook.year) },
                    { label: "Cote", value: selectedBook.cote, mono: true },
                    { label: "Localisation", value: selectedBook.location },
                  ].map(({ label, value, italic, mono }) => (
                    <div key={label} className="py-4">
                      <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-1"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>{label}</p>
                      <p className={`text-foreground text-sm ${italic ? "italic" : ""}`}
                        style={mono ? { fontFamily: "'JetBrains Mono', monospace" } : undefined}>
                        {value}
                      </p>
                    </div>
                  ))}
                  <div className="py-4">
                    <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-1"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>Statut</p>
                    <div className={`flex items-center gap-2 text-sm font-semibold ${selectedBook.available ? "text-green-700" : "text-red-700"}`}>
                      {selectedBook.available
                        ? <><CheckCircle className="size-4" /> Disponible</>
                        : <><XCircle className="size-4" /> Emprunté</>}
                    </div>
                  </div>
                  <div className="py-4">
                    <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-2"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>Résumé</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{selectedBook.summary}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-card border border-border p-12 text-center">
                <div className="w-12 h-12 border border-border flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="size-5 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground text-sm">
                  Sélectionnez un ouvrage pour voir sa fiche complète
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
