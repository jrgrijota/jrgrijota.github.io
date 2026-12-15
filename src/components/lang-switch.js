// Selector de idioma: un desplegable (patrón «disclosure» de WAI-ARIA para
// navegación). El botón muestra el idioma actual; la lista enlaza a la misma
// página en cada idioma, o a su portada si la página no existe en él (el aviso
// legal, y las guías en catalán, euskera y gallego). Cada idioma lleva su bandera,
// pero siempre junto a su nombre escrito en ese idioma: la bandera sola no
// identifica un idioma.
//
// Teclado: Intro/Espacio abre y cierra, ↓/↑ recorren la lista, Inicio/Fin van al
// primero/último y Esc cierra y devuelve el foco al botón. Se cierra también al
// pulsar fuera o al salir con Tab.
import { getRoute } from '../router.js';
import { getLang, htmlLang } from '../i18n.js';
import { LANGS, translatedPath, homePath } from '../paths.js';

const NAMES = { es: 'Español', en: 'English', ca: 'Català', va: 'Valencià', pt: 'Português (Brasil)', eu: 'Euskara', gl: 'Galego' };
const LABEL = { es: 'Idioma', en: 'Language', ca: 'Idioma', va: 'Idioma', pt: 'Idioma', eu: 'Hizkuntza', gl: 'Idioma' };

let uid = 0;

// Banderas en SVG (los emojis de bandera no se ven en Windows y no existen para
// Cataluña, Euskadi ni Galicia).
export function flag(lang) {
  const id = `uj${++uid}`;
  const svg = {
    es: `<rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/>`,
    // Inglés: mitad Estados Unidos (arriba a la izquierda) y mitad Reino Unido,
    // cortadas en diagonal.
    en: `<clipPath id="${id}"><path d="M30 15h30v15zv15H0zH0V0zV0h30z"/></clipPath><clipPath id="${id}u"><path d="M0 0H60L0 30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0 0l60 30m0-30L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0l60 30m0-30L0 30" clip-path="url(#${id})" stroke="#C8102E" stroke-width="4"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#C8102E" stroke-width="6"/><g clip-path="url(#${id}u)"><rect width="60" height="30" fill="#fff"/><g fill="#B22234"><rect y="0.00" width="60" height="2.31"/><rect y="4.62" width="60" height="2.31"/><rect y="9.23" width="60" height="2.31"/><rect y="13.85" width="60" height="2.31"/><rect y="18.46" width="60" height="2.31"/><rect y="23.08" width="60" height="2.31"/><rect y="27.69" width="60" height="2.31"/></g><rect width="24" height="16.15" fill="#3C3B6E"/><g fill="#fff"><circle cx="2.4" cy="2.02" r=".9"/><circle cx="7.2" cy="2.02" r=".9"/><circle cx="12.0" cy="2.02" r=".9"/><circle cx="16.8" cy="2.02" r=".9"/><circle cx="21.6" cy="2.02" r=".9"/><circle cx="2.4" cy="6.06" r=".9"/><circle cx="7.2" cy="6.06" r=".9"/><circle cx="12.0" cy="6.06" r=".9"/><circle cx="16.8" cy="6.06" r=".9"/><circle cx="21.6" cy="6.06" r=".9"/><circle cx="2.4" cy="10.10" r=".9"/><circle cx="7.2" cy="10.10" r=".9"/><circle cx="12.0" cy="10.10" r=".9"/><circle cx="16.8" cy="10.10" r=".9"/><circle cx="21.6" cy="10.10" r=".9"/><circle cx="2.4" cy="14.13" r=".9"/><circle cx="7.2" cy="14.13" r=".9"/><circle cx="12.0" cy="14.13" r=".9"/><circle cx="16.8" cy="14.13" r=".9"/><circle cx="21.6" cy="14.13" r=".9"/></g></g>`,
    ca: `<rect width="9" height="9" fill="#FCDD09"/><path d="M0 1.5h9m0 2H0m0 2h9m0 2H0" stroke="#DA121A"/>`,
    va: `<rect width="12" height="9" fill="#FCDD09"/><path d="M3 1.5h9m0 2H3m0 2h9m0 2H3" stroke="#DA121A"/><rect width="3" height="9" fill="#0B5EA8"/>`,
    pt: `<rect width="20" height="14" fill="#009C3B"/><path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#FFDF00"/><circle cx="10" cy="7" r="3.5" fill="#002776"/><path d="M6.6 6.3Q10 5.4 13.4 7.7" stroke="#fff" stroke-width=".7" fill="none"/>`,
    eu: `<rect width="50" height="28" fill="#D52B1E"/><path d="M0 0l50 28M50 0L0 28" stroke="#009B48" stroke-width="4.3"/><path d="M25 0v28M0 14h50" stroke="#fff" stroke-width="4.3"/>`,
    gl: `<rect width="3" height="2" fill="#fff"/><path d="M0 0L3 2" stroke="#0099CC" stroke-width=".55"/>`,
  }[lang];
  const box = { es: '0 0 3 2', en: '0 0 60 30', ca: '0 0 9 9', va: '0 0 12 9', pt: '0 0 20 14', eu: '0 0 50 28', gl: '0 0 3 2' }[lang];
  return `<svg viewBox="${box}" preserveAspectRatio="none" aria-hidden="true" focusable="false" class="h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-black/10">${svg}</svg>`;
}

const BUTTON =
  'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-white px-2.5 py-1.5 text-[0.95rem] font-bold max-sm:gap-1.5 max-sm:px-2 text-[#1e293b] transition-colors hover:border-[#0369a1] hover:text-[#0369a1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369a1]';
const ITEM =
  'flex min-h-11 items-center gap-2.5 rounded px-3 py-2 text-sm text-[#1e293b] hover:bg-[#f1f5f9] focus:bg-[#f1f5f9] focus:outline-none';

// compact: en el móvil el botón muestra la bandera y el código (ES, EN…) en vez
// del nombre, para que quepa en la cabecera del laboratorio.
// up: la lista se abre hacia arriba (en el pie de página).
export function langSwitchMarkup({ compact = false, up = false } = {}) {
  const lang = getLang();
  const route = getRoute();
  const menuId = `lang-menu-${++uid}`;
  const items = LANGS.map((l) => {
    const current = l === lang;
    const href = translatedPath(route, l) || homePath(l);
    return `
        <li>
          <a href="${href}" data-route hreflang="${htmlLang(l)}" lang="${htmlLang(l)}" ${current ? 'aria-current="true"' : ''} class="${ITEM}${current ? ' font-semibold' : ''}">
            ${flag(l)}
            <span class="flex-1">${NAMES[l]}</span>
            ${current ? '<svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4 text-[#0369a1]" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>' : ''}
          </a>
        </li>`;
  }).join('');
  const name = compact
    ? `<span class="sm:hidden">${lang.toUpperCase()}</span><span class="hidden sm:inline">${NAMES[lang]}</span>`
    : `<span>${NAMES[lang]}</span>`;
  return `
    <div class="lang-switch relative" data-lang-switch>
      <button type="button" aria-expanded="false" aria-controls="${menuId}" class="${BUTTON}">
        ${flag(lang)}
        <span class="sr-only">${LABEL[lang]}: </span>${name}
        <svg viewBox="0 0 24 24" aria-hidden="true" class="lang-chevron ${compact ? "max-sm:hidden " : ""}h-4 w-4 text-[#64748b] transition-transform" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <ul id="${menuId}" hidden class="absolute ${up ? 'bottom-full mb-1 left-1/2 -translate-x-1/2' : 'right-0 mt-1'} z-50 min-w-44 text-left rounded-md border border-[#e2e8f0] bg-white p-1 shadow-lg">
        ${items}
      </ul>
    </div>`;
}

// Comportamiento: un único conjunto de escuchas en el documento, que sirve para
// todos los selectores que pinten las vistas.
function setOpen(root, open) {
  root.querySelector('button').setAttribute('aria-expanded', String(open));
  root.querySelector('ul').hidden = !open;
  root.querySelector('.lang-chevron')?.classList.toggle('rotate-180', open);
}

function closeAll(except) {
  document.querySelectorAll('[data-lang-switch]').forEach((r) => r !== except && setOpen(r, false));
}

if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const root = e.target.closest('[data-lang-switch]');
    closeAll(root);
    if (!root) return;
    if (e.target.closest('button')) {
      setOpen(root, root.querySelector('ul').hidden);
    } else if (e.target.closest('a')) {
      setOpen(root, false);
    }
  });

  document.addEventListener('keydown', (e) => {
    const root = e.target.closest?.('[data-lang-switch]');
    if (!root) return;
    const button = root.querySelector('button');
    const links = [...root.querySelectorAll('a')];
    const open = !root.querySelector('ul').hidden;
    const i = links.indexOf(document.activeElement);
    const focus = (n) => links[(n + links.length) % links.length].focus();
    if (e.key === 'Escape' && open) {
      setOpen(root, false);
      button.focus();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) setOpen(root, true);
      const current = links.findIndex((a) => a.hasAttribute('aria-current'));
      if (i === -1) focus(e.key === 'ArrowDown' ? Math.max(current, 0) : links.length - 1);
      else focus(i + (e.key === 'ArrowDown' ? 1 : -1));
    } else if ((e.key === 'Home' || e.key === 'End') && open && i !== -1) {
      e.preventDefault();
      focus(e.key === 'Home' ? 0 : links.length - 1);
    }
  });

  // Salir con Tab (o con el ratón a otro control) cierra la lista.
  document.addEventListener('focusout', (e) => {
    const root = e.target.closest?.('[data-lang-switch]');
    if (root && !root.contains(e.relatedTarget)) setOpen(root, false);
  });
}
