// CustomCursor: het gouden punt dat de muis volgt, op de hele site.
// Boven een link of knop wordt het een grotere cirkel.
// Alleen op toestellen met een muis; op gsm en tablet is er geen punt.
import { useEffect, useRef } from 'react';

const KLEIN = 10;
const GROOT = 48;
// Waarop het punt groter wordt.
const KLIKBAAR = 'a, button, [role="button"], summary, label';
// In een tekstvak verdwijnt het punt, zodat je de gewone tekstcursor ziet.
const TEKSTVAK = 'input, textarea, select';

function CustomCursor() {
  const puntRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const punt = puntRef.current;
    // Geen muis (aanraakscherm)? Dan doen we niets.
    if (!punt || !window.matchMedia('(pointer: fine)').matches) return;

    // Deze klasse verbergt de gewone pijl (zie index.css).
    document.documentElement.classList.add('eigen-cursor');

    const beweeg = (e: MouseEvent) => {
      const doel = e.target instanceof Element ? e.target : null;
      const groot = !!doel?.closest(KLIKBAAR);
      const inTekstvak = !!doel?.closest(TEKSTVAK);
      const maat = groot ? GROOT : KLEIN;

      // We passen de stijl rechtstreeks aan: dat is vlotter dan bij elke beweging opnieuw te renderen.
      punt.style.transform = `translate(${e.clientX - maat / 2}px, ${e.clientY - maat / 2}px)`;
      punt.style.width = `${maat}px`;
      punt.style.height = `${maat}px`;
      punt.style.backgroundColor = groot ? 'rgba(212, 175, 55, 0.1)' : 'rgba(235, 215, 195, 0.95)';
      punt.style.opacity = inTekstvak ? '0' : '1';
    };

    // Muis verlaat het venster: punt verbergen.
    const verberg = (e: MouseEvent) => {
      if (!e.relatedTarget) punt.style.opacity = '0';
    };

    window.addEventListener('mousemove', beweeg, { passive: true });
    document.addEventListener('mouseout', verberg);

    return () => {
      document.documentElement.classList.remove('eigen-cursor');
      window.removeEventListener('mousemove', beweeg);
      document.removeEventListener('mouseout', verberg);
    };
  }, []);

  return (
    <div
      ref={puntRef}
      aria-hidden="true"
      className="eigen-cursor-punt fixed top-0 left-0 z-[100] rounded-full border border-[#D4AF37]/40 pointer-events-none opacity-0"
      style={{ width: KLEIN, height: KLEIN }}
    />
  );
}

export default CustomCursor;
