// Página de un entrenador de formulación dentro de la web, hermana de la de las
// simulaciones (lab.js): barra de la web arriba, el entrenador a toda la pantalla y,
// debajo, qué es y por dónde seguir. Los parámetros de la dirección (?modo=hoja&codigo=…)
// pasan al entrenador, para abrirlo ya preparado.
import { familyPath, topicPath } from '../paths.js';
import { trackEvent } from '../analytics.js';
import { footerMarkup } from '../components/footer.js';
import { langSwitchMarkup } from '../components/lang-switch.js';
import { courseLabel } from '../data/simulations.js';
import { FAMILIES, topicsOf } from '../data/families.js';
import { getLang, L } from '../i18n.js';
import { contactCardMarkup } from '../components/contact.js';
import { relatedMarkup } from './lab.js';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ESC[c]);
const LINK = 'font-medium text-[#0369a1] underline hover:text-[#075985]';
const BTN = 'inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#e2e8f0] bg-white px-3 py-1.5 text-sm font-medium text-[#1e293b] transition-colors hover:border-[#0369a1] hover:text-[#0369a1]';
const slug = (t) => t.id.replace(/^ent-/, 'entrenador-');

// Dirección del entrenador con los parámetros de la página (menos el idioma, que ya lleva).
function frameUrl(t) {
  const url = new URL(t.url);
  for (const [k, v] of new URLSearchParams(location.search)) if (k !== 'lang') url.searchParams.set(k, v);
  return url.href;
}

function aboutMarkup(t, lang) {
  const topics = topicsOf(t);
  const row = (label, value) => (value ? `<div><dt class="font-semibold text-[#1e293b]">${label}</dt><dd class="text-[#475569]">${value}</dd></div>` : '');
  return `
  <section id="lab-about" aria-labelledby="lab-about-title" data-print-hide class="border-t border-[#e2e8f0] bg-white">
    <div class="mx-auto max-w-3xl px-4 py-10 text-[#334155]">
      <h2 id="lab-about-title" class="text-xl font-semibold text-[#1e293b]">${L('Sobre este entrenador', 'About this trainer', 'Sobre aquest entrenador', 'Entrenatzaile honi buruz', 'Sobre este adestrador', 'Sobre este entrenador', 'Sobre este treinador')}: ${esc(t.title)}</h2>
      <p class="mt-3 leading-relaxed">${esc(t.description)}</p>
      <ul class="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed">${t.includes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <dl class="mt-6 grid gap-4 text-sm sm:grid-cols-2">
        ${row(L('Cursos', 'Year groups', 'Cursos', 'Mailak', 'Cursos', 'Cursos', 'Séries'), t.courses.map((c) => courseLabel(c, lang)).join(', '))}
        ${row(
          L('Tema', 'Topic', 'Tema', 'Gaia', 'Tema', 'Tema', 'Tema'),
          topics.map((tp) => `<a href="${topicPath(tp.id, lang)}" data-route class="${LINK}">${esc(tp.label[lang] ?? tp.label.es)}</a>`).join(', '),
        )}
        ${row(
          L('Uso', 'Use', 'Ús', 'Erabilera', 'Uso', 'Ús', 'Uso'),
          L(
            'Gratis, sin registro ni instalación. En el navegador del ordenador, la tableta o el móvil.',
            'Free, no sign-up or installation. Runs in the browser on a computer, tablet or phone.',
            "Gratuït, sense registre ni instal·lació. Al navegador de l'ordinador, la tauleta o el mòbil.",
            'Doakoa, erregistrorik eta instalaziorik gabe. Ordenagailuko, tabletako edo mugikorreko nabigatzailean.',
            'De balde, sen rexistro nin instalación. No navegador do ordenador, a tableta ou o móbil.',
            "Gratuït, sense registre ni instal·lació. Al navegador de l'ordinador, la tauleta o el mòbil.",
            'Grátis, sem cadastro nem instalação. No navegador do computador, do tablet ou do celular.',
          ),
        )}
      </dl>
      <p class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a href="${familyPath('formulacion', lang)}" data-route class="${LINK}">${FAMILIES.for.name()}</a>
        <a href="${frameUrl(t)}" target="_blank" rel="noopener" data-event="solo/${slug(t)}" class="${LINK}">${L(
          'Abrir solo en una pestaña',
          'Open on its own in a new tab',
          'Obre’l sol en una pestanya',
          'Ireki bakarrik fitxa berri batean',
          'Abrilo só nunha lapela',
          'Obri’l a soles en una pestanya',
          'Abrir sozinho numa aba',
        )}</a>
      </p>
      ${relatedMarkup(t, lang)}
      ${contactCardMarkup(t, 'sim')}
      <p class="mt-6 text-xs text-[#64748b]">${L(
        'Autor: Juan Ramón Grijota, profesor de Física y Química. Licencia',
        'Author: Juan Ramón Grijota, Physics and Chemistry teacher. Licence',
        'Autor: Juan Ramón Grijota, professor de Física i Química. Llicència',
        'Egilea: Juan Ramón Grijota, Fisika eta Kimikako irakaslea. Lizentzia:',
        'Autor: Juan Ramón Grijota, profesor de Física e Química. Licenza',
        'Autor: Juan Ramón Grijota, professor de Física i Química. Llicència',
        'Autor: Juan Ramón Grijota, professor de Física e Química. Licença',
      )} <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.${lang}" target="_blank" rel="noopener license" class="underline hover:text-[#0369a1]">CC BY-SA 4.0</a>.</p>
    </div>
  </section>
  ${footerMarkup()}`;
}

export function renderTrainer(root, t) {
  const lang = getLang();
  const back = L('Volver a Formulación', 'Back to Formulation', 'Torna a Formulació', 'Itzuli Formulaziora', 'Volver a Formulación', 'Torna a Formulació', 'Voltar a Nomenclatura');
  const share = L('Compartir', 'Share', 'Comparteix', 'Partekatu', 'Compartir', 'Compartix', 'Compartilhar');
  root.innerHTML = `
  <div class="flex h-screen flex-col overflow-hidden">
    <header data-print-hide class="flex h-14 shrink-0 items-center gap-2 border-b border-[#e2e8f0] bg-white px-4 sm:gap-3">
      <a href="${familyPath('formulacion', lang)}" data-route aria-label="${back}" class="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-[#1e293b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0369a1]">
        <i data-lucide="arrow-left" class="h-4 w-4"></i>
        <span class="hidden lg:inline">${back}</span>
      </a>
      <div class="hidden h-5 w-px bg-[#e2e8f0] sm:block"></div>
      <h1 class="sr-only truncate font-semibold text-[#1e293b] sm:not-sr-only">${esc(t.title)}</h1>
      <button id="lab-fs" class="ml-auto ${BTN}">
        <i data-lucide="maximize" class="h-4 w-4"></i>
        <span class="sr-only xl:not-sr-only">${L('Pantalla completa', 'Full screen', 'Pantalla completa', 'Pantaila osoa', 'Pantalla completa', 'Pantalla completa', 'Tela cheia')}</span>
      </button>
      <button type="button" data-share-page id="lab-share" title="${L('Compartir el enlace', 'Share the link', 'Comparteix l’enllaç', 'Partekatu esteka', 'Compartir a ligazón', 'Compartix l’enllaç', 'Compartilhar o link')}" class="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#0369a1] px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#075985]">
        <i data-lucide="share-2" class="h-4 w-4"></i>
        <span data-share-text class="sr-only lg:not-sr-only">${share}</span>
      </button>
      ${langSwitchMarkup({ compact: true })}
    </header>

    <div id="lab-stage" data-print-main class="relative min-h-0 flex-1 overflow-hidden bg-[#0c4a6e]">
      <div id="lab-loader" class="absolute inset-0 z-10 flex items-center justify-center text-[0.95rem] text-[#e0f2fe]">
        ${L('Cargando el entrenador…', 'Loading the trainer…', 'Carregant l’entrenador…', 'Entrenatzailea kargatzen…', 'Cargando o adestrador…', 'Carregant l’entrenador…', 'Carregando o treinador…')}
      </div>
      <button id="lab-fs-exit" class="absolute right-4 top-4 z-20 hidden items-center gap-1.5 rounded-md bg-[#1e293b]/85 px-3 py-1.5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-[#1e293b]">
        <i data-lucide="minimize" class="h-4 w-4"></i>
        ${L('Salir de pantalla completa', 'Exit full screen', 'Surt de la pantalla completa', 'Irten pantaila osotik', 'Saír da pantalla completa', 'Surt de la pantalla completa', 'Sair da tela cheia')}
      </button>
      <iframe
        id="lab-frame"
        title="${esc(t.title)}"
        src="${frameUrl(t)}"
        sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-downloads"
        allow="clipboard-write; fullscreen"
        referrerpolicy="no-referrer-when-downgrade"
        class="absolute inset-0 block h-full w-full border-0 opacity-0 transition-opacity duration-300"
      ></iframe>
    </div>
  </div>
  ${aboutMarkup(t, lang)}`;

  root.querySelectorAll('[data-event]').forEach((a) => a.addEventListener('click', () => trackEvent(a.dataset.event, `${a.textContent.trim()}: ${t.title}`)));
  root.querySelector('#lab-share').addEventListener('click', () => trackEvent(`compartir/${slug(t)}`, `Compartir: ${t.title}`));

  const stage = root.querySelector('#lab-stage');
  const iframe = root.querySelector('#lab-frame');
  const loader = root.querySelector('#lab-loader');
  iframe.addEventListener('load', () => {
    loader.style.display = 'none';
    iframe.style.opacity = '1';
  });

  // Pantalla completa solo del escenario; se sale con el botón flotante o con Esc.
  const fsExit = root.querySelector('#lab-fs-exit');
  const isFullscreen = () => document.fullscreenElement || document.webkitFullscreenElement;
  const exitFullscreen = () => (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
  function onFullscreenChange() {
    const fs = !!isFullscreen();
    fsExit.classList.toggle('hidden', !fs);
    fsExit.classList.toggle('flex', fs);
  }
  root.querySelector('#lab-fs').addEventListener('click', () => {
    trackEvent(`pantalla-completa/${slug(t)}`, `Pantalla completa: ${t.title}`);
    (stage.requestFullscreen || stage.webkitRequestFullscreen)?.call(stage);
  });
  fsExit.addEventListener('click', exitFullscreen);
  document.addEventListener('fullscreenchange', onFullscreenChange);
  document.addEventListener('webkitfullscreenchange', onFullscreenChange);

  return () => {
    document.removeEventListener('fullscreenchange', onFullscreenChange);
    document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    if (isFullscreen()) exitFullscreen();
  };
}
