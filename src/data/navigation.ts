import type { NavItem } from '../types/navItem.ts';

// De links in de menubalk. Elke href is het adres van een sectie (afaftech.be/over-mij)
// en is gelijk aan het id van die sectie met een schuine streep ervoor.
// title is de naam die in het tabblad van de browser komt.
export const navItems: NavItem[] = [
  { name: 'OVER MIJ', href: '/over-mij', title: 'Over mij' },
  { name: 'PROJECTEN', href: '/projecten', title: 'Projecten' },
  { name: 'SKILLS', href: '/skills', title: 'Skills' },
  { name: 'ERVARING', href: '/ervaring', title: 'Ervaring' },
  { name: 'CONTACT', href: '/contact', title: 'Contact' },
];
