/* =============================================================
   HIJOY — Dream Garden
   Alle beweging: GSAP + ScrollTrigger op stilstaande beeldlagen.
   Per component een eigen functie.
   ============================================================= */

gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  tablet: "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  mobiel: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
  beweging: "(prefers-reduced-motion: no-preference)",
  rustig: "(prefers-reduced-motion: reduce)",
};

/* -------------------------------------------------------------
   01. HEADER + MENU
   ------------------------------------------------------------- */
function initHeader() {
  const verloop = document.getElementById("header-verloop");
  ScrollTrigger.create({
    trigger: "#lookbook",
    start: "top 80px",
    endTrigger: "html",
    end: "bottom bottom",
    onToggle: (self) => (verloop.dataset.solid = String(self.isActive)),
  });
}

function initMenu() {
  const knop = document.getElementById("menu-knop");
  const menu = document.getElementById("menu");
  const links = [...menu.querySelectorAll("[data-menu-link]")];
  const focusbaar = [knop, ...links];

  const zet = (open) => {
    menu.dataset.open = String(open);
    knop.setAttribute("aria-expanded", String(open));
    knop.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.inert = !open;
    html.classList.toggle("overflow-hidden", open);
    if (open) {
      // Eén frame wachten: het menu moet eerst zichtbaar zijn om focus te krijgen
      setTimeout(() => links[0].focus(), 60);
      if (window.matchMedia(MQ.beweging).matches) {
        gsap.fromTo(links, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out", delay: 0.15 });
      }
    } else {
      knop.focus();
    }
  };

  knop.addEventListener("click", () => zet(menu.dataset.open !== "true"));
  links.forEach((a) => a.addEventListener("click", () => zet(false)));

  document.addEventListener("keydown", (e) => {
    if (menu.dataset.open !== "true") return;
    if (e.key === "Escape") {
      e.preventDefault();
      zet(false);
    } else if (e.key === "Tab") {
      // Focus-trap: knop + menulinks
      const i = focusbaar.indexOf(document.activeElement);
      const volgende = e.shiftKey ? (i <= 0 ? focusbaar.length - 1 : i - 1) : (i + 1) % focusbaar.length;
      e.preventDefault();
      focusbaar[volgende].focus();
    }
  });
}

/* -------------------------------------------------------------
   02. HERO — intro, lussen, muis-parallax, opening
   ------------------------------------------------------------- */
function initHero() {
  const lagen = {
    links: document.querySelector('[data-hero-laag="links"]'),
    boven: document.querySelector('[data-hero-laag="rechts-boven"]'),
    onder: document.querySelector('[data-hero-laag="rechts-onder"]'),
  };
  const gezicht = document.getElementById("hero-gezicht");
  const regels = gsap.utils.toArray("[data-titel-regel]");
  const reveals = gsap.utils.toArray("[data-hero-reveal]");
  const mm = gsap.matchMedia();

  // Rustige versie: alles meteen zichtbaar
  mm.add(MQ.rustig, () => {
    gsap.set([...regels, ...reveals], { opacity: 1 });
  });

  mm.add(MQ.beweging, () => {
    // --- Intro bij laden ---
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .fromTo(lagen.links, { opacity: 0, scale: 0.85, clipPath: "inset(0% 100% 0% 0%)" }, { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 0.1)
      .fromTo(lagen.boven, { opacity: 0, scale: 0.85, clipPath: "inset(0% 0% 100% 0%)" }, { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 0.3)
      .fromTo(lagen.onder, { opacity: 0, scale: 0.85, clipPath: "inset(100% 0% 0% 0%)" }, { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 0.45)
      .fromTo(regels, { y: 40, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.15, clearProps: "filter" }, 0.9)
      .fromTo(reveals, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, 1.35);
    html.removeAttribute("data-intro");

    // --- Lussen: levend bij stilstand (elk een andere duur) ---
    const lus = (laag, rot, y, duur) =>
      gsap.to(laag.querySelector("[data-lus]"), { rotation: rot, y, duration: duur, ease: "sine.inOut", yoyo: true, repeat: -1 });
    const lussen = [
      gsap.fromTo(lagen.links.querySelector("[data-lus]"), { rotation: -0.8 }, { rotation: 1.2, y: -6, duration: 7.2, ease: "sine.inOut", yoyo: true, repeat: -1 }),
      lus(lagen.boven, -1.5, 6, 5.4),
      lus(lagen.onder, 1.5, -5, 6.6),
      gsap.to(gezicht, { scale: 1.02, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 }),
    ];
    // Lussen pauzeren buiten beeld
    ScrollTrigger.create({
      trigger: "#top",
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => lussen.forEach((t) => (self.isActive ? t.play() : t.pause())),
    });
  });

  // --- Desktop: muis-parallax ---
  mm.add(MQ.desktop, () => {
    const volgers = Object.values(lagen).map((laag) => {
      const diepte = Number(laag.dataset.diepte);
      return { diepte, x: gsap.quickTo(laag, "x", { duration: 1.2, ease: "power2.out" }), y: gsap.quickTo(laag, "y", { duration: 1.2, ease: "power2.out" }) };
    });
    const beweeg = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      volgers.forEach((v) => {
        v.x(-nx * v.diepte * 2);
        v.y(-ny * v.diepte * 2);
      });
    };
    window.addEventListener("pointermove", beweeg);
    return () => window.removeEventListener("pointermove", beweeg);
  });

  // --- Opening: gepind vanaf tablet ---
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#top", start: "top top", end: "+=150%", pin: true, scrub: 0.8 },
    });
    tl.to("#hero-tekst", { y: -30, opacity: 0, duration: 0.2 }, 0)
      .to(lagen.links, { xPercent: -70, rotation: -6, duration: 0.6, ease: "power2.in" }, 0.1)
      .to(lagen.boven, { xPercent: 70, rotation: 6, duration: 0.6, ease: "power2.in" }, 0.1)
      .to(lagen.onder, { xPercent: 70, rotation: -5, duration: 0.6, ease: "power2.in" }, 0.12)
      .fromTo("#hero-citroenen", { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }, 0.15)
      .to("#hero-citroenen", { yPercent: -6, scale: 1.08, duration: 0.4 }, 0.6)
      .to("#hero-zwart", { opacity: 1, duration: 0.2 }, 0.8);
  });

  // --- Mobiel: geen pin, tekst vervaagt zacht bij wegscrollen ---
  mm.add(MQ.mobiel, () => {
    gsap.to("#hero-tekst", {
      y: -20,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: "#top", start: "center top+=35%", end: "bottom top", scrub: 0.6 },
    });
  });
}

/* -------------------------------------------------------------
   03. OOGBLOEM
   ------------------------------------------------------------- */
function initOogbloem() {
  const mm = gsap.matchMedia();
  const bloem = "#oogbloem-bloem";

  mm.add(MQ.desktop, () => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#oogbloem", start: "top top", end: "+=120%", pin: true, scrub: 0.8 },
    });
    tl.fromTo(
      bloem,
      { scale: 0.35, rotation: -12, clipPath: "circle(18% at 64% 57%)" },
      { scale: 1.15, rotation: 0, clipPath: "circle(85% at 64% 57%)", duration: 0.85, ease: "power2.out" },
      0
    ).to("#oogbloem-zwart", { opacity: 1, duration: 0.15 }, 0.85);
  });

  // Tablet en mobiel: geen pin, de bloem groeit bij het in beeld komen
  mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.fromTo(
      bloem,
      { scale: 0.6, rotation: -8, clipPath: "circle(30% at 64% 57%)" },
      {
        scale: 1,
        rotation: 0,
        clipPath: "circle(85% at 64% 57%)",
        ease: "power2.out",
        scrollTrigger: { trigger: "#oogbloem", start: "top 85%", end: "center center", scrub: 0.6 },
      }
    );
  });
}

/* -------------------------------------------------------------
   04. LOOKBOOK
   ------------------------------------------------------------- */
const LOOKS = [
  { naam: "Look I — The Velvet Chair" },
  { naam: "Look II — The Still Life" },
  { naam: "Look III — The Morning Ride" },
];

function maakLookWissel() {
  const teller = document.getElementById("look-teller");
  const naam = document.getElementById("look-naam");
  const items = [...document.querySelectorAll("[data-look-item]")];
  let huidig = 0;

  return (index) => {
    if (index === huidig) return;
    huidig = index;
    items.forEach((li) => (li.dataset.active = String(Number(li.dataset.lookItem) === index)));
    const tekst = () => {
      teller.textContent = `0${index + 1} / 03`;
      naam.textContent = LOOKS[index].naam;
    };
    if (window.matchMedia(MQ.rustig).matches) return tekst();
    // Korte crossfade (0.4 s), niet gescrubd
    gsap.to([teller, naam], {
      opacity: 0,
      duration: 0.2,
      overwrite: true,
      onComplete: () => {
        tekst();
        gsap.to([teller, naam], { opacity: 1, duration: 0.2 });
      },
    });
  };
}

function initLookbook() {
  const zetLook = maakLookWissel();
  const mm = gsap.matchMedia();

  // Desktop: gepind, één schermhoogte per model
  mm.add("(min-width: 1024px)", () => {
    const beeld = (k) => document.querySelector(`[data-look-beeld="${k}"]`);
    const rustig = window.matchMedia(MQ.rustig).matches;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "#lookbook",
        start: "top top",
        end: "+=300%",
        pin: true,
        scrub: rustig ? true : 1,
        onUpdate: (self) => zetLook(self.progress < 0.3 ? 0 : self.progress < 0.62 ? 1 : 2),
      },
    });

    if (rustig) {
      // Statische versie: alleen harde wissel van beelden
      tl.set(beeld("2"), { clipPath: "inset(0% 0% 0% 0%)" }, 0.62).to({}, { duration: 1 }, 0);
      return;
    }

    // Draaipunt onderaan: hoofden blijven in beeld, de zoom 'zakt' het decor in
    gsap.set([beeld("0"), beeld("overgang"), beeld("2")], { transformOrigin: "75% 100%" });
    tl
      // Look I: decor schuift traag (diepte)
      .fromTo(beeld("0"), { scale: 1.02, xPercent: 0 }, { scale: 1.05, xPercent: 1.5, duration: 0.3 }, 0)
      // Look II: zachte zoom naar het model rechts
      .to(beeld("0"), { scale: 1.1, xPercent: -2, duration: 0.26, ease: "power1.inOut" }, 0.3)
      // Donkere overgang met het borstbeeld (wipe van onder naar boven)
      .to(beeld("overgang"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.12, ease: "power2.out" }, 0.56)
      .to(beeld("0"), { opacity: 0.4, duration: 0.12 }, 0.56)
      // Look III: model met fiets
      .to(beeld("2"), { clipPath: "inset(0% 0% 0% 0%)", duration: 0.12, ease: "power2.out" }, 0.68)
      .to(beeld("overgang"), { opacity: 0.3, duration: 0.12 }, 0.68)
      .fromTo(beeld("2"), { scale: 1.08 }, { scale: 1, duration: 0.32 }, 0.68);
  });

  // Mobiel/tablet: swipe-strook stuurt het paneel
  mm.add("(max-width: 1023px)", () => {
    const strook = document.getElementById("look-strook");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && zetLook(Number(e.target.dataset.lookKaart))),
      { root: strook, threshold: 0.6 }
    );
    strook.querySelectorAll("[data-look-kaart]").forEach((k) => io.observe(k));
    return () => io.disconnect();
  });
}

/* -------------------------------------------------------------
   05. COLLECTIE
   ------------------------------------------------------------- */
function initCollectie() {
  const mm = gsap.matchMedia();
  mm.add(MQ.beweging, () => {
    gsap.utils.toArray("[data-rij]").forEach((rij, i) => {
      const st = { trigger: rij, start: "top 88%", once: true };
      gsap.from(rij.firstElementChild, { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", delay: (i % 2) * 0.08, scrollTrigger: st });
      gsap.from(rij.querySelector("[data-lijn]"), { scaleX: 0, duration: 1.2, ease: "power2.out", delay: 0.15, scrollTrigger: st });
    });
  });
  // Rand trager dan de lijst (parallax), alleen op desktop
  mm.add(MQ.desktop, () => {
    gsap.fromTo(
      "#collectie-rand",
      { yPercent: 0 },
      { yPercent: -14, ease: "none", scrollTrigger: { trigger: "#collectie", start: "top bottom", end: "bottom top", scrub: 0.8 } }
    );
  });
}

/* -------------------------------------------------------------
   06. FOOTER + NIEUWSBRIEF
   ------------------------------------------------------------- */
function initFooter() {
  gsap.matchMedia().add(MQ.beweging, () => {
    gsap.from("[data-footer-fade]", { opacity: 0, y: 30, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: "#contact", start: "top 85%", once: true } });
  });

  const form = document.getElementById("nieuwsbrief");
  const veld = document.getElementById("email");
  const melding = document.getElementById("nieuwsbrief-melding");
  const geldig = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // geen backend: niets verzenden
    const waarde = veld.value.trim();
    melding.classList.remove("text-koraal", "text-ivoor");
    if (!geldig(waarde)) {
      veld.setAttribute("aria-invalid", "true");
      melding.classList.add("text-koraal");
      melding.textContent = "Please enter a valid email address.";
      veld.focus();
      return;
    }
    veld.removeAttribute("aria-invalid");
    melding.classList.add("text-ivoor");
    melding.textContent = "Thank you — the garden will write to you soon.";
    form.reset();
  });
}

/* -------------------------------------------------------------
   Start
   ------------------------------------------------------------- */
// Volgorde = volgorde op de pagina, zodat pin-afstanden kloppen
initMenu();
initHero();
initOogbloem();
initLookbook();
initHeader();
initCollectie();
initFooter();

// Beelden die laat laden veranderen de hoogtes: posities herberekenen
window.addEventListener("load", () => ScrollTrigger.refresh());
