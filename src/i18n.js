// Idioma de la página que se está mostrando (es, en, ca, va, eu o gl; va = valenciano).
// El español es el idioma principal: los textos en español siguen escritos en
// cada vista junto a su traducción. main.js fija el idioma de cada ruta
// antes de pintarla (ver src/paths.js).

let current = 'es';

export const getLang = () => current;
export const isEn = () => current === 'en';

export function setLang(lang) {
  current = ['en', 'ca', 'va', 'eu', 'gl'].includes(lang) ? lang : 'es';
  document.documentElement.lang = htmlLang(current);
}

// Etiqueta BCP 47 de cada idioma para lang=, hreflang e inLanguage. El valenciano
// no tiene código propio: es catalán con la variante «valencia».
export const htmlLang = (lang) => (lang === 'va' ? 'ca-ES-valencia' : lang);

// L({ es: '…', en: '…', ca: '…', va: '…', eu: '…', gl: '…' }) o L('es', 'en', 'ca', 'eu', 'gl', 'va'): el texto del idioma activo.
export function L(es, en, ca, eu, gl, va) {
  if (typeof es === 'object') return es[current] ?? es.es;
  return { es, en, ca, eu, gl, va }[current] ?? es;
}
