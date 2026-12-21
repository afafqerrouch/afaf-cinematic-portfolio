// Tekst + achtergrond van de hero bij een wissel:
//  - naam: oude letters schuiven omhoog uit een masker, nieuwe komen van onder (stagger per letter)
//  - groot outline-cijfer telt mee
//  - nieuwe accentkleur groeit als CIRKEL vanuit het middelste carnet, met ringen + gloed
const gsap = window.gsap;

// "Hauts & robes" → <span class=word><span class=char>H</span>…</span>
function splitChars(el, text) {
  el.textContent = '';
  text.toUpperCase().split(' ').forEach((w, wi, arr) => {
    const word = document.createElement('span');
    word.className = 'word';
    [...w].forEach(ch => {
      const c = document.createElement('span');
      c.className = 'char';
      c.textContent = ch;
      word.appendChild(c);
    });
    el.appendChild(word);
    if (wi < arr.length - 1) el.appendChild(document.createTextNode(' '));
  });
  return el.querySelectorAll('.char');
}

// donkere accentkleur (bordeaux) → crème tekst, anders navy
export function inkFor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map(v => {
    v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.12 ? '#F6F2EA' : '#042350';
}

export function createHeroText(hero, reduced) {
  const nameEl = hero.querySelector('[data-hero-name]');
  const nrEl = hero.querySelector('[data-hero-nr]');
  const bigEl = hero.querySelector('[data-hero-big]');
  const bg = hero.querySelector('.hero__bg');
  const root = document.documentElement;
  let nameTl = null;

  function setColors(accent, instant) {
    root.style.setProperty('--accent', accent);
    if (instant) root.style.setProperty('--base', accent);
    gsap.delayedCall(instant ? 0 : 0.3, () => root.style.setProperty('--ink', inkFor(accent)));
  }

  // kleurcirkel vanuit (cx, cy) = schermpositie van het middelste carnet
  function growCircle(accent, cx, cy) {
    const w = hero.clientWidth, h = hero.clientHeight;
    const maxR = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
    bg.style.setProperty('--cx', cx + 'px');
    bg.style.setProperty('--cy', cy + 'px');

    const circle = document.createElement('div');
    circle.className = 'hero__bg-circle';
    circle.style.background = accent;
    const glow = document.createElement('div');
    glow.className = 'hero__glow';
    const rings = [0, 1, 2].map(() => {
      const r = document.createElement('div');
      r.className = 'hero__ring';
      return r;
    });
    bg.append(circle, glow, ...rings);

    const c = { r: 0 };
    const tl = gsap.timeline({
      onComplete() {
        root.style.setProperty('--base', accent);
        circle.remove(); glow.remove(); rings.forEach(r => r.remove());
      },
    });
    tl.to(c, {
      r: maxR, duration: 0.9, ease: 'power2.out',
      onUpdate: () => { circle.style.clipPath = `circle(${c.r}px at ${cx}px ${cy}px)`; },
    }, 0);
    tl.fromTo(glow, { scale: 0.3, opacity: 1 }, { scale: 1.6, opacity: 0, duration: 1.1, ease: 'power2.out' }, 0);
    rings.forEach((r, i) => {
      const end = (maxR * (0.35 + i * 0.2)) / 5;     // ring is 10px breed → schaal naar straal
      tl.fromTo(r, { scale: 1, opacity: 0.9 }, { scale: end, opacity: 0, duration: 1.0 + i * 0.15, ease: 'power2.out' }, i * 0.12);
    });
  }

  function swapName(text) {
    nameTl?.progress(1);
    if (reduced) { splitChars(nameEl, text); return; }
    const old = nameEl.querySelectorAll('.char');
    nameTl = gsap.timeline();
    nameTl.to(old, { yPercent: -110, duration: 0.3, ease: 'power2.in', stagger: 0.008 });
    nameTl.add(() => {
      const chars = splitChars(nameEl, text);
      gsap.fromTo(chars, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'power3.out', stagger: 0.015 });
    });
  }

  function swapNumber(nr, dir) {
    nrEl.textContent = nr;
    if (reduced) { bigEl.textContent = nr; return; }
    gsap.timeline()
      .to(bigEl, { yPercent: -100 * dir, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .add(() => { bigEl.textContent = nr; })
      .fromTo(bigEl, { yPercent: 100 * dir, opacity: 0 }, { yPercent: 0, opacity: 0.4, duration: 0.55, ease: 'power3.out' });
  }

  return {
    init(module) {
      splitChars(nameEl, module.title);
      nrEl.textContent = bigEl.textContent = module.nr;
      setColors(module.accent, true);
    },
    show(module, dir, center) {
      swapName(module.title);
      swapNumber(module.nr, dir);
      setColors(module.accent, reduced);
      if (!reduced) growCircle(module.accent, center.x, center.y);
    },
  };
}
