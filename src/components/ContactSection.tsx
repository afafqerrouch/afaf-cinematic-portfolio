// ContactSection: het contactformulier en de voettekst.
// Er is geen server. Na "Verstuur" opent het e-mailprogramma van de bezoeker,
// met het bericht al ingevuld en gericht aan hello@afaftech.be.
// Het gekozen pakket komt van App: een klik op een knop in "Diensten & pakketten" vult de keuzelijst al in.
import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { packageOptions } from '../data/services';

const EMAIL = 'hello@afaftech.be';
const LINKEDIN = 'https://www.linkedin.com/in/afaf-qerrouech-9548a9139/';

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

type ContactSectionProps = {
  gekozenPakket: string; // id van het pakket, of '' als er niets gekozen is
  onKiesPakket: (id: string) => void;
};

function ContactSection({ gekozenPakket, onKiesPakket }: ContactSectionProps) {
  const [formData, setFormData] = useState<ContactForm>({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // encodeURIComponent maakt van spaties en leestekens een veilige tekst voor een link.
    // Het label van het gekozen pakket opzoeken, bv. "High-Impact Website (Vanaf € 1.450)".
    const pakket = packageOptions.find((optie) => optie.id === gekozenPakket);
    const onderwerp = pakket ? pakket.label : 'Algemene vraag';

    const subject = encodeURIComponent(`Aanvraag van ${formData.name} via afaftech.be: ${onderwerp}`);
    const body = encodeURIComponent(
      `Gewenst pakket / onderwerp: ${onderwerp}\n\n${formData.message}\n\n${formData.name}\n${formData.email}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <footer
      id="contact"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-16 pb-16 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Twee kolommen: links de tekst, rechts het formulier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Linkerkolom */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex items-center space-x-4 mb-5"
              >
                <span
                  className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  05 / CONTACT
                </span>
                <div className="w-16 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-8"
              >
                <h2
                  className="text-[clamp(2.3rem,11vw,4.5rem)] lg:text-[clamp(2.8rem,4.1vw,4.4rem)] tracking-tight uppercase leading-[0.85] select-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                    KLAAR VOOR EEN
                  </span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                    WEBSITE DIE OPVALT?
                  </span>
                </h2>
              </motion.div>

              <p
                className="text-xs sm:text-[13px] font-light text-[#A8988B] leading-relaxed max-w-md"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                Wil je jouw bedrijf presenteren met een moderne, interactieve website of heb je een idee voor een
                webapplicatie? Stuur me een bericht voor een vrijblijvend kennismakingsgesprek van 15 minuten.
              </p>

              {/* Het adres staat ook leesbaar op de pagina, voor wie geen e-mailprogramma heeft */}
              <div
                className="mt-8 flex flex-col space-y-2 text-xs sm:text-[13px] tracking-wide"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <a href={`mailto:${EMAIL}`} className="text-[#F7E7C4] hover:text-white transition-colors">
                  {EMAIL}
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A8988B] hover:text-[#F7E7C4] transition-colors"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>

          {/* Rechterkolom: het formulier */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative w-full rounded-sm border border-[#8C6D4F]/40 bg-[#0A0806] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Gouden lijn bovenaan en vier hoekjes */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/60" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#D4AF37]/60" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#D4AF37]/60" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/60" />

            {sent ? (
              <div className="py-16 text-center space-y-4" role="status">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4AF37] text-[#D4AF37] text-sm">
                  ✓
                </div>
                <h3
                  className="text-3xl text-white font-normal uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  JE E-MAILPROGRAMMA OPENT
                </h3>
                <p
                  className="text-xs text-[#A8988B] font-light"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  Je bericht staat klaar om te versturen. Gebeurt er niets? Mail dan naar{' '}
                  <a href={`mailto:${EMAIL}`} className="text-[#F7E7C4]">
                    {EMAIL}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-naam"
                      className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#A98C6E] mb-2"
                    >
                      {'// NAAM'}
                    </label>
                    <input
                      id="contact-naam"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Je naam"
                      className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white placeholder-[#8C6D4F]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#A98C6E] mb-2"
                    >
                      {'// E-MAIL'}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Je e-mailadres"
                      className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white placeholder-[#8C6D4F]/50 px-4 py-3 outline-none rounded-sm transition-colors"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-pakket"
                    className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#A98C6E] mb-2"
                  >
                    {'// GEWENST PAKKET / ONDERWERP'}
                  </label>
                  <select
                    id="contact-pakket"
                    value={gekozenPakket}
                    onChange={(e) => onKiesPakket(e.target.value)}
                    className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white px-4 py-3 outline-none rounded-sm transition-colors [color-scheme:dark]"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    <option value="">Maak een keuze (optioneel)</option>
                    {packageOptions.map((optie) => (
                      <option key={optie.id} value={optie.id}>
                        {optie.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-bericht"
                    className="block text-[9.5px] font-mono tracking-[0.2em] uppercase text-[#A98C6E] mb-2"
                  >
                    {'// BERICHT'}
                  </label>
                  <textarea
                    id="contact-bericht"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Je bericht"
                    className="w-full bg-[#120F0C] border border-[#8C6D4F]/30 focus:border-[#D4AF37] text-xs text-white placeholder-[#8C6D4F]/50 p-4 outline-none rounded-sm transition-colors resize-none"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 border border-[#8C6D4F]/50 bg-[#14100D] hover:border-[#D4AF37] hover:bg-[#1A1510] text-[#E8DFD8] hover:text-[#F7E7C4] text-xs font-medium tracking-[0.25em] uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  VERSTUUR ↗
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Voettekst */}
        <div className="pt-16 mt-16 border-t border-[#8C6D4F]/15 flex flex-col lg:flex-row items-center justify-between text-center lg:text-left gap-4">
          <span className="text-[10px] font-mono tracking-widest text-[#A98C6E] uppercase leading-relaxed">
            AfafTech • Creative Frontend Studio | Regio Kortrijk, België • Officiële zakelijke facturatie via Smart.be
          </span>
          <span className="text-[10px] font-mono text-[#A98C6E] whitespace-nowrap">
            © {new Date().getFullYear()} • AFAF QERROUECH
          </span>
        </div>
        {/* Privacy */}
        <p
          className="mt-6 text-[11px] font-light text-[#A98C6E] text-center sm:text-left leading-relaxed"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Deze site gebruikt geen cookies en geen tracking. Je e-mailadres gebruik ik alleen om je te antwoorden.
        </p>
      </div>
    </footer>
  );
}

export default ContactSection;
