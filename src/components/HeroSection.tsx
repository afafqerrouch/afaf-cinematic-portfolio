// HeroSection: het eerste scherm.
// Onderaan ligt de foto (jij op het podium), erboven staan de menubalk, de titel,
// de knoppen en rechts het citaat met handtekening.
// De animaties bij het laden staan in index.css (klassen hero-foto, hero-stap, hero-citaat, zweef).
// Het gouden punt dat de muis volgt staat in CustomCursor.tsx en werkt op de hele site.
import { navItems } from '../data/navigation';
import Embleem from './Embleem';
import MobileMenu from './MobileMenu';

function HeroSection() {
  return (
    <section id="top" className="relative w-full min-h-[100svh] lg:h-screen overflow-hidden bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black">
      {/* ================= 2. VASTE BEELDLAAG ================= */}
      <div className="absolute lg:fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black">
        {/* Eén foto, twee uitsnedes: de browser kiest zelf welke hij downloadt.
            Gsm en tablet: staande foto bovenaan. Vanaf 1024 px: liggende foto, rechts in beeld. */}
        <picture>
          <source media="(min-width: 1024px)" srcSet="/images/hero-end.webp" width={1920} height={1080} />
          <img
            src="/images/hero-mobile.webp"
            alt=""
            width={900}
            height={1600}
            fetchPriority="high"
            decoding="async"
            className="hero-foto absolute inset-x-0 top-0 h-[62svh] w-full object-cover object-[50%_8%] lg:inset-x-auto lg:left-[calc(68vw-78.76vh)] lg:h-screen lg:w-auto lg:max-w-none lg:object-contain"
          />
        </picture>

        {/* Gsm en tablet: de foto loopt onderaan uit in zwart, daar staat de tekst */}
        <div className="lg:hidden absolute inset-x-0 top-0 h-[62svh] bg-gradient-to-b from-black/50 via-transparent via-45% to-black pointer-events-none" />

        {/* Zachte overgang naar zwart bovenaan, zodat de bovenrand van de foto niet zichtbaar is */}
        <div className="hidden lg:block absolute inset-x-0 top-0 h-[26vh] bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none" />

        {/* Zachte overgang naar zwart aan de rechterrand van de foto */}
        <div className="hidden lg:block absolute inset-y-0 right-0 w-[16vw] bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none" />

        {/* Zachte overgang naar zwart aan de linkerkant, achter de tekst */}
        <div className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black via-black/85 to-transparent pointer-events-none" />

        {/* ================= 3. ANIMATED WATERMARK EMBLEM ================= */}
        <div className="hidden lg:flex absolute bottom-10 right-12 pointer-events-none items-center justify-center z-10">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-36 h-36 bg-black/85 rounded-full blur-xl" />

<div className="zweef relative flex items-center justify-center">
              <Embleem />
            </div>
          </div>
        </div>
      </div>

      {/* ================= 4. CONTENT LAYER ================= */}
      <div className="relative z-10 flex flex-col justify-between min-h-[100svh] lg:min-h-0 lg:h-full w-full px-6 sm:px-12 lg:px-16 pt-6 pb-8 pointer-events-none">
        
        {/* Navigation Bar */}
        <header className="relative flex items-center justify-between w-full pointer-events-auto">
          <a
            href="/"
            className="inline-flex h-11 items-center text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#EAD8C7] hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            AFAF.
          </a>

          {/* Navigation Links */}
          <nav
            aria-label="Hoofdmenu"
            className="hidden lg:flex items-center space-x-6 xl:space-x-10 whitespace-nowrap text-[11px] tracking-[0.28em] font-light uppercase text-[#C4B5A5] absolute left-1/2 -translate-x-1/2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative group py-1 transition-colors duration-300 hover:text-[#FFF5EB]"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Gsm en tablet: menuknop */}
          <MobileMenu />

          {/* Laptop en desktop: knop naar contact */}
          <a
            href="/contact"
            className="group hidden lg:flex items-center space-x-2 text-[11px] tracking-[0.24em] font-light uppercase py-2 px-4 border border-[#8C6D4F]/50 hover:border-[#D4AF37] text-[#EAD8C7] transition-all duration-300 backdrop-blur-sm"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <span>CONTACT</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
              ↗
            </span>
          </a>
        </header>

        {/* Main Hero Row */}
        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between w-full pt-4 pb-2 mt-auto lg:my-auto">
          
          {/* LEFT: Balanced Headline & Actions */}
          <div
            className="w-full max-w-lg lg:max-w-[30rem] xl:max-w-[40rem] pointer-events-auto z-20"
          >
            {/* Kleine regel boven de titel */}
            <div className="hero-stap mb-4" style={{ animationDelay: '0.2s' }}>
              <p
                className="text-[9.5px] sm:text-[11px] md:text-xs font-normal tracking-[0.18em] sm:tracking-[0.28em] uppercase text-[#C4B29E]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                CREATIVE FRONTEND STUDIO <span className="text-[#A98C6E] mx-1">•</span> REGIO KORTRIJK
              </p>
            </div>

            {/* Grote titel in drie regels */}
            <div className="hero-stap relative mb-4 select-none" style={{ animationDelay: '0.36s' }}>
              <h1
                className="text-[clamp(2.1rem,11.4vw,4.6rem)] lg:text-[clamp(3.5rem,5.7vw,5.6rem)] tracking-tight uppercase leading-[0.86]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Regel 1 */}
                <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  IK BOUW INTERACTIEVE
                </span>

                {/* Regel 2 */}
                <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                  WEBSITES DIE KLANTEN
                </span>

                {/* Regel 3 */}
                <span className="block whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-[#DFBE8A] via-[#9B7640] to-[#342410] drop-shadow-[0_10px_30px_rgba(155,118,64,0.4)]">
                  OVERTUIGEN.
                </span>
              </h1>
            </div>

            {/* Korte uitleg onder de titel */}
            <div
              className="hero-stap text-xs sm:text-sm md:text-[13.5px] font-light text-[#A8988B] leading-[1.8] tracking-wide max-w-lg mb-6 space-y-1"
              style={{ fontFamily: "'Montserrat', sans-serif", animationDelay: '0.52s' }}
            >
              <p>
                Ik ontwerp en ontwikkel razendsnelle, visueel opvallende websites met vloeiende scrolanimaties voor
                ambitieuze merken — inclusief volledige maandelijkse zorg en onderhoud.
              </p>
            </div>

            {/* CTA Buttons */}
            <div
              className="hero-stap flex flex-col items-stretch sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-6"
              style={{ fontFamily: "'Montserrat', sans-serif", animationDelay: '0.68s' }}
            >
              {/* Explore My Work CTA */}
              <a
                href="/projecten"
                className="relative inline-flex items-center justify-between sm:justify-start space-x-3 whitespace-nowrap hover:scale-[1.02] px-5 sm:px-7 py-3.5 border border-[#8C6D4F] bg-[#120F0C]/80 hover:border-[#D4AF37] text-[#EAD8C7] hover:text-[#FFF5EB] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.18)]"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8D7C5]/40 to-transparent pointer-events-none" />
                <span>BEKIJK CASE STUDIES</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
                  ↗
                </span>
              </a>

              {/* Tweede knop: naar het contactformulier */}
              <a
                href="/contact"
                className="relative inline-flex items-center justify-between sm:justify-start space-x-2 sm:whitespace-nowrap hover:scale-[1.02] px-5 sm:px-7 py-3.5 border border-[#8C6D4F]/40 hover:border-[#8C6D4F] text-[#BFA895] hover:text-[#EAD8C7] text-[11px] font-medium leading-relaxed tracking-[0.16em] sm:tracking-[0.24em] uppercase transition-all duration-300"
              >
                <span>VRAAG EEN VRIJBLIJVEND VOORSTEL AAN</span>
                <span className="transform transition-transform duration-300 group-hover:translate-y-0.5 text-xs">
                  ↓
                </span>
              </a>
            </div>
          </div>

          {/* RIGHT: Floating Quote & Signature Card */}
          <div
            className="hero-citaat hidden xl:flex flex-col items-start pointer-events-auto z-20 select-none"
          >
            {/* 1. Quote Mark */}
            <span className="text-xl text-[#C99E5D] leading-none font-serif mb-2">
              “
            </span>

            {/* 2. Compact Two-Line Statement */}
            <div 
              className="text-[9.5px] font-medium tracking-[0.24em] uppercase text-[#E0D3C5] space-y-1 mb-3"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <p>DESIGN DAT BEWEEGT,</p>
              <p>TECHNIEK DIE WERKT.</p>
            </div>

            {/* 3. Gold Accent Line */}
            <div className="w-28 h-[1px] bg-gradient-to-r from-[#D4AF37] via-[#E8D7C5]/70 to-transparent shadow-[0_0_8px_rgba(212,175,55,0.4)] mb-2" />

            {/* 4. Fine Monoline Calligraphy Signature */}
            <div 
              className="text-[2.2rem] text-[#D8AB64] font-normal leading-none -ml-0.5"
              style={{ 
                fontFamily: "'Herr Von Muellerhoff', 'Allura', cursive",
                letterSpacing: '0.04em',
              }}
            >
              Afaf
            </div>
          </div>
        </div>

        {/* Bottom Spacer */}
        <div className="h-2" />
      </div>
    </section>
  );
}

export default HeroSection;
