// De reis van het carnet = één master-tijdlijn (paused).
// Truc: tijdlijn-tijd = scrollpositie / 1000. Zo zetten we elke animatie precies op de
// scrollplek waar ze hoort (gemeten met ScrollTrigger), en bouwen we opnieuw bij resize.
//
// Het reizende carnet = HETZELFDE mesh als in de boog (arc.detached = index).
// `rig` beschrijft zijn plek in schermverhoudingen (nx = deel van zichtbare breedte, ny = deel van hoogte),
// zodat de tijdlijn niet afhangt van de schermgrootte.
import { CARNET_H, CARNET_W } from './carnet.js';
import { patronPhrase } from './reveal-pages.js';

const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const DEG = Math.PI / 180;

export function createJourney({ stage, arc, storm, getCurrent, onTopChange, els }) {
  // open = kaft open (0..1), alleen zichtbaar bij carnets met binnenpagina (bv. Jupes → de rok)
  const rig = { nx: 0, ny: 0, z: 0, s: 1.12, rx: 0, ry: 0, rz: 0, o: 1, open: 0, draw: 0, pop: 0 };
  const fx = { shade: 0, nr4: 0 };     // DOM-effecten die mee-scrubben
  let tl = null;
  let atTop = true;
  let step = -1;

  // ---------- vaste ScrollTriggers (pin + metingen) ----------
  const pinST = ScrollTrigger.create({
    trigger: els.methode, start: 'top top', end: '+=300%', pin: true, pinSpacing: true,
    onUpdate: self => setStep(Math.min(2, Math.floor(self.progress * 3 - 0.0001)), self.direction),
    onLeave: () => setActiveIcon(3),
    onEnterBack: self => setStep(Math.min(2, Math.floor(self.progress * 3)), -1),
  });
  const stormST = ScrollTrigger.create({ trigger: els.atelier, start: 'top bottom', end: 'bottom top' });
  const formST = ScrollTrigger.create({ trigger: els.formations, start: 'top bottom', end: 'top top' });

  // startstand van de stap-titels via GSAP (niet via CSS-transform, anders telt GSAP dubbel)
  document.documentElement.classList.add('has-journey');
  els.titles.forEach((t, i) => gsap.set(t, { yPercent: i ? 110 : 0, visibility: 'visible' }));

  // ---------- stap-tekst: maskerreveal (omhoog uit, van onder in) ----------
  function setStep(k, dir = 1) {
    if (k < 0) k = 0;
    if (k === step) return;
    const prev = step;
    step = k;
    // snel scrollen = meerdere wissels kort na elkaar → lopende tekst-animaties eerst stoppen
    gsap.killTweensOf([...els.titles, ...els.labels, els.stepNr]);
    els.titles.forEach((t, i) => {
      if (i === k) gsap.fromTo(t, { yPercent: prev < 0 ? 0 : (dir > 0 ? 110 : -110) }, { yPercent: 0, duration: 0.6, ease: 'power3.out', delay: prev < 0 ? 0 : 0.12 });
      else if (i === prev) gsap.fromTo(t, { yPercent: 0 }, { yPercent: dir > 0 ? -110 : 110, duration: 0.45, ease: 'power2.in' });
      else gsap.set(t, { yPercent: i < k ? -110 : 110 });
    });
    els.labels.forEach((l, i) => gsap.to(l, { autoAlpha: i === k ? 1 : 0, y: i === k ? 0 : 8, duration: 0.4 }));
    els.stepNr.textContent = String(k + 1).padStart(2, '0');
    gsap.fromTo(els.stepNr, { yPercent: 30 * dir, opacity: 0 }, { yPercent: 0, opacity: 0.4, duration: 0.6, ease: 'power3.out' });
    setActiveIcon(k);
  }
  function setActiveIcon(k) {
    els.icons.forEach((ic, i) => ic.classList.toggle('is-active', i === k));
  }

  // ---------- tijdlijn opbouwen op basis van gemeten scrollposities ----------
  function build() {
    const Y = window.innerHeight;
    const portrait = stage.state.aspect < 0.85;
    const cfg = arc.cfg;
    const baseNy = cfg.baseY / stage.state.visH;
    const T = px => px / 1000;

    const P0 = pinST.start, P1 = pinST.end;       // pin van "La méthode"
    const S0 = stormST.start, S1 = stormST.end;   // storm-sectie in beeld
    const F0 = formST.start;                       // "Nos formations" komt binnen

    tl?.kill();
    tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    gsap.set(rig, { nx: 0, ny: baseNy, z: 0, s: 1.12, rx: 0, ry: 0, rz: 0, o: 1, open: 0, draw: 0, pop: 0 });
    gsap.set(arc, { hidden: 0 });
    gsap.set(storm, { p: 0 });
    gsap.set(fx, { shade: 0, nr4: 0 });

    // 1) hero → méthode: carnet vliegt omhoog/rechts en draait 25° schuin; boog vervaagt en zakt weg
    const methodePos = portrait ? { nx: 0, ny: -0.1, s: 1.05 } : { nx: 0.17, ny: -0.01, s: 1.3 };
    tl.to(rig, { ...methodePos, ry: -25, rz: 3, duration: T(P0), ease: 'power2.inOut' }, 0);
    tl.to(arc, { hidden: 1, duration: T(P0 * 0.6), ease: 'power2.in' }, 0);

    // 2) gepinde méthode: bij elke stap flipt het carnet 180° (voor ↔ achter) + achtergrond iets donkerder
    const stepPx = (P1 - P0) / 3;
    [1, 2].forEach(k => {
      const b = P0 + k * stepPx;
      // absolute waarden (geen "+=") zodat terugscrollen/springen altijd klopt: -25 → 155 → 335
      tl.to(rig, { ry: -25 + k * 180, duration: T(stepPx * 0.5), ease: 'power2.inOut' }, T(b - stepPx * 0.25));
      tl.to(fx, { shade: k * 0.09, duration: T(stepPx * 0.5), ease: 'power1.inOut' }, T(b - stepPx * 0.25));
    });

    // 2b) stap 1 – "Du patron à la jupe" (alleen carnets met binnenpagina, nu Jupes):
    //     kaft open → patroon tekent zich → rok stijgt op uit het patroon → even tonen → rok zakt terug → kaft dicht.
    //     Alles gescrubd op de scroll (terugscrollen = achteruit). Flip naar stap 2 start op 75 %.
    const at = f => T(P0 + stepPx * f), len = f => T(stepPx * f);
    tl.to(rig, { open: 1, duration: len(0.17), ease: 'power2.inOut' }, at(0.03));   // kaft open
    tl.to(rig, { draw: 1, duration: len(0.26), ease: 'none' },         at(0.14));   // patroon tekent zich
    tl.to(rig, { pop: 1,  duration: len(0.14), ease: 'power2.out' },   at(0.36));   // rok stijgt op
    tl.to(rig, { pop: 0,  duration: len(0.06), ease: 'power2.in' },    at(0.58));   // rok zakt terug in de pagina
    tl.to(rig, { open: 0, duration: len(0.11), ease: 'power2.inOut' }, at(0.62));   // kaft dicht

    // 3) storm: naar het midden, tollen (2 omwentelingen → eindigt met de voorkant), spiraal van naaigerei
    const sIn = Math.max(P1, S0);
    tl.to(rig, { nx: 0, ny: 0, s: portrait ? 1 : 0.95, rz: 0, duration: T(Y * 0.5), ease: 'power2.inOut' }, T(sIn));
    tl.to(rig, { ry: 1080, rx: 360, duration: T(S1 - sIn - Y * 0.3), ease: 'power1.inOut' }, T(sIn));
    tl.to(storm, { p: 1, duration: T(S1 - sIn - Y * 0.1), ease: 'none' }, T(sIn));
    tl.to(fx, { nr4: 1, duration: T(S1 - S0), ease: 'none' }, T(S0));

    // 4) LANDING op de eigen kaart in "Nos formations"
    //    We meten het beeldvak van de kaart. Een kaart beweegt lineair met de scroll over het scherm,
    //    dus in de laatste strook volgt het carnet de kaart lineair → pixel-exact op scrollpositie yL.
    const W = window.innerWidth;
    const m = els.modules[getCurrent()];
    els.shop.reveal(m.nr);                                  // gsm: kaart in de swipe-rij in beeld
    const img = els.shop.card(m.nr).querySelector('.card__img');
    const r = img.getBoundingClientRect();
    const pageTop = r.top + window.scrollY;
    const cx = r.left + r.width / 2;
    const cyAt = s => pageTop + r.height / 2 - s;           // schermpositie (px) bij scrollpositie s
    const toNx = px => (px - W / 2) / W;
    const toNy = px => -(px - Y / 2) / Y;
    const landS = (r.height / Y) * stage.state.visH / CARNET_H / cfg.scale;   // 3D-hoogte = beeldhoogte

    const maxScroll = ScrollTrigger.maxScroll(window);
    yL = Math.min(maxScroll - 1, Math.max(S1, pageTop + r.height / 2 - Y * 0.55));   // kaart iets boven het midden
    const yA = yL - Y * 0.18;                               // begin van de "nadeining"
    const fallStart = Math.min(S1 - Y * 0.3, yA - Y * 0.25);

    tl.to(rig, { nx: toNx(cx), ny: toNy(cyAt(yA)), s: landS * 1.08, duration: T(yA - fallStart), ease: 'power2.in' }, T(fallStart));
    tl.to(rig, { ny: toNy(cyAt(yL)), duration: T(yL - yA), ease: 'none' }, T(yA));
    tl.to(rig, { s: landS, duration: T(yL - yA), ease: 'back.out(1.6)' }, T(yA));
    // na de landing blijft het carnet "aan de kaart vastgeplakt" tot het verdwijnt (crossfade in sync)
    tl.to(rig, { ny: toNy(cyAt(yL + Y)), duration: T(Y), ease: 'none' }, T(yL));
    landedCard = els.shop.card(m.nr);

    // gouden onderschrift in de méthode volgt de gekozen module ("Du patron à la robe", "Du patron au caftan" …)
    if (els.revealLabel) {
      els.revealLabel.querySelector('.label').textContent = `Module ${m.nr} · ${m.title}`;
      const [a, b] = patronPhrase(m).split(/ (?=(?:à|au) )/);    // "Du patron" | "à la jupe"
      els.revealLabel.querySelector('.methode__reveal-title').innerHTML = `${a}<br>${b}`;
    }

    sync(true);
  }

  // ---------- landing: carnet ↔ statische kaartafbeelding (crossfade 0,15 s) ----------
  let yL = Infinity, landedCard = null, landed = null, waitingCard = null;
  const fade = { v: 1 };
  function updateLanding(y, force) {
    const isLanded = y >= yL;
    // de kaart van de gekozen module is leeg tot het carnet erop landt
    if (waitingCard !== landedCard) {
      waitingCard?.classList.remove('is-waiting');
      waitingCard = landedCard;
      landed = null;
    }
    if (isLanded === landed && !force) return;
    landed = isLanded;
    waitingCard?.classList.toggle('is-waiting', !isLanded);
    gsap.to(fade, { v: isLanded ? 0 : 1, duration: 0.15, ease: 'none', overwrite: true });
  }

  // ---------- elke scroll: tijdlijn op de juiste tijd zetten ----------
  function sync(force) {
    if (!tl) return;
    const y = window.scrollY;
    const top = y < 4;
    if (top !== atTop) {
      atTop = top;
      if (!top) {
        // carnet losmaken uit de boog: lopende draai stoppen en precies op de actieve module zetten
        gsap.killTweensOf(arc, 'pos');
        arc.pos = Math.round(arc.pos);
        arc.detached = getCurrent();
      } else {
        arc.detached = -1;
      }
      onTopChange(top);
      // landingsplek hangt af van de gekozen module → opnieuw meten (build roept sync opnieuw aan)
      if (!top && els.modules[arc.detached].nr !== landedCard?.dataset.card) { build(); return; }
    }
    tl.time(y / 1000);
    updateLanding(y, force);
    stage.state.active = y < tl.duration() * 1000 + window.innerHeight;
  }

  ScrollTrigger.addEventListener('refresh', build);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: sync });
  build();

  // ---------- per frame: rig toepassen op het reizende carnet ----------
  return {
    rig,
    apply() {
      if (arc.detached >= 0) {
        const c = arc.carnets[arc.detached];
        const sw = stage.state.visW, sh = stage.state.visH;
        c.position.set(rig.nx * sw, rig.ny * sh, rig.z);
        c.rotation.set(rig.rx * DEG, rig.ry * DEG, rig.rz * DEG);
        c.scale.setScalar(arc.cfg.scale * rig.s);
        c.setOpacity(rig.o * fade.v);
        if (c.userData.cover) {
          // open: recht naar de kijker draaien (de 25° kanteling weg), een halve breedte naar rechts
          // (kaft + pagina samen op de plek van het carnet) en iets groter
          Object.assign(c.userData, { open: rig.open, draw: rig.draw, pop: rig.pop });
          c.rotation.y += rig.open * 25 * DEG;
          c.position.x += rig.open * CARNET_W * 0.5 * arc.cfg.scale * rig.s;
          c.scale.multiplyScalar(1 + rig.open * 0.14);   // open boek = hoofdmoment → iets groter
          c.applyOpen(performance.now() / 1000);
        }
        // gouden onderschrift naast de opgestegen rok
        if (els.revealLabel) els.revealLabel.style.opacity = c.userData.cover ? rig.pop : 0;
        storm.center.set(c.position.x, c.position.y, c.position.z);
      }
      storm.update();
      els.shade.style.opacity = fx.shade;
      els.nr4.style.transform = `translate3d(${(1 - fx.nr4 * 2) * 60}vw, 0, 0)`;
    },
    get step() { return step; },
    get landingY() { return yL; },
  };
}
