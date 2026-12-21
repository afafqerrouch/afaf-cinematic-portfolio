# Afaf Qerrouech — cinematic portfolio

Een one-page portfolio in React, TypeScript en Tailwind CSS.
Opbouw en beweging komen uit het project `cinematic-portfolio` van @sl.devspace
(github.com/lohithadamisetti123/cinematic-portfolio). Alle teksten en foto's zijn van Afaf.

## Starten

Werkmap: de map van dit project.

```
npm install
npm run dev
```

Open daarna `http://localhost:5173/`.

Andere commando's: `npm run build` (maakt de map `dist` om online te zetten) en `npm run lint` (controleert de code met Oxlint).

## Waar pas je wat aan

| Wat | Bestand |
|---|---|
| Projecten | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Tijdlijn (ervaring) | `src/data/timeline.ts` |
| Cijfers onder de bio | `src/data/stats.ts` |
| Links in de menubalk, adressen en tabtitels | `src/data/navigation.ts` |
| Titel, rollen, citaat in de hero | `src/components/HeroSection.tsx` |
| Bio | `src/components/AboutSection.tsx` |
| E-mailadres en LinkedIn | bovenaan in `src/components/ContactSection.tsx` |
| Hero-foto | `public/images/hero-end.webp` (desktop) en `hero-mobile.webp` (gsm) |
| Foto's | `public/images/` |

## Adressen

Elke sectie heeft een eigen adres zonder hekje en een eigen naam in het tabblad:
`afaftech.be/over-mij`, `/projecten`, `/skills`, `/ervaring` en `/contact`.

- `src/hooks/useSectieAdres.ts` scrolt bij een klik naar de sectie en past het adres en de tabtitel aan.
- `vite.config.ts` maakt bij `npm run build` per sectie een kopie van de startpagina (`dist/contact.html` enz.), zodat het adres ook werkt als iemand er rechtstreeks naartoe surft.
- Oude adressen zoals `/#contact` en `/index.html` blijven werken en worden automatisch het nette adres.
- De demo's open je zonder bestandsnaam: `/melt/`, `/le-grand-chic/`, `/roast-co/` en `/dream-garden/lookbook`.

## Schermbreedtes

- Tot 1023 px (gsm en tablet): staande hero-foto bovenaan, een menuknop (`MobileMenu.tsx`) en de projectkaarten onder elkaar (`ProjectList.tsx`).
- Vanaf 1024 px (laptop en desktop): liggende hero-foto rechts, de gewone menubalk en de stapelkaarten (`ProjectStack.tsx`).

## Snelheid

- De hero staat meteen op het scherm. De secties eronder laden bij de eerste actie van de bezoeker (scrollen, tikken, een toets) of vanzelf na 3 seconden. Dat staat in `src/App.tsx`.
- De animaties van de hero zijn gewone CSS (`src/index.css`), zonder extra JavaScript.
- Meten doe je in Chrome: F12 → tabblad Lighthouse → "Analyze page load", één keer voor Mobile en één keer voor Desktop.

## Online zetten

De site staat op `afaftech.be` via GitHub Pages. Bij elke push naar de branch `main` bouwt GitHub de site en zet ze online
(`.github/workflows/publiceer.yml`).

In `public/` staan bestanden die ongewijzigd mee online gaan:

| Bestand of map | Waarvoor |
|---|---|
| `CNAME` | koppelt de site aan het domein afaftech.be |
| `google8852df601151d263.html` | bewijs voor Google Search Console; niet verwijderen |
| `robots.txt`, `sitemap.xml` | voor zoekmachines |
| `404.html` | pagina bij een adres dat niet bestaat |
| `roast-co/` en `bundels/` | de live demo van Roast & Co. (kant-en-klaar gebouwd) |
| `melt/`, `dream-garden/`, `le-grand-chic/` | de demo's van MELT., Dream Garden en Le Grand Chic (gewone HTML, CSS en JavaScript) |

## Structuur

```
src/
├── components/   één component per bestand, bestandsnaam = componentnaam
├── data/         de inhoud van de site
├── types/        de TypeScript-types van die inhoud
├── hooks/        usePrefersReducedMotion
├── App.tsx
├── index.css
└── main.tsx
public/images/    hero-end.webp, hero-mobile.webp, portrait-about.webp
```

## Regels uit de cursus React Full Stack (In2Sites) die hier gevolgd zijn

- Vite met de template `react-ts`, Oxlint als linter (hoofdstuk 02).
- Tailwind CSS via `@tailwindcss/vite`; `src/index.css` begint met `@import "tailwindcss";` (hoofdstuk 06).
- Componenten als `function Naam() {}` met onderaan `export default Naam;`, één per bestand (hoofdstuk 05).
- Afbeeldingen in `public/images/`, in de code als `/images/...` met een `alt` (hoofdstuk 06).
- Types in `src/types/`, lijsten met `.map()` en een `key` (hoofdstukken 08 en 09).

## Wat niet in de cursus staat

| Package | Waarvoor |
|---|---|
| `framer-motion` | alle animaties: tekst die binnenkomt, het portret dat meedraait, de gouden lijn in de tijdlijn |
| `lenis` | vloeiende scroll in de stapelkaarten (`ScrollStack.tsx`) |
| `@fontsource/...` | de lettertypes Bebas Neue, Montserrat en Herr Von Muellerhoff uit het project zelf, zonder Google Fonts |

`ScrollStack.tsx` is het moeilijkste bestand: het rekent bij elke scroll uit waar elke kaart moet staan.
Je hoeft het niet te wijzigen om projecten toe te voegen.

## Toegankelijkheid

- Wie "minder beweging" heeft ingesteld, ziet de hero-foto meteen, zonder inzoom.
- Op gsm en tablet staat het staande beeld `hero-mobile.webp`.
- Het contactformulier opent het e-mailprogramma van de bezoeker; het adres staat ook leesbaar op de pagina.

## Nog niet gedaan

- Op gsm is er geen menu: de links in de menubalk zijn alleen op desktop zichtbaar.
- Oxlint geeft één waarschuwing in `ScrollStack.tsx` (een ref in de opruimfunctie). De site werkt ermee.
