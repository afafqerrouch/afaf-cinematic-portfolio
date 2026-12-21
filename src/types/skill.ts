// Type voor één kaart in de sectie "Skills".
export type SkillBlock = {
  title: string;
  badge: string; // kleine gouden regel linksboven
  stat: string; // label rechtsboven
  description: string;
  items: string[]; // tags onderaan de kaart
  colSpan: string; // Tailwind-class die de breedte van de kaart bepaalt
};
