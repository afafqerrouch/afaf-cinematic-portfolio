import { useEffect } from 'react';
import { navItems } from '../data/navigation';

// Elke sectie heeft een eigen adres zonder hekje: afaftech.be/over-mij, afaftech.be/contact, ...
// Deze hook doet drie dingen:
// 1. een klik op een menulink scrolt naar de sectie en zet het nette adres in de adresbalk;
// 2. wie rechtstreeks naar zo'n adres surft (of terug/vooruit klikt), komt bij de juiste sectie uit;
// 3. het tabblad krijgt de naam van de sectie.
// Dit staat niet in de cursus: het gebruikt de History API van de browser (pushState en popstate).

const NAAM = 'Afaf Qerrouech';
const START_TITEL = document.title; // de titel uit index.html, voor de startpagina
const ZOEKTIJD_MS = 4000; // zo lang wachten we tot een sectie geladen is

// Maakt van een oud of slordig adres het nette adres:
// "/index.html" wordt "/", "/contact/" en "/contact.html" worden "/contact".
function netPad(pad: string): string {
  const net = pad.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/+$/, '');
  return net === '' ? '/' : net;
}

function useSectieAdres(): void {
  useEffect(() => {
    let frame = 0;

    // Zet de tabtitel en scrolt naar de sectie die bij het adres hoort.
    const toonSectie = (vloeiend: boolean) => {
      window.cancelAnimationFrame(frame);

      const item = navItems.find((navItem) => navItem.href === window.location.pathname);
      const behavior: ScrollBehavior = vloeiend ? 'smooth' : 'auto';

      if (!item) {
        document.title = START_TITEL;
        window.scrollTo({ top: 0, behavior });
        return;
      }

      document.title = `${item.title} · ${NAAM}`;

      // De secties onder de hero laden later. Staat de sectie er nog niet, dan kijken we opnieuw.
      const id = item.href.slice(1);
      const start = performance.now();

      const zoek = () => {
        const sectie = document.getElementById(id);

        if (sectie) {
          sectie.scrollIntoView({ behavior });
        } else if (performance.now() - start < ZOEKTIJD_MS) {
          frame = window.requestAnimationFrame(zoek);
        }
      };

      zoek();
    };

    // Een klik op een link naar een sectie: niet opnieuw laden, wel scrollen en het adres aanpassen.
    const bijKlik = (event: MouseEvent) => {
      // Ctrl-klik, middelste muisknop enz. laten we met rust: die openen een nieuw tabblad.
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const link = event.target.closest('a');
      if (!link || link.target === '_blank' || link.origin !== window.location.origin) return;

      const isSectie = link.pathname === '/' || navItems.some((navItem) => navItem.href === link.pathname);
      if (!isSectie) return;

      event.preventDefault();
      if (link.pathname !== window.location.pathname) {
        window.history.pushState(null, '', link.pathname);
      }

      const minderBeweging = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      toonSectie(!minderBeweging);
    };

    const bijTerugOfVooruit = () => toonSectie(false);

    // Oude adressen netjes maken: "/#contact" en "/index.html" blijven werken.
    const oudAnker = `/${window.location.hash.slice(1)}`;
    const vanAnker = navItems.find((navItem) => navItem.href === oudAnker);
    const pad = vanAnker ? vanAnker.href : netPad(window.location.pathname);

    if (vanAnker || pad !== window.location.pathname) {
      window.history.replaceState(null, '', pad);
    }

    toonSectie(false);

    document.addEventListener('click', bijKlik);
    window.addEventListener('popstate', bijTerugOfVooruit);

    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('click', bijKlik);
      window.removeEventListener('popstate', bijTerugOfVooruit);
    };
  }, []);
}

export default useSectieAdres;
