// "Composez votre parcours": kies 3 modules, respecteer de voorkennis, vul de 3 vakken,
// en voeg alles in één keer toe aan de winkelmand.
// `pack` = 3D-carnets (mag null zijn: dan tonen de vakken een gewone afbeelding).
import { addToCart, formatPrice } from './cart.js';

const MAX = 3;

export function initParcours(section, data, pack) {
  const modules = data.modules;
  const byNr = Object.fromEntries(modules.map(m => [m.nr, m]));
  const list = section.querySelector('[data-pick]');
  const msg = section.querySelector('[data-pick-msg]');
  const slots = [...section.querySelectorAll('[data-slot]')];
  const cta = section.querySelector('[data-pack-cta]');
  const stage = document.querySelector('.stage');

  /** @type {(string|null)[]} module-nr per vak */
  const filled = [null, null, null];
  let busy = false;

  // ---------- keuzelijst ----------
  list.innerHTML = modules.map(m => `
    <li>
      <button class="pick__btn" style="--card:${m.accent}" aria-pressed="false" data-pick-nr="${m.nr}">
        <span class="pick__dot" aria-hidden="true"></span>
        <span class="pick__name"><small>MODULE ${m.nr}</small>${m.title}</span>
        <span class="pick__price">${formatPrice(m.price)}</span>
        <span class="pick__check" aria-hidden="true">✓</span>
      </button>
    </li>`).join('');
  const btnOf = nr => list.querySelector(`[data-pick-nr="${nr}"]`);

  list.addEventListener('click', e => {
    const b = e.target.closest('[data-pick-nr]');
    if (b && !busy) toggle(b.dataset.pickNr);
  });

  // ---------- selectie ----------
  const chosen = () => filled.filter(Boolean);

  function toggle(nr) {
    if (filled.includes(nr)) remove(nr); else add(nr);
  }

  function add(nr) {
    if (chosen().length >= MAX) {
      say('Trois modules par parcours. Pour tout suivre, choisissez « Tous les modules » ci-dessous.');
      return false;
    }
    const i = filled.indexOf(null);
    filled[i] = nr;
    const slot = slots[i];
    slot.classList.add('is-filled');
    slot.insertAdjacentHTML('beforeend', `
      <img class="slot__img" src="${byNr[nr].front}" alt="">
      <button class="slot__remove" data-remove="${nr}" aria-label="Retirer ${byNr[nr].title} du parcours">×</button>`);
    btnOf(nr).setAttribute('aria-pressed', 'true');
    pack?.add(nr, btnOf(nr), slot, i);
    checkPrereq(nr);
    render();
    return true;
  }

  function remove(nr) {
    const i = filled.indexOf(nr);
    if (i < 0) return;
    filled[i] = null;
    const slot = slots[i];
    slot.classList.remove('is-filled');
    slot.querySelectorAll('.slot__img, .slot__remove').forEach(el => el.remove());
    btnOf(nr).setAttribute('aria-pressed', 'false');
    pack?.remove(nr);
    // wie module 1 of 2 weghaalt terwijl een vervolgmodule gekozen is: waarschuwen
    const dependent = chosen().filter(n => byNr[n].requires.includes(nr));
    if (dependent.length) say(`Attention : ${dependent.map(n => byNr[n].title).join(', ')} demande le module ${Number(nr)}.`);
    else say('');
    render();
  }

  section.addEventListener('click', e => {
    const r = e.target.closest('[data-remove]');
    if (r && !busy) remove(r.dataset.remove);
    const s = e.target.closest('[data-suggest]');
    if (s && !busy) {
      s.dataset.suggest.split(',').forEach(n => { if (!filled.includes(n)) add(n); });
    }
  });

  // ---------- voorkennis: 3/4/5 vragen module 1, module 6 vraagt 1 en 2 ----------
  function checkPrereq(nr) {
    const missing = byNr[nr].requires.filter(r => !filled.includes(r));
    if (!missing.length) { say(''); return; }
    const names = missing.map(n => Number(n));
    const text = names.length === 1
      ? `Ce module demande le module ${names[0]} (${byNr[missing[0]].title}).`
      : `Ce module demande les modules ${names.join(' et ')}.`;
    const room = MAX - chosen().length >= missing.length;
    say(text, room ? { label: names.length === 1 ? `Ajouter le module ${names[0]}` : `Ajouter les modules ${names.join(' et ')}`, nrs: missing } : null);
  }

  function say(text, action) {
    msg.textContent = text;
    if (action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.suggest = action.nrs.join(',');
      b.textContent = action.label;
      msg.append(b);
    }
  }

  // ---------- knop: "Choisissez encore 2 modules · €X" → "Ajouter au panier · €X" ----------
  function render() {
    const n = chosen().length;
    const total = chosen().reduce((s, nr) => s + byNr[nr].price, 0);
    const price = n ? ' · ' + formatPrice(total) : '';
    if (n === 0) cta.textContent = 'Choisissez 3 modules';
    else if (n < MAX) cta.textContent = `Choisissez encore ${MAX - n} module${MAX - n > 1 ? 's' : ''}${price}`;
    else cta.textContent = `Ajouter au panier${price}`;
    cta.setAttribute('aria-disabled', String(n < MAX));
  }

  cta.addEventListener('click', async () => {
    if (busy || chosen().length < MAX) return;
    busy = true;
    const picks = chosen();
    try {
      await addToCart(picks.map(nr => ({ id: byNr[nr].variant_id, quantity: 1, title: byNr[nr].title })));
    } catch (err) {
      console.error('[LGC]', err);
      say('Oups, l’ajout au panier n’a pas fonctionné. Réessayez ?');
      busy = false;
      return;
    }
    cta.textContent = 'Ajouté au panier ✓';
    slots.forEach(s => s.querySelector('.slot__remove')?.remove());   // geen ×-knoppen tijdens de vlucht
    // carnets vliegen naar het winkelmandje (canvas even boven de header)
    stage?.classList.add('is-front');
    await pack?.flyToCart(document.querySelector('.cart-icon'));
    stage?.classList.remove('is-front');
    // vakken leegmaken (zonder terugvlieg-animatie)
    filled.forEach((nr, i) => {
      if (!nr) return;
      filled[i] = null;
      slots[i].classList.remove('is-filled');
      slots[i].querySelectorAll('.slot__img, .slot__remove').forEach(el => el.remove());
      btnOf(nr).setAttribute('aria-pressed', 'false');
    });
    say('');
    setTimeout(() => { busy = false; render(); }, 1400);
  });

  // ---------- alle modules (−10 %) ----------
  section.querySelector('[data-bundle-title]').textContent = data.bundle.title;
  section.querySelector('[data-bundle-price]').textContent = formatPrice(data.bundle.price);
  section.querySelector('[data-bundle-off]').textContent = data.bundle.discount_label;
  section.querySelector('[data-bundle-add]').addEventListener('click', async e => {
    const btn = e.currentTarget;
    await addToCart([{ id: data.bundle.variant_id, quantity: 1, title: data.bundle.title }]);
    btn.textContent = '✓';
    setTimeout(() => { btn.textContent = '+'; }, 1600);
  });

  render();
}
