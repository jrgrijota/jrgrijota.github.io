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
// los abre en su dirección. Están en los siete idiomas: `en`, `ca`… llevan sus textos.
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
      'Binarios (óxidos, hidruros, sales, peróxidos) y ternarios (hidróxidos, oxoácidos y oxisales) con piezas de carga que encajan: se ve por qué la fórmula es MgCl₂ y no MgCl. Corrige el nombre y la fórmula y explica el fallo.',
    url: 'https://simulaciencia.es/entrenador-formulacion/',
    courses: ['3ESO', '4ESO', '1BACH', '2BACH'],
    topics: ['reacciones'],
    includes: ['Practicar, Reto de 10 y modo Clase por equipos para el proyector', 'Nombres con prefijos y de Stock (IUPAC 2005); la forma antigua sale en ámbar', '«Ver por qué» con las cargas que se anulan'],
    en: {
      title: 'Inorganic nomenclature',
      short: 'Inorganic',
      description: 'Binary compounds (oxides, hydrides, salts, peroxides) and ternary ones (hydroxides, oxoacids and oxosalts) with charge pieces that fit together: you can see why the formula is MgCl₂ and not MgCl. It marks the name and the formula and explains the mistake.',
      includes: ['Practise, a 10-question Challenge and Class mode for teams on the projector', 'Names with prefixes and Stock names (IUPAC 2005); the old form shows in amber', '“See why” with the charges cancelling out'],
    },
    ca: {
      title: 'Formulació inorgànica',
      short: 'Inorgànica',
      description: 'Binaris (òxids, hidrurs, sals, peròxids) i ternaris (hidròxids, oxoàcids i oxisals) amb peces de càrrega que encaixen: es veu per què la fórmula és MgCl₂ i no MgCl. Corregeix el nom i la fórmula i explica l’error.',
      includes: ['Practicar, Repte de 10 i mode Classe per equips per al projector', 'Noms amb prefixos i de Stock (IUPAC 2005); la forma antiga surt en ambre', '«Veure per què» amb les càrregues que s’anul·len'],
    },
    eu: {
      title: 'Formulazio ez-organikoa',
      short: 'Ez-organikoa',
      description: 'Konposatu bitarrak (oxidoak, hidruroak, gatzak, peroxidoak) eta hirutarrak (hidroxidoak, oxoazidoak eta oxigatzak), elkarren artean ahokatzen diren karga-piezekin: ikusten da zergatik den formula MgCl₂ eta ez MgCl. Izena eta formula zuzentzen ditu eta akatsa azaltzen du.',
      includes: ['Praktikatu, 10eko Erronka eta Klasea modua taldeka proiektorerako', 'Aurrizkidun izenak eta Stock izenak (IUPAC 2005); forma zaharra anbar kolorez ateratzen da', '«Ikusi zergatik», elkar deuseztatzen diren kargekin'],
    },
    gl: {
      title: 'Formulación inorgánica',
      short: 'Inorgánica',
      description: 'Binarios (óxidos, hidruros, sales, peróxidos) e ternarios (hidróxidos, oxoácidos e oxisales) con pezas de carga que encaixan: vese por que a fórmula é MgCl₂ e non MgCl. Corrixe o nome e a fórmula e explica o erro.',
      includes: ['Practicar, Reto de 10 e modo Clase por equipos para o proxector', 'Nomes con prefixos e de Stock (IUPAC 2005); a forma antiga sae en ámbar', '«Ver por que» coas cargas que se anulan'],
    },
    va: {
      title: 'Formulació inorgànica',
      short: 'Inorgànica',
      description: 'Binaris (òxids, hidrurs, sals, peròxids) i ternaris (hidròxids, oxoàcids i oxisals) amb peces de càrrega que encaixen: es veu per què la fórmula és MgCl₂ i no MgCl. Corregix el nom i la fórmula i explica l’error.',
      includes: ['Practicar, Repte de 10 i mode Classe per equips per al projector', 'Noms amb prefixos i de Stock (IUPAC 2005); la forma antiga ix en ambre', '«Veure per què» amb les càrregues que s’anul·len'],
    },
    pt: {
      title: 'Nomenclatura inorgânica',
      short: 'Inorgânica',
      description: 'Binários (óxidos, hidretos, sais, peróxidos) e ternários (hidróxidos, oxiácidos e oxissais) com peças de carga que se encaixam: dá para ver por que a fórmula é MgCl₂ e não MgCl. Corrige o nome e a fórmula e explica o erro.',
      includes: ['Praticar, Desafio de 10 e modo Aula por equipes para o projetor', 'Nomes com prefixos e de Stock (IUPAC 2005); a forma antiga aparece em âmbar', '«Ver por quê» com as cargas que se anulam'],
    },
  },
  {
    id: 'ent-organica',
    title: 'Formulación orgánica',
    short: 'Orgánica',
    description:
      'Construye la molécula pieza a pieza y mira cómo se escribe sola la semidesarrollada. Nombra y formula 16 familias, con la cadena principal numerada y el modelo en 3D.',
    url: 'https://simulaciencia.es/entrenador-formulacion-organica/',
    courses: ['4ESO', '1BACH', '2BACH'],
    topics: ['reacciones'],
    includes: ['16 familias, de alcanos a amidas, con ciclos', 'Hoja imprimible con solucionario y versiones A y B', '«Ver por qué» con la cadena principal iluminada'],
    en: {
      title: 'Organic nomenclature',
      short: 'Organic',
      description: 'Build the molecule piece by piece and watch the condensed formula write itself. Name and draw 16 families, with the main chain numbered and the 3D model.',
      includes: ['16 families, from alkanes to amides, with rings', 'Printable worksheet with answer key and versions A and B', '“Why” with the main chain lit up'],
    },
    ca: {
      title: 'Formulació orgànica',
      short: 'Orgànica',
      description: 'Construeix la molècula peça a peça i mira com s’escriu sola la fórmula semidesenvolupada. Anomena i formula 16 famílies, amb la cadena principal numerada i el model en 3D.',
      includes: ['16 famílies, d’alcans a amides, amb cicles', 'Full imprimible amb solucionari i versions A i B', '«Per què» amb la cadena principal il·luminada'],
    },
    eu: {
      title: 'Formulazio organikoa',
      short: 'Organikoa',
      description: 'Eraiki molekula piezaz pieza eta begiratu nola idazten den bakarrik formula erdigaratua. Izendatu eta formulatu 16 familia, kate nagusia zenbakituta eta 3Dko ereduarekin.',
      includes: ['16 familia, alkanoetatik amidetara, zikloekin', 'Orri inprimagarria, soluzioekin eta A eta B bertsioekin', '«Zergatik», kate nagusia argituta'],
    },
    gl: {
      title: 'Formulación orgánica',
      short: 'Orgánica',
      description: 'Constrúe a molécula peza a peza e mira como se escribe soa a fórmula semidesenvolvida. Nomea e formula 16 familias, coa cadea principal numerada e o modelo en 3D.',
      includes: ['16 familias, de alcanos a amidas, con ciclos', 'Folla imprimible con solucionario e versións A e B', '«Por que» coa cadea principal iluminada'],
    },
    va: {
      title: 'Formulació orgànica',
      short: 'Orgànica',
      description: 'Construïx la molècula peça a peça i mira com s’escriu sola la fórmula semidesenrotllada. Anomena i formula 16 famílies, amb la cadena principal numerada i el model en 3D.',
      includes: ['16 famílies, d’alcans a amides, amb cicles', 'Full imprimible amb solucionari i versions A i B', '«Per què» amb la cadena principal il·luminada'],
    },
    pt: {
      title: 'Nomenclatura orgânica',
      short: 'Orgânica',
      description: 'Monte a molécula peça por peça e veja a fórmula condensada se escrever sozinha. Dê nome e fórmula a 16 funções, com a cadeia principal numerada e o modelo em 3D.',
      includes: ['16 funções, de alcanos a amidas, com cadeias cíclicas', 'Folha para imprimir com gabarito e versões A e B', '«Por quê» com a cadeia principal destacada'],
    },
  },
];

// Entrenador de la tabla periódica: de momento solo en español.
TRAINERS.unshift({
  id: 'ent-tabla',
  kind: 'Entrenador',
  title: 'Tabla periódica',
  short: 'Tabla periódica',
  description:
    'Aprende los símbolos, los nombres, dónde está cada elemento, su familia y si es metal o no metal. Tu tabla se va coloreando con lo que dominas y, cuando fallas, te explica por qué cada elemento está en su sitio.',
  url: 'https://simulaciencia.es/entrenador-tabla-periodica/',
  courses: ['2ESO', '3ESO', '4ESO', '1BACH'],
  topics: ['atomo'],
  includes: ['Siete tipos de ejercicio, de escribir el símbolo a tocar su casilla en la tabla', 'El profe elige los elementos: los básicos, los de formular o todos', 'Reto de 10, modo Clase por equipos y hoja imprimible con tabla muda'],
  en: {
    kind: 'Trainer',
    title: 'Periodic table',
    short: 'Periodic table',
    description: 'Learn the symbols, the names, where each element is, its family and whether it is a metal or a non-metal. Your table fills with colour as you master it and, when you get one wrong, it explains why each element is where it is.',
    includes: ['Seven types of exercise, from writing the symbol to tapping its box in the table', 'The teacher chooses the elements: the basics, the ones for writing formulae or all of them', 'A 10-question Challenge, Class mode for teams and a printable sheet with a blank table'],
  },
  ca: {
    kind: 'Entrenador',
    title: 'Taula periòdica',
    short: 'Taula periòdica',
    description: 'Aprèn els símbols, els noms, on és cada element, la seva família i si és metall o no metall. La teva taula s’acoloreix amb el que domines i, quan falles, t’explica per què cada element és al seu lloc.',
    includes: ['Set tipus d’exercici, d’escriure el símbol a tocar la seva casella a la taula', 'El docent tria els elements: els bàsics, els de formular o tots', 'Repte de 10, mode Classe per equips i full imprimible amb taula muda'],
  },
  va: {
    kind: 'Entrenador',
    title: 'Taula periòdica',
    short: 'Taula periòdica',
    description: 'Aprén els símbols, els noms, on està cada element, la seua família i si és metall o no metall. La teua taula s’acolorix amb el que domines i, quan falles, t’explica per què cada element està en el seu lloc.',
    includes: ['Set tipus d’exercici, d’escriure el símbol a tocar la seua casella en la taula', 'El docent tria els elements: els bàsics, els de formular o tots', 'Repte de 10, mode Classe per equips i full imprimible amb taula muda'],
  },
  eu: {
    kind: 'Entrenatzailea',
    title: 'Taula periodikoa',
    short: 'Taula periodikoa',
    description: 'Ikasi sinboloak, izenak, elementu bakoitza non dagoen, bere familia eta metala ala ez-metala den. Zure taula koloreztatu egiten da menderatzen duzunarekin eta, huts egitean, elementu bakoitza bere lekuan zergatik dagoen azaltzen dizu.',
    includes: ['Zazpi ariketa mota, sinboloa idaztetik taulan bere laukia ukitzera', 'Irakasleak elementuak aukeratzen ditu: oinarrizkoak, formulatzekoak edo denak', '10eko Erronka, Klasea modua taldeka eta orri inprimagarria taula mutuarekin'],
  },
  gl: {
    kind: 'Adestrador',
    title: 'Táboa periódica',
    short: 'Táboa periódica',
    description: 'Aprende os símbolos, os nomes, onde está cada elemento, a súa familia e se é metal ou non metal. A túa táboa vaise coloreando co que dominas e, cando fallas, explícache por que cada elemento está no seu sitio.',
    includes: ['Sete tipos de exercicio, de escribir o símbolo a tocar a súa casa na táboa', 'O docente elixe os elementos: os básicos, os de formular ou todos', 'Reto de 10, modo Clase por equipos e folla imprimible con táboa muda'],
  },
  pt: {
    kind: 'Treinador',
    title: 'Tabela periódica',
    short: 'Tabela periódica',
    description: 'Aprenda os símbolos, os nomes, onde está cada elemento, sua família e se é metal ou não metal. Sua tabela vai ganhando cor com o que você domina e, quando você erra, explica por que cada elemento está no lugar dele.',
    includes: ['Sete tipos de exercício, de escrever o símbolo a tocar na casa dele na tabela', 'O professor escolhe os elementos: os básicos, os de fórmulas ou todos', 'Desafio de 10, modo Aula por equipes e folha para imprimir com tabela muda'],
  },
});

// Los entrenadores de un idioma, con sus textos en él y la dirección con ?lang= (fuera
// del español), para que se abran ya en ese idioma.
export const trainersIn = (lang = 'es') =>
  TRAINERS.filter((t) => !t.langs || t.langs.includes(lang)).map((t) =>
    lang === 'es' || !t[lang] ? t : { ...t, ...t[lang], url: `${t.url}?lang=${lang}` },
  );

// Captura del entrenador con la interfaz en el idioma de la página
// (public/miniaturas/<id>.webp en español y <id>-<idioma>.webp en los demás).
export const trainerThumb = (id, lang = 'es') => `/miniaturas/${id}${lang === 'es' ? '' : `-${lang}`}.webp`;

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
