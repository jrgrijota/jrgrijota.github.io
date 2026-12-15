// Utilidades de las guías docentes compartidas por la web (navegador) y por
// scripts/build-guides.mjs (Node), para que las dos procesen igual el Markdown.
//
// Cada guía es guias/<nombre>.md (en inglés, guias/en/<nombre>.md) y pertenece a la
// simulación `sim-<nombre>` del catálogo. Los archivos se pueden sustituir tal cual
// al regenerarlos.

import { Marked } from 'marked';
import { SITE_URL, guidePath, simPath, absoluteUrl } from '../paths.js';

export { SITE_URL };

export function guideIdFromFile(fileName) {
  return 'sim-' + fileName.replace(/^.*[\\/]/, '').replace(/\.md$/, '');
}

// Nombre de las descargas: guias/guia-docente-<nombre>.{pdf,docx,odt}
// y, en inglés, en/guides/teacher-guide-<nombre>.{pdf,docx,odt}
// y, para los documentos del alumnado, guiones/guion-<nombre> en las prácticas y
// fichas/ficha-<nombre> en las simulaciones (en/worksheets/worksheet-<nombre>,
// ca/fitxes/fitxa-<nombre>, va/fitxes/fitxa-<nombre>, eu/fitxak/fitxa-<nombre>, gl/fichas/ficha-<nombre>).
const FICHA_FILE = {
  es: 'fichas/ficha-',
  en: 'en/worksheets/worksheet-',
  ca: 'ca/fitxes/fitxa-',
  va: 'va/fitxes/fitxa-',
  pt: 'pt/fichas/ficha-',
  eu: 'eu/fitxak/fitxa-',
  gl: 'gl/fichas/ficha-',
};
// Guiones de las prácticas: guiones/guion-<nombre>, en/lab-sheets/lab-sheet-<nombre>…
const GUION_FILE = {
  es: 'guiones/guion-',
  en: 'en/lab-sheets/lab-sheet-',
  ca: 'ca/guions/guio-',
  va: 'va/guions/guio-',
  pt: 'pt/roteiros/roteiro-',
  eu: 'eu/gidoiak/gidoia-',
  gl: 'gl/guions/guion-',
};
// Archivos descargables de las guías docentes en cada idioma.
const GUIDE_FILE = {
  es: 'guias/guia-docente-',
  en: 'en/guides/teacher-guide-',
  ca: 'ca/guies/guia-docent-',
  va: 'va/guies/guia-docent-',
  pt: 'pt/guias/guia-do-professor-',
  eu: 'eu/gidak/irakaslearen-gida-',
  gl: 'gl/guias/guia-docente-',
};
export function downloadBase(simId, lang = 'es', doc = 'guide', practical = true) {
  const name = simId.replace(/^sim-/, '');
  if (doc === 'guion') return `${(practical ? GUION_FILE : FICHA_FILE)[lang] || (practical ? GUION_FILE : FICHA_FILE).es}${name}`;
  return `${GUIDE_FILE[lang] || GUIDE_FILE.es}${name}`;
}

// Las guías enlazan a cada simulación en jrgrijota.github.io; se reescriben
// a su página del portal en el idioma de la guía, que es la dirección pública.
export function rewriteLinks(md, lang = 'es') {
  const url = (name) => absoluteUrl(simPath(`sim-${name}`, lang));
  return md
    .replace(/\[jrgrijota\.github\.io\/simulacion-([a-z-]+)\/?\]/g, (_, n) => `[${url(n).replace('https://', '')}]`)
    .replace(/https:\/\/jrgrijota\.github\.io\/simulacion-([a-z-]+)\/?/g, (_, n) => url(n));
}

export function guideTitle(md) {
  const m = md.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : 'Guía docente';
}

// Primer párrafo de «Ficha rápida» («Quick reference»; en los guiones, «Objetivo»;
// en las fichas de actividades, «Qué vas a aprender» y su traducción): sirve de
// descripción para Google.
export function guideSummary(md) {
  const m = md.match(
    /^##\s+(?:Ficha rápida|Quick reference|Fitxa ràpida|Laburpena|Objetivo|Qué vas a aprender|What you will learn|Què aprendràs|Zer ikasiko duzu|Que vas aprender|O que você vai aprender)\s*\n+([^\n#|][^\n]*)/m,
  );
  return m ? m[1].trim() : '';
}

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function plain(mdText) {
  return mdText.replace(/[*_`]/g, '').trim();
}

// Encabezados con id (para el índice) y tablas envueltas para poder
// desplazarlas en horizontal en el móvil.
const md = new Marked({
  gfm: true,
  renderer: {
    heading({ tokens, depth, text }) {
      return `<h${depth} id="${slugify(plain(text))}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
  },
});

const TABLE = { es: 'Tabla', en: 'Table', ca: 'Taula', va: 'Taula', pt: 'Tabela', eu: 'Taula', gl: 'Táboa' };

export function renderGuideHtml(markdown, lang = 'es') {
  let n = 0;
  return md
    .parse(rewriteLinks(markdown, lang))
    // tabindex: en el móvil la tabla se desplaza de lado y así también se mueve con el teclado.
    .replace(/<table>/g, () => `<div class="guide-table" tabindex="0" role="region" aria-label="${TABLE[lang] || TABLE.es} ${++n}"><table>`)
    .replace(/<\/table>/g, '</table></div>');
}

// Índice: secciones (##) y cursos (###).
export function guideToc(markdown) {
  return md
    .lexer(markdown)
    .filter((t) => t.type === 'heading' && (t.depth === 2 || t.depth === 3))
    .map((t) => ({ depth: t.depth, text: plain(t.text), id: slugify(plain(t.text)) }));
}

// Aviso que acompaña a cada archivo descargado, que circula sin la web.
const FICHA_NOTE = {
  en: [
    'Activity worksheet published under a Creative Commons Attribution-ShareAlike 4.0 licence (CC BY-SA 4.0)',
    'You may adapt it for your class and share it, crediting the author and keeping the same licence.',
    'Simulation',
  ],
  ca: [
    'Fitxa d’activitats publicada amb llicència Creative Commons Reconeixement-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'La pots adaptar a la teva classe i compartir citant-ne l’autoria i amb la mateixa llicència.',
    'Simulació',
  ],
  va: [
    'Fitxa d’activitats publicada amb llicència Creative Commons Reconeixement-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'La pots adaptar a la teua classe i compartir citant-ne l’autoria i amb la mateixa llicència.',
    'Simulació',
  ],
  eu: [
    'Jarduera-fitxa Creative Commons Aitortu-PartekatuBerdin 4.0 (CC BY-SA 4.0) lizentziapean argitaratua',
    'Zure taldera egokitu eta partekatu dezakezu, egilea aipatuz eta lizentzia bera erabiliz.',
    'Simulazioa',
  ],
  gl: [
    'Ficha de actividades publicada baixo licenza Creative Commons Recoñecemento-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'Podes adaptala á túa clase e compartila citando a autoría e coa mesma licenza.',
    'Simulación',
  ],
  pt: [
    'Ficha de atividades publicada sob licença Creative Commons Atribuição-CompartilhaIgual 4.0 (CC BY-SA 4.0)',
    'Você pode adaptá-la à sua turma e compartilhá-la citando a autoria e com a mesma licença.',
    'Simulador',
  ],
};

// Nota de licencia de los guiones de las prácticas fuera del español.
const GUION_NOTE = {
  en: [
    'Lab sheet published under a Creative Commons Attribution-ShareAlike 4.0 licence (CC BY-SA 4.0)',
    'You may adapt it for your class and share it, crediting the author and keeping the same licence.',
    'Lab practical',
  ],
  ca: [
    'Guió publicat amb llicència Creative Commons Reconeixement-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'El pots adaptar a la teva classe i compartir citant-ne l’autoria i amb la mateixa llicència.',
    'Pràctica',
  ],
  va: [
    'Guió publicat amb llicència Creative Commons Reconeixement-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'El pots adaptar a la teua classe i compartir citant-ne l’autoria i amb la mateixa llicència.',
    'Pràctica',
  ],
  eu: [
    'Gidoia Creative Commons Aitortu-PartekatuBerdin 4.0 (CC BY-SA 4.0) lizentziapean argitaratua',
    'Zure taldera egokitu eta partekatu dezakezu, egilea aipatuz eta lizentzia bera erabiliz.',
    'Praktika',
  ],
  gl: [
    'Guión publicado baixo licenza Creative Commons Recoñecemento-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'Podes adaptalo á túa clase e compartilo citando a autoría e coa mesma licenza.',
    'Práctica',
  ],
  pt: [
    'Roteiro publicado sob licença Creative Commons Atribuição-CompartilhaIgual 4.0 (CC BY-SA 4.0)',
    'Você pode adaptá-lo à sua turma e compartilhá-lo citando a autoria e com a mesma licença.',
    'Prática',
  ],
};

// Nota de licencia de las guías docentes en catalán, euskera y gallego.
const GUIDE_NOTE = {
  ca: [
    'Guia publicada sota llicència Creative Commons Reconeixement-CompartirIgual 4.0 (CC BY-SA 4.0)',
    "Pots adaptar-la i compartir-la citant l'autoria i mantenint la mateixa llicència. Versió actualitzada i simulació a",
  ],
  va: [
    'Guia publicada sota llicència Creative Commons Reconeixement-CompartirIgual 4.0 (CC BY-SA 4.0)',
    "Pots adaptar-la i compartir-la citant l'autoria i mantenint la mateixa llicència. Versió actualitzada i simulació a",
  ],
  eu: [
    'Creative Commons Aitortu-PartekatuBerdin 4.0 (CC BY-SA 4.0) lizentziapean argitaratutako gida',
    'Egokitu eta parteka dezakezu, egilea aipatuz eta lizentzia bera mantenduz. Bertsio eguneratua eta simulazioa hemen:',
  ],
  gl: [
    'Guía publicada baixo licenza Creative Commons Recoñecemento-CompartirIgual 4.0 (CC BY-SA 4.0)',
    'Podes adaptala e compartila citando a autoría e mantendo a mesma licenza. Versión actualizada e simulación en',
  ],
  pt: [
    'Guia publicado sob licença Creative Commons Atribuição-CompartilhaIgual 4.0 (CC BY-SA 4.0)',
    'Você pode adaptá-lo e compartilhá-lo citando a autoria e mantendo a mesma licença. Versão atualizada e simulador em',
  ],
};

export function licenseNote(simId, lang = 'es', doc = 'guide', practical = true) {
  const note = doc === 'guion' && (practical ? GUION_NOTE : FICHA_NOTE)[lang];
  if (note) {
    const [what, adapt, simWord] = note;
    return [
      '---',
      '',
      `Juan Ramón Grijota · SimulaCiencia. ${what}: https://creativecommons.org/licenses/by-sa/4.0/deed.${lang}. ${adapt}`,
      '',
      `${simWord}: ${absoluteUrl(simPath(simId, lang))}`,
    ].join('\n');
  }
  if (doc === 'guion') {
    const [what, it] = practical ? ['Guion publicado', 'lo'] : ['Ficha de actividades publicada', 'la'];
    return [
      '---',
      '',
      `Juan Ramón Grijota · SimulaCiencia. ${what} bajo licencia Creative Commons ` +
        `Atribución-CompartirIgual 4.0 (CC BY-SA 4.0): https://creativecommons.org/licenses/by-sa/4.0/deed.es. ` +
        `Puedes adaptar${it} a tu clase y compartir${it} citando la autoría y con la misma licencia.`,
      '',
      `${practical ? 'Práctica' : 'Simulación'}: ${absoluteUrl(simPath(simId))}`,
    ].join('\n');
  }
  if (GUIDE_NOTE[lang]) {
    const [what, adapt] = GUIDE_NOTE[lang];
    return [
      '---',
      '',
      `Juan Ramón Grijota · SimulaCiencia. ${what}: https://creativecommons.org/licenses/by-sa/4.0/deed.${lang}`,
      '',
      `${adapt} ${absoluteUrl(guidePath(simId, lang))}`,
    ].join('\n');
  }
  if (lang === 'en') {
    return [
      '---',
      '',
      `Juan Ramón Grijota · SimulaCiencia. Guide published under a Creative Commons ` +
        `Attribution-ShareAlike 4.0 licence (CC BY-SA 4.0): https://creativecommons.org/licenses/by-sa/4.0/deed.en`,
      '',
      `You may adapt and share it, crediting the author and keeping the same licence. ` +
        `Latest version and simulation at ${absoluteUrl(guidePath(simId, 'en'))}`,
    ].join('\n');
  }
  return [
    '---',
    '',
    `Juan Ramón Grijota · SimulaCiencia. Guía publicada bajo licencia Creative Commons ` +
      `Atribución-CompartirIgual 4.0 (CC BY-SA 4.0): https://creativecommons.org/licenses/by-sa/4.0/deed.es`,
    '',
    `Puedes adaptarla y compartirla citando la autoría y manteniendo la misma licencia. ` +
      `Versión actualizada y simulación en ${absoluteUrl(guidePath(simId))}`,
  ].join('\n');
}

// Texto en línea de una guía (negritas, enlaces…) convertido a HTML.
export function inlineHtml(text, lang = 'es') {
  return md.parseInline(rewriteLinks(text, lang));
}

// Filas de la tabla de «Concepciones alternativas…» («Misconceptions…»): la idea
// del alumnado y la idea correcta. Las usa la página de cada simulación y llms.txt.
export function guideMisconceptions(markdown) {
  const section = markdown.match(/^##\s+(?:Concepciones alternativas|Misconceptions|Concepcions alternatives|Concepcións alternativas|Zuzentzen laguntzen)[^\n]*\n([\s\S]*?)(?=^##\s|(?![\s\S]))/m);
  if (!section) return [];
  return section[1]
    .split('\n')
    .filter((l) => l.startsWith('|') && !/^\|\s*-/.test(l))
    .slice(1) // cabecera
    .map((l) => l.split('|').slice(1, -1).map((c) => plain(c)))
    .filter((c) => c.length >= 2 && c[0] && c[1])
    .map(([idea, correct]) => ({ idea, correct }));
}
