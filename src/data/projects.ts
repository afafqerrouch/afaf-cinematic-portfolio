import type { Project } from '../types/project';

// De cases in de stapelkaarten. Een case toevoegen = een object toevoegen.
export const projects: Project[] = [
  {
    number: '01',
    title: 'MELT.',
    category: 'CONCEPT CASE • LUXE FOOD & CHOCOLADE',
    description:
      'Interactief productconcept voor luxe chocolatiers en foodmerken. Scrolgestuurde storytelling (336 canvas-frames) die ambacht en kwaliteit voelbaar maakt.',
    url: '/melt/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas', 'WebP'],
    metrics: [
      { label: 'TYPE', value: 'Concept case' },
      { label: 'BEWEGING', value: '336 beelden op canvas' },
      { label: 'TOEGANKELIJK', value: 'Stilstaand beeld mogelijk' },
    ],
  },
  {
    number: '02',
    title: 'Le Grand Chic',
    category: 'MOTIONPROTOTYPE • E-LEARNING & MODE',
    description:
      'Franstalig prototype voor een online cursus patroontekenen. Zes modules, elk met een eigen kleur, en cursusboeken die in 3D door het beeld draaien.',
    url: '/le-grand-chic/',
    linkLabel: 'BEKIJK PROTOTYPE',
    tech: ['HTML', 'CSS', 'Three.js', 'GSAP'],
    metrics: [
      { label: 'TYPE', value: 'Motionprototype' },
      { label: 'TAAL', value: 'Frans' },
      { label: 'STATUS', value: 'Prototype' },
    ],
  },
  {
    number: '03',
    title: 'Maandbalans',
    category: 'WEBAPP & MVP • FINTECH / SAAS',
    description:
      'Full-stack webapplicatie gebouwd met TypeScript en Supabase (PostgreSQL) voor realtime financieel beheer, gebruikersauthenticatie en overzichtelijke dashboards.',
    url: 'https://afafqerrouch.github.io/maandbalans-v2/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'PostgreSQL'],
    metrics: [
      { label: 'TYPE', value: 'Webapp & MVP' },
      { label: 'TEAM', value: 'Samen met Jens' },
      { label: 'FUNCTIE', value: 'Zoeken en filteren' },
    ],
  },
  {
    number: '04',
    title: 'Dream Garden',
    category: 'CONCEPT CASE • FASHION & LOOKBOOK',
    description:
      'Interactief lookbook-concept voor modemerken, uitgewerkt met een collectie van HIJOY. Het lookbook blijft staan terwijl de beelden schuiven en zoomen op het ritme van je scroll.',
    url: '/dream-garden/lookbook',
    linkLabel: 'BEKIJK DEMO',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Tailwind CSS'],
    metrics: [
      { label: 'TYPE', value: 'Concept case' },
      { label: 'INHOUD', value: 'Drie looks' },
      { label: 'BEWEGING', value: 'Lagen schuiven en zoomen' },
    ],
  },
  {
    number: '05',
    title: 'Roast & Co.',
    category: 'CONCEPT CASE • HORECA & HOSPITALITY',
    description:
      'Conceptwebsite voor horeca & hospitality: combineert visuele beleving met een overzichtelijke menukaart en directe reservatieflow. Hier volg je een koffieboon tot in het kopje.',
    url: '/roast-co/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP ScrollTrigger', 'Lenis', 'Tailwind CSS'],
    metrics: [
      { label: 'TYPE', value: 'Concept case' },
      { label: 'BEWEGING', value: 'Scrollgestuurd canvas' },
      { label: 'INHOUD', value: 'Menu per categorie' },
    ],
  },
  {
    number: '06',
    title: 'Tamarind',
    category: 'CONCEPT CASE • HORECA & HOSPITALITY',
    description:
      'Conceptwebsite voor horeca & hospitality: combineert visuele beleving met een overzichtelijke menukaart en directe reservatieflow. Bovenaan zie je in drie stappen hoe een pad thai ontstaat.',
    url: 'https://syntrawestcloud.be/fullstack/2026/afaf/spaghetti/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas'],
    metrics: [
      { label: 'TYPE', value: 'Concept case' },
      { label: 'BEWEGING', value: 'Scrollgestuurd canvas' },
      { label: 'INHOUD', value: 'Kaart en reserveren' },
    ],
  },
  {
    number: '07',
    title: 'Velaro Aurea GTS',
    category: 'CONCEPT CASE • 360° PRODUCT CONFIGURATOR',
    description:
      '360° interactieve productconfigurator voor high-end merken. Klanten kiezen realtime kleuren, pakketten en modi — ideaal voor automotive, vastgoed en interieur.',
    url: 'https://syntrawestcloud.be/fullstack/2026/afaf/velaro/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'SplitText', 'Lenis', 'Blender'],
    metrics: [
      { label: 'TYPE', value: 'Concept case' },
      { label: 'INTERACTIE', value: '360° en configurator' },
      { label: 'BEELD', value: 'Gerenderd in Blender' },
    ],
  },
];
