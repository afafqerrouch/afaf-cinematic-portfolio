import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import type { Connect, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { navItems } from './src/data/navigation.ts';

// De lokale server van Vite stuurt bij elk onbekend adres de startpagina terug.
// GitHub Pages doet dat niet: daar krijg je "404 niet gevonden".
// Voor de map /.well-known/ (waar tools zoals Lighthouse naar extra bestanden zoeken)
// doen we lokaal hetzelfde als online, zodat een meting thuis en online gelijk loopt.
const nietGevonden: Connect.NextHandleFunction = (req, res, next) => {
  if (req.url?.startsWith('/.well-known/')) {
    res.statusCode = 404;
    res.end('Niet gevonden');
    return;
  }
  next();
};

// GitHub Pages toont een pagina ook zonder "index.html" of ".html" in het adres:
// /melt/ geeft melt/index.html en /dream-garden/lookbook geeft dream-garden/lookbook.html.
// De lokale server doet dat niet voor de map public/, dus doen we het hier zelf.
const netteAdressen: Connect.NextHandleFunction = (req, _res, next) => {
  const [pad, vraag = ''] = (req.url ?? '').split('?');
  const laatsteDeel = pad.slice(pad.lastIndexOf('/') + 1);

  if (pad !== '/' && !laatsteDeel.includes('.')) {
    const bestand = pad.endsWith('/') ? `${pad}index.html` : `${pad}.html`;

    if (existsSync(join(import.meta.dirname, 'public', bestand))) {
      req.url = vraag ? `${bestand}?${vraag}` : bestand;
    }
  }
  next();
};

// Een adres dat niet bestaat (bv. /skilssss) geeft online de pagina "Pagina niet gevonden".
// De lokale server zou de startpagina tonen. Hier doen we lokaal hetzelfde als online:
// bestaat er in de opgegeven map geen pagina voor het adres, dan sturen we 404.html terug.
function onbekendAdres(map: string, secties: string[]): Connect.NextHandleFunction {
  return (req, res, next) => {
    const pad = (req.url ?? '').split('?')[0];
    const laatsteDeel = pad.slice(pad.lastIndexOf('/') + 1);

    // Bestanden (met een punt in de naam) en de eigen adressen van Vite (/@vite/...) slaan we over.
    const isPagina = pad !== '/' && !laatsteDeel.includes('.') && !pad.startsWith('/@');
    const bestand = pad.endsWith('/') ? `${pad}index.html` : `${pad}.html`;

    if (!isPagina || secties.includes(pad) || existsSync(join(map, bestand))) {
      next();
      return;
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.end(readFileSync(join(map, '404.html')));
  };
}

function zoalsOnline(): Plugin {
  const publicMap = join(import.meta.dirname, 'public');
  const distMap = join(import.meta.dirname, 'dist');
  const secties = navItems.map((item) => item.href);

  return {
    name: 'zoals-online',
    configureServer(server) {
      server.middlewares.use(nietGevonden);
      server.middlewares.use(netteAdressen);
      // Lokaal bestaan de secties alleen in de code, dus die geven we apart mee.
      server.middlewares.use(onbekendAdres(publicMap, secties));
    },
    configurePreviewServer(server) {
      server.middlewares.use(nietGevonden);
      // In dist/ staat na het bouwen voor elke sectie een eigen bestand.
      server.middlewares.use(onbekendAdres(distMap, []));
    },
  };
}

// De site is één pagina, maar elke sectie heeft een eigen adres (afaftech.be/contact).
// Na het bouwen maken we daarom per sectie een kopie van index.html: dist/contact.html enz.
// Zo vindt GitHub Pages het adres ook als iemand er rechtstreeks naartoe surft,
// en staat de naam van de sectie meteen in het tabblad.
function paginaPerSectie(): Plugin {
  return {
    name: 'pagina-per-sectie',
    apply: 'build',
    closeBundle() {
      const dist = join(import.meta.dirname, 'dist');
      const startpagina = readFileSync(join(dist, 'index.html'), 'utf8');

      for (const item of navItems) {
        // Een &-teken moet in HTML als &amp; geschreven worden.
        const titel = item.title.replace(/&/g, '&amp;');
        const pagina = startpagina.replace(/<title>.*?<\/title>/, `<title>${titel} · AfafTech</title>`);
        writeFileSync(join(dist, `${item.href.slice(1)}.html`), pagina);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), zoalsOnline(), paginaPerSectie()],
  // Vite zoekt bij het starten naar pakketten om klaar te zetten.
  // Alleen onze eigen index.html telt mee, niet de kant-en-klare demo's in public/.
  optimizeDeps: {
    entries: ['index.html'],
  },
});
