import { Outlet, Link, useLocation } from "react-router";
import { BookOpen, Menu, X, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "À propos", href: "/about" },
  { name: "Catalogue", href: "/catalog" },
  { name: "Ressources", href: "/resources" },
  { name: "Actualités", href: "/news" },
  { name: "Contact", href: "/contact" },
];

export default function Root() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div
      className="min-h-screen flex flex-col bg-background text-foreground"
      style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
    >
      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="bg-[#1B2A4A] sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-9 h-9 border border-[#B8882E] flex items-center justify-center group-hover:bg-[#B8882E] transition-colors">
                <BookOpen className="size-4 text-[#B8882E] group-hover:text-white transition-colors" />
              </div>
              <div>
                <div
                  className="text-white font-semibold text-lg leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Bibliothèque SOMA
                </div>
                <div
                  className="text-[#B8882E] text-xs tracking-widest mt-0.5"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  ISDIH
                </div>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-0">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-4 py-2 text-sm tracking-wide transition-colors ${
                      isActive
                        ? "text-[#D4A84B] border-b-2 border-[#B8882E]"
                        : "text-slate-300 hover:text-white"
                    }`}
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile burger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0D1829] border-t border-white/10">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-6 py-3.5 text-sm border-b border-white/5 transition-colors ${
                    isActive ? "text-[#D4A84B] bg-white/5" : "text-slate-300 hover:text-white"
                  }`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* ── Main ───────────────────────────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-[#0D1829] text-slate-400">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
            {/* Brand */}
            <div>
              <div
                className="text-white text-xl font-semibold mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Bibliothèque SOMA
              </div>
              <p
                className="text-[#B8882E] text-xs tracking-widest mb-5"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                ISDIH
              </p>
              <p className="text-sm leading-relaxed">
                Institut Supérieur de Droit International et des Droits de l'Homme. Centre de
                documentation spécialisé en droit international.
              </p>
            </div>

            {/* Horaires */}
            <div>
              <h3
                className="text-white text-sm font-semibold mb-5 tracking-widest uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Horaires
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Lundi – Vendredi</span>
                  <span className="text-white">8h00 – 18h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="text-white">9h00 – 13h00</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3
                className="text-white text-sm font-semibold mb-5 tracking-widest uppercase"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Contact
              </h3>
              <div className="space-y-3 text-sm">
                <a href="mailto:bibliotheque@isdih.org" className="flex items-center gap-3 hover:text-white transition-colors">
                  <Mail className="size-3.5 text-[#B8882E] shrink-0" />
                  bibliotheque@isdih.org
                </a>
                <div className="flex items-center gap-3">
                  <Phone className="size-3.5 text-[#B8882E] shrink-0" />
                  +225 XX XX XX XX XX
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="size-3.5 text-[#B8882E] shrink-0" />
                  Abidjan, Côte d'Ivoire
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <p>&copy; 2026 ISDIH — Tous droits réservés</p>
            <nav className="flex gap-6">
              {navigation.map((n) => (
                <Link key={n.name} to={n.href} className="hover:text-white transition-colors">
                  {n.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
