/* =============================================================
   HIJOY — Dream Garden · index3
   Nagebouwd op de echte frames van dream-garden-landing.mp4
   (30 fps, geanalyseerd met requestVideoFrameCallback).

   Eén doorlopende "camerarit" naar voren. De posities in de
   tijdlijn zijn de tijdstempels uit de video (in seconden):
     1.25–1.55  hero-dolly: kader naar buiten, titel groeit, tekst valt weg
     1.30–1.55  citroenkader komt erachter vandaan
     1.65–1.97  "Reality, recut…" groeit uit het midden
     1.75–2.00  oogbloem verschijnt gedimd achter het citroenkader
     1.97–2.60  zoom door de bloem, het oog en de pupil → zwart
     2.95–3.25  gras/bloemen groeien van onderen op
     3.25–3.45  modellen komen uit het donker
     3.62–3.85  paneel "Look Descriptions" + decor
     4.05–4.30  camera schuift langs de modellen (eruit)
     4.55–4.85  model met fiets komt dichterbij
     4.95–5.60  paneel + decor, weer weg
     5.60–5.80  model schuift rechts uit beeld, voorgrond zakt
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
const $ = (s) => document.querySelector(s);
const $$ = (s) => gsap.utils.toArray(s);

/* -------------------------------------------------------------
   Hero bij stilstand: intro, lussen, muis-parallax
   ------------------------------------------------------------- */
function initHero() {
  const lagen = ["links", "boven", "onder"].map((k) => $(`[data-laag="${k}"]`));
  const mm = gsap.matchMedia();

  mm.add(MQ.beweging, () => {
    const randen = ["inset(0% 100% 0% 0%)", "inset(0% 0% 100% 0%)", "inset(100% 0% 0% 0%)"];
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    lagen.forEach((laag, i) =>
      intro.fromTo(laag, { opacity: 0, clipPath: randen[i] }, { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 1.4 }, 0.1 + i * 0.17)
    );
    intro
      .fromTo("[data-titel-regel]", { y: 40, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.15, clearProps: "filter" }, 0.9)
      .fromTo("[data-reveal]", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, 1.35);
    html.removeAttribute("data-intro");

    const lus = (laag, van, naar, y, duur) =>
      gsap.fromTo(laag.querySelector("[data-lus]"), { rotation: van }, { rotation: naar, y, duration: duur, ease: "sine.inOut", yoyo: true, repeat: -1 });
    const lussen = [lus(lagen[0], -0.8, 1.2, -6, 7.2), lus(lagen[1], 0, -1.5, 6, 5.4), lus(lagen[2], 0, 1.5, -5, 6.6), gsap.to("#gezicht", { scale: 1.02, duration: 6, ease: "sine.inOut", yoyo: true, repeat: -1 })];
    return () => lussen.forEach((t) => t.kill());
  });

  mm.add(MQ.desktop, () => {
    // Muis-parallax op een binnenste laag (de buitenste laag doet de dolly)
    const volgers = lagen.map((laag) => {
      const doel = laag.querySelector("img");
      return { d: Number(laag.dataset.diepte), x: gsap.quickTo(doel, "x", { duration: 1.2, ease: "power2.out" }), y: gsap.quickTo(doel, "y", { duration: 1.2, ease: "power2.out" }) };
    });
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
   De camerarit (gepind vanaf 768px)
   ------------------------------------------------------------- */
function initRit() {
  const mm = gsap.matchMedia();

  mm.add(MQ.pin, () => {
    const rustig = matchMedia(MQ.rustig).matches;
    const d = (x) => (rustig ? 0.001 : x);
    const T = (sec) => sec - 1.15; // video-tijd → tijdlijn-positie (de hero staat eerst stil)

    // Gestapelde lagen meteen laden (lazy loading start niet betrouwbaar onder een pin)
    document.querySelectorAll("#top img[loading='lazy']").forEach((img) => (img.loading = "eager"));

    const [links, boven, onder] = ["links", "boven", "onder"].map((k) => $(`[data-laag="${k}"]`));
    const sceneOog = $('[data-scene="oog"]');
    const model1 = $('[data-model="1"]'), decor1 = $('[data-decor="1"]'), paneel1 = $('[data-paneel="1"]');
    const model2 = $('[data-model="2"]'), decor2 = $('[data-decor="2"]'), paneel2 = $('[data-paneel="2"]');

    // Basisschaal: in de video staan de modellen volledig op het gras, kleiner dan in ons frame
    const B = 0.84; // onderrand van het frame valt net onder het scherm of achter het gras
    gsap.set("#voorgrond", { yPercent: 100 });
    // X0: modellen naar het midden schuiven zoals in de video (het paneel rechts laat de man vrij)
    const X0 = -20;
    gsap.set([model1, decor1], { scale: B, xPercent: X0, transformOrigin: "100% 0%" }); // rechtsboven: bovenrand blijft buiten beeld
    gsap.set([model2, decor2], { scale: B, xPercent: X0, transformOrigin: "100% 0%" });
    gsap.set([model1, model2], { filter: "brightness(0.15)" });
    gsap.set([paneel1, paneel2], { y: 16 });

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: "#top", start: "top top", end: "+=650%", pin: true, scrub: rustig ? true : 1 },
    });
    tl.to({}, { duration: 0.1 }, 0); // korte rust: de hero staat eerst stil

    // --- 1.25–1.55: hero-dolly (alles weg van het midden) ---
    tl.to("#titel", { scale: 1.28, opacity: 0, duration: d(0.3), ease: "power1.in" }, T(1.25))
      .to("#sub", { y: "38vh", scale: 1.5, opacity: 0, duration: d(0.25), ease: "power1.in" }, T(1.22))
      .to(links, { xPercent: -38, scale: 1.4, duration: d(0.35), ease: "power1.in" }, T(1.22))
      .to(boven, { xPercent: 38, yPercent: -25, scale: 1.4, duration: d(0.35), ease: "power1.in" }, T(1.22))
      .to(onder, { xPercent: 38, yPercent: 25, scale: 1.4, duration: d(0.35), ease: "power1.in" }, T(1.22))
      // de clusters blijven zichtbaar tot ze bijna uit beeld zijn (video: ±1.45 s)
      .to([links, boven, onder], { opacity: 0, duration: d(0.12) }, T(1.44))
      // --- citroenkader komt erachter vandaan (op ware grootte: geen zichtbare beeldranden) ---
      .fromTo("#citroen", { opacity: 0, scale: 1 }, { opacity: 1, duration: d(0.25), ease: "power1.out" }, T(1.3))
      .to("#citroen", { scale: 1.06, duration: d(0.2) }, T(1.6))
      // --- 1.65–1.97: tekst groeit uit het midden ---
      .fromTo("#recut", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: d(0.15), ease: "power1.out" }, T(1.65))
      .to("#recut", { scale: 1.18, duration: d(0.17) }, T(1.8))
      .to("#recut", { opacity: 0, duration: d(0.06) }, T(1.91))
      // --- 1.75–2.00: oogbloem gedimd erachter, citroenkader vliegt voorbij ---
      .fromTo(sceneOog, { opacity: 0 }, { opacity: 1, duration: d(0.22) }, T(1.75))
      .fromTo("#oog", { xPercent: 0, yPercent: 0, scale: 0.6, filter: "brightness(0.45) blur(0px)" }, { scale: 1, filter: "brightness(1) blur(0px)", duration: d(0.22) }, T(1.75))
      // zacht masker rond het oog dat helemaal openbloeit (geen harde beeldranden)
      .fromTo("#oog", { "--m": "14%" }, { "--m": "120%", duration: d(0.25), ease: "power1.in" }, T(1.75))
      .to("#citroen", { scale: 1.6, opacity: 0, duration: d(0.18), ease: "power1.in" }, T(1.82))
      // --- 1.97–2.60: zoom door het oog en de pupil ---
      .to("#oog", { scale: 24, duration: d(0.63), ease: "expo.in" }, T(1.97))
      // de camera richt zich tijdens de zoom op de pupil (65.4% / 53.1% → midden van het scherm);
      // de schaal groeit sneller dan de verschuiving, dus er komt nooit een beeldrand in zicht
      .to("#oog", { xPercent: -15.4, yPercent: -3.1, duration: d(0.63), ease: "power3.in" }, T(1.97))
      .to("#oog", { filter: "brightness(0.6) blur(14px)", duration: d(0.2), ease: "power1.in" }, T(2.4))
      .to(sceneOog, { opacity: 0, duration: d(0.08) }, T(2.56))
      // --- 2.95–3.25: gras groeit op ---
      .to("#voorgrond", { yPercent: 0, duration: d(0.3), ease: "power2.out" }, T(2.95))
      // --- 3.25–3.70: look I uit het donker, lichte drift ---
      .to(model1, { opacity: 1, filter: "brightness(1)", duration: d(0.2) }, T(3.25))
      // decor en model driften samen, zodat ze bij de crossfade exact samenvallen
      .fromTo([model1, decor1], { xPercent: X0 + 2 }, { xPercent: X0 - 1.5, duration: d(0.6) }, T(3.25))
      .to(paneel1, { opacity: 1, y: 0, duration: d(0.12), ease: "power2.out" }, T(3.62))
      .to(decor1, { opacity: 1, duration: d(0.13) }, T(3.72))
      .to(paneel1, { opacity: 0, y: -10, duration: d(0.1) }, T(3.95))
      .to(decor1, { opacity: 0, duration: d(0.1) }, T(4.0))
      // --- 4.05–4.30: camera schuift langs de modellen ---
      .to(model1, { scale: B * 1.35, xPercent: X0 + 12, yPercent: 8, opacity: 0, duration: d(0.25), ease: "power1.in" }, T(4.05))
      // --- 4.55–4.85: model met fiets komt dichterbij ---
      .fromTo(model2, { scale: B * 0.8 }, { scale: B, duration: d(0.35), ease: "power1.out" }, T(4.55))
      .to(model2, { opacity: 1, filter: "brightness(1)", duration: d(0.15) }, T(4.55))
      .to(paneel2, { opacity: 1, y: 0, duration: d(0.1), ease: "power2.out" }, T(4.95))
      .to(decor2, { opacity: 1, duration: d(0.12) }, T(5.0))
      .to(paneel2, { opacity: 0, y: -10, duration: d(0.07) }, T(5.45))
      .to(decor2, { opacity: 0, duration: d(0.1) }, T(5.5))
      // --- 5.60–5.80: model schuift rechts weg, voorgrond zakt ---
      .to(model2, { xPercent: X0 + 45, scale: B * 1.2, opacity: 0, duration: d(0.2), ease: "power1.in" }, T(5.6))
      .to("#voorgrond", { yPercent: 100, opacity: 0, duration: d(0.2), ease: "power1.in" }, T(5.6))
      .addLabel("einde", T(5.85));

    const lookbookPos = T(3.62);
    const knop = $("#ontdek");
    const naarLookbook = (e) => {
      e.preventDefault();
      const st = tl.scrollTrigger;
      scrollTo({ top: st.start + (st.end - st.start) * (lookbookPos / tl.duration()), behavior: rustig ? "auto" : "smooth" });
    };
    knop.addEventListener("click", naarLookbook);
    return () => knop.removeEventListener("click", naarLookbook);
  });

  // Mobiel: geen pin — scènes onder elkaar met eenvoudige reveals
  mm.add(MQ.mobiel, () => {
    gsap.from("#recut", { scale: 0.75, opacity: 0, ease: "power2.out", scrollTrigger: { trigger: '[data-scene="citroen"]', start: "top 70%", end: "center center", scrub: 0.6 } });
    gsap.fromTo("#oog", { scale: 0.6 }, { scale: 1.6, ease: "none", scrollTrigger: { trigger: '[data-scene="oog"]', start: "top bottom", end: "bottom top", scrub: 0.6 } });
    $$("[data-decor], [data-paneel]").forEach((el) =>
      gsap.from(el, { opacity: 0, y: 30, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } })
    );
  });
}

/* -------------------------------------------------------------
   Collectie + winkelmand
   ------------------------------------------------------------- */
function initCollectie() {
  const mand = $("#mand");
  const logo = $("#logo");
  // Zoals in de video: bij de collectie verschijnt de winkelmand en wijkt het vaste logo
  // voor het eigen logo van de collectie
  ScrollTrigger.create({
    trigger: "#collectie",
    start: "top 60%",
    onToggle: (self) => {
      mand.dataset.zichtbaar = String(self.isActive);
      logo.dataset.verborgen = String(self.isActive);
    },
    endTrigger: "html",
    end: "bottom bottom",
  });

  gsap.matchMedia().add(MQ.beweging, () => {
    $$("[data-rij]").forEach((rij) =>
      gsap.from(rij, { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: rij, start: "top 92%", once: true } })
    );
    // Randen bewegen trager dan de lijst (diepte)
    gsap.fromTo("#rand-links", { yPercent: 8 }, { yPercent: -8, ease: "none", scrollTrigger: { trigger: "#collectie", start: "top bottom", end: "bottom top", scrub: 0.8 } });
    gsap.fromTo("#rand-rechts", { yPercent: 14 }, { yPercent: -4, ease: "none", scrollTrigger: { trigger: "#collectie", start: "top bottom", end: "bottom top", scrub: 0.8 } });
  });
}

initHero();
initRit();
initCollectie();
addEventListener("load", () => ScrollTrigger.refresh());
