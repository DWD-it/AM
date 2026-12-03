// The four doors: each one opens a different side of the same person.
// A door either filters the Work chapter or walks you to the section that holds it.
export const doors = [
  {
    id: 'web',
    n: '01',
    title: 'Web',
    line: 'Platforms, dashboards and learning systems that run in a browser.',
    meta: '16 builds live',
    target: '#work',
    filter: 'web',
  },
  {
    id: 'hardware',
    n: '02',
    title: 'Hardware',
    line: 'Electronics, PCB, Arduino and PLC: the bench side of the same work.',
    meta: '95.17% diploma',
    target: '#skills',
    filter: null,
  },
  {
    id: 'magixa',
    n: '03',
    title: 'Magixa',
    line: 'The team I co-founded: ERP, POS and a learning platform.',
    meta: '3 products',
    target: '#work',
    filter: 'magixa',
  },
  {
    id: 'journey',
    n: '04',
    title: 'Journey',
    line: 'Study, certificates and teaching, from 2024 to now.',
    meta: '5 milestones',
    target: '#journey',
    filter: null,
  },
];

// Which door a project belongs to. Everything ships on the web; Magixa is the
// team work, so it gets its own door.
const MAGIXA = [
  'SellFast ERP & POS',
  'منصة الزتونة — IT Learning Hub',
  'Magixa Tech Website',
];

export const doorOf = (title) => (MAGIXA.includes(title) ? 'magixa' : 'web');
