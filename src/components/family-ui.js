// Piezas comunes de las tres familias: chips de recuento con su color, enlace de
// cualquier recurso y fila compacta con miniatura (despliegue de un tema en la
// portada y «Sigue explorando»).
import { simPath } from '../paths.js';
import { simTitle, courseLabel } from '../data/simulations.js';
import { FAMILIES, FAMILY_IDS, familyOf, familyCount } from '../data/families.js';
import { thumbMarkup } from './thumbs.js';

// Recurso => dirección. Los entrenadores se abren en la suya (fuera de la web).
export const resourceHref = (r, lang) => (r.url && familyOf(r) === 'for' ? r.url : simPath(r.id, lang));
export const resourceTitle = (r, lang) => (familyOf(r) === 'for' ? r.title : simTitle(r, lang));
export const isExternal = (r) => familyOf(r) === 'for';

// «Cursos 2.º ESO – 4.º ESO» de un recurso.
export function courseSpan(r, lang) {
  const cs = r.courses;
  if (!cs.length) return '';
  const a = courseLabel(cs[0], lang);
  return cs.length > 1 ? `${a} – ${courseLabel(cs[cs.length - 1], lang)}` : a;
}

// Chips «3 simulaciones», «1 práctica»… de un grupo { sim, lab, for }. `short`: solo el número.
export function familyChips(groups, { short = false, cls = '' } = {}) {
  return FAMILY_IDS.filter((f) => groups[f].length)
    .map((f) => {
      const F = FAMILIES[f];
      const n = groups[f].length;
      return `<span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.95rem] font-bold ${cls}" style="background:${F.soft};color:${F.color}"><span aria-hidden="true" class="h-2 w-2 rounded-[2px]" style="background:${F.color}"></span>${short ? `${n}<span class="sr-only"> ${n === 1 ? F.one() : F.many()}</span>` : familyCount(f, n)}</span>`;
    })
    .join('');
}

// Fila compacta: miniatura, título y cursos.
export function resourceRow(r, lang, { compact = false } = {}) {
  const ext = isExternal(r);
  return `<a href="${resourceHref(r, lang)}"${ext ? '' : ' data-route'} class="group flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-white p-2 pr-3 transition-colors hover:border-[#94a3b8]">
      <span class="${familyOf(r) === 'for' ? 'bg-[#211d5c] ' : ''}block aspect-[16/9] ${compact ? 'w-[4.5rem]' : 'w-24'} shrink-0 overflow-hidden rounded-lg border border-[#e2e8f0]">${thumbMarkup(r.id)}</span>
      <span class="min-w-0">
        <span class="block font-bold leading-snug text-[#0f172a] underline-offset-4 group-hover:underline">${resourceTitle(r, lang)}</span>
        <span class="mt-0.5 block text-[0.95rem] text-[#64748b]${compact ? ' whitespace-nowrap' : ''}">${courseSpan(r, lang)}</span>
      </span>
    </a>`;
}
