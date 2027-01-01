// Type voor één pakket in de sectie "Diensten & pakketten".
export type ServicePackage = {
  id: string; // korte naam zonder spaties; ook de waarde in de keuzelijst van het contactformulier
  title: string;
  badge: string; // kleine gouden regel bovenaan de kaart
  price: string;
  description: string;
  bullets: string[];
  buttonLabel: string;
  optionLabel: string; // tekst in de keuzelijst van het contactformulier
  featured: boolean; // true = de kaart krijgt een gouden rand
};

// Type voor één keuze in de keuzelijst van het contactformulier.
export type PackageOption = {
  id: string;
  label: string;
};
