// Pagina "Nos outils": rustige animaties (geen 3D nodig).
//  - de échte équerre draait en zakt mee met de scroll, gereedschap zweeft eromheen
//  - secties en kaarten faden in (+24 px omhoog)
(() => {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;                       // alles staat dan gewoon stil en zichtbaar

  // smooth scroll, zoals op de homepage
  if (window.Lenis) {
    const lenis = new window.Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      const target = a.getAttribute('href').length > 1 && document.querySelector(a.getAttribute('href'));
      if (target) a.addEventListener('click', e => { e.preventDefault(); lenis.scrollTo(target, { duration: 1.4 }); });
    });
  }

  // hero: binnenkomen
  gsap.from('.o-hero__text > *', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', stagger: 0.08 });
  gsap.from('.o-hero__equerre', { opacity: 0, rotation: -25, scale: 0.85, duration: 1.2, ease: 'power3.out' });
  gsap.from('.o-float', { opacity: 0, scale: 0.6, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.1, delay: 0.3 });

  // hero: équerre draait mee met de scroll; zwevers in parallax
  gsap.to('.o-hero__equerre', {
    rotation: 18, yPercent: 10, ease: 'none',
    scrollTrigger: { trigger: '.o-hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  document.querySelectorAll('.o-float').forEach((el, i) => {
    const speed = parseFloat(el.dataset.speed || 1);
    gsap.to(el, { y: '+=12', duration: 2.4 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to(el, {
      yPercent: -60 * speed, rotation: `+=${20 * speed}`, ease: 'none',
      scrollTrigger: { trigger: '.o-hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  // kitfoto: lichte zoom-out bij het binnenscrollen
  gsap.fromTo('.o-kit__photo img', { scale: 1.12 }, {
    scale: 1, ease: 'none',
    scrollTrigger: { trigger: '.o-kit__photo', start: 'top bottom', end: 'center center', scrub: true },
  });

  // alles wat binnenkomt: infaden + 24 px omhoog
  gsap.utils.toArray('.o-title, .o-kit__text, .o-card, .o-step, .o-steps__arrow, .o-cta__btns').forEach(el => {
    gsap.from(el, { opacity: 0, y: 24, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
})();
