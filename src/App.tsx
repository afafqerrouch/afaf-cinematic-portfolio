// App: de bovenste component. Ze zet de zes secties onder elkaar.
import { lazy, Suspense, useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import CustomCursor from './components/CustomCursor';

// De hero staat meteen op het scherm. De secties eronder worden apart gedownload,
// zodat de eerste weergave sneller klaar is (vooral op gsm).
const AboutSection = lazy(() => import('./components/AboutSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const ExperienceSection = lazy(() => import('./components/ExperienceSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

// Wat de bezoeker kan doen om de rest van de pagina te laten laden.
const EERSTE_ACTIES = ['scroll', 'wheel', 'mousemove', 'touchstart', 'pointerdown', 'keydown'];
const WACHTTIJD_MS = 3000;

function App() {
  // De rest laadt bij de eerste actie van de bezoeker, of vanzelf na 3 seconden.
  // Staat er al een anker in het adres (bv. #contact), dan laadt alles meteen.
  const [toonRest, setToonRest] = useState(() => window.location.hash.length > 1);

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

  // Klikte de bezoeker op een menulink voor de secties geladen waren?
  // Dan scrollen we alsnog naar de juiste sectie zodra ze er staat (we kijken maximaal 2 seconden).
  useEffect(() => {
    if (!toonRest) return;

    const start = performance.now();
    let frame = 0;

    const zoek = () => {
      const id = window.location.hash.slice(1);
      const sectie = id && id !== 'top' ? document.getElementById(id) : null;

      if (sectie) {
        sectie.scrollIntoView();
      } else if (performance.now() - start < 2000) {
        frame = window.requestAnimationFrame(zoek);
      }
    };

    frame = window.requestAnimationFrame(zoek);
    return () => window.cancelAnimationFrame(frame);
  }, [toonRest]);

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
            <SkillsSection />
            <ExperienceSection />
          </Suspense>
        )}
      </main>
      {toonRest && (
        <Suspense fallback={null}>
          <ContactSection />
        </Suspense>
      )}
    </div>
  );
}

export default App;
