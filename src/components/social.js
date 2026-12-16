// Redes de SimulaCiencia (Instagram, Bluesky y X): enlaces e iconos compartidos por el pie,
// Novedades y «Sobre el proyecto». Las simulaciones llevan los mismos enlaces en su sello
// (js/sello.js de cada repositorio). Bluesky se enlaza por su identificador permanente
// (did), que sigue valiendo aunque la cuenta cambie de nombre.
import { L } from '../i18n.js';

export const SOCIAL = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/simulaciencia/',
    icon: (size) =>
      `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none"/></svg>`,
  },
  {
    id: 'bluesky',
    name: 'Bluesky',
    url: 'https://bsky.app/profile/did:plc:bw7yiixsdd7rfz3o5ddm3gri',
    icon: (size) =>
      `<svg width="${size}" height="${Math.round(size * 0.883)}" viewBox="0 0 600 530" fill="currentColor" aria-hidden="true" focusable="false"><path d="M135.7 44.3C202.4 94.4 274.1 195.9 300 249.5c25.9-53.6 97.6-155.1 164.3-205.2C512.5 8.1 590.6-19.9 590.6 69.1c0 17.8-10.2 149.2-16.2 170.5-20.8 74.2-96.4 93.1-163.7 81.6 117.6 20 147.5 86.3 82.9 152.6-122.7 125.9-176.4-31.6-190.1-72-2.5-7.4-3.7-10.9-3.7-7.9 0-3-1.2.5-3.7 7.9-13.7 40.4-67.4 197.9-190.1 72-64.6-66.3-34.7-132.6 82.9-152.6-67.3 11.5-142.9-7.4-163.7-81.6C19.6 218.3 9.4 86.9 9.4 69.1c0-89 78.1-61 126.3-24.8z"/></svg>`,
  },
  {
    id: 'x',
    name: 'X',
    url: 'https://x.com/simulaciencia',
    icon: (size) =>
      `<svg width="${Math.round(size * 0.86)}" height="${Math.round(size * 0.86)}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>`,
  },
];

export const followLabel = () => L('Síguenos', 'Follow us', 'Segueix-nos', 'Jarraitu gaitzazu', 'Síguenos', 'Seguix-nos', 'Siga-nos');

// Enlaces con icono y nombre. `linkClass` da el aspecto de cada enlace.
export function socialLinksMarkup({ linkClass, size = 16 }) {
  return SOCIAL.map(
    (s) =>
      `<a href="${s.url}" target="_blank" rel="noopener me" data-social="${s.id}" class="${linkClass}">${s.icon(size)}<span>${s.name}</span></a>`,
  ).join('');
}
