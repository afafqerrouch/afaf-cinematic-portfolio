import type { Project } from '../types/project';

// De projecten in de stapelkaarten. Een project toevoegen = een object toevoegen.
export const projects: Project[] = [
  {
    number: '01',
    title: 'MELT.',
    category: 'INTERACTIEF WEBCONCEPT',
    description:
      'Een site over chocolade. Terwijl je scrolt, zie je een cacaoboon veranderen in een bonbon. Je bepaalt zelf hoe snel het gaat.',
    url: '/melt/index.html',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas', 'WebP'],
    metrics: [
      { label: 'TYPE', value: 'Interactief webconcept' },
      { label: 'BEWEGING', value: '336 beelden op canvas' },
      { label: 'TOEGANKELIJK', value: 'Stilstaand beeld mogelijk' },
    ],
  },
  {
    number: '02',
    title: 'Le Grand Chic',
    category: 'FRONTEND / MOTIONPROTOTYPE',
    description:
      'Een prototype in het Frans voor een cursus patroontekenen. Er zijn zes modules, elk met een eigen kleur, en de cursusboeken draaien in 3D door het beeld.',
    url: '/le-grand-chic/index.html',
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
    category: 'WEBAPP / TEAMPROJECT SYNTRA WEST',
    description:
      'Een budgetplanner die ik samen met Jens maakte bij Syntra West. Je ziet wat je deze maand uitgaf en wat er per categorie nog over is. Zit je aan 80% van een budget, dan krijg je een waarschuwing.',
    url: 'https://afafqerrouch.github.io/maandbalans-v2/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'PostgreSQL'],
    metrics: [
      { label: 'TYPE', value: 'Webapp' },
      { label: 'TEAM', value: 'Samen met Jens' },
      { label: 'FUNCTIE', value: 'Zoeken en filteren' },
    ],
  },
  {
    number: '04',
    title: 'Dream Garden',
    category: 'MOTIONSTUDIE / INTERACTIEF LOOKBOOK',
    description:
      'Een oefening met een modecollectie van HIJOY. Het lookbook blijft staan en de beelden schuiven en zoomen terwijl je scrolt. Een bloem met een oog brengt je van het begin naar de collectie.',
    url: '/dream-garden/index3.html',
    linkLabel: 'BEKIJK DEMO',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Tailwind CSS'],
    metrics: [
      { label: 'TYPE', value: 'Motionstudie' },
      { label: 'INHOUD', value: 'Drie looks' },
      { label: 'BEWEGING', value: 'Lagen schuiven en zoomen' },
    ],
  },
  {
    number: '05',
    title: 'Roast & Co.',
    category: 'FRONTEND / SCHOOLPROJECT',
    description:
      'Een website voor een koffiebar in Gent die niet echt bestaat. Eerst volg je een koffieboon tot in het kopje, daarna kan je door het menu bladeren.',
    url: '/roast-co/index.html',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP ScrollTrigger', 'Lenis', 'Tailwind CSS'],
    metrics: [
      { label: 'TYPE', value: 'Schoolproject' },
      { label: 'BEWEGING', value: 'Scrollgestuurd canvas' },
      { label: 'INHOUD', value: 'Menu per categorie' },
    ],
  },
  {
    number: '06',
    title: 'Tamarind',
    category: 'FRONTEND / SCROLLANIMATIE',
    description:
      'Een website voor een wok & noodle bar. Bovenaan zie je in drie stappen hoe een pad thai gemaakt wordt. Daaronder staan de kaart, reserveren en contact.',
    url: 'https://syntrawestcloud.be/fullstack/2026/afaf/spaghetti/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'Lenis', 'Canvas'],
    metrics: [
      { label: 'TYPE', value: 'Website' },
      { label: 'BEWEGING', value: 'Scrollgestuurd canvas' },
      { label: 'INHOUD', value: 'Kaart en reserveren' },
    ],
  },
  {
    number: '07',
    title: 'Velaro Aurea GTS',
    category: 'CONCEPTSITE / LEERPROJECT',
    description:
      'Een site voor een sportieve SUV die niet echt bestaat. Je kan de wagen ronddraaien, een rijmodus kiezen en zelf een kleur en pakketten uitzoeken. De beelden zijn gerenderd in Blender.',
    url: 'https://syntrawestcloud.be/fullstack/2026/afaf/velaro/',
    linkLabel: 'BEKIJK LIVE',
    tech: ['JavaScript', 'GSAP', 'ScrollTrigger', 'SplitText', 'Lenis', 'Blender'],
    metrics: [
      { label: 'TYPE', value: 'Leerproject' },
      { label: 'INTERACTIE', value: '360° en configurator' },
      { label: 'BEELD', value: 'Gerenderd in Blender' },
    ],
  },
];
