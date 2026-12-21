// Winkelmand.
// In Shopify: AJAX via /cart/add.js en daarna de cart drawer van het thema verversen.
// In het prototype (geen Shopify): we tellen alleen lokaal, zodat de animaties testbaar zijn.
const gsap = window.gsap;
const isShopify = !!window.Shopify;
let localCount = 0;

const badge = () => document.querySelector('[data-cart-count]');

export function formatPrice(cents) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency', currency: 'EUR',
    minimumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100);
}

function bump(count) {
  const b = badge();
  if (!b) return;
  b.textContent = count;
  gsap.fromTo(b, { scale: 1 }, { scale: 1.3, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 });
}

// items: [{ id: variant_id, quantity, title }]
export async function addToCart(items) {
  if (isShopify) {
    const res = await fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ items: items.map(({ id, quantity = 1 }) => ({ id, quantity })) }),
    });
    if (!res.ok) throw new Error('cart/add mislukt: ' + res.status);
    const cart = await fetch('/cart.js').then(r => r.json());
    bump(cart.item_count);
    // TODO (Shopify-port): cart drawer van thema "Motion" verversen/openen (event-naam controleren in het thema)
    document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
    return cart;
  }
  localCount += items.reduce((n, i) => n + (i.quantity || 1), 0);
  bump(localCount);
  console.info('[LGC] prototype-winkelmand:', items.map(i => i.title).join(', '));
  return { item_count: localCount };
}

export function cartIconRect() {
  return document.querySelector('.cart-icon')?.getBoundingClientRect();
}
