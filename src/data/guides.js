import { guideIdFromFile } from '../guides/shared.js';
import { guideLang } from '../paths.js';

// Las guías se cargan bajo demanda: el catálogo solo necesita saber cuáles existen.
// guias/*.md en español y guias/<idioma>/*.md en los demás.
// Los documentos del alumnado (guiones/*.md de las prácticas y fichas/*.md de las
// simulaciones, con sus traducciones en guiones/<idioma>/ y fichas/<idioma>/) van como «guion».
const files = {
  es: import.meta.glob('/guias/*.md', { query: '?raw', import: 'default' }),
  en: import.meta.glob('/guias/en/*.md', { query: '?raw', import: 'default' }),
  ca: import.meta.glob('/guias/ca/*.md', { query: '?raw', import: 'default' }),
  va: import.meta.glob('/guias/va/*.md', { query: '?raw', import: 'default' }),
  pt: import.meta.glob('/guias/pt/*.md', { query: '?raw', import: 'default' }),
  eu: import.meta.glob('/guias/eu/*.md', { query: '?raw', import: 'default' }),
  gl: import.meta.glob('/guias/gl/*.md', { query: '?raw', import: 'default' }),
};
const guionFiles = {
  es: import.meta.glob(['/guiones/*.md', '/fichas/*.md'], { query: '?raw', import: 'default' }),
  en: import.meta.glob(['/guiones/en/*.md', '/fichas/en/*.md'], { query: '?raw', import: 'default' }),
  ca: import.meta.glob(['/guiones/ca/*.md', '/fichas/ca/*.md'], { query: '?raw', import: 'default' }),
  va: import.meta.glob(['/guiones/va/*.md', '/fichas/va/*.md'], { query: '?raw', import: 'default' }),
  pt: import.meta.glob(['/guiones/pt/*.md', '/fichas/pt/*.md'], { query: '?raw', import: 'default' }),
  eu: import.meta.glob(['/guiones/eu/*.md', '/fichas/eu/*.md'], { query: '?raw', import: 'default' }),
  gl: import.meta.glob(['/guiones/gl/*.md', '/fichas/gl/*.md'], { query: '?raw', import: 'default' }),
};

const toLoaders = (byLang) =>
  Object.fromEntries(
    Object.entries(byLang).map(([lang, glob]) => [
      lang,
      new Map(Object.entries(glob).map(([path, load]) => [guideIdFromFile(path), load])),
    ]),
  );
const loaders = toLoaders(files);
const guionLoaders = toLoaders(guionFiles);

// Idioma en el que se enlaza la guía desde una página en `lang`: el suyo si la
// guía está traducida, si no el español. null si la simulación no tiene guía.
export function guideLangFor(simId, lang = 'es') {
  const l = guideLang(lang);
  if (loaders[l].has(simId)) return l;
  return loaders.es.has(simId) ? 'es' : null;
}

// Texto del enlace a la guía docente desde una página en `lang`, cuando la guía que
// se enlaza está en `guide` (su idioma o, si no está traducida, el español).
const GUIDE_WORD = { es: 'Guía docente', en: 'Teacher guide', ca: 'Guia docent', va: 'Guia docent', pt: 'Guia do professor', eu: 'Irakaslearen gida', gl: 'Guía docente' };
const IN_SPANISH = { en: ['in Spanish', 'Spanish'], ca: ['en castellà', 'castellà'], va: ['en castellà', 'castellà'], eu: ['gaztelaniaz', 'gaztelaniaz'], gl: ['en castelán', 'castelán'] };
export function guideLabel(guide, lang = 'es', short = false) {
  const word = GUIDE_WORD[lang] || GUIDE_WORD.es;
  if (!guide || guide === lang || !IN_SPANISH[lang]) return word;
  return `${word} (${IN_SPANISH[lang][short ? 1 : 0]})`;
}

export function hasGuide(simId, lang = 'es') {
  return loaders[lang]?.has(simId) ?? false;
}

export function loadGuide(simId, lang = 'es') {
  return loaders[lang].get(simId)();
}

// Documento del alumnado: guion de una práctica o ficha de actividades de una
// simulación (en cada idioma).
export function hasGuion(simId, lang = 'es') {
  return guionLoaders[lang]?.has(simId) ?? false;
}

export function loadGuion(simId, lang = 'es') {
  return guionLoaders[lang].get(simId)();
}
