/* =============================================================
   HIJOY — Dream Garden · index2: hero met alle acht scènes
   Eén gepinde sectie (md+) die de scrollopname nabootst:
   01 gezicht → 02 kader ademt → 03 citroenen → 04 oogbloem →
   05 lookbook → 06 overgang → 07 fiets → 08 collectie.
   ============================================================= */

gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const MQ = {
  beweging: "(prefers-reduced-motion: no-preference)",
  rustig: "(prefers-reduced-motion: reduce)",
  pin: "(min-width: 768px)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobiel: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
};

const scene = (n) => document.querySelector(`[data-scene="${n}"]`);
const deel = (n, sel) => scene(n).querySelector(sel);
const HOOFDSTUKKEN = [
  "Dress the dream",
  "The garden breathes",
  "Citrus at midnight",
  "The garden is watching",
  "The Velvet Chair",
  "Between dusk and dawn",
  "The Morning Ride",
  "The collection",
];

/* -------------------------------------------------------------
   Scène 1 — intro, lussen en muis-parallax
   ------------------------------------------------------------- */
function initScene1() {
  const lagen = ["links", "boven", "onder"].map((k) => document.querySelector(`[data-laag="${k}"]`));
  const regels = gsap.utils.toArray("[data-titel-regel]");
  const reveals = gsap.utils.toArray("[data-reveal]");
  const mm = gsap.matchMedia();

  mm.add(MQ.beweging, () => {
    const randen = ["inset(0% 100% 0% 0%)", "inset(0% 0% 100% 0%)", "inset(100% 0% 0% 0%)"];
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    lagen.forEach((laag, i) =>
      intro.fromTo(
        laag,
        { opacity: 0, scale: 0.85, clipPath: randen[i] },
        { opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 },
        0.1 + i * 0.17
      )
    );
    intro
      .fromTo(regels, { y: 40, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.15, clearProps: "filter" }, 0.9)
      .fromTo(reveals, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, 1.35)
      // Alleen opacity: de scroll-tijdlijn animeert y van de scroll-hint
      .fromTo(["#scroll-hint", "#voortgang"], { opacity: 0 }, { opacity: 1, duration: 1 }, 1.8);
    html.removeAttribute("data-intro");

    // Levend bij stilstand: elk cluster met een eigen duur
    const lus = (laag, van, naar, y, duur) =>
      gsap.fromTo(laag.querySelector("[data-lus]"), { rotation: van }, { rotation: naar, y, duration: duur, ease: "sine.inOut", yoyo: true, repeat: -1 });
    const lussen = [
      lus(lagen[0], -0.8, 1.2, -6, 7.2),
      lus(lagen[1], 0, -1.5, 6, 5.4),
      lus(lagen[2], 0, 1.5, -5, 6.6),
      gsap.to("#gezicht", { scale: 1.02, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 }),
    ];
    return () => lussen.forEach((t) => t.kill());
  });

  mm.add(MQ.desktop, () => {
    const volgers = lagen.map((laag) => ({
      d: Number(laag.dataset.diepte),
      x: gsap.quickTo(laag, "x", { duration: 1.2, ease: "power2.out" }),
      y: gsap.quickTo(laag, "y", { duration: 1.2, ease: "power2.out" }),
    }));
    const beweeg = (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      volgers.forEach((v) => (v.x(-nx * v.d * 2), v.y(-ny * v.d * 2)));
    };
    addEventListener("pointermove", beweeg);
    return () => removeEventListener("pointermove", beweeg);
  });
}

/* -------------------------------------------------------------
   Gepinde tijdlijn — alle acht scènes (md+)
   ------------------------------------------------------------- */
function initTijdlijn() {
  const mm = gsap.matchMedia();

  mm.add(MQ.pin, () => {
    const rustig = matchMedia(MQ.rustig).matches;
    const d = (x) => (rustig ? 0.001 : x); // statische versie: harde wissels

    // Gestapelde beelden zijn niet altijd 'in beeld' voor lazy loading: meteen laden
    document.querySelectorAll("#hero img[loading='lazy']").forEach((img) => (img.loading = "eager"));

    const bijschrift = (n) => deel(n, "[data-bijschrift]");
    const beeld = (n) => deel(n, "[data-beeld]");
    const helften = gsap.utils.toArray("[data-helft]");
    const rijen = gsap.utils.toArray("[data-rij]");

    // Startstaat
    gsap.set([scene(2), scene(3), scene(5), scene(8)], { opacity: 0 });
    gsap.set(scene(4), { opacity: 0, clipPath: "circle(18% at 64% 57%)" });
    gsap.set(beeld(4), { scale: 0.35, rotation: -12 });
    gsap.set([scene(6), scene(7)], { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set([2, 3, 4, 5, 6, 7].map(bijschrift), { opacity: 0, y: 20 });
    gsap.set(rijen, { opacity: 0, y: 16 });

    const grenzen = [0, 0.75, 1.6, 3.0, 4.15, 5.0, 6.0, 7.05];
    const teller = document.getElementById("teller");
    const hoofdstuk = document.getElementById("hoofdstuk");
    const balk = document.getElementById("balk");
    let actief = -1;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "+=800%",
        pin: true,
        scrub: rustig ? true : 1,
      },
      // Op de tijdlijn zelf (niet op de scroll): blijft kloppen terwijl de scrub naloopt
      onUpdate: () => {
        gsap.set(balk, { scaleX: tl.progress() });
        const t = tl.time();
        let i = 0;
        while (i < grenzen.length - 1 && t >= grenzen[i + 1]) i++;
        if (i !== actief) {
          actief = i;
          teller.textContent = `0${i + 1} / 08`;
          hoofdstuk.textContent = HOOFDSTUKKEN[i];
        }
      },
    });

    const toon = (n, op) => tl.to(bijschrift(n), { opacity: 1, y: 0, duration: d(0.25), ease: "power2.out" }, op);
    const verberg = (n, op) => tl.to(bijschrift(n), { opacity: 0, y: -20, duration: d(0.15) }, op);
    const flits = (op, nieuweScene) =>
      tl.to("#zwart", { opacity: 1, duration: d(0.1) }, op)
        .set(scene(nieuweScene), { opacity: 1 }, op + 0.1)
        .to("#zwart", { opacity: 0, duration: d(0.12) }, op + 0.13);

    tl.addLabel("s1", 0)
      // 1 → 2: tekst weg, het kader 'ademt' in (crossfade)
      .to(["#hero-tekst", "#scroll-hint"], { y: -30, opacity: 0, duration: d(0.3) }, 0.45)
      // tegelijk uit- en invloeien: geen dubbele beelden tijdens de wissel
      .to(scene(1), { opacity: 0, duration: d(0.35) }, 0.55)
      .to(scene(2), { opacity: 1, duration: d(0.35) }, 0.55)
      .fromTo(helften, { scale: 1.06 }, { scale: 1, duration: d(0.6), ease: "power2.out" }, 0.55)
      .addLabel("s2", 1.05)
      // Citroenen pas net voor de opening zichtbaar (de helften zijn deels transparant)
      .set(scene(3), { opacity: 1 }, 1.58);
    toon(2, 0.95);
    verberg(2, 1.45);

    // 2 → 3: het kader schuift open, de citroenen komen vrij
    tl.to(helften[0], { xPercent: -110, rotation: -6, duration: d(0.6), ease: "power2.in" }, 1.6)
      .to(helften[1], { xPercent: 110, rotation: 6, duration: d(0.6), ease: "power2.in" }, 1.6)
      .fromTo(beeld(3), { scale: 1.12 }, { scale: 1, duration: d(1.1) }, 1.6)
      .addLabel("s3", 2.45);
    toon(3, 2.2);
    verberg(3, 2.75);

    // 3 → 4: naar zwart, de oogbloem groeit open
    tl.to("#zwart", { opacity: 1, duration: d(0.2) }, 2.85)
      .set(scene(4), { opacity: 1 }, 3.05)
      .to("#zwart", { opacity: 0, duration: d(0.05) }, 3.05)
      .to(beeld(4), { scale: 1.15, rotation: 0, duration: d(0.7), ease: "power2.out" }, 3.05)
      .to(scene(4), { clipPath: "circle(85% at 64% 57%)", duration: d(0.6), ease: "power2.out" }, 3.05)
      .addLabel("s4", 3.85);
    toon(4, 3.6);
    verberg(4, 3.95);

    // 4 → 5: harde overgang naar het lookbook
    flits(4.05, 5);
    // Kleine zoom met draaipunt onderaan: het hoofd van de man blijft in beeld
    tl.fromTo(beeld(5), { scale: 1 }, { scale: 1.04, xPercent: -1, duration: d(0.75) }, 4.25).addLabel("s5", 4.65);
    toon(5, 4.4);
    verberg(5, 4.85);

    // 5 → 6: wipe van onder naar boven, borstbeeld
    tl.to(scene(6), { clipPath: "inset(0% 0% 0% 0%)", duration: d(0.3), ease: "power2.out" }, 5.0)
      .fromTo(beeld(6), { scale: 1.08 }, { scale: 1, duration: d(0.8) }, 5.0)
      .addLabel("s6", 5.6);
    toon(6, 5.35);
    verberg(6, 5.85);

    // 6 → 7: wipe, model met fiets
    tl.to(scene(7), { clipPath: "inset(0% 0% 0% 0%)", duration: d(0.3), ease: "power2.out" }, 6.0)
      .fromTo(beeld(7), { scale: 1.08 }, { scale: 1, duration: d(0.8) }, 6.0)
      .addLabel("s7", 6.6);
    toon(7, 6.35);
    verberg(7, 6.85);

    // 7 → 8: harde overgang, de collectie schrijft zich op de lijnen
    flits(6.95, 8);
    tl.to(rijen, { opacity: 1, y: 0, duration: d(0.25), stagger: d(0.08), ease: "power2.out" }, 7.2)
      .addLabel("s8", 7.75)
      .to({}, { duration: 0.4 }, 7.6); // korte rust aan het einde

    // "Explore the dream" springt naar het lookbook in de tijdlijn
    const knop = document.getElementById("ontdek");
    const naarLookbook = (e) => {
      e.preventDefault();
      window.scrollTo({ top: tl.scrollTrigger.labelToScroll("s5"), behavior: rustig ? "auto" : "smooth" });
    };
    knop.addEventListener("click", naarLookbook);
    return () => knop.removeEventListener("click", naarLookbook);
  });

  // Mobiel: geen pin — elke scène onthult zich bij het in beeld komen
  mm.add(MQ.mobiel, () => {
    [2, 3, 4, 5, 6, 7, 8].forEach((n) => {
      const st = { trigger: scene(n), start: "top 85%", end: "top 35%", scrub: 0.6 };
      gsap.fromTo(scene(n).querySelector(".aspect-\\[1448\\/1086\\]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: st });
      const tekst = scene(n).querySelector("figcaption");
      gsap.from(tekst, { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: tekst, start: "top 90%", once: true } });
    });
    gsap.fromTo(deel(4, "[data-beeld]"), { scale: 0.6, rotation: -8 }, { scale: 1, rotation: 0, ease: "power2.out", scrollTrigger: { trigger: scene(4), start: "top 85%", end: "center center", scrub: 0.6 } });
  });
}

initScene1();
initTijdlijn();
addEventListener("load", () => ScrollTrigger.refresh());
