// Portada: «SimulaCiencia» con el lema a boli y el buscador, las tres puertas que se
// pueden tocar (Simulaciones, Prácticas virtuales y Entrenador de formulación; ver
// components/doors.js), los temas y los cursos con el recuento de cada familia, y
// «Pensado para el aula».
//
// Temas: cada tarjeta es un enlace a la página del tema (/temas/…); en el ordenador
// y la tableta lleva además un botón pequeño, «Ver aquí», que despliega sus recursos
// por familia en el sitio, debajo de su fila, sin ventana encima y sin que la página
// salte (una sola abierta a la vez). En el móvil los temas son filas compactas.
// El catálogo completo sigue en la página: se enseña al buscar o con «Todo el
// catálogo» (?todas en la dirección).
import { COURSES, TOPICS, courseLabel, isPractical } from '../data/simulations.js';
import { topicPath, coursePath, pagePath, PAGE_PATHS } from '../paths.js';
import { cardMarkup } from '../components/card.js';
import { trainerCardMarkup } from '../components/trainer-card.js';
import { thumbSvgMarkup } from '../components/thumbs.js';
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';
import { bottomBarMarkup } from '../components/bottom-bar.js';
import { heroMarkup, doorsMarkup, startDoors } from '../components/doors.js';
import { familyChips, resourceRow } from '../components/family-ui.js';
import { FAMILIES, FAMILY_IDS, resourcesIn, byFamily, topicResources, courseResources, familyOf } from '../data/families.js';
import { saveCatalogPlace, takeCatalogPlace } from '../catalog-place.js';
import { getLang, L } from '../i18n.js';

const TEXT_LINK = 'inline-flex min-h-11 items-center gap-1 rounded-md px-1 text-base font-bold text-[#0369a1] underline-offset-4 hover:underline';
// Ancho de la portada: el de las puertas (1240 px), no el del resto de la web.
const WIDE = 'mx-auto max-w-[1240px] px-[14px] min-[861px]:px-6';
const H2 = 'font-display text-[1.75rem] font-bold text-[#0f172a] sm:text-[2rem]';

// Cursos que abarca una lista de recursos: «2.º ESO – 4.º ESO».
function courseRange(list, lang) {
  const cs = COURSES.filter((c) => list.some((s) => s.courses.includes(c.id)));
  if (!cs.length) return '';
  const first = courseLabel(cs[0].id, lang);
  return cs.length > 1 ? `${first} – ${courseLabel(cs[cs.length - 1].id, lang)}` : first;
}

// Mosaico con los dibujos de los recursos del tema (de 1 a 4).
function mosaic(list) {
  const ids = list.map((s) => s.id).slice(0, 4);
  const tile = (id, extra = '') => `<div class="${id.startsWith('ent-') ? 'bg-[#211d5c]' : 'paper'} flex items-center overflow-hidden ${extra}">${thumbSvgMarkup(id)}</div>`;
  if (ids.length === 1) return `<div class="paper h-full">${thumbSvgMarkup(ids[0])}</div>`;
  if (ids.length === 2) return `<div class="grid h-full grid-cols-2 gap-px bg-[#e2e8f0]">${ids.map((id) => tile(id)).join('')}</div>`;
  if (ids.length === 3)
    return `<div class="grid h-full grid-cols-3 grid-rows-2 gap-px bg-[#e2e8f0]">${tile(ids[0], 'col-span-2 row-span-2')}${tile(ids[1])}${tile(ids[2])}</div>`;
  return `<div class="grid h-full grid-cols-2 grid-rows-2 gap-px bg-[#e2e8f0]">${ids.map((id) => tile(id)).join('')}</div>`;
}

// Tarjeta de un tema. Todo la tarjeta lleva a la página del tema (el enlace del
// título se estira sobre ella); «Ver aquí» queda encima, aparte.
function topicCard(t, lang) {
  const list = topicResources(t.id, lang);
  const href = topicPath(t.id, lang);
  const label = t.label[lang] ?? t.label.es;
  return `
  <article class="topic-card group relative flex overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-sm transition-[box-shadow,transform] max-sm:items-center sm:flex-col sm:hover:-translate-y-0.5 sm:hover:shadow-[0_14px_28px_-18px_rgba(15,23,42,.4)]" data-place="tema-${t.id}" data-topic="${t.id}">
    <div aria-hidden="true" class="shrink-0 overflow-hidden border-[#e2e8f0] max-sm:m-2 max-sm:aspect-[16/10] max-sm:w-[6.5rem] max-sm:rounded-lg max-sm:border sm:aspect-[16/9] sm:border-b">${mosaic(list)}</div>
    <div class="flex min-w-0 flex-1 flex-col py-3 pr-3 sm:p-4">
      <h3 class="font-display text-[1.15rem] font-bold leading-tight text-[#0f172a] sm:text-xl">
        <a href="${href}" data-route class="topic-link rounded-sm underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline">${label}</a>
      </h3>
      <div class="mt-1.5 flex flex-wrap gap-1.5 sm:mt-2">${familyChips(byFamily(list), { short: true, cls: 'sm:hidden' })}${familyChips(byFamily(list), { cls: 'max-sm:hidden' })}</div>
      <p class="mt-2 text-[0.95rem] font-bold text-[#64748b] max-sm:hidden"><span class="sr-only">${L('Cursos:', 'Years:', 'Cursos:', 'Mailak:', 'Cursos:', 'Cursos:', 'Séries:')} </span>${courseRange(list, lang)}</p>
      <div class="mt-auto pt-3 max-sm:hidden">
        <button type="button" data-expand="${t.id}" aria-expanded="false" aria-controls="tema-panel" class="relative z-[1] inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-3 text-[0.95rem] font-bold text-[#334155] transition-colors hover:border-[#0369a1] hover:text-[#0369a1]">
          <i data-lucide="chevron-down" class="expand-chevron h-4 w-4 transition-transform"></i>${L('Ver aquí', 'Preview', 'Mira-ho aquí', 'Ikusi hemen', 'Ver aquí', 'Mira-ho ací', 'Ver aqui')}<span class="sr-only"> ${label}</span>
        </button>
      </div>
    </div>
    <i data-lucide="chevron-right" class="mr-3 h-5 w-5 shrink-0 text-[#94a3b8] sm:hidden"></i>
  </article>`;
}

// Octava tarjeta: todo el catálogo en una lista.
function allCard(counts, total) {
  const parts = FAMILY_IDS.filter((f) => counts[f]).map((f) => `${counts[f]} ${counts[f] === 1 ? FAMILIES[f].one() : FAMILIES[f].many()}`);
  const and = L(' y ', ' and ', ' i ', ' eta ', ' e ', ' i ', ' e ');
  const text = parts.length > 1 ? `${parts.slice(0, -1).join(', ')}${and}${parts.at(-1)}` : parts[0];
  return `
  <article class="topic-card group relative flex overflow-hidden rounded-xl border border-[#bae6fd] bg-[linear-gradient(160deg,#f0f7fc,#fff_60%)] shadow-sm max-sm:items-center sm:flex-col" data-place="todo">
    <div class="flex flex-1 flex-col px-4 py-3 sm:p-5">
      <p aria-hidden="true" class="font-display text-[2.25rem] font-extrabold leading-none text-[#0369a1] max-sm:hidden sm:text-[3.25rem]">${total}</p>
      <h3 class="font-display text-[1.15rem] font-bold text-[#0f172a] sm:mt-1 sm:text-xl">
        <a href="?todas" id="show-all" class="rounded-sm underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline">${L('Todo el catálogo', 'The whole catalogue', 'Tot el catàleg', 'Katalogo osoa', 'Todo o catálogo', 'Tot el catàleg', 'O catálogo inteiro')}</a>
      </h3>
      <p class="mt-1 text-[0.95rem] leading-snug text-[#475569]">${L(`${text} en una sola lista, con buscador.`, `${text} in a single list, with search.`, `${text} en una sola llista, amb cercador.`, `${text} zerrenda bakarrean, bilatzailearekin.`, `${text} nunha soa lista, con buscador.`, `${text} en una sola llista, amb cercador.`, `${text} em uma só lista, com busca.`)}</p>
      <p class="mt-auto pt-3 font-bold text-[#0369a1] max-sm:hidden">${L('Ver todo', 'See all', 'Veure-ho tot', 'Ikusi dena', 'Ver todo', 'Veure-ho tot', 'Ver tudo')} →</p>
    </div>
    <i data-lucide="chevron-right" class="mr-3 h-5 w-5 shrink-0 text-[#94a3b8] sm:hidden"></i>
  </article>`;
}

// Tarjeta de un curso: el curso en grande y el recuento de cada familia.
function courseCard(c, lang) {
  const list = courseResources(c.id, lang);
  const label = courseLabel(c.id, lang);
  const parts = label.split(' ');
  const num = parts.find((p) => /\d/.test(p)) || parts[0];
  const stage = parts.filter((p) => p !== num).join(' ');
  return `
  <a href="${coursePath(c.id, lang)}" data-route data-place="curso-${c.id}" class="group flex flex-col rounded-xl border border-[#e2e8f0] bg-white p-3 shadow-sm transition-colors hover:border-[#0369a1] sm:p-4">
    <span class="flex items-baseline gap-1.5"><span class="font-display text-[1.9rem] font-extrabold leading-none text-[#0f172a] sm:text-[2.25rem]">${num}</span><span class="font-display text-lg font-bold text-[#475569] sm:text-xl">${stage}</span></span>
    <span class="sr-only">: </span>
    <span class="mt-2.5 flex flex-wrap gap-1">${familyChips(byFamily(list), { short: true, cls: '!px-2' })}</span>
  </a>`;
}

// Contenido del despliegue de un tema: sus recursos por familia.
function topicPanelMarkup(topicId, lang) {
  const t = TOPICS.find((x) => x.id === topicId);
  const groups = byFamily(topicResources(topicId, lang));
  const fams = FAMILY_IDS.filter((f) => groups[f].length);
  const label = t.label[lang] ?? t.label.es;
  return `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="font-display text-2xl font-bold text-[#0f172a]">${label}</h3>
      <div class="flex items-center gap-1">
        <a href="${topicPath(topicId, lang)}" data-route class="${TEXT_LINK}">${L('Abrir la página del tema', 'Open the topic page', 'Obre la pàgina del tema', 'Ireki gaiaren orria', 'Abrir a páxina do tema', 'Obri la pàgina del tema', 'Abrir a página do tema')}<i data-lucide="arrow-right" class="h-4 w-4"></i></a>
        <button type="button" data-close-panel class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#475569] hover:bg-[#f1f5f9]"><i data-lucide="x" class="h-5 w-5"></i><span class="sr-only">${L('Cerrar', 'Close', 'Tanca', 'Itxi', 'Pechar', 'Tanca', 'Fechar')}</span></button>
      </div>
    </div>
    <div class="mt-3 grid gap-5" style="grid-template-columns:repeat(${Math.min(fams.length, 3)},minmax(0,1fr))">
      ${fams
        .map(
          (f) => `<section>
        <h4 class="flex items-center gap-2 text-[0.95rem] font-bold uppercase tracking-wide" style="color:${FAMILIES[f].color}"><span aria-hidden="true" class="h-2.5 w-2.5 rounded-[3px]" style="background:${FAMILIES[f].color}"></span>${FAMILIES[f].name()} · ${groups[f].length}</h4>
        <ul class="mt-2.5 grid gap-2 ${fams.length === 1 ? 'md:grid-cols-2' : ''}">${groups[f].map((r) => `<li>${resourceRow(r, lang)}</li>`).join('')}</ul>
      </section>`,
        )
        .join('')}
    </div>`;
}

// Aviso fino de las escenas renovadas: se puede cerrar (se recuerda en este
// navegador) y deja de salir solo el 31-01-2027.
const RENEWED_KEY = 'aviso-renovadas-2026-12';
function renewedNoticeMarkup(lang) {
  if (new Date() > new Date('2027-01-31T23:59:59')) return '';
  try {
    if (localStorage.getItem(RENEWED_KEY)) return '';
  } catch {}
  const text = L(
    '<strong>Nuevo:</strong> 13 simulaciones renovadas, con letra grande, retos y gráficas que se amplían.',
    '<strong>New:</strong> 13 simulations redesigned, with large text, challenges and graphs that enlarge.',
    '<strong>Novetat:</strong> 13 simulacions renovades, amb lletra gran, reptes i gràfiques que s’amplien.',
    '<strong>Berria:</strong> 13 simulazio berritu, letra handiarekin, erronkekin eta handitu daitezkeen grafikoekin.',
    '<strong>Novidade:</strong> 13 simulacións renovadas, con letra grande, retos e gráficas que se amplían.', '<strong>Novetat:</strong> 13 simulacions renovades, amb lletra gran, reptes i gràfiques que s’amplien.', '<strong>Novo:</strong> 13 simuladores renovados, com letra grande, desafios e gráficos que se ampliam.',
  );
  const more = L('Ver novedades', 'See what’s new', 'Veure novetats', 'Ikusi berriak', 'Ver novidades', 'Veure novetats', 'Ver novidades');
  const close = L('Cerrar aviso', 'Close notice', 'Tanca l’avís', 'Itxi oharra', 'Pechar aviso', 'Tanca l’avís', 'Fechar aviso');
  return `
      <div id="aviso-renovadas" data-print-hide class="border-b border-[#bae6fd] bg-[#f0f9ff]">
        <div class="${WIDE} flex items-center gap-2 py-1">
          <i data-lucide="sparkles" class="h-5 w-5 shrink-0 text-[#0369a1]"></i>
          <p class="flex-1 text-[0.95rem] text-[#0f172a]">${text} <a href="${pagePath('news', lang)}" data-route class="whitespace-nowrap font-bold text-[#0369a1] underline underline-offset-4 hover:text-[#075985]">${more}</a></p>
          <button type="button" id="cerrar-renovadas" class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[#475569] hover:bg-[#e0f2fe] hover:text-[#0f172a]" aria-label="${close}"><i data-lucide="x" class="h-5 w-5"></i></button>
        </div>
      </div>`;
}

export function renderCatalog(root) {
  const lang = getLang();
  // Las direcciones del catálogo con filtros de antes (?tema=ondas, ?curso=3eso)
  // llevan ahora a la página de ese tema o de ese curso.
  const old = new URLSearchParams(location.search);
  const oldTopic = TOPICS.find((t) => t.id === old.get('tema'));
  const oldCourse = COURSES.find((c) => c.id.toLowerCase() === old.get('curso'));
  const target = (oldTopic && topicPath(oldTopic.id, lang)) || (oldCourse && coursePath(oldCourse.id, lang));
  if (target) {
    // Después de terminar este render, para que no lo pise.
    setTimeout(() => {
      history.replaceState(history.state, '', target);
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  }
  const resources = resourcesIn(lang);
  const total = resources.length;
  const counts = { sim: 0, lab: 0, for: 0 };
  resources.forEach((r) => counts[familyOf(r)]++);
  const topics = TOPICS.filter((t) => topicPath(t.id, lang));
  const courses = COURSES.filter((c) => coursePath(c.id, lang));

  const features = [
    {
      icon: '<path d="M4 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z"/><path d="M13 8a3 3 0 0 1 3-3h4v13h-5a2 2 0 0 0-2 2"/>',
      title: L('Guía docente y ficha de actividades en cada simulación', 'A teacher guide and an activity worksheet for every simulation', 'Guia docent i fitxa d’activitats per a cada simulació', 'Irakaslearen gida eta jarduera-fitxa simulazio bakoitzean', 'Guía docente e ficha de actividades en cada simulación', 'Guia docent i fitxa d’activitats per a cada simulació', 'Guia do professor e ficha de atividades em cada simulador'),
      text: L(
        'Cursos, saberes básicos de la LOMLOE, una secuencia para la clase y las concepciones alternativas que ayuda a corregir. Y una ficha de actividades para el alumnado, con enlaces que abren la simulación ya preparada.',
        'Year groups, curriculum content (Spanish LOMLOE), a lesson sequence and the misconceptions it helps to address. And an activity worksheet for students, with links that open the simulation already set up.',
        'Cursos, sabers bàsics, una seqüència per a la classe i les concepcions alternatives que ajuda a corregir, segons el currículum de Catalunya. I una fitxa d’activitats per a l’alumnat, amb enllaços que obren la simulació ja preparada.',
        'Mailak, oinarrizko jakintzak, eskolarako sekuentzia bat eta zuzentzen laguntzen dituen ideia okerrak, Euskadiko curriculumaren arabera. Eta ikasleentzako jarduera-fitxa bat, simulazioa prestatuta irekitzen duten estekekin.',
        'Cursos, saberes básicos, unha secuencia para a clase e as concepcións alternativas que axuda a corrixir, segundo o currículo de Galicia. E unha ficha de actividades para o alumnado, con ligazóns que abren a simulación xa preparada.', 'Cursos, sabers bàsics, una seqüència per a la classe i les concepcions alternatives que ajuda a corregir, segons el currículum de la Comunitat Valenciana. I una fitxa d’activitats per a l’alumnat, amb enllaços que obren la simulació ja preparada.', 'Séries, habilidades da BNCC, uma sequência para a aula e as concepções alternativas que ajuda a corrigir. E uma ficha de atividades para os alunos, com links que abrem o simulador já preparado.',
      ),
    },
    {
      icon: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
      title: L('Gratis, sin instalar y sin registro', 'Free, nothing to install, no sign-up', 'Gratis, sense instal·lar res i sense registre', 'Doan, ezer instalatu gabe eta erregistrorik gabe', 'De balde, sen instalar nada e sen rexistro', 'Gratis, sense instal·lar res i sense registre', 'Grátis, sem instalar e sem cadastro'),
      text: L(
        `En el ordenador, la pizarra digital, la tablet o el móvil, para 2.º, 3.º y 4.º de ESO y 1.º y 2.º de Bachillerato. Y prácticas de laboratorio virtual para preparar o repasar las del laboratorio real. Compártelas con un enlace o <a href="${PAGE_PATHS.insertar}" data-route class="font-semibold text-[#7dd3fc] underline hover:text-white">insértalas en tu Moodle, Google Sites o web</a>.`,
        'On a computer, an interactive whiteboard, a tablet or a phone, for students aged 12 to 18 (ESO and Bachillerato in Spain). Plus virtual lab practicals to prepare for or review the real ones. Share them with a direct link for Classroom, Moodle or Teams.',
        "A l'ordinador, la pissarra digital, la tauleta o el mòbil, per a 2n, 3r i 4t d’ESO i 1r i 2n de Batxillerat. I pràctiques de laboratori virtual per preparar o repassar les del laboratori real. Amb enllaç directe per a Classroom, Moodle o Teams.",
        'Ordenagailuan, arbel digitalean, tabletan edo mugikorrean, DBHko 2., 3. eta 4. mailetarako eta Batxilergoko 1. eta 2. mailetarako. Eta laborategi birtualeko praktikak, benetako laborategikoak prestatzeko edo errepasatzeko. Classroom, Moodle edo Teamserako esteka zuzenarekin.',
        'No ordenador, no encerado dixital, na tableta ou no móbil, para 2.º, 3.º e 4.º da ESO e 1.º e 2.º de Bacharelato. E prácticas de laboratorio virtual para preparar ou repasar as do laboratorio real. Con ligazón directa para Classroom, Moodle ou Teams.', "A l'ordinador, la pissarra digital, la tauleta o el mòbil, per a 2n, 3r i 4t d’ESO i 1r i 2n de Batxillerat. I pràctiques de laboratori virtual per preparar o repassar les del laboratori real. Amb enllaç directe per a Classroom, Moodle o Teams.", 'No computador, na lousa digital, no tablet ou no celular, do 8º ano do Ensino Fundamental à 3ª série do Ensino Médio. E práticas de laboratório virtual para preparar ou revisar as do laboratório real. Compartilhe com um link direto no Classroom, no Moodle ou no Teams.',
      ),
    },
    {
      icon: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.75-1.4"/>',
      title: L('Libre, abierto y en siete idiomas', 'Free, open and in seven languages', 'Lliure, obert i en set llengües', 'Librea, irekia eta zazpi hizkuntzatan', 'Libre, aberto e en sete linguas', 'Lliure, obert i en set llengües', 'Livre, aberto e em sete idiomas'),
      text: L(
        'En castellano, catalán, valenciano, euskera, gallego, inglés y portugués de Brasil. Código con licencia MIT y contenidos CC BY-SA 4.0: úsalas, adáptalas y compártelas.',
        'In Spanish, Catalan, Valencian, Basque, Galician, English and Brazilian Portuguese. MIT-licensed code and CC BY-SA 4.0 content: use them, adapt them and share them.',
        'En castellà, català, valencià, euskera, gallec, anglès i portuguès del Brasil. Codi amb llicència MIT i continguts CC BY-SA 4.0: fes-les servir, adapta-les i comparteix-les.',
        'Gaztelaniaz, katalanez, valentzieraz, euskaraz, galegoz, ingelesez eta Brasilgo portugesez. MIT lizentziako kodea eta CC BY-SA 4.0 edukiak: erabili, egokitu eta partekatu.',
        'En castelán, catalán, valenciano, éuscaro, galego, inglés e portugués do Brasil. Código con licenza MIT e contidos CC BY-SA 4.0: úsaas, adáptaas e compárteas.', 'En castellà, català, valencià, euskera, gallec, anglès i portugués del Brasil. Codi amb llicència MIT i continguts CC BY-SA 4.0: fes-les servir, adapta-les i compartix-les.', 'Em português, espanhol, inglês, catalão, valenciano, basco e galego. Código com licença MIT e conteúdos CC BY-SA 4.0: use, adapte e compartilhe.',
      ),
    },
  ]
    .map(
      (f) => `
        <div class="rounded-xl border border-white/10 bg-white/5 p-5">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f.icon}</svg>
          <h3 class="mt-3 text-lg font-bold text-white">${f.title}</h3>
          <p class="mt-1 leading-relaxed text-[#cbd5e1]">${f.text}</p>
        </div>`,
    )
    .join('');

  root.innerHTML = `
  <div class="min-h-screen">
    ${siteHeaderMarkup({ brand: false, wide: true })}

    <main>
      ${renewedNoticeMarkup(lang)}
      <div class="pv">
        <div class="pv-w">
          ${heroMarkup({ lang, courses })}
          ${doorsMarkup({ lang })}
        </div>
      </div>

      <div id="catalogo" class="${WIDE} pb-12">
        <div id="browse">
          <section class="pt-9 sm:pt-11" aria-labelledby="temas-titulo">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="temas-titulo" class="${H2}">${L('O entra por un tema', 'Or start from a topic', 'O entra per un tema', 'Edo sartu gai batetik', 'Ou entra por un tema', 'O entra per un tema', 'Ou entre por um tema')}</h2>
              <p class="text-[0.95rem] text-[#64748b] max-sm:hidden">${L('Pulsa un tema para abrir su página, o «Ver aquí» para echar un vistazo', 'Click a topic to open its page, or “Preview” to take a quick look', 'Prem un tema per obrir-ne la pàgina, o «Mira-ho aquí» per fer-hi una ullada', 'Sakatu gai bat bere orria irekitzeko, edo «Ikusi hemen» begirada bat emateko', 'Preme un tema para abrir a súa páxina, ou «Ver aquí» para botar unha ollada', 'Polsa un tema per a obrir-ne la pàgina, o «Mira-ho ací» per a fer-hi una ullada', 'Clique em um tema para abrir a página dele, ou em «Ver aqui» para dar uma olhada')}</p>
            </div>
            <div id="temas" class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-[1.125rem]">
              ${topics.map((t) => topicCard(t, lang)).join('')}
              ${allCard(counts, total)}
            </div>
            <div id="tema-panel" role="region" aria-label="${L('Recursos del tema', 'Topic resources', 'Recursos del tema', 'Gaiaren baliabideak', 'Recursos do tema', 'Recursos del tema', 'Recursos do tema')}" hidden class="tema-panel relative col-span-full rounded-2xl border border-[#cbd5e1] bg-[#f8fafc] p-4 shadow-[inset_0_1px_0_#fff] sm:p-5"></div>
          </section>

          <section class="pt-10 sm:pt-12" aria-labelledby="cursos-titulo">
            <h2 id="cursos-titulo" class="${H2}">${L('Por cursos', 'By year group', 'Per cursos', 'Mailaka', 'Por cursos', 'Per cursos', 'Por séries')}</h2>
            <div class="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-5">
              ${courses.map((c) => courseCard(c, lang)).join('')}
            </div>
          </section>
        </div>

        <section id="all" class="hidden pt-8" aria-labelledby="todas-titulo">
          <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h2 id="todas-titulo" tabindex="-1" class="${H2}">${L('Todo el catálogo', 'The whole catalogue', 'Tot el catàleg', 'Katalogo osoa', 'Todo o catálogo', 'Tot el catàleg', 'O catálogo inteiro')}</h2>
            <a href="./" id="back-browse" class="${TEXT_LINK}"><i data-lucide="arrow-left" class="h-4 w-4"></i>${L('Por temas y cursos', 'By topic and year group', 'Per temes i cursos', 'Gaika eta mailaka', 'Por temas e cursos', 'Per temes i cursos', 'Por temas e séries')}</a>
          </div>
          <p id="count" class="mt-2 text-[0.95rem] font-bold text-[#334155]" aria-live="polite"></p>
          <div id="grid" class="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            ${resources.map((r) => (familyOf(r) === 'for' ? trainerCardMarkup(r) : cardMarkup(r, { showKind: true }))).join('')}
          </div>
          <div id="empty" class="hidden flex-col items-center gap-3 py-20 text-center text-[#475569]">
            <i data-lucide="search-x" class="h-8 w-8"></i>
            <p>${L('No hay simulaciones, prácticas ni entrenadores que coincidan con tu búsqueda.', 'Nothing matches your search.', 'No hi ha simulacions, pràctiques ni entrenadors que coincideixin amb la cerca.', 'Ez dago bilaketarekin bat datorren simulazio, praktika edo entrenatzailerik.', 'Non hai simulacións, prácticas nin adestradores que coincidan coa túa busca.', 'No hi ha simulacions, pràctiques ni entrenadors que coincidisquen amb la cerca.', 'Nenhum simulador, prática ou treinador corresponde à sua busca.')}</p>
          </div>
        </section>
      </div>

      <section data-print-hide class="bg-[#0f172a]" aria-labelledby="aula-titulo">
        <div class="${WIDE} py-14">
          <h2 id="aula-titulo" class="text-center text-3xl font-bold text-white">${L('Simulaciones de física y química para el aula', 'Physics and chemistry simulations for the classroom', 'Simulacions de física i química per a l’aula', 'Fisika eta kimikako simulazioak ikasgelarako', 'Simulacións de física e química para a aula', 'Simulacions de física i química per a l’aula', 'Simuladores de física e química para a sala de aula')}</h2>
          <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">${features}</div>
        </div>
      </section>
    </main>
    ${footerMarkup()}
    ${bottomBarMarkup()}
  </div>`;

  root.querySelector('#cerrar-renovadas')?.addEventListener('click', () => {
    try {
      localStorage.setItem(RENEWED_KEY, '1');
    } catch {}
    root.querySelector('#aviso-renovadas')?.remove();
  });

  const stopDoors = startDoors(root.querySelector('.pv'));

  const browse = root.querySelector('#browse');
  const all = root.querySelector('#all');
  const grid = root.querySelector('#grid');
  const empty = root.querySelector('#empty');
  const count = root.querySelector('#count');
  const search = root.querySelector('#search');

  let term = '';
  let showAll = false;

  // Con búsqueda o con «Todo el catálogo» se enseñan las tarjetas; si no, los temas
  // y los cursos.
  function apply() {
    const list = showAll || Boolean(term);
    browse.classList.toggle('hidden', list);
    // Al buscar, las puertas se apartan: los resultados quedan justo bajo el buscador.
    root.querySelector('.pv .doors').hidden = Boolean(term);
    all.classList.toggle('hidden', !list);
    let visible = 0;
    grid.querySelectorAll('[data-sim-id]').forEach((el) => {
      const show = !term || el.dataset.search.includes(term);
      el.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });
    empty.classList.toggle('hidden', visible !== 0);
    empty.classList.toggle('flex', visible === 0);
    count.textContent = term && visible ? L(`${visible} de ${total} recursos`, `${visible} of ${total} resources`, `${visible} de ${total} recursos`, `${total} baliabidetik ${visible}`, `${visible} de ${total} recursos`, `${visible} de ${total} recursos`, `${visible} de ${total} recursos`) : '';
  }

  // La búsqueda y «todas» van en la dirección (?q=… o ?todas), para compartirlas y
  // para volver al mismo sitio con Atrás.
  function syncUrl() {
    const url = new URL(location.href);
    url.hash = '';
    if (term) url.searchParams.set('q', search.value.trim());
    else url.searchParams.delete('q');
    if (showAll) url.searchParams.set('todas', '');
    else url.searchParams.delete('todas');
    history.replaceState(history.state, '', url.toString().replace('todas=', 'todas'));
  }

  search.addEventListener('input', (e) => {
    term = e.target.value.trim().toLowerCase();
    syncUrl();
    apply();
  });

  root.querySelector('#show-all').addEventListener('click', (e) => {
    e.preventDefault();
    showAll = true;
    syncUrl();
    apply();
    root.querySelector('#todas-titulo').focus({ preventScroll: true });
    all.scrollIntoView({ block: 'start' });
  });

  root.querySelector('#back-browse').addEventListener('click', (e) => {
    e.preventDefault();
    showAll = false;
    search.value = '';
    term = '';
    syncUrl();
    apply();
    root.querySelector('#temas-titulo').scrollIntoView({ block: 'start' });
    search.focus({ preventScroll: true });
  });

  // ===== «Ver aquí»: el tema se despliega debajo de su fila =====
  const temas = root.querySelector('#temas');
  const panel = root.querySelector('#tema-panel');
  let openTopic = null;
  function closePanel({ focus = false } = {}) {
    if (!openTopic) return;
    const btn = temas.querySelector(`[data-expand="${openTopic}"]`);
    btn?.setAttribute('aria-expanded', 'false');
    btn?.querySelector('.expand-chevron')?.classList.remove('rotate-180');
    panel.hidden = true;
    panel.innerHTML = '';
    root.querySelector('#temas-titulo').parentElement.parentElement.append(panel);
    openTopic = null;
    if (focus) btn?.focus();
  }
  function openPanel(id) {
    const card = temas.querySelector(`[data-topic="${id}"]`);
    const before = card.getBoundingClientRect().top;
    closePanel();
    // Se mete en la rejilla justo después de la última tarjeta de su fila.
    const cards = [...temas.children].filter((el) => el.matches('.topic-card'));
    const rowTop = card.offsetTop;
    const lastInRow = cards.filter((el) => el.offsetTop === rowTop).at(-1);
    lastInRow.after(panel);
    panel.innerHTML = topicPanelMarkup(id, lang) + '<span aria-hidden="true" class="tema-pico"></span>';
    window.lucide?.createIcons({ attrs: {} });
    panel.hidden = false;
    const pico = panel.querySelector('.tema-pico');
    const r = card.getBoundingClientRect();
    pico.style.left = `${r.left + r.width / 2 - temas.getBoundingClientRect().left - 10}px`;
    // Si se cerró otro tema de más arriba, la tarjeta no se mueve en la pantalla.
    window.scrollBy({ top: card.getBoundingClientRect().top - before, behavior: 'instant' });
    const btn = card.querySelector('[data-expand]');
    btn.setAttribute('aria-expanded', 'true');
    btn.querySelector('.expand-chevron')?.classList.add('rotate-180');
    openTopic = id;
  }
  temas.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-expand]');
    if (btn) {
      e.preventDefault();
      if (openTopic === btn.dataset.expand) closePanel();
      else openPanel(btn.dataset.expand);
      return;
    }
    if (e.target.closest('[data-close-panel]')) closePanel({ focus: true });
  });
  panel.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel({ focus: true });
  });
  // Al cambiar el ancho, las filas cambian: se vuelve a colocar.
  let lastWidth = innerWidth;
  const onResize = () => {
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    const id = openTopic;
    if (!id) return;
    closePanel();
    if (matchMedia('(min-width: 640px)').matches) openPanel(id);
  };
  addEventListener('resize', onResize);

  const params = new URLSearchParams(location.search);
  if (params.has('todas')) showAll = true;
  if (params.get('q')) {
    search.value = params.get('q');
    term = search.value.trim().toLowerCase();
  }
  apply();
  if (location.hash === '#catalogo') {
    requestAnimationFrame(() => root.querySelector('#catalogo').scrollIntoView({ block: 'start' }));
  }
  // «Buscar» de la barra de abajo: lleva al buscador y lo deja listo para escribir.
  if (location.hash === '#buscar') {
    requestAnimationFrame(() => {
      search.scrollIntoView({ block: 'center' });
      search.focus({ preventScroll: true });
    });
  }

  // Al salir a una simulación, una guía, un tema o un curso se guarda dónde estaba la
  // portada; al volver (Atrás, «Volver al catálogo» o el logo) se recupera la
  // posición y el foco vuelve al título de esa tarjeta.
  root.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-route]');
    const card = a?.closest('[data-sim-id], [data-place]');
    if (!card) return;
    saveCatalogPlace({ url: location.pathname + location.search, y: window.scrollY, place: card.dataset.simId ? `[data-sim-id="${card.dataset.simId}"]` : `[data-place="${card.dataset.place}"]` });
  });
  const place = takeCatalogPlace(location.pathname + location.search);
  if (place) {
    requestAnimationFrame(() => {
      window.scrollTo(0, place.y);
      if (place.place) root.querySelector(`${place.place} h3 a, a${place.place}`)?.focus({ preventScroll: true });
    });
  }

  return () => {
    stopDoors();
    removeEventListener('resize', onResize);
  };
}
