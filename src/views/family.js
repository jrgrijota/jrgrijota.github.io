// Páginas de cada familia: /simulaciones/, /practicas/ y /formulacion/, y sus
// equivalentes en cada idioma (src/paths.js). Cada una con su ambientación:
//   Simulaciones: papel milimetrado, como el lema de la portada; tarjetas por tema.
//   Prácticas: pared de azulejos y encimera del laboratorio, nota con cinta.
//   Entrenador de formulación: azul oscuro y la letra Fredoka de los entrenadores.
import { TOPICS, isPractical, simulationsIn, courseLabel } from '../data/simulations.js';
import { topicPath, homePath, simPath, guidePath, guionPath, trainerPath } from '../paths.js';
import { trainersIn, trainerThumb, topicResources, FAMILIES } from '../data/families.js';
import { cardMarkup } from '../components/card.js';
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';
import { bottomBarMarkup } from '../components/bottom-bar.js';
import { collectionNav } from './collection.js';
import { courseSpan } from '../components/family-ui.js';
import { getLang, L } from '../i18n.js';

const BTN = 'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-[0.95rem] font-bold transition-colors';

function crumbs(label, lang, dark = false) {
  const c = dark ? 'text-[#c7c9f0]' : 'text-[#475569]';
  const a = dark ? 'text-white' : 'text-[#0369a1]';
  return `<nav aria-label="${L('Estás en', 'You are here', 'Ets a', 'Hemen zaude', 'Estás en', 'Ets a', 'Você está em')}" class="text-[0.95rem] ${c}">
            <ol class="flex flex-wrap items-center gap-1.5">
              <li><a href="${homePath(lang)}" data-route class="font-bold ${a} underline-offset-4 hover:underline">${L('Inicio', 'Home', 'Inici', 'Hasiera', 'Inicio', 'Inici', 'Início')}</a></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">${label}</li>
            </ol>
          </nav>`;
}

// ===== Simulaciones =====
function simulationsPage(lang) {
  const sims = simulationsIn(lang).filter((s) => !isPractical(s));
  const seen = new Set();
  const sections = TOPICS.map((t) => {
    const list = sims.filter((s) => t.sims.includes(s.id) && !seen.has(s.id));
    list.forEach((s) => seen.add(s.id));
    return { t, list };
  }).filter(({ list }) => list.length);
  const rest = sims.filter((s) => !seen.has(s.id));
  return `
    <section class="paper border-b border-[#e2e8f0]">
      <div class="mx-auto max-w-6xl px-4 py-8 md:py-12">
        ${crumbs(FAMILIES.sim.name(), lang)}
        <p class="mt-4 flex items-center gap-2 text-[0.95rem] font-extrabold uppercase tracking-[0.1em] text-[#0369a1]"><i data-lucide="monitor-play" class="h-5 w-5"></i>${L('Ver lo invisible', 'See the invisible', 'Veure l’invisible', 'Ikusezina ikusi', 'Ver o invisible', 'Veure l’invisible', 'Ver o invisível')}</p>
        <h1 class="mt-1 text-4xl font-extrabold leading-[1.08] text-balance text-[#0f172a] md:text-5xl">${L('Simulaciones de física y química', 'Physics and chemistry simulations', 'Simulacions de física i química', 'Fisika eta kimikako simulazioak', 'Simulacións de física e química', 'Simulacions de física i química', 'Simuladores de física e química')}</h1>
        <p class="mt-4 max-w-3xl text-lg leading-relaxed text-[#334155] lg:text-xl">${L(
          `${sims.length} simulaciones para ver lo que en el laboratorio no se ve: moléculas que chocan, electrones, campos y fuerzas. Cambias un valor y miras qué pasa, a la velocidad que necesitas. Cada una trae su guía docente y una ficha de actividades para el alumnado.`,
          `${sims.length} simulations to see what you can’t see in the lab: colliding molecules, electrons, fields and forces. Change a value and watch what happens, at the speed you need. Each one comes with a teacher’s guide and a student worksheet.`,
          `${sims.length} simulacions per veure el que al laboratori no es veu: molècules que xoquen, electrons, camps i forces. Canvies un valor i mires què passa, a la velocitat que necessites. Cadascuna porta la seva guia docent i una fitxa d’activitats per a l’alumnat.`,
          `${sims.length} simulazio, laborategian ikusten ez dena ikusteko: talka egiten duten molekulak, elektroiak, eremuak eta indarrak. Balio bat aldatu eta zer gertatzen den begiratzen duzu, behar duzun abiaduran. Bakoitzak bere irakasle-gida eta ikasleentzako jarduera-fitxa ditu.`,
          `${sims.length} simulacións para ver o que no laboratorio non se ve: moléculas que chocan, electróns, campos e forzas. Cambias un valor e miras que pasa, á velocidade que precisas. Cada unha trae a súa guía docente e unha ficha de actividades para o alumnado.`,
          `${sims.length} simulacions per a veure el que en el laboratori no es veu: molècules que xoquen, electrons, camps i forces. Canvies un valor i mires què passa, a la velocitat que necessites. Cada una porta la seua guia docent i una fitxa d’activitats per a l’alumnat.`,
          `${sims.length} simuladores para ver o que no laboratório não se vê: moléculas que colidem, elétrons, campos e forças. Você muda um valor e vê o que acontece, na velocidade de que precisa. Cada um traz seu guia do professor e uma ficha de atividades para os alunos.`,
        )}</p>
        <ul aria-label="${L('Saltar a un tema', 'Jump to a topic', 'Salta a un tema', 'Joan gai batera', 'Saltar a un tema', 'Salta a un tema', 'Ir para um tema')}" class="mt-5 flex flex-wrap gap-2">
          ${sections.map(({ t, list }) => `<li><a href="#tema-${t.id}" class="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 text-[0.95rem] font-bold text-[#334155] transition-colors hover:border-[#0369a1] hover:text-[#0369a1]">${t.label[lang] ?? t.label.es}<span class="text-[#64748b]">${list.length}</span></a></li>`).join('')}
        </ul>
      </div>
    </section>
    <div class="mx-auto max-w-6xl px-4 pb-12">
      ${sections
        .map(
          ({ t, list }) => `
      <section id="tema-${t.id}" class="scroll-mt-20 pt-10" aria-labelledby="h-${t.id}">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="h-${t.id}" class="text-2xl font-bold text-[#0f172a] sm:text-[1.75rem]">${t.label[lang] ?? t.label.es}</h2>
          <a href="${topicPath(t.id, lang)}" data-route class="inline-flex min-h-11 items-center gap-1 text-base font-bold text-[#0369a1] underline-offset-4 hover:underline">${L('Todo el tema, con prácticas y formulación', 'The whole topic, with practicals and formulation', 'Tot el tema, amb pràctiques i formulació', 'Gai osoa, praktikekin eta formulazioarekin', 'Todo o tema, con prácticas e formulación', 'Tot el tema, amb pràctiques i formulació', 'O tema inteiro, com práticas e nomenclatura')}<i data-lucide="arrow-right" class="h-4 w-4"></i></a>
        </div>
        <div class="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">${list.map((s) => cardMarkup(s)).join('')}</div>
      </section>`,
        )
        .join('')}
      ${rest.length ? `<section class="pt-10"><div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">${rest.map((s) => cardMarkup(s)).join('')}</div></section>` : ''}
    </div>`;
}

// ===== Prácticas =====
// Instrumentos de cada práctica, con su división cuando se ve en la práctica.
const INSTRUMENTS = {
  'sim-practica-densidad': () => L('Balanza de 0,1 g · probeta de 1 mL', '0.1 g balance · 1 mL measuring cylinder', 'Balança de 0,1 g · proveta d’1 mL', '0,1 g-ko balantza · 1 mL-ko probeta', 'Balanza de 0,1 g · probeta de 1 mL', 'Balança de 0,1 g · proveta d’1 mL', 'Balança de 0,1 g · proveta de 1 mL'),
  'sim-practica-hooke': () => L('Regla de 1 mm · muelle y juego de pesas', '1 mm ruler · spring and set of masses', 'Regle d’1 mm · molla i joc de peses', '1 mm-ko erregela · malgukia eta pisu-jokoa', 'Regra de 1 mm · resorte e xogo de pesas', 'Regle d’1 mm · molla i joc de peses', 'Régua de 1 mm · mola e jogo de massas'),
  'sim-practica-boyle': () => L('Jeringa de 1 mL · manómetro de 2 kPa', '1 mL syringe · 2 kPa pressure gauge', 'Xeringa d’1 mL · manòmetre de 2 kPa', '1 mL-ko xiringa · 2 kPa-eko manometroa', 'Xeringa de 1 mL · manómetro de 2 kPa', 'Xeringa d’1 mL · manòmetre de 2 kPa', 'Seringa de 1 mL · manômetro de 2 kPa'),
  'sim-practica-gay-lussac': () => L('Matraz con manómetro · termómetro', 'Flask with pressure gauge · thermometer', 'Matràs amb manòmetre · termòmetre', 'Matraza manometroarekin · termometroa', 'Matraz con manómetro · termómetro', 'Matràs amb manòmetre · termòmetre', 'Balão com manômetro · termômetro'),
};
// Miniatura del banco de trabajo (recorte de la práctica) si la hay; si no, la de la tarjeta.
const LAB_PHOTO = { 'sim-practica-densidad': 'lab-densidad', 'sim-practica-hooke': 'lab-hooke' };

export function labCard(p, lang) {
  const open = simPath(p.id, lang);
  const photo = LAB_PHOTO[p.id] || p.id;
  return `
    <article class="group flex flex-col overflow-hidden rounded-xl border border-[#cdd6de] bg-white shadow-[0_1px_0_#fff_inset,0_2px_6px_rgba(30,41,59,.08),0_10px_24px_-14px_rgba(30,41,59,.35)]" data-sim-id="${p.id}">
      <a href="${open}" data-route tabindex="-1" aria-hidden="true" class="relative block aspect-[16/10] overflow-hidden border-b border-[#dfe5ea] bg-[#eef2f5]">
        <img src="/miniaturas/${photo}.webp" alt="" width="800" height="500" loading="lazy" decoding="async" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </a>
      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <p class="flex items-center gap-1.5 text-[0.95rem] font-bold text-[#0369a1]"><i data-lucide="flask-conical" class="h-4 w-4"></i>${courseSpan(p, lang)}</p>
        <h3 class="mt-1.5 text-xl font-bold leading-snug text-pretty text-[#0f172a]"><a href="${open}" data-route class="underline-offset-4 hover:text-[#0369a1] hover:underline">${p[lang]?.title || p.title}</a></h3>
        ${INSTRUMENTS[p.id] ? `<p class="mt-1.5 flex items-start gap-1.5 text-[0.95rem] leading-snug text-[#475569]"><i data-lucide="ruler" class="mt-0.5 h-4 w-4 shrink-0 text-[#64748b]"></i><span><span class="sr-only">${L('Instrumentos:', 'Instruments:', 'Instruments:', 'Tresnak:', 'Instrumentos:', 'Instruments:', 'Instrumentos:')} </span>${INSTRUMENTS[p.id]()}</span></p>` : ''}
        <div class="mt-auto grid grid-cols-2 gap-2 pt-4">
          <a href="${open}" data-route class="${BTN} col-span-2 bg-[#0369a1] text-white hover:bg-[#075985]"><i data-lucide="flask-conical" class="h-4 w-4"></i>${L('Abrir práctica', 'Open practical', 'Obre la pràctica', 'Ireki praktika', 'Abrir práctica', 'Obre la pràctica', 'Abrir prática')}</a>
          <a href="${guidePath(p.id, lang)}" data-route class="${BTN} border border-[#cbd5e1] bg-white text-[#1e293b] hover:border-[#0369a1] hover:text-[#0369a1]"><i data-lucide="book-open" class="h-4 w-4"></i>${L('Guía', 'Guide', 'Guia', 'Gida', 'Guía', 'Guia', 'Guia')}</a>
          <a href="${guionPath(p.id, lang)}" data-route class="${BTN} border border-[#cbd5e1] bg-white text-[#1e293b] hover:border-[#0369a1] hover:text-[#0369a1]"><i data-lucide="clipboard-list" class="h-4 w-4"></i>${L('Guion', 'Lab sheet', 'Guió', 'Gidoia', 'Guión', 'Guió', 'Roteiro')}</a>
        </div>
      </div>
    </article>`;
}

const LAB_ITEMS = [
  ['list-ordered', () => L('Un guion que explica cada paso y para qué sirve', 'A lab sheet that explains each step and what it is for', 'Un guió que explica cada pas i per a què serveix', 'Urrats bakoitza eta zertarako den azaltzen duen gidoia', 'Un guión que explica cada paso e para que serve', 'Un guió que explica cada pas i per a què servix', 'Um roteiro que explica cada etapa e para que serve')],
  ['notebook-pen', () => L('Un cuaderno donde el alumnado apunta sus medidas y la práctica le dice si están bien', 'A notebook where students record their measurements and the practical tells them if they are right', 'Un quadern on l’alumnat apunta les mesures i la pràctica li diu si estan bé', 'Koaderno bat: ikasleek neurketak idazten dituzte eta praktikak esaten die ondo dauden', 'Un caderno onde o alumnado apunta as súas medidas e a práctica dille se están ben', 'Un quadern on l’alumnat apunta les mesures i la pràctica li diu si estan bé', 'Um caderno onde os alunos anotam as medições e a prática diz se estão certas')],
  ['crosshair', () => L('Los errores del laboratorio real: leer la escala torcida, echar una gota de más…', 'The mistakes of a real lab: reading the scale at an angle, adding one drop too many…', 'Els errors del laboratori real: llegir l’escala de biaix, tirar-hi una gota de més…', 'Benetako laborategiko akatsak: eskala okertuta irakurtzea, tanta bat gehiegi botatzea…', 'Os erros do laboratorio real: ler a escala torta, botar unha pinga de máis…', 'Els errors del laboratori real: llegir l’escala de biaix, tirar-hi una gota de més…', 'Os erros do laboratório real: ler a escala torta, pingar uma gota a mais…')],
  ['sheet', () => L('Nivel guiado y nivel libre, y la guía docente con la clave de respuestas', 'Guided and open levels, and the teacher’s guide with the answer key', 'Nivell guiat i nivell lliure, i la guia docent amb les respostes', 'Maila gidatua eta maila librea, eta irakasle-gida erantzunekin', 'Nivel guiado e nivel libre, e a guía docente coas respostas', 'Nivell guiat i nivell lliure, i la guia docent amb les respostes', 'Nível guiado e nível livre, e o guia do professor com o gabarito')],
];

function practicalsPage(lang) {
  const labs = simulationsIn(lang).filter(isPractical);
  return `
    <section class="lab-band relative overflow-hidden" aria-labelledby="lab-titulo">
      <div class="mx-auto max-w-6xl px-4 pb-10 pt-8 md:pt-12">
        ${crumbs(FAMILIES.lab.name(), lang)}
        <div class="mt-4 flex flex-col gap-7 lg:flex-row lg:items-start lg:justify-between">
          <div class="max-w-2xl">
            <p class="flex items-center gap-2 text-[0.95rem] font-extrabold uppercase tracking-[0.1em] text-[#0369a1]"><i data-lucide="flask-conical" class="h-5 w-5"></i>${L('Laboratorio virtual', 'Virtual lab', 'Laboratori virtual', 'Laborategi birtuala', 'Laboratorio virtual', 'Laboratori virtual', 'Laboratório virtual')}</p>
            <h1 id="lab-titulo" class="mt-1 text-4xl font-extrabold leading-[1.08] text-balance text-[#0f172a] md:text-5xl">${FAMILIES.lab.name()}</h1>
            <p class="mt-4 text-lg leading-relaxed text-[#334155] lg:text-xl">${L(
              'Montas, mides y apuntas como en el laboratorio del instituto. Cada medida tiene su instrumento y su incertidumbre, y la práctica revisa lo que escribe el alumnado. Sirven para preparar la práctica real o para repasarla después.',
              'Set up, measure and take notes just like in the school lab. Every measurement has its instrument and its uncertainty, and the practical checks what students write down. Use them to prepare the real practical or to revise it afterwards.',
              'Muntes, mesures i apuntes com al laboratori de l’institut. Cada mesura té el seu instrument i la seva incertesa, i la pràctica revisa el que escriu l’alumnat. Serveixen per preparar la pràctica real o per repassar-la després.',
              'Muntatu, neurtu eta idatzi, institutuko laborategian bezala. Neurketa bakoitzak bere tresna eta ziurgabetasuna ditu, eta praktikak ikasleek idazten dutena berrikusten du. Benetako praktika prestatzeko edo gero errepasatzeko balio dute.',
              'Montas, mides e apuntas como no laboratorio do instituto. Cada medida ten o seu instrumento e a súa incerteza, e a práctica revisa o que escribe o alumnado. Serven para preparar a práctica real ou para repasala despois.',
              'Muntes, mesures i apuntes com en el laboratori de l’institut. Cada mesura té el seu instrument i la seua incertesa, i la pràctica revisa el que escriu l’alumnat. Servixen per a preparar la pràctica real o per a repassar-la després.',
              'Você monta, mede e anota como no laboratório da escola. Cada medição tem seu instrumento e sua incerteza, e a prática confere o que os alunos escrevem. Servem para preparar a prática real ou para revisá-la depois.',
            )}</p>
          </div>
          <div class="lab-note relative w-full max-w-[22rem] rotate-[-0.6deg] self-start rounded-[3px] bg-[#fffdf7] px-5 pb-4 pt-5 shadow-[0_1px_2px_rgba(30,41,59,.18),0_8px_18px_-10px_rgba(30,41,59,.4)] max-sm:hidden lg:mr-2 lg:mt-8">
            <span aria-hidden="true" class="absolute -top-2 left-4 h-4 w-12 rotate-[-4deg] bg-[#efe3c4]/80"></span>
            <span aria-hidden="true" class="absolute -top-2 right-4 h-4 w-12 rotate-[5deg] bg-[#efe3c4]/80"></span>
            <h2 class="border-b-2 border-[#1e293b] pb-1 font-sans text-[0.95rem] font-extrabold uppercase tracking-wide text-[#1e293b]">${L('Qué trae cada práctica', 'What each practical includes', 'Què porta cada pràctica', 'Praktika bakoitzak zer dakarren', 'Que trae cada práctica', 'Què porta cada pràctica', 'O que cada prática traz')}</h2>
            <ul class="mt-2 grid gap-1.5 text-[0.95rem] leading-snug text-[#1e293b]">${LAB_ITEMS.map(([ic, t]) => `<li class="flex gap-2"><i data-lucide="${ic}" class="mt-0.5 h-4 w-4 shrink-0 text-[#0369a1]"></i>${t()}</li>`).join('')}</ul>
          </div>
        </div>
        <h2 class="sr-only">${L('Las prácticas', 'The practicals', 'Les pràctiques', 'Praktikak', 'As prácticas', 'Les pràctiques', 'As práticas')}</h2>
        <div class="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">${labs.map((p) => labCard(p, lang)).join('')}</div>
      </div>
      <div aria-hidden="true" class="lab-bench"></div>
    </section>`;
}

// ===== Formulación =====
function trainerFicha(t, lang) {
  return `
    <article class="flex flex-col overflow-hidden rounded-2xl bg-[#ffffff] text-[#0f172a] shadow-[0_6px_0_#08365f,0_24px_40px_-24px_rgba(0,0,0,.6)]">
      <a href="${trainerPath(t.id, lang)}" data-route tabindex="-1" aria-hidden="true" class="block aspect-[16/9] overflow-hidden border-b-4 border-[#08365f] bg-[#0c4a6e]">
        <img src="${trainerThumb(t.id, lang)}" alt="" width="800" height="450" loading="lazy" decoding="async" class="h-full w-full object-cover" />
      </a>
      <div class="flex flex-1 flex-col p-5 sm:p-6">
        <p class="font-fredoka text-[0.95rem] font-medium text-[#0369a1]">${t.courses.map((c) => courseLabel(c, lang)).join(' · ')}</p>
        <h2 class="font-fredoka mt-1 text-[1.75rem] font-semibold leading-tight tracking-normal sm:text-[2rem]"><a href="${trainerPath(t.id, lang)}" data-route class="underline-offset-4 hover:underline">${t.title}</a></h2>
        <p class="mt-2 text-[1.05rem] leading-relaxed text-[#334155]">${t.description}</p>
        <ul class="mt-4 grid gap-2 text-[0.98rem] leading-snug">
          ${t.includes.map((x) => `<li class="flex gap-2.5"><span aria-hidden="true" class="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[3px] bg-[#ffc23d] shadow-[0_0_0_2px_#0f172a]"></span>${x}</li>`).join('')}
        </ul>
        <div class="mt-auto pt-6">
          <a href="${trainerPath(t.id, lang)}" data-route class="font-fredoka inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-xl bg-[#0b4f8a] px-4 text-[1.1rem] font-semibold text-white shadow-[0_4px_0_#08365f] transition-[background,transform] hover:bg-[#0d5fa5] active:translate-y-[2px] active:shadow-[0_2px_0_#08365f]">${L('Empezar a practicar', 'Start practising', 'Comença a practicar', 'Hasi praktikatzen', 'Comezar a practicar', 'Comença a practicar', 'Começar a praticar')}<i data-lucide="arrow-right" class="h-5 w-5"></i></a>
        </div>
      </div>
    </article>`;
}

function formulationPage(lang) {
  const trainers = trainersIn(lang);
  const relatedSims = topicResources('reacciones', lang).filter((r) => r.id === 'sim-enlaces-quimicos' || r.id === 'sim-isomeros');
  return `
    <section class="for-band text-white" aria-labelledby="for-titulo">
      <div class="mx-auto max-w-6xl px-4 pb-12 pt-8 md:pb-16 md:pt-12">
        ${crumbs(FAMILIES.for.name(), lang, true)}
        <p class="font-fredoka mt-4 text-[1.05rem] font-medium tracking-wide text-[#ffc23d]">${FAMILIES.for.name()}</p>
        <h1 id="for-titulo" class="font-fredoka mt-1 text-[2.6rem] font-semibold leading-[1.05] tracking-normal text-balance md:text-[3.5rem]">${L('Practica todo lo que quieras', 'Practise as much as you like', 'Practica tant com vulguis', 'Praktikatu nahi beste', 'Practica todo o que queiras', 'Practica tant com vulgues', 'Pratique quanto quiser')}</h1>
        <p class="mt-4 max-w-3xl text-lg leading-relaxed text-[#dbeafe] lg:text-xl">${L(
          'Tres entrenadores: uno para aprender la tabla periódica y dos para practicar formulación y nomenclatura química, de inorgánica y de orgánica. Corrigen al momento, explican el porqué y no piden cuenta ni registro. En el móvil, en el ordenador o en el proyector de clase.',
          'Three trainers: one to learn the periodic table and two to practise chemical nomenclature, inorganic and organic. They mark answers straight away, explain why and need no account or sign-up. On a phone, a computer or the classroom projector.',
          'Tres entrenadors: un per aprendre la taula periòdica i dos per practicar formulació i nomenclatura química, d’inorgànica i d’orgànica. Corregeixen al moment, expliquen el perquè i no demanen compte ni registre. Al mòbil, a l’ordinador o al projector de classe.',
          'Hiru entrenatzaile: bat taula periodikoa ikasteko eta bi formulazio eta nomenklatura kimikoa praktikatzeko, ez-organikoa eta organikoa. Berehala zuzentzen dute, zergatia azaltzen dute eta ez dute konturik ez erregistrorik eskatzen. Mugikorrean, ordenagailuan edo ikasgelako proiektorean.',
          'Tres adestradores: un para aprender a táboa periódica e dous para practicar formulación e nomenclatura química, de inorgánica e de orgánica. Corrixen ao momento, explican o porqué e non piden conta nin rexistro. No móbil, no ordenador ou no proxector da clase.',
          'Tres entrenadors: un per a aprendre la taula periòdica i dos per a practicar formulació i nomenclatura química, d’inorgànica i d’orgànica. Corregixen al moment, expliquen el perquè i no demanen compte ni registre. En el mòbil, en l’ordinador o en el projector de classe.',
          'Três treinadores: um para aprender a tabela periódica e dois para praticar nomenclatura química, inorgânica e orgânica. Corrigem na hora, explicam o porquê e não pedem conta nem cadastro. No celular, no computador ou no projetor da sala.',
        )}</p>
        <div class="mt-8 grid gap-6 md:grid-cols-2 md:gap-8${trainers.length > 2 ? ' lg:grid-cols-3' : ''}">${trainers.map((t) => trainerFicha(t, lang)).join('')}</div>
      </div>
    </section>
    <section class="border-b border-[#e2e8f0] bg-white" aria-labelledby="for-modelo">
      <div class="mx-auto max-w-6xl px-4 py-10">
        <h2 id="for-modelo" class="text-2xl font-bold text-[#0f172a] sm:text-[1.75rem]">${L('Y para ver el porqué, las simulaciones', 'And to see why, the simulations', 'I per veure el perquè, les simulacions', 'Eta zergatia ikusteko, simulazioak', 'E para ver o porqué, as simulacións', 'I per a veure el perquè, les simulacions', 'E para ver o porquê, os simuladores')}</h2>
        <p class="mt-2 max-w-3xl text-lg leading-relaxed text-[#334155]">${L(
          'Las piezas de los entrenadores son un modelo para contar cargas y enlaces. Lo que pasa de verdad entre los átomos se ve en estas simulaciones:',
          'The pieces in the trainers are a model for counting charges and bonds. What really happens between atoms can be seen in these simulations:',
          'Les peces dels entrenadors són un model per comptar càrregues i enllaços. El que passa de debò entre els àtoms es veu en aquestes simulacions:',
          'Entrenatzaileen piezak kargak eta loturak zenbatzeko eredu bat dira. Atomoen artean benetan gertatzen dena simulazio hauetan ikusten da:',
          'As pezas dos adestradores son un modelo para contar cargas e enlaces. O que pasa de verdade entre os átomos vese nestas simulacións:',
          'Les peces dels entrenadors són un model per a comptar càrregues i enllaços. El que passa de veres entre els àtoms es veu en estes simulacions:',
          'As peças dos treinadores são um modelo para contar cargas e ligações. O que acontece de verdade entre os átomos se vê nestes simuladores:',
        )}</p>
        <ul class="mt-4 grid gap-3 sm:grid-cols-2">
          ${relatedSims.map((s) => `<li><a href="${simPath(s.id, lang)}" data-route class="flex min-h-14 items-center gap-3 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-lg font-bold text-[#0f172a] transition-colors hover:border-[#0369a1] hover:text-[#0369a1]"><i data-lucide="monitor-play" class="h-5 w-5 shrink-0 text-[#0369a1]"></i>${s[lang]?.title || s.title}<i data-lucide="arrow-right" class="ml-auto h-5 w-5 text-[#64748b]"></i></a></li>`).join('')}
        </ul>
      </div>
    </section>`;
}

export function renderFamily(root, page) {
  const lang = getLang();
  const body = page === 'practicas' ? practicalsPage(lang) : page === 'formulacion' ? formulationPage(lang) : simulationsPage(lang);
  root.innerHTML = `
  <div class="min-h-screen">
    ${siteHeaderMarkup({ current: page })}
    <main>
      ${body}
      <section data-print-hide class="border-t border-[#e2e8f0] bg-white">
        <div class="mx-auto max-w-6xl px-4 py-10">
          ${collectionNav(lang)}
        </div>
      </section>
    </main>
    ${footerMarkup()}
    ${bottomBarMarkup({ current: page })}
  </div>`;
  return null;
}
