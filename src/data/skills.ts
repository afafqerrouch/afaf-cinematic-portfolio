import type { SkillBlock } from '../types/skill';

// De vier kaarten in de sectie "Skills". colSpan bepaalt de breedte in het raster.
export const skillBlocks: SkillBlock[] = [
  {
    title: 'FRONTEND',
    badge: 'DE BASIS',
    stat: 'RESPONSIVE',
    description:
      "Hiermee bouw ik de pagina's die je ziet. TypeScript verwittigt me als ik een fout typ, nog voor ik de pagina open.",
    items: ['HTML & CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS'],
    colSpan: 'lg:col-span-7',
  },
  {
    title: 'BEWEGING & INTERACTIE',
    badge: 'MOTION',
    stat: 'SCROLLGESTUURD',
    description:
      'Voor alles wat beweegt als je scrolt. Wie liever geen beweging wil, krijgt stilstaande beelden.',
    items: ['GSAP', 'ScrollTrigger', 'Lenis', 'Canvas'],
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'DATA',
    badge: 'DATABANK',
    stat: 'POSTGRESQL',
    description:
      'Om gegevens te bewaren en weer op te vragen, bijvoorbeeld de uitgaven in Maandbalans.',
    items: ['SQL', 'PostgreSQL', 'Supabase'],
    colSpan: 'lg:col-span-5',
  },
  {
    title: 'WERKWIJZE',
    badge: 'VERSIEBEHEER',
    stat: 'STAP VOOR STAP',
    description:
      'Ik bewaar elke stap die werkt met Git. Zo kan ik altijd terug als iets stukgaat. Online zetten doe ik via GitHub Pages.',
    items: ['Git', 'GitHub', 'Vite'],
    colSpan: 'lg:col-span-7',
  },
];
