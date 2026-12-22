// Página por curso (/cursos/3-eso/) o por tema (/temas/el-atomo/): título, entradilla,
// las tarjetas de sus simulaciones y prácticas, y enlaces a los demás cursos y temas.
// Responde a búsquedas como «simulaciones de física y química 3.º ESO».
import { COURSES, TOPICS, courseLabel, isPractical } from '../data/simulations.js';
import { collectionInfo } from '../data/collections.js';
import { coursePath, topicPath, homePath } from '../paths.js';
import { cardMarkup } from '../components/card.js';
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';
import { getLang, L } from '../i18n.js';
import { bottomBarMarkup } from '../components/bottom-bar.js';
import { trainerCardMarkup } from '../components/trainer-card.js';
import { labCard } from './family.js';
import { FAMILIES, FAMILY_IDS, byFamily, topicResources, courseResources } from '../data/families.js';

const CHIP =
  'inline-flex min-h-9 items-center rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1.5 text-sm font-bold text-[#334155] transition-colors hover:border-[#0369a1] hover:text-[#0369a1]';
const CHIP_ON = 'inline-flex min-h-9 items-center rounded-full border border-[#0369a1] bg-[#0369a1] px-3.5 py-1.5 text-sm font-bold text-white';

// Fila de enlaces a todos los cursos o temas, con el actual marcado.
function chips(items, current) {
  return items
    .map(({ id, href, label }) =>
      id === current
        ? `<li><span aria-current="page" class="${CHIP_ON}">${label}</span></li>`
        : `<li><a href="${href}" data-route class="${CHIP}">${label}</a></li>`,
    )
    .join('');
}

export function collectionNav(lang, { courseId = null, topicId = null } = {}) {
  const courses = COURSES.map((c) => ({ id: c.id, href: coursePath(c.id, lang), label: courseLabel(c.id, lang) })).filter((c) => c.href);
  const topics = TOPICS.map((t) => ({ id: t.id, href: topicPath(t.id, lang), label: t.label[lang] ?? t.label.es })).filter((t) => t.href);
  const H = 'text-sm font-bold uppercase tracking-wide text-[#475569]';
  return `
    <nav aria-label="${L('Por curso y por tema', 'By year group and topic', 'Per curs i per tema', 'Mailaka eta gaika', 'Por curso e por tema', 'Per curs i per tema', 'Por série e por tema')}" class="grid gap-6 md:grid-cols-2">
      <div>
        <h2 class="${H}">${L('Por curso', 'By year group', 'Per curs', 'Mailaka', 'Por curso', 'Per curs', 'Por série')}</h2>
        <ul class="mt-3 flex flex-wrap gap-2">${chips(courses, courseId)}</ul>
      </div>
      <div>
        <h2 class="${H}">${L('Por tema', 'By topic', 'Per tema', 'Gaika', 'Por tema', 'Per tema', 'Por tema')}</h2>
        <ul class="mt-3 flex flex-wrap gap-2">${chips(topics, topicId)}</ul>
      </div>
    </nav>`;
}

// Recursos de la página en un bloque por familia, cada uno con su ambientación, y
// botones para saltar de uno a otro cuando hay más de una familia.
// «Y un entrenador de formulación…» bajo la entrada de un tema o de un curso.
function trainersLine(list) {
  const n = list.length, one = n === 1;
  const tabla = list.some((t) => t.id === 'ent-tabla'), form = list.filter((t) => t.id !== 'ent-tabla').length;
  // «…para aprender la tabla periódica» (y «otro / dos más para practicar la formulación»)
  if (tabla)
    return form
      ? L(
          `Y ${n} entrenadores: uno para aprender la tabla periódica y ${form === 1 ? 'otro' : `${form} más`} para practicar la formulación química hasta dominarla.`,
          `And ${n} trainers: one to learn the periodic table and ${form === 1 ? 'another' : `${form} more`} to practise chemical nomenclature until you master it.`,
          `I ${n} entrenadors: un per aprendre la taula periòdica i ${form === 1 ? 'un altre' : `${form} més`} per practicar la formulació química fins a dominar-la.`,
          `Eta ${n} entrenatzaile: bat taula periodikoa ikasteko eta ${form === 1 ? 'beste bat' : `beste ${form}`} formulazio kimikoa menderatu arte praktikatzeko.`,
          `E ${n} adestradores: un para aprender a táboa periódica e ${form === 1 ? 'outro' : `${form} máis`} para practicar a formulación química ata dominala.`,
          `I ${n} entrenadors: un per a aprendre la taula periòdica i ${form === 1 ? 'un altre' : `${form} més`} per a practicar la formulació química fins a dominar-la.`,
          `E ${n} treinadores: um para aprender a tabela periódica e ${form === 1 ? 'outro' : `mais ${form}`} para praticar a nomenclatura química até dominá-la.`,
        )
      : L(
          'Y un entrenador para aprender la tabla periódica hasta dominarla.',
          'And a trainer to learn the periodic table until you master it.',
          'I un entrenador per aprendre la taula periòdica fins a dominar-la.',
          'Eta entrenatzaile bat, taula periodikoa menderatu arte ikasteko.',
          'E un adestrador para aprender a táboa periódica ata dominala.',
          'I un entrenador per a aprendre la taula periòdica fins a dominar-la.',
          'E um treinador para aprender a tabela periódica até dominá-la.',
        );
  return L(
    `Y ${one ? 'un entrenador' : `${n} entrenadores`} de formulación para practicar la nomenclatura química hasta dominarla.`,
    `And ${one ? 'a formulation trainer' : `${n} formulation trainers`} to practise chemical nomenclature until you master it.`,
    `I ${one ? 'un entrenador' : `${n} entrenadors`} de formulació per practicar la nomenclatura química fins a dominar-la.`,
    `Eta ${one ? 'formulazio-entrenatzaile bat' : `${n} formulazio-entrenatzaile`}, nomenklatura kimikoa menderatu arte praktikatzeko.`,
    `E ${one ? 'un adestrador' : `${n} adestradores`} de formulación para practicar a nomenclatura química ata dominala.`,
    `I ${one ? 'un entrenador' : `${n} entrenadors`} de formulació per a practicar la nomenclatura química fins a dominar-la.`,
    `E ${one ? 'um treinador' : `${n} treinadores`} para praticar a nomenclatura química até dominá-la.`,
  );
}

function familyBlocks(groups, lang) {
  const fams = FAMILY_IDS.filter((f) => groups[f].length);
  const JUMP = 'inline-flex min-h-11 items-center gap-2 rounded-full border bg-white px-4 text-[0.95rem] font-bold transition-colors';
  const jump =
    fams.length > 1
      ? `
      <nav aria-label="${L('Saltar a', 'Jump to', 'Salta a', 'Joan hona', 'Saltar a', 'Salta a', 'Ir para')}" data-print-hide class="sticky top-[3.75rem] z-10 border-b border-[#e2e8f0] bg-[#f8fafc]/95 backdrop-blur">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2.5">
          ${fams.map((f) => `<a href="#familia-${f}" class="${JUMP}" style="border-color:${FAMILIES[f].color}40;color:${FAMILIES[f].color}"><i data-lucide="${FAMILIES[f].icon}" class="h-4 w-4"></i>${FAMILIES[f].name()}<span class="rounded-full px-2 text-[0.9rem]" style="background:${FAMILIES[f].soft}">${groups[f].length}</span></a>`).join('')}
        </div>
      </nav>`
      : '';
  const title = (f, extra = '') =>
    `<h2 id="t-${f}" class="flex flex-wrap items-baseline gap-x-2 text-2xl font-bold sm:text-[1.75rem] ${extra}"><i data-lucide="${FAMILIES[f].icon}" class="h-6 w-6 self-center" style="color:${f === 'for' ? '#ffc23d' : FAMILIES[f].color}"></i>${FAMILIES[f].name()}<span class="text-lg font-bold opacity-70">${groups[f].length}</span></h2>`;
  const blocks = {
    sim: () => `
      <section id="familia-sim" class="mx-auto max-w-6xl scroll-mt-32 px-4 pb-12 pt-8" aria-labelledby="t-sim">
        ${fams.length > 1 ? title('sim', 'text-[#0f172a]') : `<h2 id="t-sim" class="sr-only">${FAMILIES.sim.name()}</h2>`}
        <div class="${fams.length > 1 ? 'mt-5 ' : ''}grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">${groups.sim.map((s) => cardMarkup(s)).join('')}</div>
      </section>`,
    lab: () => `
      <section id="familia-lab" class="lab-band scroll-mt-28" aria-labelledby="t-lab">
        <div class="mx-auto max-w-6xl px-4 pb-10 pt-10">
          <p class="flex items-center gap-2 text-[0.95rem] font-extrabold uppercase tracking-[0.1em] text-[#0369a1]">${L('Laboratorio virtual', 'Virtual lab', 'Laboratori virtual', 'Laborategi birtuala', 'Laboratorio virtual', 'Laboratori virtual', 'Laboratório virtual')}</p>
          ${title('lab', 'mt-1 text-[#0f172a]')}
          <div class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">${groups.lab.map((p) => labCard(p, lang)).join('')}</div>
        </div>
        <div aria-hidden="true" class="lab-bench"></div>
      </section>`,
    for: () => `
      <section id="familia-for" class="for-band scroll-mt-28 text-white" aria-labelledby="t-for">
        <div class="mx-auto max-w-6xl px-4 pb-12 pt-10">
          <p class="font-fredoka text-[1.05rem] font-medium text-[#ffc23d]">${L('Entrenadores de formulación', 'Formulation trainers', 'Entrenadors de formulació', 'Formulazio-entrenatzaileak', 'Adestradores de formulación', 'Entrenadors de formulació', 'Treinadores de nomenclatura')}</p>
          ${title('for', 'font-fredoka mt-1 font-semibold tracking-normal')}
          <div class="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">${groups.for.map((t) => trainerCardMarkup(t, { showKind: false })).join('')}</div>
        </div>
      </section>`,
  };
  return jump + fams.map((f) => blocks[f]()).join('');
}

export function renderCollection(root, { courseId = null, topicId = null }) {
  const lang = getLang();
  const info = collectionInfo({ courseId, topicId }, lang);
  const groups = byFamily(courseId ? courseResources(courseId, lang) : topicResources(topicId, lang));

  root.innerHTML = `
  <div class="min-h-screen">
    ${siteHeaderMarkup()}

    <main>
      <section class="paper border-b border-[#e2e8f0]">
        <div class="mx-auto max-w-6xl px-4 py-8 md:py-12">
          <nav aria-label="${L('Estás en', 'You are here', 'Ets a', 'Hemen zaude', 'Estás en', 'Ets a', 'Você está em')}" class="text-sm text-[#475569]">
            <ol class="flex flex-wrap items-center gap-1.5">
              <li><a href="${homePath(lang)}" data-route class="font-bold text-[#0369a1] underline-offset-4 hover:underline">${L('Inicio', 'Home', 'Inici', 'Hasiera', 'Inicio', 'Inici', 'Início')}</a></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">${info.label}</li>
            </ol>
          </nav>
          <h1 class="mt-3 text-3xl font-extrabold leading-[1.1] text-balance text-[#0f172a] sm:text-4xl md:text-5xl lg:text-wrap">${info.h1}</h1>
          ${info.text ? `<p class="mt-5 text-lg leading-relaxed text-[#334155] lg:text-xl">${info.text}</p>` : ''}
          <p class="${info.text ? 'mt-3 leading-relaxed text-[#475569] lg:text-lg' : 'mt-5 text-lg leading-relaxed text-[#334155] lg:text-xl'}">${info.intro}</p>
          ${groups.for.length ? `<p class="mt-3 leading-relaxed text-[#475569] lg:text-lg">${trainersLine(groups.for)}</p>` : ''}
          ${info.note ? `<p class="mt-3 text-sm text-[#64748b]">${info.note}</p>` : ''}
        </div>
      </section>

      ${familyBlocks(groups, lang)}

      <section data-print-hide class="border-t border-[#e2e8f0] bg-white">
        <div class="mx-auto max-w-6xl px-4 py-10">
          ${collectionNav(lang, { courseId, topicId })}
        </div>
      </section>
    </main>
    ${footerMarkup()}
    ${bottomBarMarkup()}
  </div>`;

  return null;
}
