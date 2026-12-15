// Las tres familias de recursos de SimulaCiencia y los entrenadores de formulación.
//
//   Simulaciones                «probar qué pasa si…»            /simulaciones/
//   Prácticas virtuales         «medir como en el laboratorio»   /practicas/
//   Entrenador de formulación   «practica todo lo que quieras»   /formulacion/
//
// Las tres van en la gama de azules de la web (oscuro, medio y claro). `short` es
// el nombre que cabe en la barra de abajo del móvil.
//
// Las simulaciones y las prácticas están en src/data/simulations.js (una práctica
// lleva kind: 'practica'). Los entrenadores viven fuera, en su propio despliegue de
// GitHub Pages: la web enseña su ficha y
// los abre en su dirección. Por ahora solo en español (`langs`).
import { simulationsIn, isPractical, TOPICS } from './simulations.js';
import { L } from '../i18n.js';

export const FAMILY_IDS = ['sim', 'lab', 'for'];

export const FAMILIES = {
  sim: {
    color: '#0c4a6e',
    soft: '#eef4f8',
    icon: 'monitor-play',
    page: 'simulaciones',
    name: () => L('Simulaciones', 'Simulations', 'Simulacions', 'Simulazioak', 'Simulacións', 'Simulacions', 'Simuladores'),
    one: () => L('simulación', 'simulation', 'simulació', 'simulazio', 'simulación', 'simulació', 'simulador'),
    many: () => L('simulaciones', 'simulations', 'simulacions', 'simulazio', 'simulacións', 'simulacions', 'simuladores'),
  },
  lab: {
    color: '#0369a1',
    soft: '#eef6fc',
    icon: 'flask-conical',
    page: 'practicas',
    name: () => L('Prácticas virtuales', 'Virtual practicals', 'Pràctiques virtuals', 'Praktika birtualak', 'Prácticas virtuais', 'Pràctiques virtuals', 'Práticas virtuais'),
    short: () => L('Prácticas', 'Practicals', 'Pràctiques', 'Praktikak', 'Prácticas', 'Pràctiques', 'Práticas'),
    one: () => L('práctica', 'practical', 'pràctica', 'praktika', 'práctica', 'pràctica', 'prática'),
    many: () => L('prácticas', 'practicals', 'pràctiques', 'praktika', 'prácticas', 'pràctiques', 'práticas'),
  },
  for: {
    color: '#0b78b6',
    soft: '#eaf6fd',
    icon: 'puzzle',
    page: 'formulacion',
    name: () => L('Entrenador de formulación', 'Formulation trainer', 'Entrenador de formulació', 'Formulazio-entrenatzailea', 'Adestrador de formulación', 'Entrenador de formulació', 'Treinador de nomenclatura'),
    short: () => L('Formulación', 'Formulation', 'Formulació', 'Formulazioa', 'Formulación', 'Formulació', 'Nomenclatura'),
    one: () => L('entrenador', 'trainer', 'entrenador', 'entrenatzaile', 'adestrador', 'entrenador', 'treinador'),
    many: () => L('entrenadores', 'trainers', 'entrenadors', 'entrenatzaile', 'adestradores', 'entrenadors', 'treinadores'),
  },
};

// «3 simulaciones», «1 práctica».
export const familyCount = (fam, n) => `${n} ${n === 1 ? FAMILIES[fam].one() : FAMILIES[fam].many()}`;

// Entrenadores de formulación. `topics` y `courses` los ponen en las páginas de tema
// y de curso y en «Sigue explorando».
export const TRAINERS = [
  {
    id: 'ent-inorganica',
    title: 'Formulación inorgánica',
    short: 'Inorgánica',
    description:
      'Óxidos, hidruros, sales binarias y peróxidos con piezas de carga que encajan: se ve por qué la fórmula es MgCl₂ y no MgCl. Corrige el nombre y la fórmula y explica el fallo.',
    url: 'https://jrgrijota.github.io/entrenador-formulacion/',
    courses: ['3ESO', '4ESO', '1BACH', '2BACH'],
    topics: ['reacciones'],
    includes: ['Practicar, Reto de 10 y modo Clase por equipos para el proyector', 'Nombres con prefijos y de Stock (IUPAC 2005); la forma antigua sale en ámbar', '«Ver por qué» con las cargas que se anulan'],
    langs: ['es'],
  },
  {
    id: 'ent-organica',
    title: 'Formulación orgánica',
    short: 'Orgánica',
    description:
      'Construye la molécula pieza a pieza y mira cómo se escribe sola la semidesarrollada. Nombra y formula 16 familias, con la cadena principal numerada y el modelo en 3D.',
    url: 'https://jrgrijota.github.io/entrenador-formulacion-organica/',
    courses: ['4ESO', '1BACH', '2BACH'],
    topics: ['reacciones'],
    includes: ['16 familias, de alcanos a amidas, con ciclos', 'Hoja imprimible con solucionario y versiones A y B', '«Ver por qué» con la cadena principal iluminada'],
    langs: ['es'],
  },
];

export const trainersIn = (lang = 'es') => TRAINERS.filter((t) => !t.langs || t.langs.includes(lang));

// Familia de cualquier recurso: simulación, práctica o entrenador.
export const familyOf = (r) => (r.id.startsWith('ent-') ? 'for' : isPractical(r) ? 'lab' : 'sim');

// Todos los recursos de un idioma, en el orden de las familias.
export function resourcesIn(lang = 'es') {
  const sims = simulationsIn(lang);
  return [...sims.filter((s) => !isPractical(s)), ...sims.filter(isPractical), ...trainersIn(lang)];
}

// Recursos de un tema o de un curso, agrupados por familia: { sim: [...], lab: [...], for: [...] }.
export function byFamily(list) {
  const out = { sim: [], lab: [], for: [] };
  for (const r of list) out[familyOf(r)].push(r);
  return out;
}
export const topicResources = (topicId, lang = 'es') => {
  const topic = TOPICS.find((t) => t.id === topicId);
  if (!topic) return [];
  return [...simulationsIn(lang).filter((s) => topic.sims.includes(s.id)), ...trainersIn(lang).filter((t) => t.topics.includes(topicId))];
};
export const courseResources = (courseId, lang = 'es') => resourcesIn(lang).filter((r) => r.courses.includes(courseId));

// Temas a los que pertenece un recurso.
export const topicsOf = (r) => TOPICS.filter((t) => t.sims.includes(r.id) || r.topics?.includes(t.id));
