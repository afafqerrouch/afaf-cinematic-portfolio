// Type voor één project in de sectie "Projecten" (cursus hoofdstuk 08: types).

// Eén regel in de tabel met kenmerken, bv. TYPE → Webapp.
export type ProjectMetric = {
  label: string;
  value: string;
};

export type Project = {
  number: string; // volgnummer op de kaart, bv. "01"
  title: string;
  category: string; // kleine regel boven de titel
  description: string;
  url?: string; // link naar het project; weglaten als er niets online staat
  linkLabel?: string; // tekst op de knop
  tech: string[]; // tags onderaan de kaart
  metrics: ProjectMetric[];
};
