// Achterkant van een carnet = B0X-beeld + programmatekst, getekend op een <canvas>.
// Zo blijft de tekst scherp en kan Nabila hem later aanpassen (in Shopify: metafields/schema).
import * as THREE from 'three';

// het lege crème vak op B01–B06 (gemeten in px op de 768×1087 WebP)
const LABEL = { x: 58, y: 84, w: 620, h: 746 };

function wrap(ctx, text, maxW) {
  const words = text.split(' '), lines = [];
  let line = '';
  words.forEach(w => {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  });
  if (line) lines.push(line);
  return lines;
}

export async function makeBackTexture(img, module, allModules, renderer) {
  await Promise.all([
    document.fonts.load('600 64px "Cormorant Garamond"'),
    document.fonts.load('500 20px "Barlow"'),
  ]);
  const W = img.width, H = img.height;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.drawImage(img, 0, 0, W, H);

  const navy = '#042350', gold = '#B08A45';
  const x = LABEL.x + 56, maxW = LABEL.w - 112;
  let y = LABEL.y + 92;
  ctx.textBaseline = 'alphabetic';

  // kop
  ctx.fillStyle = gold;
  ctx.font = '500 20px Barlow';
  ctx.letterSpacing = '4px';
  ctx.fillText(`MODULE ${module.nr} · PROGRAMME`, x, y);
  y += 72;
  ctx.fillStyle = navy;
  ctx.font = '600 60px "Cormorant Garamond"';
  ctx.letterSpacing = '1px';
  wrap(ctx, module.title.toUpperCase(), maxW).forEach(l => { ctx.fillText(l, x, y); y += 62; });
  y += 10;
  ctx.fillStyle = gold;
  ctx.fillRect(x, y, 64, 2);
  y += 56;

  // regels: wat we weten (voorkennis) + wat Nabila nog moet bevestigen
  const req = module.requires.length
    ? 'Module ' + module.requires.map(nr => nr + ' (' + allModules.find(m => m.nr === nr).title + ')').join(', ')
    : 'Aucun';
  const rows = [
    ['Chapitres', '[À CONFIRMER]'],
    ['Durée', '[À CONFIRMER]'],
    ['Niveau', '[À CONFIRMER]'],
    ['Prérequis', req],
  ];
  rows.forEach(([k, v]) => {
    ctx.fillStyle = gold;
    ctx.font = '500 17px Barlow';
    ctx.letterSpacing = '3px';
    ctx.fillText(k.toUpperCase(), x, y);
    y += 34;
    ctx.fillStyle = navy;
    ctx.font = '500 26px Barlow';
    ctx.letterSpacing = '0px';
    wrap(ctx, v, maxW).forEach(l => { ctx.fillText(l, x, y); y += 32; });
    y += 26;
  });

  ctx.fillStyle = navy;
  ctx.globalAlpha = 0.7;
  ctx.font = '500 16px Barlow';
  ctx.letterSpacing = '3px';
  ctx.fillText('100 % EN LIGNE · ACCÈS À VIE', x, LABEL.y + LABEL.h - 48);
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return tex;
}
