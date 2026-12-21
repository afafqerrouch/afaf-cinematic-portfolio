// 3D-carnets van "Composez votre parcours".
// Elk gekozen carnet vliegt van zijn keuzeknop naar een vrij vak (slot), en bij "Ajouter au panier"
// in een boog naar het winkelmandje. Posities komen elke frame uit de HTML-vakken
// (getBoundingClientRect), dus ze blijven kloppen tijdens scrollen en resizen.
import { createCarnet, CARNET_H } from './carnet.js';

const gsap = window.gsap;
const DEG = Math.PI / 180;
const TILT = [-5, 0, 5];                         // kleine eigen kanteling per vak

export function createPack(stage, modules, textures) {
  const items = new Map();                       // nr → item

  const center = el => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height };
  };
  const scaleFor = hPx => (hPx / stage.state.height) * stage.state.visH / CARNET_H;

  function make(nr) {
    const i = modules.findIndex(m => m.nr === nr);
    const c = createCarnet({ front: textures[i].front, back: textures[i].back, accent: modules[i].accent });
    stage.scene.add(c);
    return c;
  }

  function dispose(item) {
    stage.scene.remove(item.group);
    item.group.userData.materials.forEach(m => m.dispose());   // textures blijven (gedeeld)
    items.delete(item.nr);
    stage.state.keep--;
  }

  return {
    // carnet van knop `fromEl` naar vak `slotEl`
    add(nr, fromEl, slotEl, slotIndex) {
      const item = { nr, group: make(nr), fromEl, slotEl, slotIndex, p: 0, q: 0, cart: null };
      items.set(nr, item);
      stage.state.keep++;
      gsap.to(item, { p: 1, duration: 0.7, ease: 'power3.out' });
    },
    // terug naar de knop en weg
    remove(nr) {
      const item = items.get(nr);
      if (!item || item.cart) return;            // al onderweg naar het winkelmandje
      gsap.to(item, { p: 0, duration: 0.45, ease: 'power2.in', overwrite: true, onComplete: () => dispose(item) });
    },
    // alle carnets in een boog naar het winkelmandje, krimpen daar weg
    flyToCart(cartEl) {
      const list = [...items.values()];
      return new Promise(resolve => {
        if (!list.length) return resolve();
        list.forEach((item, k) => {
          item.cart = cartEl;
          gsap.to(item, {
            q: 1, duration: 0.9, delay: k * 0.09, ease: 'power2.in',
            onComplete: () => { dispose(item); if (k === list.length - 1) resolve(); },
          });
        });
      });
    },
    get count() { return items.size; },

    // per frame
    update(time) {
      items.forEach(item => {
        const a = center(item.fromEl), b = center(item.slotEl);
        const p = item.p, q = item.q;
        // knop → vak
        let x = a.x + (b.x - a.x) * p;
        let y = a.y + (b.y - a.y) * p - Math.sin(p * Math.PI) * 60;   // klein boogje
        let h = a.h * 1.3 + (b.h - a.h * 1.3) * p;
        let o = Math.min(1, p * 4);
        // vak → winkelmandje (boog omhoog, krimpen)
        if (item.cart && q > 0) {
          const c = center(item.cart);
          x = b.x + (c.x - b.x) * q;
          y = b.y + (c.y - b.y) * q - Math.sin(q * Math.PI) * 140;
          h = b.h * (1 - q * 0.88);
          o = 1 - Math.max(0, q - 0.85) / 0.15;
        }
        const w = stage.toWorld(x, y);
        const g = item.group;
        g.position.set(w.x, w.y, 0.2);
        g.scale.setScalar(scaleFor(h));
        g.rotation.set(0, (1 - p) * 40 * DEG + q * 220 * DEG, (TILT[item.slotIndex] * p + (1 - p) * 8 + Math.sin(time * 1.6 + item.slotIndex) * 1.2) * DEG);
        g.setOpacity(o);
      });
    },
  };
}
