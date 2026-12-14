// Idioma de la página que se está mostrando (es, en, ca, va, eu, gl o pt; va = valenciano, pt = portugués de Brasil).
// El español es el idioma principal: los textos en español siguen escritos en
// cada vista junto a su traducción. main.js fija el idioma de cada ruta
// antes de pintarla (ver src/paths.js).

let current = 'es';

export const getLang = () => current;
export const isEn = () => current === 'en';

export function setLang(lang) {
  current = ['en', 'ca', 'va', 'eu', 'gl', 'pt'].includes(lang) ? lang : 'es';
  document.documentElement.lang = htmlLang(current);
}

// Etiqueta BCP 47 de cada idioma para lang=, hreflang e inLanguage. El valenciano
// no tiene código propio: es catalán con la variante «valencia». El portugués es el de Brasil.
export const htmlLang = (lang) => ({ va: 'ca-ES-valencia', pt: 'pt-BR' }[lang] || lang);

// L({ es: '…', en: '…', ca: '…', va: '…', eu: '…', gl: '…', pt: '…' }) o L('es', 'en', 'ca', 'eu', 'gl', 'va', 'pt'): el texto del idioma activo.
export function L(es, en, ca, eu, gl, va, pt) {
  if (typeof es === 'object') return es[current] ?? es.es;
  return { es, en, ca, eu, gl, va, pt }[current] ?? es;
}
