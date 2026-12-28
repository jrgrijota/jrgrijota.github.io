// <head> por ruta: título, descripción, URL canónica, vista previa al compartir
// y datos estructurados. Es lo que leen Google, la pestaña del navegador y
// WhatsApp o Classroom. scripts/prerender.mjs guarda el resultado en el HTML de
// cada página; al cargarla, este módulo reutiliza esas etiquetas.
// Además, el <head> enlaza la versión de cada idioma (hreflang).
import { trainerPath, simPath, guidePath, guionPath, homePath, pagePath, absoluteUrl, translatedPath, coursePath, topicPath, LANGS, GUIDE_LANGS } from './paths.js';
import { collectionInfo } from './data/collections.js';
import { htmlLang } from './i18n.js';
import { thumbSvgMarkup as thumbMarkup } from './components/thumbs.js';
import { trainerThumb } from './data/families.js';
import { simSeo } from './data/seo.js';
import { simulationsIn, courseLabel, simTitle, simDescription, tagLabel, isPractical, studentDoc, TOPICS } from './data/simulations.js';

export const SITE = 'SimulaCiencia';
// La ficha completa del autor y del sitio está en index.html (@id #autor y #web).
const AUTHOR = { '@type': 'Person', '@id': 'https://simulaciencia.es/#autor', name: 'Juan Ramón Grijota' };
const WEBSITE = { '@id': 'https://simulaciencia.es/#web' };
const PUBLISHER = { '@id': 'https://simulaciencia.es/#org' };
const LICENSE = {
  es: 'https://creativecommons.org/licenses/by-sa/4.0/deed.es',
  en: 'https://creativecommons.org/licenses/by-sa/4.0/deed.en',
  ca: 'https://creativecommons.org/licenses/by-sa/4.0/deed.ca',
  va: 'https://creativecommons.org/licenses/by-sa/4.0/deed.ca',
  pt: 'https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br',
  eu: 'https://creativecommons.org/licenses/by-sa/4.0/deed.eu',
  gl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.gl',
};

// Los del catálogo (en español, iguales que en index.html). No se leen del
// documento porque la página pregenerada de una guía o simulación ya trae los suyos.
const DEFAULT_TITLE = {
  es: `${SITE} · Simulaciones de Física y Química`,
  en: `Free Interactive Physics and Chemistry Simulations · ${SITE}`,
  ca: `${SITE} · Simulacions de Física i Química`,
  va: `${SITE} · Simulacions de Física i Química`,
  pt: `Simuladores de Física e Química grátis · ${SITE}`,
  eu: `${SITE} · Fisika eta Kimikako simulazioak`,
  gl: `${SITE} · Simulacións de Física e Química`,
};
const DEFAULT_DESCRIPTION = {
  es: 'Catálogo de simulaciones interactivas de Física y Química para el aula. Acceso inmediato, sin instalación.',
  en: 'Free interactive simulations for ages 13–18: atomic spectra, changes of state, density, buoyancy, chemical bonding and orbits, with teacher guides. No sign-up.',
  ca: "Catàleg de simulacions interactives de Física i Química per a l'aula. Accés immediat, sense instal·lació.",
  va: "Catàleg de simulacions interactives de Física i Química per a l'aula. Accés immediat, sense instal·lació.",
  pt: 'Simuladores interativos grátis de Física e Química para o Ensino Fundamental e o Ensino Médio: espectros atômicos, estados físicos da matéria, densidade, empuxo, ligações químicas e órbitas, com guias para o professor. Sem cadastro.',
  eu: 'Gelarako Fisika eta Kimikako simulazio interaktiboen katalogoa. Berehalako sarbidea, instalaziorik gabe.',
  gl: 'Catálogo de simulacións interactivas de Física e Química para a aula. Acceso inmediato, sen instalación.',
};
const DEFAULT_OG_DESCRIPTION = {
  es: 'Simulaciones interactivas y gratuitas de Física y Química para ESO y Bachillerato. Sin instalación ni registro.',
  en: 'Free interactive Physics and Chemistry simulations for secondary school. No installation or sign-up.',
  ca: 'Simulacions interactives i gratuïtes de Física i Química per a ESO i Batxillerat. Sense instal·lació ni registre.',
  va: 'Simulacions interactives i gratuïtes de Física i Química per a ESO i Batxillerat. Sense instal·lació ni registre.',
  pt: 'Simuladores interativos e gratuitos de Física e Química para o Ensino Fundamental e o Ensino Médio. Sem instalação nem cadastro.',
  eu: 'Fisika eta Kimikako simulazio interaktibo eta doakoak DBHrako eta Batxilergorako. Instalaziorik eta erregistrorik gabe.',
  gl: 'Simulacións interactivas e gratuítas de Física e Química para ESO e Bacharelato. Sen instalación nin rexistro.',
};
const ABOUT_DESCRIPTION = {
  es: 'SimulaCiencia es el proyecto de un profesor de Física y Química de Madrid: simulaciones libres y gratuitas para el aula, con guías docentes y fichas. Así nació.',
  en: 'SimulaCiencia is made by a Physics and Chemistry teacher in Madrid: free, open simulations for the classroom, with teacher guides and worksheets. Here is its story.',
  ca: "Qui fa SimulaCiencia i per què: un professor de Física i Química de la Comunitat de Madrid que crea simulacions lliures i gratuïtes per a l'aula.",
  va: "Qui fa SimulaCiencia i per què: un professor de Física i Química de la Comunitat de Madrid que crea simulacions lliures i gratuïtes per a l'aula.",
  pt: 'O SimulaCiencia é o projeto de um professor de Física e Química de Madri: simuladores livres e gratuitos para a sala de aula, com guias para o professor e fichas. Assim nasceu.',
  eu: 'Nork egiten du SimulaCiencia eta zergatik: Madrilgo Erkidegoko Fisika eta Kimikako irakasle bat, gelarako simulazio libre eta doakoak sortzen dituena.',
  gl: 'Quen fai SimulaCiencia e por que: un profesor de Física e Química da Comunidade de Madrid que crea simulacións libres e gratuítas para a aula.',
};
const EMBED_DESCRIPTION = {
  es: 'Inserta gratis las simulaciones de Física y Química de SimulaCiencia en tu Moodle, Google Sites, web o blog, paso a paso. Y cómo compartirlas en Classroom y Teams.',
  en: 'Embed the free SimulaCiencia Physics and Chemistry simulations in your Moodle, Google Sites, website or blog, step by step. And how to share them in Classroom and Teams.',
  ca: 'Insereix gratis les simulacions de Física i Química de SimulaCiencia al teu Moodle, Google Sites, web o blog, pas a pas. I com compartir-les a Classroom i Teams.',
  pt: 'Incorpore grátis os simuladores de Física e Química do SimulaCiencia no seu Moodle, Google Sites, site ou blog, passo a passo. E veja como compartilhá-los no Classroom e no Teams.',
  va: 'Inserix gratis les simulacions de Física i Química de SimulaCiencia en el teu Moodle, Google Sites, web o blog, pas a pas. I com compartir-les en Classroom i Teams.',
  eu: 'Txertatu doan SimulaCienciaren Fisika eta Kimikako simulazioak zure Moodle, Google Sites, webgune edo blogean, urratsez urrats. Eta nola partekatu Classroom eta Teams-en.',
  gl: 'Insire de balde as simulacións de Física e Química de SimulaCiencia no teu Moodle, Google Sites, web ou blog, paso a paso. E como compartilas en Classroom e Teams.',
};
const RESOURCES_DESCRIPTION = {
  es: 'Recursos recomendados para el profesorado de Física y Química de ESO y Bachillerato: simulaciones, apuntes, problemas resueltos, vídeos y comunidad docente.',
  en: 'Recommended resources for secondary Physics and Chemistry teachers: simulations, notes, worked problems, videos and teaching communities.',
  ca: 'Recursos recomanats per al professorat de Física i Química d’ESO i Batxillerat: simulacions, apunts, problemes resolts, vídeos i comunitat docent.',
  pt: 'Recursos recomendados para professores de Física e Química do Ensino Fundamental e Médio: simuladores, apostilas, exercícios resolvidos, vídeos e comunidade docente.',
  va: 'Recursos recomanats per al professorat de Física i Química d’ESO i Batxillerat: simulacions, apunts, problemes resolts, vídeos i comunitat docent.',
  eu: 'DBHko eta Batxilergoko Fisika eta Kimikako irakasleentzako baliabide gomendatuak: simulazioak, apunteak, ariketa ebatziak, bideoak eta irakasle-komunitatea.',
  gl: 'Recursos recomendados para o profesorado de Física e Química de ESO e Bacharelato: simulacións, apuntamentos, problemas resoltos, vídeos e comunidade docente.',
};
const FAMILY_DESCRIPTION = {
  simulaciones: {
    es: 'Simulaciones interactivas y gratuitas de Física y Química para ver lo invisible: moléculas, átomos, campos y fuerzas, ordenadas por tema y con guía docente y ficha.',
    en: 'Free interactive Physics and Chemistry simulations to see the invisible: molecules, atoms, fields and forces, sorted by topic, with a teacher’s guide and a worksheet.',
    ca: 'Simulacions interactives i gratuïtes de Física i Química per veure l’invisible: molècules, àtoms, camps i forces, ordenades per tema i amb guia docent i fitxa.',
    va: 'Simulacions interactives i gratuïtes de Física i Química per a veure l’invisible: molècules, àtoms, camps i forces, ordenades per tema i amb guia docent i fitxa.',
    eu: 'Fisika eta Kimikako simulazio interaktibo eta doakoak ikusezina ikusteko: molekulak, atomoak, eremuak eta indarrak, gaika ordenatuta, irakasle-gida eta fitxarekin.',
    gl: 'Simulacións interactivas e gratuítas de Física e Química para ver o invisible: moléculas, átomos, campos e forzas, ordenadas por tema e con guía docente e ficha.',
    pt: 'Simuladores interativos e gratuitos de Física e Química para ver o invisível: moléculas, átomos, campos e forças, organizados por tema e com guia do professor e ficha.',
  },
  practicas: {
    es: 'Prácticas de laboratorio virtual de Física y Química para ESO y Bachillerato: medidas con su instrumento e incertidumbre, guion del alumnado y guía docente.',
    en: 'Virtual Physics and Chemistry lab practicals for secondary school: measurements with their instrument and uncertainty, a student lab sheet and a teacher’s guide.',
    ca: 'Pràctiques de laboratori virtual de Física i Química per a ESO i Batxillerat: mesures amb el seu instrument i incertesa, guió de l’alumnat i guia docent.',
    va: 'Pràctiques de laboratori virtual de Física i Química per a ESO i Batxillerat: mesures amb el seu instrument i incertesa, guió de l’alumnat i guia docent.',
    eu: 'Fisika eta Kimikako laborategi birtualeko praktikak DBH eta Batxilergorako: neurketak beren tresna eta ziurgabetasunarekin, ikasleen gidoia eta irakasle-gida.',
    gl: 'Prácticas de laboratorio virtual de Física e Química para ESO e Bacharelato: medidas co seu instrumento e incerteza, guión do alumnado e guía docente.',
    pt: 'Práticas de laboratório virtual de Física e Química para os Ensinos Fundamental e Médio: medições com seu instrumento e incerteza, roteiro do aluno e guia do professor.',
  },
  formulacion: {
    es: 'Entrenadores para aprender la tabla periódica y practicar formulación química inorgánica y orgánica: corrigen al momento y explican el fallo. Sin registro.',
    en: 'Free trainers to learn the periodic table and practise inorganic and organic nomenclature: they mark your answer straight away and explain the mistake. No sign-up.',
    ca: 'Entrenadors gratuïts per aprendre la taula periòdica i practicar formulació química inorgànica i orgànica: corregeixen al moment i expliquen l’error. Sense registre.',
    va: 'Entrenadors gratuïts per a aprendre la taula periòdica i practicar formulació química inorgànica i orgànica: corregixen al moment i expliquen l’error. Sense registre.',
    eu: 'Doako entrenatzaileak taula periodikoa ikasteko eta formulazio kimiko ez-organikoa eta organikoa praktikatzeko: berehala zuzentzen dute eta akatsa azaltzen dute. Erregistrorik gabe.',
    gl: 'Adestradores gratuítos para aprender a táboa periódica e practicar formulación química inorgánica e orgánica: corrixen ao momento e explican o erro. Sen rexistro.',
    pt: 'Treinadores gratuitos para aprender a tabela periódica e praticar nomenclatura química inorgânica e orgânica: corrigem na hora e explicam o erro. Sem cadastro.',
  },
};
const NEWS_DESCRIPTION = {
  es: 'Novedades de SimulaCiencia: simulaciones y prácticas de laboratorio nuevas, guías y fichas para el aula y mejoras de las simulaciones de Física y Química.',
  en: 'What’s new in SimulaCiencia: new Physics and Chemistry simulations, classroom guides and worksheets, and improvements to the simulations.',
  ca: "Novetats de SimulaCiencia: simulacions noves de Física i Química, guies i fitxes per a l'aula i millores de les simulacions.",
  va: "Novetats de SimulaCiencia: simulacions noves de Física i Química, guies i fitxes per a l'aula i millores de les simulacions.",
  pt: 'Novidades do SimulaCiencia: simuladores e práticas de laboratório novos, guias e fichas para a aula e melhorias nos simuladores de Física e Química.',
  eu: 'SimulaCienciaren berriak: Fisika eta Kimikako simulazio berriak, gelarako gidak eta fitxak eta simulazioen hobekuntzak.',
  gl: 'Novidades de SimulaCiencia: simulacións novas de Física e Química, guías e fichas para a aula e melloras das simulacións.',
};
// Guías docentes: nombre, tipo de recurso (schema.org) y descripción por idioma.
// Las de ca, eu y gl se adaptan al currículo de Cataluña, Euskadi y Galicia.
const GUIDE_WORD = { es: 'Guía docente', en: 'Teacher guide', ca: 'Guia docent', va: 'Guia docent', pt: 'Guia do professor', eu: 'Irakaslearen gida', gl: 'Guía docente' };
const GUIDE_TYPE = { es: 'Guía didáctica', en: 'Teacher guide', ca: 'Guia didàctica', va: 'Guia didàctica', pt: 'Guia didático', eu: 'Gida didaktikoa', gl: 'Guía didáctica' };
const GUIDE_DESCRIPTION = {
  es: (t) => `Guía para usar en clase la simulación «${t}»: cursos y saberes básicos, secuencia de ` +
    'explicación, concepciones alternativas y simplificaciones. Descarga en PDF, Word y LibreOffice.',
  en: (t) => `Guide to using the “${t}” simulation in class: year groups and curriculum content, teaching ` +
    'sequence, misconceptions and simplifications. Download as PDF, Word or LibreOffice.',
  ca: (t) => `Guia per fer servir a classe la simulació «${t}» segons el currículum de Catalunya: cursos i sabers, ` +
    "seqüència d'explicació, concepcions alternatives i simplificacions. Descàrrega en PDF, Word i LibreOffice.",
  va: (t) => `Guia per fer servir a classe la simulació «${t}» segons el currículum de la Comunitat Valenciana: cursos i sabers, ` +
    "seqüència d'explicació, concepcions alternatives i simplificacions. Descàrrega en PDF, Word i LibreOffice.",
  pt: (t) => `Guia para usar em aula o simulador “${t}”: séries e habilidades da BNCC, sequência de ` +
    'explicação, concepções alternativas e simplificações. Download em PDF, Word e LibreOffice.',
  eu: (t) => `«${t}» simulazioa eskolan erabiltzeko gida, Euskadiko curriculumaren arabera: mailak eta ` +
    'jakintzak, azalpen-sekuentzia, ideia okerrak eta sinplifikazioak. PDF, Word eta LibreOffice formatuetan.',
  gl: (t) => `Guía para usar na aula a simulación «${t}» segundo o currículo de Galicia: cursos e contidos, ` +
    'secuencia de explicación, concepcións alternativas e simplificacións. Descarga en PDF, Word e LibreOffice.',
};
const OG_LOCALE = { es: 'es_ES', en: 'en_GB', ca: 'ca_ES', va: 'ca_ES', pt: 'pt_BR', eu: 'eu_ES', gl: 'gl_ES' };
const PRACTICAL_KIND = { es: 'Práctica de laboratorio simulada', en: 'Simulated lab practical', ca: 'Pràctica de laboratori simulada', va: 'Pràctica de laboratori simulada', pt: 'Prática de laboratório simulada', eu: 'Laborategiko praktika simulatua', gl: 'Práctica de laboratorio simulada' };
const GUION_DESCRIPTION = {
  es: (t) => `Guion para el alumnado de la práctica de laboratorio «${t}»: objetivo, procedimiento, tabla de datos, cálculos y cuestiones. Descarga en Word y LibreOffice para adaptarlo, o en PDF.`,
  en: (t) => `Student lab sheet for the “${t}” lab practical: aim, method, results table, calculations and questions. Download as Word or LibreOffice to adapt it, or as PDF.`,
  ca: (t) => `Guió per a l’alumnat de la pràctica de laboratori «${t}»: objectiu, procediment, taula de dades, càlculs i qüestions. Descàrrega en Word i LibreOffice per adaptar-lo, o en PDF.`,
  va: (t) => `Guió per a l’alumnat de la pràctica de laboratori «${t}»: objectiu, procediment, taula de dades, càlculs i qüestions. Descàrrega en Word i LibreOffice per adaptar-lo, o en PDF.`,
  pt: (t) => `Roteiro para os alunos da prática de laboratório “${t}”: objetivo, procedimento, tabela de dados, cálculos e questões. Download em Word e LibreOffice para adaptá-lo, ou em PDF.`,
  eu: (t) => `«${t}» laborategiko praktikaren ikaslearen gidoia: helburua, prozedura, datu-taula, kalkuluak eta galderak. Deskargatu Word eta LibreOffice formatuan egokitzeko, edo PDFn.`,
  gl: (t) => `Guión para o alumnado da práctica de laboratorio «${t}»: obxectivo, procedemento, táboa de datos, cálculos e cuestións. Descarga en Word e LibreOffice para adaptalo, ou en PDF.`,
};
const PRACTICAL_GUIDE_DESCRIPTION = {
  es: (t) => `Guía para usar en clase la práctica de laboratorio «${t}»: cursos y saberes básicos, propuesta de sesión, clave de respuestas, evaluación y concepciones alternativas. Descarga en PDF, Word y LibreOffice.`,
  en: (t) => `Guide to using the “${t}” lab practical in class: year groups and curriculum content, suggested lesson, answer key, assessment and misconceptions. Download as PDF, Word or LibreOffice.`,
  ca: (t) => `Guia per fer servir a classe la pràctica de laboratori «${t}» segons el currículum de Catalunya: cursos i sabers, proposta de sessió, clau de respostes, avaluació i concepcions alternatives. Descàrrega en PDF, Word i LibreOffice.`,
  va: (t) => `Guia per fer servir a classe la pràctica de laboratori «${t}» segons el currículum de la Comunitat Valenciana: cursos i sabers, proposta de sessió, clau de respostes, avaluació i concepcions alternatives. Descàrrega en PDF, Word i LibreOffice.`,
  pt: (t) => `Guia para usar em aula a prática de laboratório “${t}”: séries e habilidades da BNCC, proposta de aula, gabarito, avaliação e concepções alternativas. Download em PDF, Word e LibreOffice.`,
  eu: (t) => `«${t}» laborategiko praktika gelan erabiltzeko gida, Euskadiko curriculumaren arabera: mailak eta jakintzak, saio-proposamena, erantzunen gakoa, ebaluazioa eta ideia okerrak. Deskargatu PDF, Word eta LibreOffice formatuan.`,
  gl: (t) => `Guía para usar na aula a práctica de laboratorio «${t}» segundo o currículo de Galicia: cursos e saberes, proposta de sesión, clave de respostas, avaliación e concepcións alternativas. Descarga en PDF, Word e LibreOffice.`,
};
const FICHA_DESCRIPTION = {
  es: (t) => `Ficha de actividades para el alumnado con la simulación «${t}»: predice, observa y explica, con enlaces que abren la simulación ya preparada. Descarga en Word y LibreOffice para adaptarla, o en PDF.`,
  en: (t) => `Activity worksheet for students with the “${t}” simulation: predict, observe and explain, with links that open the simulation already set up. Download as Word or LibreOffice to adapt it, or as PDF.`,
  ca: (t) => `Fitxa d’activitats per a l’alumnat amb la simulació «${t}»: prediu, observa i explica, amb enllaços que obren la simulació ja preparada. Descàrrega en Word i LibreOffice per adaptar-la, o en PDF.`,
  va: (t) => `Fitxa d’activitats per a l’alumnat amb la simulació «${t}»: prediu, observa i explica, amb enllaços que obren la simulació ja preparada. Descàrrega en Word i LibreOffice per adaptar-la, o en PDF.`,
  pt: (t) => `Ficha de atividades para os alunos com o simulador “${t}”: preveja, observe e explique, com links que abrem o simulador já preparado. Download em Word e LibreOffice para adaptá-la, ou em PDF.`,
  eu: (t) => `Ikasleentzako jarduera-fitxa, «${t}» simulazioarekin: iragarri, behatu eta azaldu, simulazioa prestatuta irekitzen duten estekekin. Deskargatu Word edo LibreOffice formatuan egokitzeko, edo PDFn.`,
  gl: (t) => `Ficha de actividades para o alumnado coa simulación «${t}»: predí, observa e explica, con ligazóns que abren a simulación xa preparada. Descarga en Word e LibreOffice para adaptala, ou en PDF.`,
};
const KIND = { es: 'Simulación interactiva', en: 'Interactive simulation', ca: 'Simulació interactiva', va: 'Simulació interactiva', pt: 'Simulador interativo', eu: 'Simulazio interaktiboa', gl: 'Simulación interactiva' };

const metaDescription = document.querySelector('meta[name="description"]');

// Vista previa al compartir: la imagen de la simulación (public/og/<nombre>.png,
// generada con `npm run og` desde su miniatura) o la general de la web.
// (El texto alternativo general es el de index.html; no se lee del documento porque
// la página pregenerada de una simulación ya trae el suyo.)
const DEFAULT_IMAGE = { url: absoluteUrl('/og-image.png'), alt: 'SimulaCiencia: simulaciones interactivas de Física y Química para el aula' };
const simImage = (sim, lang) =>
  thumbMarkup(sim.id) ? { url: absoluteUrl(`/og/${sim.id.replace(/^sim-/, '')}.png`), alt: `${simTitle(sim, lang)} · ${SITE}` } : DEFAULT_IMAGE;

// La misma imagen con autoría y licencia, para Google Imágenes (etiqueta «Con licencia»).
// El aviso legal explica cómo reutilizar el contenido.
const imageObject = (sim, lang) => {
  const { url, alt } = simImage(sim, lang);
  return {
    '@type': 'ImageObject',
    contentUrl: url,
    url,
    caption: alt,
    width: 1200,
    height: 630,
    creator: AUTHOR,
    creditText: SITE,
    copyrightNotice: 'Juan Ramón Grijota · SimulaCiencia · CC BY-SA 4.0',
    license: LICENSE[lang],
    acquireLicensePage: absoluteUrl(pagePath('legal', lang) || pagePath('legal')),
  };
};

// Fechas de publicación y de última modificación (del historial de git, en vite.config.js).
// eslint-disable-next-line no-undef
const PAGE_DATES = typeof __PAGE_DATES__ === 'undefined' ? {} : __PAGE_DATES__;
function dates(path) {
  const [published, modified] = PAGE_DATES[path] || [];
  return { ...(published && { datePublished: published }), ...(modified && { dateModified: modified }) };
}

const og = (prop) => document.querySelector(`meta[property="og:${prop}"]`);

function headElement(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = Object.assign(document.createElement(tag), attrs);
    document.head.append(el);
  }
  return el;
}

const canonical = headElement('link[rel="canonical"]', 'link', { rel: 'canonical' });
const ogLocale = og('locale');
const jsonLd = headElement('#ld-route', 'script', { id: 'ld-route', type: 'application/ld+json' });

const simUrl = (id, lang = 'es') => absoluteUrl(simPath(id, lang));
const guideUrl = (id, lang = 'es') => absoluteUrl(guidePath(id, lang));

// Cursos en los que la guía propone la simulación (2.º ESO, 1.º Bach.…).
function levels(sim, lang = 'es') {
  return sim.courses.map((c) => courseLabel(c, lang));
}

// Edad del alumnado de esos cursos, en números: los repositorios de recursos
// educativos de otros países (OER Commons, Merlot…) no entienden «2.º ESO».
const AGES = { '2ESO': [13, 14], '3ESO': [14, 15], '4ESO': [15, 16], '1BACH': [16, 17], '2BACH': [17, 18] };
function ageRange(sim) {
  const ages = sim.courses.flatMap((c) => AGES[c] ?? []);
  return ages.length ? `${Math.min(...ages)}-${Math.max(...ages)}` : undefined;
}

function simResource(sim, lang = 'es') {
  return {
    '@type': 'LearningResource',
    name: simTitle(sim, lang),
    description: simDescription(sim, lang),
    url: simUrl(sim.id, lang),
    learningResourceType: (isPractical(sim) ? PRACTICAL_KIND : KIND)[lang],
    educationalLevel: levels(sim, lang),
    typicalAgeRange: ageRange(sim),
    interactivityType: 'active',
    audience: [
      { '@type': 'EducationalAudience', educationalRole: 'student' },
      { '@type': 'EducationalAudience', educationalRole: 'teacher' },
    ],
    about: sim.tags.filter((t) => t !== 'ESO' && t !== 'Bachillerato').map((t) => tagLabel(t, lang)),
    teaches: TOPICS.filter((t) => t.sims.includes(sim.id)).map((t) => t.label[lang] ?? t.label.es),
    inLanguage: htmlLang(lang),
    isAccessibleForFree: true,
    author: AUTHOR,
    license: LICENSE[lang],
    publisher: PUBLISHER,
    isPartOf: WEBSITE,
    image: imageObject(sim, lang),
    ...dates(simPath(sim.id, lang)),
  };
}

// Migas de pan (Inicio › Simulación › Guía): Google las muestra en el resultado en
// lugar de la dirección. `trail`: [nombre, url] después de la portada.
const HOME_NAME = { es: 'Inicio', en: 'Home', ca: 'Inici', va: 'Inici', pt: 'Início', eu: 'Hasiera', gl: 'Inicio' };
function withBreadcrumb(data, lang, trail) {
  const items = [[HOME_NAME[lang], absoluteUrl(homePath(lang))], ...trail];
  return {
    '@graph': [
      data,
      {
        '@type': 'BreadcrumbList',
        itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
    ],
  };
}

const TRAINER_KIND = { es: 'Entrenador de formulación', en: 'Nomenclature trainer', ca: 'Entrenador de formulació', va: 'Entrenador de formulació', eu: 'Formulazio-entrenatzailea', gl: 'Adestrador de formulación', pt: 'Treinador de nomenclatura' };
const PAGES = {
  about: { es: `Quién hace SimulaCiencia y por qué · Sobre el proyecto`, en: `Who makes SimulaCiencia and why · About the project`, ca: `Sobre el projecte · ${SITE}`, va: `Sobre el projecte · ${SITE}`, pt: `Quem faz o SimulaCiencia e por quê · Sobre o projeto`, eu: `Proiektuari buruz · ${SITE}`, gl: `Sobre o proxecto · ${SITE}` },
  legal: { es: `Aviso legal y privacidad · ${SITE}` },
  insertar: { es: `Cómo insertar las simulaciones en Moodle, Google Sites o tu web · ${SITE}`, en: `How to embed the simulations in Moodle, Google Sites or your website · ${SITE}`, ca: `Com inserir les simulacions a Moodle, Google Sites o la teva web · ${SITE}`, va: `Com inserir les simulacions en Moodle, Google Sites o la teua web · ${SITE}`, pt: `Como incorporar os simuladores no Moodle, no Google Sites ou no seu site · ${SITE}`, eu: `Nola txertatu simulazioak Moodle, Google Sites edo zure webgunean · ${SITE}`, gl: `Como inserir as simulacións en Moodle, Google Sites ou a túa web · ${SITE}` },
  recursos: { es: `Recursos recomendados para Física y Química · ${SITE}`, en: `Recommended resources for Physics and Chemistry · ${SITE}`, ca: `Recursos recomanats per a Física i Química · ${SITE}`, va: `Recursos recomanats per a Física i Química · ${SITE}`, pt: `Recursos recomendados de Física e Química · ${SITE}`, eu: `Fisika eta Kimikarako baliabide gomendatuak · ${SITE}`, gl: `Recursos recomendados para Física e Química · ${SITE}` },
  simulaciones: {
    es: `Simulaciones de Física y Química para ESO y Bachillerato · ${SITE}`,
    en: `Physics and Chemistry simulations for secondary school · ${SITE}`,
    ca: `Simulacions de Física i Química per a ESO i Batxillerat · ${SITE}`,
    va: `Simulacions de Física i Química per a ESO i Batxillerat · ${SITE}`,
    eu: `Fisika eta Kimikako simulazioak DBH eta Batxilergorako · ${SITE}`,
    gl: `Simulacións de Física e Química para ESO e Bacharelato · ${SITE}`,
    pt: `Simuladores de Física e Química para os Ensinos Fundamental e Médio · ${SITE}`,
  },
  practicas: {
    es: `Prácticas de laboratorio virtual de Física y Química · ${SITE}`,
    en: `Virtual Physics and Chemistry lab practicals · ${SITE}`,
    ca: `Pràctiques de laboratori virtual de Física i Química · ${SITE}`,
    va: `Pràctiques de laboratori virtual de Física i Química · ${SITE}`,
    eu: `Fisika eta Kimikako laborategi birtualeko praktikak · ${SITE}`,
    gl: `Prácticas de laboratorio virtual de Física e Química · ${SITE}`,
    pt: `Práticas de laboratório virtual de Física e Química · ${SITE}`,
  },
  formulacion: {
    es: `Entrenadores de la tabla periódica y de formulación química · ${SITE}`,
    en: `Periodic table and chemical nomenclature trainers · ${SITE}`,
    ca: `Entrenadors de la taula periòdica i de formulació química · ${SITE}`,
    va: `Entrenadors de la taula periòdica i de formulació química · ${SITE}`,
    eu: `Taula periodikoaren eta formulazio kimikoaren entrenatzaileak · ${SITE}`,
    gl: `Adestradores da táboa periódica e de formulación química · ${SITE}`,
    pt: `Treinadores da tabela periódica e de nomenclatura química · ${SITE}`,
  },
  news: { es: `Novedades · ${SITE}`, en: `What’s new · ${SITE}`, ca: `Novetats · ${SITE}`, va: `Novetats · ${SITE}`, pt: `Novidades · ${SITE}`, eu: `Berriak · ${SITE}`, gl: `Novidades · ${SITE}` },
};

// <link rel="alternate" hreflang> de las páginas que existen en más de un idioma
// (catálogo, simulaciones, guías y «Sobre el proyecto»); x-default es la española.
function setAlternates(route) {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove());
  const paths = LANGS.map((l) => [l, translatedPath(route, l)]).filter(([, p]) => p);
  if (paths.length < 2) return;
  for (const [l, p] of [...paths, ['x-default', paths[0][1]]]) {
    document.head.append(Object.assign(document.createElement('link'), { rel: 'alternate', hreflang: l === 'x-default' ? l : htmlLang(l), href: absoluteUrl(p) }));
  }
}

function set(lang, title, description, url, data, locales = LANGS, image = DEFAULT_IMAGE) {
  document.title = title;
  og('image').content = image.url;
  if (og('image:alt') && image.alt) og('image:alt').content = image.alt;
  metaDescription.content = description;
  canonical.href = url;
  og('url').content = url;
  og('title').content = title;
  og('description').content = description === DEFAULT_DESCRIPTION[lang] ? DEFAULT_OG_DESCRIPTION[lang] : description;
  ogLocale.content = OG_LOCALE[lang];
  document.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((m) => m.remove());
  for (const l of locales.filter((l) => l !== lang)) {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:locale:alternate');
    m.content = OG_LOCALE[l];
    ogLocale.after(m);
  }
  jsonLd.textContent = JSON.stringify({ '@context': 'https://schema.org', ...data });
}

export function updateHead({ trainer, sim, guideSim, guionSim, courseId = null, topicId = null, page, lang = 'es' }) {
  setAlternates({ trainerId: trainer?.id, simId: sim?.id, guideId: guideSim?.id, guionId: guionSim?.id, courseId, topicId, page });
  if (trainer) {
    const url = absoluteUrl(trainerPath(trainer.id, lang));
    const family = PAGES.formulacion[lang].split(':')[0];
    const image = { url: absoluteUrl(trainerThumb(trainer.id, lang)), alt: `${trainer.title} · ${SITE}` };
    return set(
      lang,
      `${trainer.title} · ${trainer.kind || TRAINER_KIND[lang]} · ${SITE}`,
      shortDescription(trainer.description),
      url,
      withBreadcrumb({
        '@type': 'LearningResource',
        name: trainer.title,
        description: trainer.description,
        url,
        learningResourceType: trainer.kind || TRAINER_KIND[lang],
        educationalLevel: levels(trainer, lang),
        typicalAgeRange: ageRange(trainer),
        interactivityType: 'active',
        audience: [
          { '@type': 'EducationalAudience', educationalRole: 'student' },
          { '@type': 'EducationalAudience', educationalRole: 'teacher' },
        ],
        inLanguage: htmlLang(lang),
        isAccessibleForFree: true,
        author: AUTHOR,
        license: LICENSE[lang],
        publisher: PUBLISHER,
        isPartOf: WEBSITE,
        image: image.url,
      }, lang, [[family, absoluteUrl(pagePath('formulacion', lang))], [trainer.title, url]]),
      LANGS,
      image,
    );
  }
  if (courseId || topicId) {
    const info = collectionInfo({ courseId, topicId }, lang);
    const url = absoluteUrl(courseId ? coursePath(courseId, lang) : topicPath(topicId, lang));
    const locales = LANGS.filter((l) => translatedPath({ courseId, topicId }, l));
    return set(
      lang,
      `${info.h1} · ${SITE}`,
      shortDescription(info.text || info.intro),
      url,
      withBreadcrumb({
        '@type': 'CollectionPage',
        name: info.h1,
        description: info.text ? `${info.text} ${info.intro}` : info.intro,
        url,
        inLanguage: htmlLang(lang),
        isPartOf: WEBSITE,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: info.sims.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: simResource(s, lang) })),
        },
      }, lang, [[info.label, url]]),
      locales,
    );
  }
  if (guionSim) {
    const practical = isPractical(guionSim);
    const l = lang;
    const title = simTitle(guionSim, l);
    const url = absoluteUrl(guionPath(guionSim.id, l));
    const doc = studentDoc(guionSim, l);
    return set(
      l,
      `${doc.title}: ${title} · ${SITE}`,
      (practical ? GUION_DESCRIPTION : FICHA_DESCRIPTION)[l](title),
      url,
      withBreadcrumb({
        '@type': 'LearningResource',
        name: `${doc.title}: ${title}`,
        url,
        learningResourceType: doc.type,
        educationalLevel: levels(guionSim, l),
        typicalAgeRange: ageRange(guionSim),
        audience: { '@type': 'EducationalAudience', educationalRole: 'student' },
        inLanguage: htmlLang(l),
        isAccessibleForFree: true,
        author: AUTHOR,
        license: LICENSE[l],
        publisher: PUBLISHER,
        image: imageObject(guionSim, l),
        isBasedOn: simUrl(guionSim.id, l),
        ...dates(guionPath(guionSim.id, l)),
      }, l, [[title, simUrl(guionSim.id, l)], [doc.short, url]]),
      guionSim.langs || LANGS,
      simImage(guionSim, l),
    );
  }
  if (guideSim) {
    const practical = isPractical(guideSim);
    const l = lang;
    const title = simTitle(guideSim, l);
    const word = GUIDE_WORD[l];
    const name = `${word}: ${title}`;
    const seo = simSeo(guideSim, l);
    return set(
      l,
      `${seo?.guideTitle || name} · ${SITE}`,
      seo?.guideDescription || (practical ? PRACTICAL_GUIDE_DESCRIPTION : GUIDE_DESCRIPTION)[l](title),
      guideUrl(guideSim.id, l),
      withBreadcrumb({
        '@type': 'LearningResource',
        name,
        url: guideUrl(guideSim.id, l),
        learningResourceType: GUIDE_TYPE[l],
        educationalLevel: levels(guideSim, l),
        typicalAgeRange: ageRange(guideSim),
        audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
        inLanguage: htmlLang(l),
        isAccessibleForFree: true,
        author: AUTHOR,
        license: LICENSE[l],
        publisher: PUBLISHER,
        image: imageObject(guideSim, l),
        isBasedOn: simUrl(guideSim.id, l),
        ...dates(guidePath(guideSim.id, l)),
      }, l, [[title, simUrl(guideSim.id, l)], [word, guideUrl(guideSim.id, l)]]),
      guideSim.langs || GUIDE_LANGS,
      simImage(guideSim, l),
    );
  }
  if (sim) {
    const kind = (isPractical(sim) ? PRACTICAL_KIND : KIND)[lang];
    const seo = simSeo(sim, lang);
    return set(lang, seo ? `${seo.title} · ${SITE}` : `${simTitle(sim, lang)} · ${kind} · ${SITE}`, seo?.description || simDescription(sim, lang), simUrl(sim.id, lang), withBreadcrumb(simResource(sim, lang), lang, [[simTitle(sim, lang), simUrl(sim.id, lang)]]), sim.langs || LANGS, simImage(sim, lang));
  }
  if (PAGES[page]) {
    const url = absoluteUrl(pagePath(page, lang));
    return set(lang, PAGES[page][lang], (page === 'about' && ABOUT_DESCRIPTION[lang]) || (page === 'news' && NEWS_DESCRIPTION[lang]) || (page === 'insertar' && EMBED_DESCRIPTION[lang]) || (page === 'recursos' && RESOURCES_DESCRIPTION[lang]) || FAMILY_DESCRIPTION[page]?.[lang] || DEFAULT_DESCRIPTION[lang], url, { '@type': 'WebPage', url, inLanguage: htmlLang(lang) });
  }
  const home = absoluteUrl(homePath(lang));
  set(lang, DEFAULT_TITLE[lang], DEFAULT_DESCRIPTION[lang], home, {
    '@type': 'CollectionPage',
    name: DEFAULT_TITLE[lang],
    url: home,
    inLanguage: htmlLang(lang),
    isPartOf: WEBSITE,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: simulationsIn(lang).map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: simResource(s, lang) })),
    },
  });
}

// La descripción de cada guía es su «Ficha rápida», que solo se conoce al cargarla.
// Google corta la descripción hacia los 155-160 caracteres: se queda con las
// frases completas que caben o, si la primera ya es larga, la corta en una palabra.
export function shortDescription(text, max = 160) {
  const clean = text.replace(/[*_`]/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim();
  if (clean.length <= max) return clean;
  // Una frase acaba en punto seguido de espacio: «2.º ESO» no corta la frase.
  const sentences = clean.split(/(?<=[.!?])\s+/);
  let out = '';
  for (const s of sentences) {
    if (`${out} ${s}`.trim().length > max) break;
    out = `${out} ${s}`;
  }
  if (out.trim().length >= 70) return out.trim();
  return clean.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
}

export function setDescription(text) {
  if (!text) return;
  text = shortDescription(text);
  metaDescription.content = text;
  og('description').content = text;
}
