import type { PackageOption, ServicePackage } from '../types/servicePackage';

// De drie pakketten in de sectie "Diensten & pakketten". Een prijs aanpassen doe je hier.
// De beloftes van het abonnement volgen de Overeenkomst WebSolo Care: beloof hier niet meer dan in het contract staat.
export const servicePackages: ServicePackage[] = [
  {
    id: 'website',
    title: 'High-Impact Website',
    badge: 'MEEST GEKOZEN VOOR BEDRIJVEN',
    price: 'Vanaf € 1.450',
    description:
      'Een razendsnelle, visueel opvallende website op maat met vloeiende scrolanimaties die bezoekers direct overtuigt.',
    bullets: [
      'Volledig uniek maatwerk design (geen standaard templates)',
      'Interactieve GSAP-animaties & 60 FPS vloeiende ervaring',
      '100% geoptimaliseerd voor mobiel en zoekmachines (SEO)',
      'Oplevering binnen 7 tot 14 werkdagen, zodra alle inhoud binnen is',
      'Inclusief conversiegericht contact- of offerteformulier',
    ],
    buttonLabel: 'Vraag vrijblijvend voorstel aan',
    optionLabel: 'High-Impact Website (Vanaf € 1.450)',
    featured: false,
  },
  {
    id: 'webapp',
    title: 'Webapp & Maatwerk MVP',
    badge: 'STARTUPS & SCHAALBAAR',
    price: 'Vanaf € 2.450',
    description:
      'Lanceer jouw digitale product of platform in recordtijd met een moderne React-interface en veilige databank.',
    bullets: [
      'Volledige webapplicatie met gebruikersaccounts (Supabase)',
      'Moderne, intuïtieve interface in React & TypeScript',
      'Ideaal om jouw idee snel te testen bij klanten of investeerders',
      'Veilige cloud-hosting en schaalbare structuur',
      'Persoonlijke begeleiding van concept tot lancering',
    ],
    buttonLabel: 'Bespreek jouw project',
    optionLabel: 'Webapp & Maatwerk MVP (Vanaf € 2.450)',
    featured: true,
  },
  {
    id: 'abonnement',
    title: 'Zorgeloos Groei-Abonnement',
    badge: 'MAANDELIJKSE ZEKERHEID',
    price: '€ 175 / maand',
    description:
      'Jij focust op jouw bedrijf, ik zorg voor de hosting, de updates en de beveiliging van jouw website.',
    bullets: [
      'Hosting, SSL-certificaat en dagelijkse back-ups',
      'Updates, beveiliging en bewaking van jouw website',
      'Tot 3 inhoudswijzigingen per maand (elk tot 30 minuten)',
      'Maandelijks SEO-rapport en snelheidscontrole',
      'Antwoord binnen 2 werkdagen, maandelijks opzegbaar met 1 maand opzegtermijn',
    ],
    buttonLabel: 'Kies voor zekerheid',
    optionLabel: 'Zorgeloos Groei-Abonnement (€ 175/maand)',
    featured: false,
  },
];

// De keuzes in het contactformulier: de drie pakketten en één vrije keuze.
export const packageOptions: PackageOption[] = [
  ...servicePackages.map((pakket) => ({ id: pakket.id, label: pakket.optionLabel })),
  { id: 'voorstel', label: 'Interactieve Preview / Voorstel op maat' },
];
