// ServiceCard: één pakket in de sectie "Diensten & pakketten".
// De gegevens komen binnen via de prop "pakket". Een klik op de knop meldt aan App welk pakket gekozen is.
import type { ServicePackage } from '../types/servicePackage';

type ServiceCardProps = {
  pakket: ServicePackage;
  onKiesPakket: (id: string) => void;
};

function ServiceCard({ pakket, onKiesPakket }: ServiceCardProps) {
  // De uitgelichte kaart krijgt een gouden rand en een lichte gloed.
  const rand = pakket.featured
    ? 'border-[#D4AF37]/80 shadow-[0_20px_60px_rgba(212,175,55,0.16)]'
    : 'border-[#8C6D4F]/35 hover:border-[#D4AF37]/80 hover:shadow-[0_16px_45px_rgba(212,175,55,0.14)]';

  const knop = pakket.featured
    ? 'border-[#D4AF37] bg-[#D4AF37] text-black hover:bg-[#E5C458]'
    : 'border-[#8C6D4F] bg-[#16120E] text-[#EAD8C7] hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black';

  return (
    <div
      className={`relative flex h-full flex-col rounded-sm border bg-[#100D0B]/85 p-8 sm:p-9 backdrop-blur-xl overflow-hidden transition-all duration-500 group ${rand}`}
    >
      {/* Gouden lijn bovenaan en twee hoekjes, zoals op de andere kaarten */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/60" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/60" />

      <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#D4AF37] mb-5">
        {pakket.badge}
      </span>

      <h3
        className="text-3xl sm:text-4xl font-normal tracking-wide text-white mb-3 uppercase leading-[0.95] group-hover:text-[#F7E7C4] transition-colors"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        {pakket.title}
      </h3>

      <p
        className="text-4xl sm:text-[2.6rem] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#7A5A2B] mb-1"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        {pakket.price}
      </p>

      {/* Onder elke prijs staat duidelijk dat de btw er nog bij komt */}
      <p
        className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#A8988B] mb-4"
      >
        exclusief 21 % btw
      </p>

      <p
        className="text-xs sm:text-sm text-[#A8988B] font-light leading-relaxed mb-6"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {pakket.description}
      </p>

      <ul
        className="space-y-3 pt-5 mb-8 border-t border-[#8C6D4F]/20 text-xs sm:text-[13px] font-light text-[#D5CBC0] leading-relaxed"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {pakket.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-[0.15em] text-[#D4AF37]">
              ✓
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* mt-auto duwt de knop naar onderen, zodat de drie knoppen op één lijn staan */}
      <a
        href="/contact"
        onClick={() => onKiesPakket(pakket.id)}
        className={`mt-auto inline-flex items-center justify-center space-x-3 px-4 py-3.5 border text-[10.5px] font-medium tracking-[0.14em] uppercase text-center transition-all duration-300 ${knop}`}
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        <span>{pakket.buttonLabel}</span>
        <span aria-hidden="true" className="text-xs">
          ↓
        </span>
      </a>
    </div>
  );
}

export default ServiceCard;
