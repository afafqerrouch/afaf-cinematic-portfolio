// "Nos formations": 6 modulekaarten + Mini Formation.
// In Shopify komt deze HTML uit Liquid; hier bouwen we hem uit formations.json (zelfde velden).
import { addToCart, formatPrice } from './cart.js';

const gsap = window.gsap;

export function renderShop(section, data) {
  const grid = section.querySelector('[data-shop-grid]');
  const byNr = Object.fromEntries(data.modules.map(m => [m.nr, m]));

  grid.innerHTML = data.modules.map(m => {
    const req = m.requires.length
      ? 'Prérequis : ' + m.requires.map(nr => 'Module ' + Number(nr)).join(' et ')
      : 'Aucun prérequis';
    return `
    <li class="card" style="--card:${m.accent}" data-card="${m.nr}">
      <p class="label card__nr">Module ${m.nr}</p>
      <h3 class="card__title"><a href="${m.url}">${m.title}</a></h3>
      <div class="card__media">
        <img class="card__img" src="${m.front}" alt="Carnet du module ${Number(m.nr)} : ${m.title}" width="768" height="1088" loading="lazy">
      </div>
      <div class="card__foot">
        <div>
          <p class="card__price">${formatPrice(m.price)}</p>
          <p class="card__req">${req}</p>
        </div>
        <button class="plus" data-add="${m.nr}" aria-label="Ajouter ${m.title} au panier">+</button>
      </div>
    </li>`;
  }).join('');

  // "+" = toevoegen aan winkelmand, met korte bevestiging
  grid.addEventListener('click', async e => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const m = byNr[btn.dataset.add];
    await addToCart([{ id: m.variant_id, quantity: 1, title: m.title }]);
    markDone(btn);
  });

  // Mini Formation: twee opties (zonder / met begeleiding)
  const mini = section.querySelector('[data-mini]');
  let opt = 'price';
  mini.querySelector('[data-mini-from]').textContent = formatPrice(data.mini.price);
  mini.querySelector('[data-mini-p1]').textContent = formatPrice(data.mini.price);
  mini.querySelector('[data-mini-p2]').textContent = formatPrice(data.mini.price_with_coaching);
  mini.querySelectorAll('[data-mini-opt]').forEach(b => b.addEventListener('click', () => {
    opt = b.dataset.miniOpt;
    mini.querySelectorAll('[data-mini-opt]').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
  }));
  mini.querySelector('[data-mini-add]').addEventListener('click', async e => {
    const btn = e.currentTarget;   // na een await is currentTarget leeg → eerst bewaren
    const title = data.mini.title + (opt === 'price' ? '' : ' (avec accompagnement)');
    await addToCart([{ id: data.mini.variant_id, quantity: 1, title }]);
    markDone(btn);
  });

  function markDone(btn) {
    btn.textContent = '✓';
    btn.classList.add('is-done');
    gsap.fromTo(btn, { scale: 0.85 }, { scale: 1, duration: 0.4, ease: 'back.out(2)' });
    setTimeout(() => { btn.textContent = '+'; btn.classList.remove('is-done'); }, 1600);
  }

  return {
    grid,
    card: nr => grid.querySelector(`[data-card="${nr}"]`),
    // gsm: horizontale rij → de kaart van de gekozen module in beeld schuiven (vóór het meten)
    reveal(nr) {
      const card = grid.querySelector(`[data-card="${nr}"]`);
      if (grid.scrollWidth > grid.clientWidth + 2) grid.scrollLeft = card.offsetLeft - 16;   // grid is position: relative
    },
  };
}
