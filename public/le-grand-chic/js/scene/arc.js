// De hero-boog: 6 carnets op een gebogen carrousel.
// `pos` is een kommagetal (0 = module 1 in het midden, 1 = module 2 …). GSAP tweent `pos`,
// en elke frame zet layout() elk carnet op zijn plek volgens zijn afstand tot het midden.
import { createCarnet, CARNET_W } from './carnet.js';

export function createArc(stage, modules, textures) {
  const { scene } = stage;
  const n = modules.length;
  const root = new stage.THREE.Group();   // hele boog (later: vervagen/wegzakken bij de reis)
  scene.add(root);

  const carnets = modules.map((m, i) => {
    const c = createCarnet({ front: textures[i].front, back: textures[i].back, accent: m.accent, inside: textures[i].inside });
    c.userData.index = i;
    root.add(c);
    return c;
  });

  const arc = {
    root, carnets,
    pos: 0,                 // getweend door GSAP
    detached: -1,           // index van het carnet dat op reis is (fase 4); dat doet layout() niet meer
    hidden: 0,              // 0..1: andere carnets vervagen/zakken weg (fase 4)
    cfg: {},
  };

  // instellingen volgens schermvorm (liggend = 5 zichtbaar, staand = 3 zichtbaar)
  stage.onResize(s => {
    const portrait = s.aspect < 0.85;
    const short = portrait && s.height < 720;                // kleine gsm (bv. 360×640): minder plaats
    const fitH = s.visH * (portrait ? (short ? 0.29 : 0.36) : 0.38);   // hoogte-doel middelste carnet (×1,12)
    const scale = Math.min(1.25, fitH / 2.125);
    arc.cfg = {
      portrait,
      scale,
      spacing: portrait ? s.visW * 0.46 : Math.min(2.3, s.visW * 0.16) * (scale / 1.1),
      baseY: s.visH * (short ? 0.15 : 0.06),
      maxVisible: portrait ? 1.25 : 2.25,
    };
  });

  // afstand van carnet i tot het midden, rondgeklapt naar [-n/2, n/2)
  const offsetOf = i => {
    let d = i - arc.pos;
    d = ((d % n) + n) % n;
    if (d >= n / 2) d -= n;
    return d;
  };

  arc.layout = (time) => {
    const { spacing, baseY, scale, maxVisible } = arc.cfg;
    carnets.forEach((c, i) => {
      if (i === arc.detached) return;
      const d = offsetOf(i), ad = Math.abs(d);
      const s = scale * (1.12 - Math.min(ad, 1) * 0.3 - Math.max(ad - 1, 0) * 0.1);
      c.position.set(
        d * spacing * (1 - Math.min(ad, 2) * 0.06),
        baseY - ad * 0.28 * scale + Math.sin(time * 2.09 + i * 1.3) * 0.035 - arc.hidden * 1.5,  // zweven: 3 s, ±6 px
        -ad * 0.9,
      );
      c.rotation.set(0, -Math.max(-2, Math.min(2, d)) * 0.32, 0);   // ±18° per stap, max ±36°
      c.scale.setScalar(s);
      // open carnet: iets naar voren en naar rechts, zodat kaft + binnenpagina samen in het midden staan
      const op = c.userData.open;
      if (op > 0) {
        c.position.x += op * CARNET_W * 0.5 * s;
        c.position.z += op * 0.4;              // iets naar voren, maar niet tegen de titel erboven
        c.position.y -= op * 0.12 * s;
        c.rotation.y += op * -0.12;
      }
      c.applyOpen();
      const fadeEdge = ad > maxVisible ? Math.max(0, 1 - (ad - maxVisible) / 0.5) : 1;
      c.setOpacity(fadeEdge * (1 - arc.hidden));
    });
  };

  arc.activeIndex = () => ((Math.round(arc.pos) % n) + n) % n;
  // kaft open/dicht (alleen carnets met een binnenpagina hebben een losse kaft)
  arc.canOpen = i => !!carnets[i].userData.cover;
  arc.setOpen = (i, open, duration = 1.1) => {
    if (!arc.canOpen(i)) return null;
    return window.gsap.to(carnets[i].userData, { open: open ? 1 : 0, duration, ease: open ? 'power3.inOut' : 'power2.inOut', overwrite: true });
  };
  arc.isOpen = i => carnets[i].userData.open > 0.01;
  arc.offsetOf = offsetOf;
  return arc;
}
