// "Du patron à la jupe" – de binnenkant van een carnet dat opengaat.
//  1. makePatternPage(): ruitjespapier waarop het technische patroon van de rok zich LIJN PER LIJN tekent
//     (draw(p) met p = 0..1, aangestuurd door de scroll-tijdlijn).
//  2. makeEndpaper(): binnenkant van de kaft – crème schutblad met het gouden logo.
//  3. makeShadowTexture(): zachte ronde schaduw onder het kledingstuk dat uit de pagina opstijgt.
import * as THREE from 'three';

const W = 768, H = 1088, R = 26;            // zelfde maat en hoeken als de C0X-beelden
const NAVY = '#042350', GOLD = '#B08A45';

function paperBase(ctx) {
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(4, 4, W - 8, H - 8, R); ctx.clip();
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#FAF6EE'); g.addColorStop(1, '#F1E9DC');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  return () => ctx.restore();
}

// ---------- technische patronen per module (in pagina-pixels, vak ±90–690 × 170–880) ----------
// Elk stuk: naam + labelplek, omtrek (pts), draadrichting (grain). `open: true` = losse lijn (bv. een coupenaad).
const hem = (x0, x1, y, sag, n = 14) =>        // licht gebogen zoom
  Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [x0 + (x1 - x0) * t, y + Math.sin(t * Math.PI) * sag]; });

const PATTERNS = {
  // 01 Jupes – A-lijn rok: tailleband, middenvoorpand, zijpand (zoals de blinddruk op de kaft)
  '01': [
    { name: 'CEINTURE', label: [385, 214], pts: [[118, 180], [652, 180], [652, 232], [118, 232], [118, 180]] },
    { name: 'DEVANT · MILIEU', label: [234, 400], pts: [[176, 290], [292, 290], ...hem(352, 112, 860, 22), [176, 290]], grain: [[232, 430], [232, 720]] },
    { name: 'CÔTÉ', label: [536, 400], pts: [[480, 290], [588, 290], [600, 360], ...hem(680, 392, 860, 22), [462, 360], [480, 290]], grain: [[536, 430], [536, 720]] },
  ],
  // 02 Hauts & robes – jurk: lijfje voor (met coupenaad), lijfje rug, rok
  '02': [
    { name: 'CORSAGE DEVANT', label: [212, 290], pts: [[110, 250], [150, 236], [190, 206], [220, 192], [300, 212], [292, 250], [296, 300], [312, 330], [316, 470], [110, 470], [110, 250]], grain: [[150, 330], [150, 440]] },
    { name: '', open: true, pts: [[190, 470], [214, 380], [238, 470]] },
    { name: 'CORSAGE DOS', label: [462, 290], pts: [[380, 210], [440, 206], [520, 214], [540, 250], [530, 300], [548, 330], [552, 470], [380, 470], [380, 210]], grain: [[462, 330], [462, 440]] },
    { name: 'JUPE', label: [355, 600], pts: [[150, 540], [560, 540], ...hem(640, 70, 872, 24), [150, 540]], grain: [[355, 640], [355, 820]] },
  ],
  // 03 Pantalons – broek: voorpand, achterpand (met kruisronding), zak
  '03': [
    { name: 'DEVANT', label: [228, 270], pts: [[150, 190], [300, 190], [318, 300], [330, 360], [316, 870], [196, 870], [186, 470], [150, 440], [118, 420], [136, 330], [150, 190]], grain: [[245, 500], [245, 790]] },
    { name: 'DOS', label: [494, 270], pts: [[410, 175], [560, 195], [585, 300], [598, 360], [586, 870], [452, 870], [440, 480], [392, 450], [356, 428], [376, 330], [410, 175]], grain: [[515, 500], [515, 790]] },
    { name: 'POCHE', label: [655, 188], pts: [[620, 210], [690, 210], [690, 340], [650, 340], [620, 300], [620, 210]] },
  ],
  // 04 Vestes & manteaux – blazer: voorpand met revers, rugpand, mouw
  '04': [
    { name: 'DEVANT', label: [215, 300], pts: [[130, 250], [175, 215], [205, 196], [290, 214], [284, 260], [300, 330], [316, 345], [310, 640], [322, 730], [135, 750], [118, 560], [125, 330], [130, 250]], grain: [[215, 380], [215, 650]] },
    { name: 'DOS', label: [460, 300], pts: [[370, 205], [455, 200], [535, 216], [530, 260], [548, 330], [556, 345], [548, 730], [372, 730], [370, 205]], grain: [[460, 380], [460, 650]] },
    { name: 'MANCHE', label: [642, 400], pts: [[590, 300], [612, 250], [640, 232], [670, 250], [694, 300], [684, 860], [602, 860], [590, 300]], grain: [[642, 450], [642, 780]] },
  ],
  // 05 Tenues de soirée – avondjurk: hartvormig lijfje, lange uitlopende rok
  '05': [
    { name: 'CORSAGE', label: [300, 320], pts: [[170, 250], [220, 200], [300, 250], [380, 200], [430, 250], [436, 370], [164, 370], [170, 250]] },
    { name: 'JUPE', label: [360, 480], pts: [[230, 420], [490, 420], ...hem(660, 70, 878, 26), [230, 420]], grain: [[360, 520], [360, 800]] },
  ],
  // 06 Tenues traditionnelles – caftan: voorpand "au pli" (op de vouw) met mouw, halsbeleg
  '06': [
    { name: 'DEVANT · AU PLI', label: [420, 298], pts: [[110, 250], [170, 228], [230, 200], [600, 232], [610, 340], [372, 352], [420, 870], [110, 878], [110, 250]], grain: [[250, 440], [250, 780]] },
    { name: 'ENCOLURE', label: [560, 540], pts: [[470, 560], [650, 560], [650, 640], [610, 690], [510, 690], [470, 640], [470, 560]] },
  ],
};

// totale lengte per patroon voor de "tekent zich"-animatie
const segLen = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
function piecesFor(nr) {
  const pieces = PATTERNS[nr] || PATTERNS['01'];
  pieces.forEach(p => { p.len ??= p.pts.slice(1).reduce((s, b, i) => s + segLen(p.pts[i], b), 0); });
  return { PIECES: pieces, TOTAL: pieces.reduce((s, p) => s + p.len, 0) };
}

// "Du patron à la jupe" / "Du patron au pantalon" (à + le = au)
export function patronPhrase(module) {
  const g = module.garment || module.title.toLowerCase();
  return 'Du patron ' + (g.startsWith('le ') ? 'au ' + g.slice(3) : 'à ' + g);
}

function drawPartial(ctx, pts, length) {          // polyline tot een bepaalde lengte
  ctx.beginPath(); ctx.moveTo(...pts[0]);
  let left = length;
  for (let i = 1; i < pts.length && left > 0; i++) {
    const a = pts[i - 1], b = pts[i], l = segLen(a, b);
    if (l <= left) { ctx.lineTo(...b); left -= l; }
    else { const t = left / l; ctx.lineTo(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); left = 0; }
  }
  ctx.stroke();
  return length - left;
}
function offsetPoly(pts, d) {                       // naadwaarde: punten iets naar buiten (vanuit het zwaartepunt)
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  return pts.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1; return [x + (x - cx) / l * d, y + (y - cy) / l * d]; });
}

export function makePatternPage(module, renderer) {
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const { PIECES, TOTAL } = piecesFor(module.nr);   // eigen patroon per module

  let last = -1;
  function draw(p) {
    p = Math.max(0, Math.min(1, p));
    // alleen hertekenen als de stand echt verandert (0 en 1 altijd exact bereiken)
    if (p === last || (Math.abs(p - last) < 0.004 && p !== 0 && p !== 1)) return;
    last = p;
    const restore = paperBase(ctx);

    // ruitjespapier (patroonpapier)
    ctx.lineWidth = 1;
    for (let x = 40; x < W; x += 24) { ctx.strokeStyle = x % 120 === 40 ? 'rgba(4,35,80,.10)' : 'rgba(4,35,80,.045)'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 40; y < H; y += 24) { ctx.strokeStyle = y % 120 === 40 ? 'rgba(4,35,80,.10)' : 'rgba(4,35,80,.045)'; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    // rug-schaduw links
    const sp = ctx.createLinearGradient(0, 0, 80, 0);
    sp.addColorStop(0, 'rgba(4,35,80,.20)'); sp.addColorStop(1, 'rgba(4,35,80,0)');
    ctx.fillStyle = sp; ctx.fillRect(0, 0, 80, H);

    // kop
    ctx.textAlign = 'left'; ctx.fillStyle = GOLD;
    ctx.font = '500 17px Barlow'; ctx.letterSpacing = '4px';
    ctx.fillText(`MODULE ${module.nr} · PATRON DE BASE`, 70, 120);
    ctx.textAlign = 'right'; ctx.fillText('ÉCH. 1:5', W - 70, 120);

    // 1) omtrek tekent zich (navy, met een gouden "potloodpunt" op de tekenplek)
    const drawLen = Math.min(1, p / 0.7) * TOTAL;
    ctx.strokeStyle = NAVY; ctx.lineWidth = 3.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    let used = 0, tip = null;
    for (const piece of PIECES) {
      const l = Math.min(piece.len, Math.max(0, drawLen - used));
      if (l > 0) {
        drawPartial(ctx, piece.pts, l);
        if (l < piece.len) tip = { piece, l };
      }
      used += piece.len;
    }
    if (tip) {   // gouden punt waar "Nabila" nu tekent
      let left = tip.l, pt = tip.piece.pts[0];
      for (let i = 1; i < tip.piece.pts.length; i++) {
        const a = tip.piece.pts[i - 1], b = tip.piece.pts[i], l = segLen(a, b);
        if (l >= left) { const t = left / l; pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; break; }
        left -= l;
      }
      ctx.fillStyle = GOLD; ctx.beginPath(); ctx.arc(pt[0], pt[1], 8, 0, Math.PI * 2); ctx.fill();
    }

    // 2) naadwaarde (goud, gestreept), draadrichting en namen verschijnen daarna
    const late = Math.max(0, (p - 0.65) / 0.35);
    if (late > 0) {
      ctx.globalAlpha = late;
      ctx.setLineDash([9, 8]); ctx.strokeStyle = GOLD; ctx.lineWidth = 2.4;
      PIECES.filter(pc => !pc.open).forEach(pc => { ctx.beginPath(); offsetPoly(pc.pts, 14).forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.stroke(); });
      ctx.setLineDash([]);
      ctx.strokeStyle = NAVY; ctx.fillStyle = NAVY; ctx.lineWidth = 2.2;
      PIECES.forEach(pc => {
        if (pc.grain) {   // draadrichting: pijl met twee punten
          const [[x, y0], [, y1]] = pc.grain;
          ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1); ctx.stroke();
          [[y0, 1], [y1, -1]].forEach(([y, d]) => { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 14 * d); ctx.lineTo(x + 7, y + 14 * d); ctx.closePath(); ctx.fill(); });
        }
        ctx.textAlign = 'center'; ctx.font = '600 19px Barlow'; ctx.letterSpacing = '3px';
        if (pc.name) ctx.fillText(pc.name, pc.label[0], pc.label[1]);
      });
      ctx.globalAlpha = 1;
    }

    // voet
    ctx.textAlign = 'center'; ctx.fillStyle = NAVY;
    ctx.font = '600 34px "Cormorant Garamond"'; ctx.letterSpacing = '2px';
    ctx.fillText('LE GRAND CHIC', W / 2, H - 70);
    restore();
    tex.needsUpdate = true;
  }
  draw(0);
  return { texture: tex, draw };
}

export function makeEndpaper(logoImg, module, renderer) {
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  // binnenkant van de kaft: Three.js toont de achterkant van een box al niet-gespiegeld (zoals de B0X-achterkanten)
  const restore = paperBase(ctx);
  ctx.save();
  // fijn diagonaal motief (zoals een luxe schutblad)
  ctx.strokeStyle = 'rgba(176,138,69,.10)'; ctx.lineWidth = 1;
  for (let i = -H; i < W; i += 22) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + H, H); ctx.stroke(); }
  // rug-schaduw rechts (de rug zit nu aan de rechterkant)
  const sp = ctx.createLinearGradient(W, 0, W - 80, 0);
  sp.addColorStop(0, 'rgba(4,35,80,.20)'); sp.addColorStop(1, 'rgba(4,35,80,0)');
  ctx.fillStyle = sp; ctx.fillRect(W - 80, 0, 80, H);
  // logo + tekst
  const lw = 340, lh = lw * logoImg.height / logoImg.width;
  ctx.drawImage(logoImg, (W - lw) / 2, 250, lw, lh);
  ctx.textAlign = 'center'; ctx.fillStyle = GOLD;
  ctx.font = '500 18px Barlow'; ctx.letterSpacing = '5px';
  ctx.fillText(`MODULE ${module.nr} · ${module.title.toUpperCase()}`, W / 2, 250 + lh + 70);
  ctx.fillStyle = NAVY; ctx.font = 'italic 500 44px "Cormorant Garamond"'; ctx.letterSpacing = '0px';
  ctx.fillText(patronPhrase(module), W / 2, 250 + lh + 132);
  ctx.restore();
  restore();
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}

export function makeShadowTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(4,35,80,.55)'); g.addColorStop(1, 'rgba(4,35,80,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(cv);
  return tex;
}
