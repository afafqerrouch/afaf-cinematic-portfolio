import type { TimelineItem } from '../types/timelineItem';

// De stappen in de tijdlijn, nieuwste eerst. Een stap toevoegen = een object toevoegen.
export const timeline: TimelineItem[] = [
  {
    id: '01',
    year: 'SEPT 2026 - NU',
    title: 'FULL STACK DEVELOPER',
    organization: 'SYNTRA WEST',
    description:
      'Ik leer er HTML, CSS, JavaScript, TypeScript, React, Tailwind CSS en SQL.',
  },
  {
    id: '02',
    year: '2026',
    title: 'TEAMPROJECT MAANDBALANS',
    organization: 'SYNTRA WEST, SAMEN MET JENS',
    description:
      'Onze praktijkopdracht: een budgetplanner met accounts en een databank.',
  },
  {
    id: '03',
    year: '2026',
    title: 'EIGEN PORTFOLIO ONLINE',
    organization: 'AFAFTECH.BE',
    description:
      'Mijn eigen site, gemaakt met React, TypeScript en Tailwind CSS.',
  },
];
