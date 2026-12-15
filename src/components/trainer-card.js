// Tarjeta de un entrenador de formulación, hermana de la de las simulaciones
// (card.js): miniatura, familia, cursos, título, descripción y el botón, que abre la
// página del entrenador en la web. Va en el buscador de la portada y en las
// páginas de tema y curso.
import { courseLabel } from '../data/simulations.js';
import { getLang, L } from '../i18n.js';
import { FAMILIES } from '../data/families.js';
import { thumbMarkup } from './thumbs.js';
import { trainerPath } from '../paths.js';

export function trainerCardMarkup(t, { showKind = true } = {}) {
  const lang = getLang();
  const courses = t.courses.map((c) => courseLabel(c, lang));
  const haystack = `${t.title} ${t.description} formulación entrenador química nomenclatura ${FAMILIES.for.name()} ${courses.join(' ')}`.toLowerCase();
  return `
  <article class="sim-card flex flex-col overflow-hidden rounded-xl border border-[#bae0f5] border-t-4 border-t-[#0b4f8a] bg-white shadow-sm" data-sim-id="${t.id}" data-kind="formulacion" data-search="${haystack}">
    <div class="aspect-[2/1] overflow-hidden border-b border-[#e2e8f0] bg-[#0c4a6e] sm:aspect-[16/9]">${thumbMarkup(t.id)}</div>
    <div class="flex flex-1 flex-col p-4 sm:p-5">
      ${showKind ? `<p class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#0369a1]"><i data-lucide="puzzle" class="h-4 w-4"></i>${FAMILIES.for.name()}</p>` : ''}
      <h3 class="mt-2 text-lg font-bold text-pretty text-[#0f172a] sm:text-xl">
        <a href="${trainerPath(t.id, lang)}" data-route class="rounded-sm underline-offset-4 hover:text-[#0b4f8a] hover:underline">${t.title}</a>
      </h3>
      <p class="mt-1 text-sm font-bold text-[#475569]"><span class="sr-only">${L('Cursos:', 'Years:', 'Cursos:', 'Mailak:', 'Cursos:', 'Cursos:', 'Séries:')} </span>${courses.join(' · ')}</p>
      <p class="mt-2 line-clamp-3 break-words text-[0.95rem] leading-relaxed text-[#475569] sm:line-clamp-none">${t.description}</p>
      <div class="mt-auto pt-4">
        <a href="${trainerPath(t.id, lang)}" data-route class="font-fredoka inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#0b4f8a] px-3 py-2 text-[0.95rem] font-semibold text-white shadow-[0_3px_0_#08365f] transition-colors hover:bg-[#0d5fa5]">
          <i data-lucide="puzzle" class="h-4 w-4"></i>${L('Empezar a practicar', 'Start practising', 'Comença a practicar', 'Hasi praktikatzen', 'Comezar a practicar', 'Comença a practicar', 'Começar a praticar')}
        </a>
      </div>
    </div>
  </article>`;
}
