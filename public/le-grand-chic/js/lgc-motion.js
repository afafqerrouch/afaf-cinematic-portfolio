// Ingang van de motion-homepage.
// Three.js en alle 3D-modules worden pas met import() geladen als 3D echt gebruikt wordt
// (niet bij "reduced motion", niet zonder WebGL) → snellere eerste weergave.
import { createHeroText } from './ui/hero-text.js';
import { initPillnav } from './ui/pillnav.js';
import { renderShop } from './ui/shop.js';
import { initParcours } from './ui/parcours.js';

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
gsap.registerPlugin(ScrollTrigger);

const AUTOPLAY_S = 3.5;
// testvlaggen: ?reduced (gedrag zoals prefers-reduced-motion) en ?nowebgl (fallback zonder 3D)
const params = new URLSearchParams(location.search);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('reduced');
const forceNoGL = params.has('nowebgl');
const html = document.documentElement;
if (reduced) html.classList.add('reduced-motion');

// WebGL beschikbaar? (zonder Three.js te laden)
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

// ---------- smooth scroll (Lenis) gekoppeld aan ScrollTrigger ----------
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
ScrollTrigger.config({ ignoreMobileResize: true });
const scrollTo = target => (lenis ? lenis.scrollTo(target, { duration: 1.4 }) : target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));

document.querySelectorAll('a[href^="#"]').forEach(a => {
  if (a.closest('.pillnav')) return;            // pill-nav regelt dit zelf
  const target = a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'));
  if (target) a.addEventListener('click', e => { e.preventDefault(); scrollTo(target); });
});

// ---------- data + textures ----------
const data = await fetch('js/data/formations.json').then(r => r.json());
const modules = data.modules;
const hero = document.querySelector('.hero');
const shop = renderShop(document.querySelector('#formations'), data);
const heroText = createHeroText(hero, reduced);
heroText.init(modules[0]);

const loaderLine = document.querySelector('.loader__line');
let stage = null, arc = null, storm = null, journey = null, pack = null, createJourney = null;

// 3D opzetten; lukt iets niet (geen WebGL, textuur kapot …) → nette fallback met afbeeldingen
async function setup3D() {
  const [{ createStage }, { createArc }, { makeBackTexture }, { createStorm }, journeyMod, { createPack }, reveal] = await Promise.all([
    import('./scene/stage.js'), import('./scene/arc.js'), import('./scene/back-texture.js'),
    import('./scene/storm.js'), import('./scene/journey.js'), import('./scene/pack.js'),
    import('./scene/reveal-pages.js'),
  ]);
  createJourney = journeyMod.createJourney;
  stage = createStage(document.querySelector('.stage'));
  const { THREE } = stage;
  const manager = new THREE.LoadingManager();
  manager.onProgress = (_u, done, total) => loaderLine.style.setProperty('--p', done / total);
  const loader = new THREE.TextureLoader(manager);
  const loadOnce = url => new Promise((res, rej) => loader.load(url, t => {
    if (!stage) return;                          // 3D intussen afgebroken → niets meer doen
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = stage.renderer.capabilities.getMaxAnisotropy();
    res(t);
  }, undefined, rej));
  // één keer opnieuw proberen: een los mislukt beeld mag niet meteen de hele 3D uitschakelen
  const load = url => loadOnce(url).catch(() => loadOnce(url + (url.includes('?') ? '&' : '?') + 'retry=1'));
  // niet-essentieel (storm-voorwerpen): lukt het niet, dan gewoon zonder dat voorwerp
  const loadOptional = url => load(url).catch(() => { console.warn('[LGC] overgeslagen:', url); return null; });
  // naaivoorwerpen (S01–S12) + modelisme-gereedschap (img/tools) voor de storm rond het carnet
  // op vraag: de outils = de 12 naaivoorwerpen (img/sprites) + de échte équerre (T07, naar de foto)
  const toolUrls = ['T07'].map(t => `img/tools/${t}.webp`);
  const spriteUrls = Array.from({ length: 12 }, (_, i) => `img/sprites/S${String(i + 1).padStart(2, '0')}.webp`);
  // gedeeld voor carnets die opengaan: het logo (schutblad) en de zachte schaduw
  const anyReveal = modules.some(m => m.reveal);
  const logoTex = anyReveal ? await load('img/logo-lgc.png') : null;
  const shadowTex = anyReveal ? reveal.makeShadowTexture() : null;
  await Promise.all([document.fonts.load('600 34px "Cormorant Garamond"'), document.fonts.load('italic 500 44px "Cormorant Garamond"'), document.fonts.load('500 17px Barlow')]);

  const [textures, spriteTextures] = await Promise.all([
    Promise.all(modules.map(async m => {
      const back = await load(m.back);
      // achterkant = beeld + programmatekst (canvas-textuur)
      // "Du patron à la jupe": alleen modules met "reveal" in de data (nu module 1)
      let inside = null;
      if (m.reveal) {
        const pattern = reveal.makePatternPage(m, stage.renderer);
        inside = {
          page: pattern.texture, draw: pattern.draw,
          endpaper: reveal.makeEndpaper(logoTex.image, m, stage.renderer),
          garment: await load(m.reveal),
          shadow: shadowTex,
        };
      }
      return { front: await load(m.front), back: await makeBackTexture(back.image, m, modules, stage.renderer), inside };
    })),
    Promise.all([
      ...spriteUrls.map(loadOptional),
      // gereedschap groter tonen in de storm (linialen en équerres zijn in het echt groot)
      ...toolUrls.map(u => loadOptional(u).then(t => { if (t) t.userData.big = true; return t; })),
    ]),
  ]);
  arc = createArc(stage, modules, textures);
  storm = createStorm(stage, spriteTextures.filter(Boolean));
  pack = createPack(stage, modules, textures);
}

if (!reduced) {
  if (forceNoGL || !hasWebGL()) {
    html.classList.add('no-webgl');
  } else {
    try { await setup3D(); }
    catch (err) {
      console.warn('[LGC] 3D niet beschikbaar, fallback met afbeeldingen', err);
      stage?.renderer.dispose();
      stage = arc = storm = pack = null;
      html.classList.add('no-webgl');
    }
  }
}
initParcours(document.querySelector('#parcours'), data, pack);
html.classList.add('is-loaded');

// ---------- hero-carrousel ----------
let current = 0;
const fallbackImg = hero.querySelector('.hero__fallback');
const methodeStill = document.querySelector('.methode__still');   // carnet in de statische méthode (fallback)

function centerOfActive() {
  if (arc) return stage.toScreen(arc.carnets[current]);
  const r = fallbackImg.getBoundingClientRect(), hr = hero.getBoundingClientRect();
  return { x: r.left + r.width / 2 - hr.left, y: r.top + r.height / 2 - hr.top };
}

function goTo(index, dir) {
  const n = modules.length;
  const next = ((index % n) + n) % n;
  if (next === current) return;
  if (arc && arc.detached >= 0) return;   // carnet is op reis: boog staat stil
  dir ??= Math.sign(arc ? arc.offsetOf(next) : next - current) || 1;
  const center = centerOfActive();   // vóór de wissel: het huidige carnet staat nog in het midden
  current = next;
  heroText.show(modules[current], dir, center);
  if (arc) {
    // kortste weg rond de boog
    const target = arc.pos + arc.offsetOf(current);
    // overwrite 'auto' = alleen andere `pos`-tweens stoppen (true zou ook de scroll-tijdlijn op `arc.hidden` breken)
    gsap.to(arc, { pos: target, duration: 0.8, ease: 'power3.inOut', overwrite: 'auto' });  } else if (reduced) {
    fallbackImg.src = modules[current].front;
    methodeStill.src = modules[current].front;
    fallbackImg.alt = '';
  } else {
    // zonder WebGL: 2D-wissel met GSAP (oud beeld schuift weg, nieuw komt binnen)
    gsap.timeline()
      .to(fallbackImg, { xPercent: -30 * dir, opacity: 0, rotation: -6 * dir, duration: 0.3, ease: 'power2.in' })
      .add(() => { fallbackImg.src = methodeStill.src = modules[current].front; })
      .fromTo(fallbackImg, { xPercent: 30 * dir, opacity: 0, rotation: 6 * dir }, { xPercent: 0, opacity: 1, rotation: 0, duration: 0.5, ease: 'power3.out' });
  }
  restartAutoplay();
}
const next = () => goTo(current + 1, 1);
const prev = () => goTo(current - 1, -1);

hero.querySelector('[data-hero-next]').addEventListener('click', next);
hero.querySelector('[data-hero-prev]').addEventListener('click', prev);

// toetsenbord: pijltjes zolang de hero in beeld is (en je niet in een veld typt)
let heroInView = true;
window.addEventListener('keydown', e => {
  if (!heroInView || e.target.closest('input, textarea, select')) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
});

// klik op een zijcarnet (raycast, want het canvas zelf vangt geen klikken) + swipe op gsm
let down = null;
hero.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
hero.addEventListener('pointerup', e => {
  if (!down) return;
  const dx = e.clientX - down.x, dy = e.clientY - down.y;
  down = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); return; }
  if (Math.abs(dx) < 8 && arc && !e.target.closest('a, button')) {
    const hit = stage.pick(e.clientX, e.clientY, arc.carnets);
    let o = hit?.object;
    while (o && o.userData.index === undefined) o = o.parent;
    if (!o) return;
    if (o.userData.index !== current) goTo(o.userData.index);
  }
});
// (het carnet opengaan gebeurt niet hier in de hero, maar in "La méthode" → zie journey.js)
hero.addEventListener('pointermove', e => {
  if (!arc || e.pointerType !== 'mouse') return;
  const hit = !e.target.closest('a, button') && stage.pick(e.clientX, e.clientY, arc.carnets);
  hero.style.cursor = hit ? 'pointer' : '';
});

// ---------- autoplay (3,5 s), pauze bij hover/focus, aan/uit-knop ----------
const apBtn = hero.querySelector('[data-hero-autoplay]');
const apFill = hero.querySelector('.autoplay__fill');
let autoplayOn = !reduced;
let hovering = false, focused = false, atTop = true;
const apTween = gsap.fromTo(apFill, { scaleX: 0 }, { scaleX: 1, duration: AUTOPLAY_S, ease: 'none', paused: true, onComplete: next });

function updateAutoplay() {
  const run = autoplayOn && !hovering && !focused && heroInView && atTop;
  run ? apTween.play() : apTween.pause();
}
function restartAutoplay() { apTween.restart(); updateAutoplay(); }

apBtn.setAttribute('aria-pressed', String(autoplayOn));
apBtn.addEventListener('click', () => {
  autoplayOn = !autoplayOn;
  apBtn.setAttribute('aria-pressed', String(autoplayOn));
  if (!autoplayOn) gsap.set(apFill, { scaleX: 0 });
  restartAutoplay();
});
hero.addEventListener('mouseenter', () => { hovering = true; updateAutoplay(); });
hero.addEventListener('mouseleave', () => { hovering = false; updateAutoplay(); });
hero.addEventListener('focusin', () => { focused = true; updateAutoplay(); });
hero.addEventListener('focusout', () => { focused = false; updateAutoplay(); });

ScrollTrigger.create({
  trigger: hero, start: 'top top', end: 'bottom top',
  onToggle: self => {
    heroInView = self.isActive;                      // (3D pauzeren regelt journey.js)
    updateAutoplay();
  },
});
updateAutoplay();

// ---------- naaivoorwerpen: zweven + parallax op de muis (±12 px) ----------
const sprites = [...hero.querySelectorAll('.sprite')];
if (!reduced) {
  sprites.forEach((s, i) => {
    gsap.to(s, { y: '+=10', duration: 2.6 + i * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  const movers = sprites.map(s => ({
    depth: parseFloat(s.dataset.depth || 0.5),
    x: gsap.quickTo(s, 'x', { duration: 0.8, ease: 'power3.out' }),
  }));
  const moversY = sprites.map(s => gsap.quickTo(s, 'marginTop', { duration: 0.8, ease: 'power3.out' }));
  hero.addEventListener('mousemove', e => {
    const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
    movers.forEach((m, i) => { m.x(-nx * 24 * m.depth); moversY[i](-ny * 24 * m.depth); });
  });
}

// ---------- reis van het carnet (fase 4) ----------
const methode = document.querySelector('#methode');
if (arc) {
  journey = createJourney({
    stage, arc, storm,
    getCurrent: () => current,
    onTopChange: top => {
      atTop = top;
      updateAutoplay();
    },
    els: {
      methode,
      atelier: document.querySelector('#atelier'),
      formations: document.querySelector('#formations'),
      titles: [...methode.querySelectorAll('.methode__title')],
      labels: [...methode.querySelectorAll('.methode__label')],
      icons: [...methode.querySelectorAll('.methode__icon')],
      stepNr: methode.querySelector('[data-step-nr]'),
      shade: methode.querySelector('.methode__shade'),
      nr4: document.querySelector('.atelier__nr'),
      revealLabel: methode.querySelector('.methode__reveal'),
      modules,
      shop,
    },
  });
}
// zonder 3D-reis: secties gewoon laten verschijnen (infaden + 24 px omhoog), behalve bij reduced motion
if (!arc && !reduced) {
  gsap.utils.toArray('.methode__title, .methode__still, .card, .pick li, .pack, .mini').forEach(el => {
    gsap.from(el, { opacity: 0, y: 24, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
}

// header krijgt een crème balk zodra de hero voorbij is
const siteHeader = document.querySelector('.site-header');
ScrollTrigger.create({
  trigger: hero, start: 'bottom top+=80',
  // geen onToggle: op de allerlaatste scrollpixel is een trigger met end 'max' niet meer "actief"
  onEnter: () => siteHeader.classList.add('is-solid'),
  onLeaveBack: () => siteHeader.classList.remove('is-solid'),
});

// pill-nav pas NA de pin maken, anders kloppen de posities van de latere secties niet
initPillnav(document.querySelector('.pillnav'), scrollTo);
ScrollTrigger.sort();
ScrollTrigger.refresh();

// ---------- render-loop (één ticker voor GSAP, Lenis en Three.js) ----------
if (arc) {
  gsap.ticker.add(time => {
    arc.layout(time);
    journey.apply();
    pack.update(time);
    stage.render();
  });
}

// debug-handvat voor de testfase
window.LGC = { modules, goTo, arc, stage, storm, journey, pack };
