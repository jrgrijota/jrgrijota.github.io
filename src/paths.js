// Direcciones públicas de cada página. Las usan el navegador (router, enlaces,
// <head>) y el build (sitemap, páginas pregeneradas), así que no tocan el DOM.
//
//   /                          => Catálogo
//   /simulaciones/<nombre>/    => Modo Laboratorio de la simulación sim-<nombre>
//   /guias/<nombre>/           => Su guía docente
//   /guiones/<nombre>/         => Guion del alumnado de una práctica de laboratorio
//   /fichas/<nombre>/          => Ficha de actividades del alumnado de una simulación
//   /sobre-el-proyecto/        => Página "Sobre el proyecto"
//   /aviso-legal/              => Aviso legal y privacidad
//   /insertar-en-tu-aula/      => Cómo insertar las simulaciones en Moodle, Google Sites, una web…
//   /recursos/                 => Recursos recomendados: enlaces externos útiles para el profesorado
//   /novedades/                => Novedades (selección de lo nuevo; canal RSS en /novedades.xml)
//   /cursos/<curso>/           => Simulaciones y prácticas de un curso (2-eso, 1-bachillerato…)
//   /temas/<tema>/             => Simulaciones y prácticas de un bloque temático
//   /formulacion/inorganica/  /formulacion/organica/  /formulacion/tabla-periodica/  => Entrenadores, dentro de la web
//     (en cada idioma, bajo la página de su familia: TRAINER_SLUGS)
//   /simulaciones/  /practicas/  /formulacion/  => Página de cada familia
//     (en: /en/simulations/ /en/practicals/ /en/formulation/; ca y va: /simulacions/ /practiques/ /formulacio/;
//      eu: /simulazioak/ /praktikak/ /formulazioa/; gl: /simulacions/ /practicas/ /formulacion/;
//      pt: /simuladores/ /praticas/ /nomenclatura/)
//
// En inglés, catalán, euskera y gallego (el aviso legal solo existe en español; las guías
// en catalán, euskera y gallego están adaptadas al currículo de Cataluña, Euskadi y Galicia):
//
//   /en/                       /ca/                       /eu/                        /gl/                      => Catálogo
//   /en/simulations/<nombre>/  /ca/simulacions/<nombre>/  /eu/simulazioak/<nombre>/   /gl/simulacions/<nombre>/ => Modo Laboratorio
//   /en/guides/<nombre>/       /ca/guies/<nombre>/        /eu/gidak/<nombre>/         /gl/guias/<nombre>/       => Guía docente
//   /en/worksheets/<nombre>/   /ca/fitxes/<nombre>/       /eu/fitxak/<nombre>/        /gl/fichas/<nombre>/      => Ficha de actividades
//   /en/lab-sheets/<nombre>/   /ca/guions/<nombre>/       /eu/gidoiak/<nombre>/       /gl/guions/<nombre>/      => Guion de una práctica
//   /en/about/                 /ca/sobre-el-projecte/     /eu/proiektuari-buruz/      /gl/sobre-o-proxecto/     => Sobre el proyecto
//   (en valenciano, /va/recursos/ y /va/inserir/; en portugués, /pt/recursos/ y /pt/incorporar/)
//   /en/resources/             /ca/recursos/              /eu/baliabideak/            /gl/recursos/             => Recursos recomendados
//   /en/embed/                 /ca/inserir/               /eu/txertatu/               /gl/inserir/              => Insertar en tu aula
//   /en/year-groups/<curso>/   /ca/cursos/<curso>/        /eu/mailak/<curso>/         /gl/cursos/<curso>/       => Por curso
//   /en/topics/<tema>/         /ca/temes/<tema>/          /eu/gaiak/<tema>/           /gl/temas/<tema>/         => Por tema
// (el nombre del curso y del tema va traducido: COURSE_SLUGS y TOPIC_SLUGS)
//
// En valenciano, como en catalán bajo /va/. En portugués de Brasil (guías adaptadas a la BNCC):
//   /pt/  /pt/simuladores/<nombre>/  /pt/guias/<nombre>/  /pt/fichas/<nombre>/  /pt/roteiros/<nombre>/
//   /pt/sobre-o-projeto/  /pt/novidades/  /pt/series/<curso>/  /pt/temas/<tema>/

import { getSimulationById, availableIn, isPractical, simulationsIn, COURSES, TOPICS } from './data/simulations.js';

export const SITE_URL = 'https://simulaciencia.es/';
export const LANGS = ['es', 'en', 'ca', 'va', 'eu', 'gl', 'pt'];

const slug = (simId) => simId.replace(/^sim-/, '');

const HOME = { es: '/', en: '/en/', ca: '/ca/', va: '/va/', pt: '/pt/', eu: '/eu/', gl: '/gl/' };
const SIM_DIR = { es: '/simulaciones/', en: '/en/simulations/', ca: '/ca/simulacions/', va: '/va/simulacions/', pt: '/pt/simuladores/', eu: '/eu/simulazioak/', gl: '/gl/simulacions/' };

export const homePath = (lang = 'es') => HOME[lang];
export const simPath = (simId, lang = 'es') => `${SIM_DIR[lang]}${slug(simId)}/`;

// Idiomas con guías docentes (guias/*.md en español y guias/<idioma>/*.md en los demás).
// Cada guía tiene que existir en todos.
export const GUIDE_LANGS = LANGS;
const GUIDE_DIR = { es: '/guias/', en: '/en/guides/', ca: '/ca/guies/', va: '/va/guies/', pt: '/pt/guias/', eu: '/eu/gidak/', gl: '/gl/guias/' };
// Idioma de la guía que se enlaza desde una página: la suya si existe, si no la española.
export const guideLang = (lang) => (GUIDE_DIR[lang] ? lang : 'es');
export const guidePath = (simId, lang = 'es') => `${GUIDE_DIR[guideLang(lang)]}${slug(simId)}/`;
// Documentos del alumnado: guiones de las prácticas (guiones/*.md) y fichas de
// actividades de las simulaciones (fichas/*.md), con su traducción en
// guiones/<idioma>/*.md y fichas/<idioma>/*.md, en los cinco idiomas. En el código, los dos son «guion»;
// la carpeta y la dirección dependen del tipo.
export const STUDENT_DOC_DIRS = ['guiones', 'fichas'];
// Idiomas con fichas de actividades y guiones. Cada uno tiene que existir en todos.
export const FICHA_LANGS = LANGS;
const FICHA_DIR = { es: '/fichas/', en: '/en/worksheets/', ca: '/ca/fitxes/', va: '/va/fitxes/', pt: '/pt/fichas/', eu: '/eu/fitxak/', gl: '/gl/fichas/' };
const isPracticalId = (simId) => {
  const sim = getSimulationById(simId);
  return !sim || isPractical(sim);
};
const GUION_DIR = { es: '/guiones/', en: '/en/lab-sheets/', ca: '/ca/guions/', va: '/va/guions/', pt: '/pt/roteiros/', eu: '/eu/gidoiak/', gl: '/gl/guions/' };
export const guionPath = (simId, lang = 'es') => {
  const dir = isPracticalId(simId) ? GUION_DIR : FICHA_DIR;
  return `${dir[lang] || dir.es}${slug(simId)}/`;
};
// Páginas por curso y por tema: reúnen las simulaciones y prácticas de un curso o de
// un bloque temático (TOPICS), para que quien busca «simulaciones de 3.º ESO» o
// «simulaciones del átomo» llegue a una página que responde a eso. Solo existen en
// un idioma si tienen algo que enseñar en él.
const COURSE_DIR = { es: '/cursos/', en: '/en/year-groups/', ca: '/ca/cursos/', va: '/va/cursos/', pt: '/pt/series/', eu: '/eu/mailak/', gl: '/gl/cursos/' };
const TOPIC_DIR = { es: '/temas/', en: '/en/topics/', ca: '/ca/temes/', va: '/va/temes/', pt: '/pt/temas/', eu: '/eu/gaiak/', gl: '/gl/temas/' };
export const COURSE_SLUGS = {
  '2ESO': { es: '2-eso', en: 'year-9', ca: '2n-eso', va: '2n-eso', pt: '8-ano', eu: 'dbh-2', gl: '2-eso' },
  '3ESO': { es: '3-eso', en: 'year-10', ca: '3r-eso', va: '3r-eso', pt: '9-ano', eu: 'dbh-3', gl: '3-eso' },
  '4ESO': { es: '4-eso', en: 'year-11', ca: '4t-eso', va: '4t-eso', pt: '1-serie-ensino-medio', eu: 'dbh-4', gl: '4-eso' },
  '1BACH': { es: '1-bachillerato', en: 'year-12', ca: '1r-batxillerat', va: '1r-batxillerat', pt: '2-serie-ensino-medio', eu: 'batxilergoa-1', gl: '1-bacharelato' },
  '2BACH': { es: '2-bachillerato', en: 'year-13', ca: '2n-batxillerat', va: '2n-batxillerat', pt: '3-serie-ensino-medio', eu: 'batxilergoa-2', gl: '2-bacharelato' },
};
export const TOPIC_SLUGS = {
  movimiento: { es: 'movimiento', en: 'motion', ca: 'moviment', va: 'moviment', pt: 'movimento', eu: 'mugimendua', gl: 'movemento' },
  fuerzas: { es: 'fuerzas-y-gravitacion', en: 'forces-and-gravity', ca: 'forces-i-gravitacio', va: 'forces-i-gravitacio', pt: 'forcas-e-gravitacao', eu: 'indarrak-eta-grabitazioa', gl: 'forzas-e-gravitacion' },
  energia: { es: 'energia-y-electricidad', en: 'energy-and-electricity', ca: 'energia-i-electricitat', va: 'energia-i-electricitat', pt: 'energia-e-eletricidade', eu: 'energia-eta-elektrizitatea', gl: 'enerxia-e-electricidade' },
  ondas: { es: 'ondas-y-luz', en: 'waves-and-light', ca: 'ones-i-llum', va: 'ones-i-llum', pt: 'ondas-e-luz', eu: 'uhinak-eta-argia', gl: 'ondas-e-luz' },
  materia: { es: 'materia-y-estados', en: 'matter-and-states', ca: 'materia-i-estats', va: 'materia-i-estats', pt: 'materia-e-estados', eu: 'materia-eta-egoerak', gl: 'materia-e-estados' },
  atomo: { es: 'el-atomo', en: 'the-atom', ca: 'l-atom', va: 'l-atom', pt: 'o-atomo', eu: 'atomoa', gl: 'o-atomo' },
  reacciones: { es: 'enlaces-y-reacciones', en: 'bonds-and-reactions', ca: 'enllacos-i-reaccions', va: 'enllacos-i-reaccions', pt: 'ligacoes-e-reacoes', eu: 'loturak-eta-erreakzioak', gl: 'enlaces-e-reaccions' },
};
// Simulaciones y prácticas de una página por curso o por tema, en ese idioma.
export const courseSims = (courseId, lang = 'es') => simulationsIn(lang).filter((s) => s.courses.includes(courseId));
export const topicSims = (topicId, lang = 'es') => {
  const topic = TOPICS.find((t) => t.id === topicId);
  return topic ? simulationsIn(lang).filter((s) => topic.sims.includes(s.id)) : [];
};
export const coursePath = (courseId, lang = 'es') =>
  COURSE_SLUGS[courseId] && courseSims(courseId, lang).length ? `${COURSE_DIR[lang]}${COURSE_SLUGS[courseId][lang]}/` : null;
export const topicPath = (topicId, lang = 'es') =>
  TOPIC_SLUGS[topicId] && topicSims(topicId, lang).length ? `${TOPIC_DIR[lang]}${TOPIC_SLUGS[topicId][lang]}/` : null;
// Todas las páginas por curso y por tema de un idioma (sitemap y páginas pregeneradas).
export const collectionPaths = (lang = 'es') =>
  [...COURSES.map((c) => coursePath(c.id, lang)), ...TOPICS.map((t) => topicPath(t.id, lang))].filter(Boolean);
const bySlug = (slugs, lang, value) => (value && Object.keys(slugs).find((id) => slugs[id][lang] === value)) || null;

export const PAGE_PATHS = {
  about: '/sobre-el-proyecto/', news: '/novedades/', legal: '/aviso-legal/', insertar: '/insertar-en-tu-aula/', recursos: '/recursos/',
  // Páginas de cada familia (en los demás idiomas, abajo en PAGES; la de Simulaciones es
  // la carpeta de las simulaciones de cada idioma).
  simulaciones: '/simulaciones/', practicas: '/practicas/', formulacion: '/formulacion/',
};
export const FAMILY_PAGES = ['simulaciones', 'practicas', 'formulacion'];
// Página de una familia en un idioma.
export const familyPath = (page, lang = 'es') => pagePath(page, lang) || PAGE_PATHS[page];
const PAGES = {
  es: PAGE_PATHS,
  en: { about: '/en/about/', news: '/en/news/', simulaciones: '/en/simulations/', practicas: '/en/practicals/', formulacion: '/en/formulation/', recursos: '/en/resources/', insertar: '/en/embed/' },
  ca: { about: '/ca/sobre-el-projecte/', news: '/ca/novetats/', simulaciones: '/ca/simulacions/', practicas: '/ca/practiques/', formulacion: '/ca/formulacio/', recursos: '/ca/recursos/', insertar: '/ca/inserir/' },
  va: { about: '/va/sobre-el-projecte/', news: '/va/novetats/', simulaciones: '/va/simulacions/', practicas: '/va/practiques/', formulacion: '/va/formulacio/', recursos: '/va/recursos/', insertar: '/va/inserir/' },
  pt: { about: '/pt/sobre-o-projeto/', news: '/pt/novidades/', simulaciones: '/pt/simuladores/', practicas: '/pt/praticas/', formulacion: '/pt/nomenclatura/', recursos: '/pt/recursos/', insertar: '/pt/incorporar/' },
  eu: { about: '/eu/proiektuari-buruz/', news: '/eu/berriak/', simulaciones: '/eu/simulazioak/', practicas: '/eu/praktikak/', formulacion: '/eu/formulazioa/', recursos: '/eu/baliabideak/', insertar: '/eu/txertatu/' },
  gl: { about: '/gl/sobre-o-proxecto/', news: '/gl/novidades/', simulaciones: '/gl/simulacions/', practicas: '/gl/practicas/', formulacion: '/gl/formulacion/', recursos: '/gl/recursos/', insertar: '/gl/inserir/' },
};

// Entrenadores de formulación: cada uno tiene su página bajo la de su familia
// (/formulacion/inorganica/, /en/formulation/inorganic/…), que lo muestra dentro de la web.
export const TRAINER_SLUGS = {
  'ent-inorganica': { es: 'inorganica', en: 'inorganic', ca: 'inorganica', va: 'inorganica', pt: 'inorganica', eu: 'ez-organikoa', gl: 'inorganica' },
  'ent-organica': { es: 'organica', en: 'organic', ca: 'organica', va: 'organica', pt: 'organica', eu: 'organikoa', gl: 'organica' },
  'ent-tabla': { es: 'tabla-periodica', en: 'periodic-table', ca: 'taula-periodica', va: 'taula-periodica', pt: 'tabela-periodica', eu: 'taula-periodikoa', gl: 'taboa-periodica' },
};
export const trainerPath = (id, lang = 'es') => (TRAINER_SLUGS[id]?.[lang] ? `${PAGES[lang].formulacion}${TRAINER_SLUGS[id][lang]}/` : null);
export const trainerPaths = (lang = 'es') => Object.keys(TRAINER_SLUGS).map((id) => trainerPath(id, lang)).filter(Boolean);

// Páginas fijas de un idioma (para el sitemap y las páginas pregeneradas).
export const pagePaths = (lang) => Object.values(PAGES[lang]);

// Ruta de una página fija en un idioma; null si no existe en él (el aviso legal fuera del español).
export const pagePath = (page, lang = 'es') => PAGES[lang][page] || null;

export const absoluteUrl = (path) => SITE_URL + path.replace(/^\//, '');

// Ruta => { lang, simId, guideId, page }. Lo que no reconoce cae en el catálogo
// de su idioma.
export function parsePath(pathname) {
  const path = pathname.endsWith('/') ? pathname : pathname + '/';
  const lang = LANGS.find((l) => l !== 'es' && path.startsWith(HOME[l])) || 'es';
  const page = Object.keys(PAGES[lang]).find((k) => PAGES[lang][k] === path) || null;
  const forDir = PAGES[lang].formulacion;
  const trainerId = bySlug(TRAINER_SLUGS, lang, path.startsWith(forDir) ? path.slice(forDir.length).match(/^([a-z0-9-]+)\/$/)?.[1] : null);
  if (lang !== 'es') {
    const under = (dir) => (dir && path.startsWith(dir) ? path.slice(dir.length).match(/^([a-z0-9-]+)\/$/)?.[1] : null);
    const sim = under(SIM_DIR[lang]);
    const guide = under(GUIDE_DIR[lang]);
    const ficha = under(FICHA_DIR[lang]) || under(GUION_DIR[lang]);
    const courseId = bySlug(COURSE_SLUGS, lang, under(COURSE_DIR[lang]));
    const topicId = bySlug(TOPIC_SLUGS, lang, under(TOPIC_DIR[lang]));
    return { lang, simId: sim ? `sim-${sim}` : null, guideId: guide ? `sim-${guide}` : null, guionId: ficha ? `sim-${ficha}` : null, courseId, topicId, trainerId, page };
  }
  const m = path.match(/^\/(simulaciones|guias|guiones|fichas|cursos|temas)\/([a-z0-9-]+)\/$/);
  return {
    lang,
    simId: m?.[1] === 'simulaciones' ? `sim-${m[2]}` : null,
    guideId: m?.[1] === 'guias' ? `sim-${m[2]}` : null,
    guionId: m?.[1] === 'guiones' || m?.[1] === 'fichas' ? `sim-${m[2]}` : null,
    courseId: m?.[1] === 'cursos' ? bySlug(COURSE_SLUGS, 'es', m[2]) : null,
    topicId: m?.[1] === 'temas' ? bySlug(TOPIC_SLUGS, 'es', m[2]) : null,
    trainerId,
    page,
  };
}

// La misma página en el otro idioma, o null si no existe (el aviso legal fuera del
// español; las guías docentes, las fichas y los guiones están en todos).
// Sirve para el selector de idioma y para las etiquetas hreflang.
export function translatedPath({ simId, guideId, guionId, courseId, topicId, trainerId, page }, lang) {
  if (trainerId) return trainerPath(trainerId, lang);
  if (courseId) return coursePath(courseId, lang);
  if (topicId) return topicPath(topicId, lang);
  if (guionId) {
    const sim = getSimulationById(guionId);
    return sim && !availableIn(sim, lang) ? null : guionPath(guionId, lang);
  }
  const sim = getSimulationById(simId || guideId);
  if (sim && !availableIn(sim, lang)) return null;
  if (guideId) return GUIDE_DIR[lang] ? guidePath(guideId, lang) : null;
  if (simId) return simPath(simId, lang);
  if (page) return pagePath(page, lang);
  return homePath(lang);
}
