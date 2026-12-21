import { defineConfig } from 'vite';
import type { Connect, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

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

function zoalsOnline(): Plugin {
  return {
    name: 'zoals-online',
    configureServer(server) {
      server.middlewares.use(nietGevonden);
    },
    configurePreviewServer(server) {
      server.middlewares.use(nietGevonden);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), zoalsOnline()],
  // Vite zoekt bij het starten naar pakketten om klaar te zetten.
  // Alleen onze eigen index.html telt mee, niet de kant-en-klare demo's in public/.
  optimizeDeps: {
    entries: ['index.html'],
  },
});
