import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

const CONTACT_IMAGE = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=600&fit=crop&auto=format";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = "w-full px-4 py-3 border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#B8882E] transition-colors text-sm";

  return (
    <div style={{ fontFamily: "'Source Serif 4', Georgia, serif" }} className="bg-background text-foreground">

      {/* ── Page Hero ──────────────────────────────────────────── */}
      <section className="bg-[#1B2A4A] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[#B8882E] text-xs tracking-[0.25em] uppercase mb-3"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            Contact
          </p>
          <h1 className="text-white text-4xl lg:text-5xl font-semibold"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Nous contacter
          </h1>
          <p className="text-slate-400 mt-3">
            Notre équipe est à votre disposition du lundi au vendredi
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Informations ─────────────────────────────────────── */}
          <div className="space-y-0 border border-border divide-y divide-border h-fit">

            {/* Photo */}
            <div className="h-52 overflow-hidden bg-[#1B2A4A]">
              <img src={CONTACT_IMAGE}
                alt="Équipe qui travaille ensemble"
                className="w-full h-full object-cover opacity-70" />
            </div>

            {[
              { Icon: MapPin, label: "Adresse", content: <>Institut Supérieur de Droit International<br />et des Droits de l'Homme (ISDIH)<br />Abidjan, Côte d'Ivoire</> },
              { Icon: Phone, label: "Téléphone", content: <>+225 XX XX XX XX XX<br /><span className="text-muted-foreground text-xs">Lundi – Vendredi, 8h – 18h</span></> },
              { Icon: Mail, label: "Email", content: <><a href="mailto:bibliotheque@isdih.org" className="hover:text-[#B8882E] transition-colors">bibliotheque@isdih.org</a><br /><span className="text-muted-foreground text-xs">Réponse sous 24–48h</span></> },
            ].map(({ Icon, label, content }) => (
              <div key={label} className="p-6 flex items-start gap-4">
                <div className="w-8 h-8 border border-[#B8882E] flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="size-3.5 text-[#B8882E]" />
                </div>
                <div>
                  <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-1"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}>{label}</p>
                  <p className="text-foreground text-sm leading-relaxed">{content}</p>
                </div>
              </div>
            ))}

            {/* Horaires */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 border border-[#B8882E] flex items-center justify-center shrink-0">
                  <Clock className="size-3.5 text-[#B8882E]" />
                </div>
                <p className="text-[#B8882E] text-xs tracking-widest uppercase"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>Horaires</p>
              </div>
              <div className="divide-y divide-border text-sm">
                {[["Lundi – Vendredi", "8h00 – 18h00"], ["Samedi", "9h00 – 13h00"], ["Dimanche", "Fermé"]].map(([day, time]) => (
                  <div key={day} className="flex justify-between py-2.5">
                    <span className="text-muted-foreground">{day}</span>
                    <span className="text-foreground font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Formulaire ───────────────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border">
              <div className="bg-[#1B2A4A] px-8 py-6">
                <p className="text-[#B8882E] text-xs tracking-widest uppercase mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  Formulaire de contact
                </p>
                <h2 className="text-white text-2xl font-semibold"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Envoyez-nous un message
                </h2>
              </div>

              <div className="p-8">
                {sent ? (
                  <div className="py-16 text-center">
                    <div className="w-14 h-14 border-2 border-green-600 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="size-7 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3"
                      style={{ fontFamily: "'Playfair Display', serif" }}>
                      Message envoyé
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Merci pour votre message. Notre équipe vous répondra dans les 24–48 heures.
                    </p>
                    <button onClick={() => setSent(false)}
                      className="text-xs tracking-widest text-[#B8882E] hover:text-[#9E7325] transition-colors"
                      style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      Envoyer un nouveau message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          Nom complet <span className="text-red-500">*</span>
                        </label>
                        <input type="text" name="name" required value={formData.name}
                          onChange={handleChange} placeholder="Votre nom" className={inputClass} />
                      </div>
                      <div>
                        <label className="block text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input type="email" name="email" required value={formData.email}
                          onChange={handleChange} placeholder="votre.email@exemple.com" className={inputClass} />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        Sujet <span className="text-red-500">*</span>
                      </label>
                      <select name="subject" required value={formData.subject}
                        onChange={handleChange}
                        className={`${inputClass} appearance-none`}>
                        <option value="">Sélectionnez un sujet</option>
                        <option value="information">Demande d'information</option>
                        <option value="recherche">Aide à la recherche</option>
                        <option value="document">Demande de document</option>
                        <option value="inscription">Inscription</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs text-[#B8882E] tracking-widest uppercase mb-2"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea name="message" required value={formData.message}
                        onChange={handleChange} rows={7}
                        placeholder="Décrivez votre demande..."
                        className={`${inputClass} resize-none`} />
                    </div>

                    <div className="pt-2">
                      <button type="submit"
                        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#1B2A4A] hover:bg-[#253660] text-white text-sm font-semibold transition-colors"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        Envoyer le message
                        <Send className="size-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Note visite */}
            <div className="mt-6 border-l-2 border-[#B8882E] pl-5 py-1">
              <p className="text-sm text-muted-foreground leading-relaxed">
                <span className="text-foreground font-semibold">Vous préférez nous rendre visite ?</span> Notre équipe vous accueille du lundi au vendredi de 8h à 18h et le samedi de 9h à 13h pour une aide personnalisée dans vos recherches documentaires.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
