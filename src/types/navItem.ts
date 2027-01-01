// Type voor één link in de navigatie.
export type NavItem = {
  name: string; // korte tekst voor de menubalk op laptop en desktop
  longName: string; // volledige naam voor het menu op gsm en tablet
  href: string; // het adres van de sectie, bv. '/over-mij'
  title: string; // de naam in het tabblad van de browser
};
