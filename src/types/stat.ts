// Type voor één cijfer in de sectie "Over mij".
export type Stat = {
  value: string;
  label: string;
  note: string; // kleine uitleg onder het label
  highlight: boolean; // true = goud, false = wit
};
