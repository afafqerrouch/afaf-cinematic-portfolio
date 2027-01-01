import type { NavItem } from '../types/navItem.ts';

// De links in de menubalk. Elke href is het adres van een sectie (afaftech.be/over-mij)
// en is gelijk aan het id van die sectie met een schuine streep ervoor.
// name staat in de smalle menubalk, longName in het grote menu op gsm en tablet.
// title is de naam die in het tabblad van de browser komt.
export const navItems: NavItem[] = [
  { name: 'OVER MIJ', longName: 'OVER MIJ', href: '/over-mij', title: 'Over mij' },
  { name: 'CASE STUDIES', longName: 'CASE STUDIES', href: '/projecten', title: 'Case studies' },
  { name: 'DIENSTEN', longName: 'DIENSTEN & PAKKETTEN', href: '/diensten', title: 'Diensten & pakketten' },
  { name: 'TECH STACK', longName: 'TECH STACK & EXPERTISE', href: '/skills', title: 'Tech stack & expertise' },
  { name: 'CONTACT', longName: 'CONTACT', href: '/contact', title: 'Contact' },
];
