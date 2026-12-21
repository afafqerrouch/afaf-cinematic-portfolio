// Eén 3D-carnet: een dunne afgeronde box.
// Voorkant = C0X-beeld, achterkant = B0X-beeld, zijkanten = linnen in de accentkleur.
//
// Met `inside` (bv. module 1) wordt het een carnet dat OPENGAAT – "Du patron à la jupe":
//   - losse kaft die op de rug scharniert, binnenkant = schutblad met logo   (userData.open 0..1)
//   - op de pagina tekent het patroon zich lijn per lijn                       (userData.draw 0..1)
//   - het kledingstuk stijgt uit de pagina op, met een zachte schaduw          (userData.pop  0..1)
import * as THREE from 'three';
import { RoundedBoxGeometry } from '../vendor/RoundedBoxGeometry.js';

export const CARNET_W = 1.5;
export const CARNET_H = CARNET_W * 1088 / 768;   // echte verhouding van de bijgesneden beelden
export const CARNET_D = 0.07;                     // dikte (hardcover)
const COVER_D = 0.014;                            // dikte van de losse kaft

let sharedGeometry = null;
let coverGeometry = null;

export function createCarnet({ front, back, accent, inside }) {
  // één geometrie voor alle carnets (scheelt geheugen)
  sharedGeometry ??= new RoundedBoxGeometry(CARNET_W, CARNET_H, CARNET_D, 3, CARNET_D / 2);

  const linen = new THREE.Color(accent).multiplyScalar(0.92);
  const side = new THREE.MeshStandardMaterial({ color: linen, roughness: 0.95, transparent: true });
  const face = map => new THREE.MeshStandardMaterial({
    map, roughness: 0.8, metalness: 0,
    transparent: true, alphaTest: 0.4,   // afgeronde hoeken van het beeld blijven doorzichtig
  });

  // volgorde van BoxGeometry-groepen: +x, -x, +y, -y, +z (voor), -z (achter)
  // met kaft: de voorkant van het blok = de patroonpagina (zichtbaar als de kaft opengaat)
  const materials = [side, side, side, side, face(inside ? inside.page : front), face(back)];
  const mesh = new THREE.Mesh(sharedGeometry, materials);

  const group = new THREE.Group();
  group.add(mesh);
  const all = [...materials];
  group.userData = { mesh, materials: all, open: 0, draw: 0, pop: 0, o: 1, cover: null };

  if (inside) {
    // --- kaft: C0X vooraan, schutblad met logo aan de binnenkant ---
    coverGeometry ??= new RoundedBoxGeometry(CARNET_W, CARNET_H, COVER_D, 2, COVER_D / 2);
    const coverMats = [side, side, side, side, face(front), face(inside.endpaper)];
    const cover = new THREE.Mesh(coverGeometry, coverMats);
    cover.position.x = CARNET_W / 2;                  // kaft hangt rechts van het scharnier
    const hinge = new THREE.Group();                  // scharnier = rug (linkerrand), net vóór het blok
    hinge.position.set(-CARNET_W / 2, 0, CARNET_D / 2 + COVER_D / 2 + 0.002);
    hinge.add(cover);
    group.add(hinge);
    all.push(coverMats[4], coverMats[5]);

    // --- kledingstuk: vlak met transparante rok, stijgt op uit de pagina ---
    const gImg = inside.garment.image;
    const gh = CARNET_H * 0.66, gw = gh * gImg.width / gImg.height;
    const garmentMat = new THREE.MeshStandardMaterial({
      map: inside.garment, transparent: true, depthWrite: false, roughness: 0.85, side: THREE.DoubleSide,
    });
    const garment = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), garmentMat);
    // --- zachte schaduw op de pagina, onder de rok ---
    const shadowMat = new THREE.MeshBasicMaterial({ map: inside.shadow, transparent: true, depthWrite: false });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(gw * 1.1, gh * 0.95), shadowMat);
    shadow.position.set(0.04, -0.08, CARNET_D / 2 + 0.003);
    group.add(shadow, garment);
    garment.visible = shadow.visible = false;

    Object.assign(group.userData, { cover: hinge, garment, shadow, drawPage: inside.draw });
  }

  group.setOpacity = o => {
    group.userData.o = o;
    all.forEach(m => { m.opacity = o; });
    group.visible = o > 0.01;
  };

  // toestand → beeld (elke frame, `time` voor het zachte wiegen van de rok)
  group.applyOpen = (time = 0) => {
    const u = group.userData;
    if (!u.cover) return;
    u.cover.rotation.y = -u.open * 2.75;                  // kaft ±158° open, naar de kijker toe
    u.drawPage(u.draw);                                   // patroon tekent zich (alleen hertekend als het verandert)
    const p = u.pop, g = u.garment, s = u.shadow;
    g.visible = s.visible = p > 0.001 && u.open > 0.5;
    if (!g.visible) return;
    const e = p * p * (3 - 2 * p);                         // smoothstep: zacht vertrek en aankomst
    // stijgt op uit de pagina: naar voren, iets omhoog, iets groter, wiegt zachtjes
    // x: iets naar links naarmate de rok naar voren komt (perspectief duwt hem anders buiten de pagina)
    g.position.set(0.02 - e * 0.14, -0.04 + e * 0.07, CARNET_D / 2 + 0.01 + e * 0.55);
    g.scale.setScalar(0.8 + e * 0.16);                     // blijft binnen de pagina
    g.rotation.set(Math.sin(time * 1.3) * 0.04 * e, Math.sin(time * 0.9) * 0.12 * e, Math.sin(time * 1.1) * 0.025 * e);
    g.material.opacity = Math.min(1, p * 2.2) * u.o;
    // schaduw: wordt zachter en groter naarmate de rok hoger komt
    s.material.opacity = e * 0.55 * u.o;
    s.scale.setScalar(0.85 + e * 0.25);
  };
  return group;
}
