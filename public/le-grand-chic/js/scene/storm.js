// "La tempête de l'atelier": 32 naaivoorwerpen (S01–S12) vliegen in een spiraal rond het carnet.
// Alles hangt aan één getal `storm.p` (0 → 1) dat door de scroll-tijdlijn gezet wordt.
// Diepte-onscherpte = kleiner + doorzichtiger achteraan (geen dure blur).
import * as THREE from 'three';

const COUNT = 13;   // 12 naaivoorwerpen + de équerre, elk één keer (was 36 → te druk)

// vaste "random" zodat de storm bij elke reload hetzelfde is
function rng(seed) {
  return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
}

export function createStorm(stage, spriteTextures) {
  const group = new THREE.Group();
  group.visible = false;
  stage.scene.add(group);
  const rand = rng(7);

  const items = Array.from({ length: COUNT }, (_, i) => {
    const ti = i % spriteTextures.length;
    const tex = spriteTextures[ti];
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    const aspect = tex.image.width / tex.image.height;
    // linialen en équerres zijn in het echt groot → 1,7× zo groot als een knoop of speld
    const size = (0.35 + rand() * 0.55) * (tex.userData.big ? 1.5 : 1);   // big = gereedschap (lgc-motion.js)
    sprite.userData = {
      a: (i / COUNT) * Math.PI * 2 + rand() * 0.6,      // startpositie op de cirkel
      r: 1.7 + rand() * 2.4,                              // straal
      y: (rand() - 0.5) * 4.2,                            // hoogte
      turns: (0.9 + rand() * 0.6) * Math.PI * 2,          // hoeveel het draait tijdens de storm
      rot: rand() * Math.PI * 2,
      spin: (rand() - 0.5) * 8,
      size, aspect,
    };
    group.add(sprite);
    return sprite;
  });

  const storm = { group, p: 0, center: new THREE.Vector3() };

  storm.update = () => {
    const p = storm.p;
    group.visible = p > 0.001 && p < 0.999;
    if (!group.visible) return;
    group.position.copy(storm.center);
    const swell = Math.sin(p * Math.PI);                 // 0 → 1 → 0
    const stretch = Math.min(1.6, stage.state.aspect);    // breder op liggend scherm
    const small = stage.state.aspect < 0.85 ? 0.6 : 1;    // staand scherm: kleinere voorwerpen
    items.forEach(s => {
      const u = s.userData;
      const ang = u.a + p * u.turns;
      const rad = u.r * (1.9 - 0.85 * swell);             // komen van ver, cirkelen dichtbij, vliegen weg
      const z = Math.sin(ang) * rad;
      s.position.set(Math.cos(ang) * rad * stretch, u.y * (0.55 + 0.45 * swell) + (0.5 - p) * 2.2, z);
      const depth = THREE.MathUtils.clamp((z + 4) / 6, 0.25, 1);   // achteraan = kleiner + vager
      const sc = u.size * small * (0.55 + 0.45 * depth);
      s.scale.set(sc * u.aspect, sc, 1);
      s.material.rotation = u.rot + p * u.spin;
      s.material.opacity = Math.min(1, p * 7, (1 - p) * 7) * (0.35 + 0.65 * depth);
    });
  };

  return storm;
}
