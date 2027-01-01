// App: de bovenste component. Ze zet de zes secties onder elkaar
// en onthoudt welk pakket de bezoeker koos, zodat het contactformulier dat al invult.
import { lazy, Suspense, useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import CustomCursor from './components/CustomCursor';
import useSectieAdres from './hooks/useSectieAdres';

// De hero staat meteen op het scherm. De secties eronder worden apart gedownload,
// zodat de eerste weergave sneller klaar is (vooral op gsm).
const AboutSection = lazy(() => import('./components/AboutSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

// Wat de bezoeker kan doen om de rest van de pagina te laten laden.
const EERSTE_ACTIES = ['scroll', 'wheel', 'mousemove', 'touchstart', 'pointerdown', 'keydown'];
const WACHTTIJD_MS = 3000;

function App() {
  // De rest laadt bij de eerste actie van de bezoeker, of vanzelf na 3 seconden.
  // Staat er al een sectie in het adres (bv. /contact), dan laadt alles meteen.
  const [toonRest, setToonRest] = useState(() => window.location.pathname !== '/' || window.location.hash.length > 1);

  // Het pakket dat de bezoeker aanklikte in de sectie "Diensten & pakketten" ('' = nog niets gekozen).
  const [gekozenPakket, setGekozenPakket] = useState('');

  useEffect(() => {
    if (toonRest) return;

    const laad = () => setToonRest(true);
    const timer = window.setTimeout(laad, WACHTTIJD_MS);
    EERSTE_ACTIES.forEach((actie) => window.addEventListener(actie, laad, { once: true, passive: true }));

    return () => {
      window.clearTimeout(timer);
      EERSTE_ACTIES.forEach((actie) => window.removeEventListener(actie, laad));
    };
  }, [toonRest]);

  // Elke sectie heeft een eigen adres (bv. /contact) en een eigen naam in het tabblad.
  useSectieAdres();

  return (
    <div className="w-full min-h-screen bg-black text-[#E8DFD8] selection:bg-[#cbb59d] selection:text-black">
      <CustomCursor />
      {/* main = de hoofdinhoud; de voettekst met het contactformulier staat erbuiten */}
      <main>
        <HeroSection />
        {toonRest && (
          <Suspense fallback={null}>
            <AboutSection />
            <ProjectsSection />
            <ServicesSection onKiesPakket={setGekozenPakket} />
            <SkillsSection />
          </Suspense>
        )}
      </main>
      {toonRest && (
        <Suspense fallback={null}>
          <ContactSection gekozenPakket={gekozenPakket} onKiesPakket={setGekozenPakket} />
        </Suspense>
      )}
    </div>
  );
}

export default App;
