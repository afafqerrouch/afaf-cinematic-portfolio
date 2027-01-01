// MobileMenu: de menuknop en het schermvullende menu op gsm en tablet.
// Op laptop en desktop is dit onderdeel verborgen; daar staat de gewone menubalk.
import { useEffect, useRef, useState } from 'react';
import { navItems } from '../data/navigation';

function MobileMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Menu open: de pagina erachter scrolt niet mee, Escape sluit het menu
  // en de focus gaat naar de eerste link.
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    firstLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobiel-menu"
        onClick={() => setOpen(!open)}
        className="relative z-[70] flex h-11 items-center gap-3 border border-[#8C6D4F]/60 bg-black/40 px-4 text-[11px] font-medium uppercase tracking-[0.24em] text-[#EAD8C7] backdrop-blur-sm"
      >
        <span>{open ? 'SLUIT' : 'MENU'}</span>
        {/* Twee streepjes die een kruis worden als het menu open is */}
        <span aria-hidden="true" className="relative block h-3 w-4">
          <span
            className={`absolute left-0 h-px w-4 bg-[#EAD8C7] transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0.5'}`}
          />
          <span
            className={`absolute left-0 h-px w-4 bg-[#EAD8C7] transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-2.5'}`}
          />
        </span>
      </button>

      {open && (
        <nav
          id="mobiel-menu"
          aria-label="Hoofdmenu"
          className="fixed inset-0 z-[60] flex flex-col justify-center gap-2 bg-black/95 px-8 backdrop-blur-md"
        >
          {navItems.map((item, index) => (
            <a
              key={item.name}
              ref={index === 0 ? firstLinkRef : undefined}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-[#8C6D4F]/25 py-4 text-[clamp(1.75rem,8.2vw,2.25rem)] uppercase tracking-wide text-[#EAD8C7] transition-colors hover:text-[#F7E7C4]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              {item.longName}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

export default MobileMenu;
