import { PAGE_PATHS, pagePath, coursePath, topicPath } from '../paths.js';
import { COURSES, TOPICS, courseLabel } from '../data/simulations.js';
import { getLang, L } from '../i18n.js';
import { langSwitchMarkup } from './lang-switch.js';
import { subscribeMarkup } from './subscribe.js';
import { socialLinksMarkup, followLabel } from './social.js';

const LINK = 'underline hover:text-[#0369a1]';

// Enlaces a las páginas por curso y por tema en todas las páginas: el docente salta a
// su curso desde cualquier sitio y los buscadores las encuentran.
function collectionLinks(lang) {
  const row = (title, items) =>
    `<p class="mb-2"><span class="font-bold text-[#475569]">${title}:</span> ${items
      .filter(([href]) => href)
      .map(([href, label]) => `<a href="${href}" data-route class="${LINK}">${label}</a>`)
      .join(' · ')}</p>`;
  return `<nav aria-label="${L('Por curso y por tema', 'By year group and topic', 'Per curs i per tema', 'Mailaka eta gaika', 'Por curso e por tema', 'Per curs i per tema', 'Por série e por tema')}" class="mb-4 border-b border-[#e2e8f0] pb-4">
          ${row(L('Por curso', 'By year group', 'Per curs', 'Mailaka', 'Por curso', 'Per curs', 'Por série'), COURSES.map((c) => [coursePath(c.id, lang), courseLabel(c.id, lang)]))}
          ${row(L('Por tema', 'By topic', 'Per tema', 'Gaika', 'Por tema', 'Per tema', 'Por tema'), TOPICS.map((t) => [topicPath(t.id, lang), t.label[lang] ?? t.label.es]))}
        </nav>`;
}

export function footerMarkup({ subscribe = true } = {}) {
  const lang = getLang();
  return `
    <footer data-print-hide class="border-t border-[#e2e8f0]">
      <div class="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-[#64748b]">
        ${subscribe ? subscribeMarkup() : ''}
        <p class="mb-4 flex flex-wrap items-center justify-center gap-x-1 gap-y-2">
          <span class="mr-1 font-bold text-[#475569]">${followLabel()}:</span>
          ${socialLinksMarkup({ linkClass: 'inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-3 text-sm font-semibold text-[#334155] transition-colors hover:border-[#0369a1] hover:text-[#0369a1]' })}
        </p>
        ${collectionLinks(lang)}
        Juan Ramón Grijota · ${L('Código bajo licencia', 'Code under the', 'Codi amb llicència', 'Kodea', 'Código baixo licenza', 'Codi amb llicència', 'Código sob licença')}
        <a href="https://opensource.org/license/mit" target="_blank" rel="noopener" class="${LINK}">MIT</a>
        ${L('· Contenido bajo', 'licence · Content under', '· Contingut amb', 'lizentziapean · Edukia:', '· Contido baixo', '· Contingut amb', '· Conteúdo sob')}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.${lang}" target="_blank" rel="noopener license" class="${LINK}">CC BY-SA 4.0</a>
        · <a href="${pagePath('about', lang)}" data-route class="${LINK}">${L('Sobre el proyecto', 'About the project', 'Sobre el projecte', 'Proiektuari buruz', 'Sobre o proxecto', 'Sobre el projecte', 'Sobre o projeto')}</a>
        · <button type="button" data-contact="general" class="${LINK} font-bold text-[#0369a1]">${L('Escríbeme', 'Write to me', 'Escriu-me', 'Idatzi iezadazu', 'Escríbeme', 'Escriu-me', 'Escreva para mim')}</button>
        · <a href="${pagePath('news', lang)}" data-route class="${LINK}">${L('Novedades', 'What’s new', 'Novetats', 'Berriak', 'Novidades', 'Novetats', 'Novidades')}</a>
        · <a href="${PAGE_PATHS.insertar}" data-route${lang !== 'es' ? ' hreflang="es"' : ''} class="${LINK}">${L('Insértalas en tu aula virtual', 'Embed them in your virtual classroom (in Spanish)', 'Insereix-les a la teva aula virtual (en castellà)', 'Txertatu zure ikasgela birtualean (gaztelaniaz)', 'Insíreas na túa aula virtual (en castelán)', 'Inserix-les a la teua aula virtual (en castellà)', 'Incorpore no seu ambiente virtual (em espanhol)')}</a>
        · <a href="${PAGE_PATHS.recursos}" data-route${lang !== 'es' ? ' hreflang="es"' : ''} class="${LINK}">${L('Recursos recomendados', 'Recommended resources (in Spanish)', 'Recursos recomanats (en castellà)', 'Gomendatutako baliabideak (gaztelaniaz)', 'Recursos recomendados (en castelán)', 'Recursos recomanats (en castellà)', 'Recursos recomendados (em espanhol)')}</a>
        · <a href="https://github.com/jrgrijota/jrgrijota.github.io" target="_blank" rel="noopener" class="${LINK}">GitHub</a>
        · <a href="${PAGE_PATHS.legal}" data-route${lang !== 'es' ? ' hreflang="es"' : ''} class="${LINK}">${L('Aviso legal y privacidad', 'Legal notice and privacy (in Spanish)', 'Avís legal i privacitat (en castellà)', 'Lege-oharra eta pribatutasuna (gaztelaniaz)', 'Aviso legal e privacidade (en castelán)', 'Avís legal i privacitat (en castellà)', 'Aviso legal e privacidade (em espanhol)')}</a>
        <div class="mt-3 flex justify-center">${langSwitchMarkup({ up: true })}</div>
      </div>
    </footer>`;
}
