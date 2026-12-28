// Cabecera común de la portada, las páginas de familia, tema y curso, las guías y
// las páginas fijas: logo (lleva a la portada; la portada no lo lleva porque el
// nombre va en grande debajo), las tres familias, «Para el aula» (Novedades,
// Recursos, Insertar y Sobre el proyecto), «Escríbeme», «Compartir», un hueco para
// un botón propio de la página (la guía pone «Abrir la simulación») y el idioma.
//
// Ordenador (≥ 1280 px): todo a la vista y «Para el aula» como menú desplegable.
// Por debajo: «Escríbeme», «Compartir» e idioma como iconos y el botón de menú, que
// trae las familias y «Para el aula». En el móvil las familias están además en la
// barra fija de abajo (bottom-bar.js) en la portada y en las páginas de familia,
// tema y curso. El laboratorio tiene su propia barra de herramientas.
import { pagePath, homePath, familyPath } from '../paths.js';
import { getLang, L } from '../i18n.js';
import { langSwitchMarkup } from './lang-switch.js';
import { FAMILIES, FAMILY_IDS } from '../data/families.js';

const FAM_LINK =
  'inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg px-2.5 text-[0.95rem] font-bold text-[#334155] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f172a] xl:px-3';
const MENU_ITEM =
  'flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-[0.95rem] font-bold text-[#1e293b] hover:bg-[#f1f5f9] focus:bg-[#f1f5f9] focus:outline-none';
const ICON_BTN =
  'inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-2.5 text-[0.95rem] font-bold transition-colors';

// Enlaces de «Para el aula».
function classroomLinks(lang) {
  return [
    ['newspaper', pagePath('news', lang), L('Novedades', 'What’s new', 'Novetats', 'Berriak', 'Novidades', 'Novetats', 'Novidades'), 'news'],
    ['library', pagePath('recursos', lang), L('Recursos recomendados', 'Recommended resources', 'Recursos recomanats', 'Gomendatutako baliabideak', 'Recursos recomendados', 'Recursos recomanats', 'Recursos recomendados'), 'recursos'],
    ['code-xml', pagePath('insertar', lang), L('Insertar en tu aula virtual', 'Embed in your virtual classroom', 'Insereix-les a l’aula virtual', 'Txertatu ikasgela birtualean', 'Inserir na aula virtual', 'Inserix-les a l’aula virtual', 'Incorporar no ambiente virtual'), 'insertar'],
    ['info', pagePath('about', lang), L('Sobre el proyecto', 'About the project', 'Sobre el projecte', 'Proiektuari buruz', 'Sobre o proxecto', 'Sobre el projecte', 'Sobre o projeto'), 'about'],
  ];
}

const shareLabel = () => L('Compartir', 'Share', 'Comparteix', 'Partekatu', 'Compartir', 'Compartix', 'Compartilhar');
const copiedLabel = () => L('Enlace copiado', 'Link copied', 'Enllaç copiat', 'Esteka kopiatuta', 'Ligazón copiada', 'Enllaç copiat', 'Link copiado');

const famSquare = (f, size = 'h-2.5 w-2.5') => `<span aria-hidden="true" class="${size} shrink-0 rounded-[3px]" style="background:${FAMILIES[f].color}"></span>`;

// `brand: false` quita el logo (portada); `wide` usa el ancho de la portada.
export function siteHeaderMarkup({ current = null, extra = '', brand = true, wide = false } = {}) {
  const lang = getLang();
  const aula = classroomLinks(lang);
  const aulaLabel = L('Para el aula', 'For the classroom', 'Per a l’aula', 'Ikasgelarako', 'Para a aula', 'Per a l’aula', 'Para a sala de aula');
  const fams = FAMILY_IDS.map((f) => {
    const page = FAMILIES[f].page;
    const on = current === page;
    return `<a href="${familyPath(page, lang)}" data-route${on ? ' aria-current="page"' : ''} class="${FAM_LINK}${on ? ' bg-[#f1f5f9] text-[#0f172a]' : ''}">${famSquare(f)}${FAMILIES[f].name()}</a>`;
  }).join('');
  const aulaItems = (cls = '') =>
    aula
      .map(([icon, href, text, key]) => `<li><a href="${href}" data-route${current === key ? ' aria-current="page"' : ''} class="${MENU_ITEM} ${cls}"><i data-lucide="${icon}" class="h-5 w-5 shrink-0 text-[#64748b]"></i>${text}</a></li>`)
      .join('');
  // Con el logo no caben los rótulos de «Escríbeme» y «Compartir»: quedan como iconos.
  const labelCls = brand ? 'sr-only' : 'max-xl:sr-only';
  const aulaOn = aula.some(([, , , key]) => key === current);
  return `
    <header data-print-hide data-site-header class="sticky top-0 z-30 border-b border-[#e2e8f0] bg-white/95 backdrop-blur">
      <div class="mx-auto flex min-h-[3.75rem] ${wide ? 'max-w-[1240px] px-[14px] min-[861px]:px-6' : 'max-w-6xl px-3 sm:px-4'} items-center gap-1 sm:gap-1.5">
        ${brand ? `<a href="${homePath(lang)}" data-route class="mr-2 flex min-h-11 shrink-0 items-center gap-2 rounded-md text-[#0f172a]">
          <img src="/logo.svg" alt="SimulaCiencia" width="32" height="32" class="h-8 w-8" />
          <span aria-hidden="true" translate="no" class="${extra ? 'max-[700px]:hidden' : 'max-[370px]:hidden'} font-display text-xl font-bold tracking-tight">Simula<span class="text-[#0369a1]">Ciencia</span></span>
        </a>` : ''}
        <nav aria-label="${L('Principal', 'Main', 'Principal', 'Nagusia', 'Principal', 'Principal', 'Principal')}" class="mr-auto flex items-center gap-1${brand ? '' : ' xl:-ml-2.5'}">
          <div class="hidden items-center gap-0.5 xl:flex">${fams}</div>
          <div class="relative hidden xl:block" data-menu>
            <button type="button" aria-expanded="false" aria-controls="menu-aula" class="${FAM_LINK}${aulaOn ? ' bg-[#f1f5f9] text-[#0f172a]' : ''}">
              ${aulaLabel}<i data-lucide="chevron-down" class="menu-chevron h-4 w-4 text-[#64748b] transition-transform"></i>
            </button>
            <ul id="menu-aula" hidden class="absolute right-0 top-full z-50 mt-1 w-72 rounded-xl border border-[#e2e8f0] bg-white p-1.5 shadow-lg">${aulaItems()}</ul>
          </div>
        </nav>
        <button type="button" data-contact="general" class="${ICON_BTN} text-[#0369a1] hover:border-[#0369a1] hover:bg-[#f0f9ff] ${extra ? 'max-[900px]:hidden' : 'max-[420px]:hidden'}">
          <i data-lucide="mail" class="h-4 w-4"></i><span class="${labelCls}">${L('Escríbeme', 'Write to me', 'Escriu-me', 'Idatzi iezadazu', 'Escríbeme', 'Escriu-me', 'Escreva para mim')}</span>
        </button>
        <button type="button" data-share-page class="${ICON_BTN} text-[#334155] hover:border-[#0369a1] hover:text-[#0369a1]${extra ? ' max-md:hidden' : ''}">
          <i data-lucide="share-2" class="h-4 w-4"></i><span data-share-text class="${labelCls}">${shareLabel()}</span>
        </button>
        ${extra}
        ${langSwitchMarkup({ compact: true })}
        <div class="relative xl:hidden" data-menu>
          <button type="button" aria-expanded="false" aria-controls="menu-movil" class="${ICON_BTN} text-[#334155] hover:border-[#0369a1]">
            <i data-lucide="menu" class="h-5 w-5"></i><span class="sr-only">${L('Menú', 'Menu', 'Menú', 'Menua', 'Menú', 'Menú', 'Menu')}</span>
          </button>
          <div id="menu-movil" hidden class="absolute right-0 top-full z-50 mt-1 w-[min(20rem,calc(100vw-1.5rem))] rounded-xl border border-[#e2e8f0] bg-white p-1.5 shadow-lg">
            <ul>${FAMILY_IDS.map((f) => {
              const page = FAMILIES[f].page;
              return `<li><a href="${familyPath(page, lang)}" data-route${current === page ? ' aria-current="page"' : ''} class="${MENU_ITEM}">${famSquare(f, 'h-3 w-3')}${FAMILIES[f].name()}</a></li>`;
            }).join('')}</ul>
            <p class="mt-1 border-t border-[#e2e8f0] px-3 pb-1 pt-2.5 text-xs font-bold uppercase tracking-wide text-[#64748b]">${aulaLabel}</p>
            <ul>${aulaItems()}<li class="${extra ? 'min-[900px]:hidden' : 'min-[420px]:hidden'}"><button type="button" data-contact="general" class="${MENU_ITEM} w-full"><i data-lucide="mail" class="h-5 w-5 shrink-0 text-[#64748b]"></i>${L('Escríbeme', 'Write to me', 'Escriu-me', 'Idatzi iezadazu', 'Escríbeme', 'Escriu-me', 'Escreva para mim')}</button></li></ul>
          </div>
        </div>
      </div>
    </header>`;
}

// Menús de la cabecera («Para el aula» y el de móvil): un único conjunto de escuchas
// en el documento, como el selector de idioma.
function setOpen(root, open) {
  const button = root.querySelector('button[aria-controls]');
  button.setAttribute('aria-expanded', String(open));
  root.querySelector(`#${button.getAttribute('aria-controls')}`).hidden = !open;
  root.querySelector('.menu-chevron')?.classList.toggle('rotate-180', open);
}
const closeAll = (except) => document.querySelectorAll('[data-menu]').forEach((r) => r !== except && setOpen(r, false));

if (typeof document !== 'undefined') {
  // «Compartir»: en el móvil abre el menú del dispositivo; en el ordenador copia el
  // enlace de la página y lo dice en el propio botón.
  document.addEventListener('click', async (e) => {
    const button = e.target.closest('[data-share-page]');
    if (!button) return;
    const url = document.querySelector('link[rel="canonical"]')?.href || location.href.split('#')[0];
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) return await navigator.share({ title: document.title, url });
      await navigator.clipboard.writeText(url);
      const text = button.querySelector('[data-share-text]');
      const cls = text.className;
      text.textContent = copiedLabel();
      text.className = '';
      setTimeout(() => {
        text.textContent = shareLabel();
        text.className = cls;
      }, 1800);
    } catch {}
  });
  document.addEventListener('click', (e) => {
    const root = e.target.closest('[data-menu]');
    closeAll(root);
    if (!root) return;
    const button = e.target.closest('button[aria-controls]');
    if (button && root.contains(button)) setOpen(root, button.getAttribute('aria-expanded') !== 'true');
    else if (e.target.closest('a, [data-contact]')) setOpen(root, false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const root = e.target.closest?.('[data-menu]');
    if (root) {
      setOpen(root, false);
      root.querySelector('button[aria-controls]').focus();
    }
  });
  document.addEventListener('focusout', (e) => {
    const root = e.target.closest?.('[data-menu]');
    if (root && e.relatedTarget && !root.contains(e.relatedTarget)) setOpen(root, false);
  });
}
