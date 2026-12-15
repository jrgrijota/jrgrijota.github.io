// Barra fija abajo en el móvil y la tableta estrecha: las tres familias y Buscar.
// Sale en la portada y en las páginas de familia, tema y curso; nunca dentro de una
// simulación, una práctica o una guía (ahí la pantalla va justa y los mandos están
// abajo). bottomBarMarkup() incluye el hueco del final para que no tape el pie.
import { familyPath, homePath } from '../paths.js';
import { getLang, L } from '../i18n.js';
import { FAMILIES, FAMILY_IDS } from '../data/families.js';

export function bottomBarMarkup({ current = null } = {}) {
  const lang = getLang();
  const item = (href, icon, text, color, on) => `
        <li class="flex-1"><a href="${href}" data-route${on ? ' aria-current="page"' : ''} class="flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[0.8rem] font-bold leading-tight ${on ? '' : 'text-[#475569]'}" style="${on ? `color:${color}` : ''}">
          <span class="flex h-7 w-11 items-center justify-center rounded-full" style="${on ? `background:${color}1a` : ''}"><i data-lucide="${icon}" class="h-5 w-5" style="color:${color}"></i></span>${text}
        </a></li>`;
  return `
    <div aria-hidden="true" class="h-16 md:hidden"></div>
    <nav data-print-hide aria-label="${L('Familias y buscador', 'Families and search', 'Famílies i cercador', 'Familiak eta bilatzailea', 'Familias e buscador', 'Famílies i cercador', 'Famílias e busca')}" class="fixed inset-x-0 bottom-0 z-30 border-t border-[#e2e8f0] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_18px_-12px_rgba(15,23,42,.35)] backdrop-blur md:hidden">
      <ul class="mx-auto flex max-w-xl">
        ${FAMILY_IDS.map((f) => item(familyPath(FAMILIES[f].page, lang), FAMILIES[f].icon, (FAMILIES[f].short || FAMILIES[f].name)(), FAMILIES[f].color, current === FAMILIES[f].page)).join('')}
        ${item(`${homePath(lang)}#buscar`, 'search', L('Buscar', 'Search', 'Cerca', 'Bilatu', 'Buscar', 'Cerca', 'Buscar'), '#334155', false)}
      </ul>
    </nav>`;
}
