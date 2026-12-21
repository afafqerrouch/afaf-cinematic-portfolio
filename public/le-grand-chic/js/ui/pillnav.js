// Pill-navigatie: de witte achtergrond ("thumb") schuift mee naar de sectie die in beeld is (scrollspy).
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

export function initPillnav(nav, scrollTo) {
  if (!nav) return;
  const thumb = nav.querySelector('.pillnav__thumb');
  const links = [...nav.querySelectorAll('.pillnav__link')];

  function activate(link, instant) {
    links.forEach(l => {
      l.classList.toggle('is-active', l === link);
      if (l === link) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    gsap.to(thumb, { x: link.offsetLeft, width: link.offsetWidth, duration: instant ? 0 : 0.45, ease: 'power3.out' });
  }

  const sections = links.map(l => document.querySelector(l.getAttribute('href')));
  links.forEach((link, i) => {
    const section = sections[i];
    if (!section) return;
    // actief van "deze sectie bovenaan" tot "volgende sectie bovenaan" → werkt ook met pins en tussensecties (storm)
    const nextSection = sections[i + 1];
    ScrollTrigger.create({
      trigger: section, start: 'top center',
      ...(nextSection ? { endTrigger: nextSection, end: 'top center' } : { end: 'bottom center' }),
      onToggle: self => self.isActive && activate(link),
    });
    link.addEventListener('click', e => { e.preventDefault(); scrollTo(section); });
  });

  activate(links[0], true);
  window.addEventListener('resize', () => activate(nav.querySelector('.is-active') || links[0], true));
}
