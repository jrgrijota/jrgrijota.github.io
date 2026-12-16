// Pósit de Juanra: un mensaje personal, escrito a mano, que pide contar SimulaCiencia
// en redes. Sale al volver a la web desde una simulación, una práctica o un entrenador
// (nunca al llegar, nunca dentro de ellas ni en las inserciones, que no cargan la web).
// En el ordenador flota abajo a la derecha; en el móvil va dentro de la página, tras
// el buscador de la portada (o al principio del contenido en las demás páginas).
//
// Cuándo vuelve (se guarda en localStorage, como el aviso de idioma):
// - Cerrado con ✕: vuelve al cabo de POSTIT.volverTrasCerrarDias.
// - Compartido o pulsada una red: no vuelve nunca.
// - Ignorado: cada sesión en la que sale cuenta como una visita; tras
//   POSTIT.visitasMax visitas sin tocarlo, se retira para siempre.
// En GoatCounter cuenta los eventos postit/visto, postit/cerrado, postit/compartido
// y postit/red-<red>.
import './postit.css';
import { getLang } from '../i18n.js';
import { absoluteUrl, homePath, parsePath } from '../paths.js';
import { trackEvent } from '../analytics.js';
import { SOCIAL } from './social.js';

export const POSTIT = {
  activo: true, // interruptor general
  idiomas: ['es'], // por ahora solo en español (se traducirá más adelante)
  volverTrasCerrarDias: 30,
  visitasMax: 3,
};

const KEY = 'simulaciencia-postit';
const SESSION_KEY = 'simulaciencia-postit-sesion';
const DAY = 24 * 60 * 60 * 1000;

const TEXT = {
  es: {
    label: 'Un mensaje de Juanra',
    hello: 'Hola, soy Juanra, profesor de Física y Química.',
    body: 'Hago SimulaCiencia en mi tiempo libre, con la única idea de ayudar a quienes enseñan y aprenden Física y Química. Al ser un proyecto personal y sin publicidad, no es fácil que llegue a quien podría aprovecharlo. Si te ha gustado, cuéntalo: una pequeña publicación en redes es una gran ayuda para SimulaCiencia.',
    thanks: '¡Gracias!',
    share: 'Compartir',
    copied: '¡Copiado! Pégalo en tu red',
    shareText: 'Te paso esta web de simulaciones de Física y Química. A mí me está sirviendo mucho.',
    close: 'Cerrar',
    on: (name) => `SimulaCiencia en ${name}`,
  },
};

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};
const write = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Sin almacenamiento (modo privado estricto): solo cuenta esta visita.
  }
};
const sessionSeen = () => {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
};
const markSession = () => {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {}
};

let gone = false; // cerrado o compartido en esta visita
function allowed() {
  if (gone || !POSTIT.activo || !POSTIT.idiomas.includes(getLang())) return false;
  const s = read();
  if (s.compartido) return false;
  if (s.cerradoEn && Date.now() - s.cerradoEn < POSTIT.volverTrasCerrarDias * DAY) return false;
  return sessionSeen() || (s.visitas || 0) < POSTIT.visitasMax;
}

// Una página «de dentro»: simulación o práctica en la web, entrenador, o la propia
// simulación en su dirección (simulaciencia.es/simulacion-…/, /entrenador-…/).
const isInside = (route) => Boolean(route.simId || route.trainerId);
function cameFromInside() {
  try {
    const ref = new URL(document.referrer);
    if (ref.origin !== location.origin) return false;
    return /^\/(simulacion-|entrenador-|juego-)/.test(ref.pathname) || isInside(parsePath(ref.pathname));
  } catch {
    return false;
  }
}

function remove() {
  document.getElementById('postit-wrap')?.remove();
}

function peelOff() {
  const wrap = document.getElementById('postit-wrap');
  const note = wrap?.querySelector('.postit');
  if (!note) return;
  // Si el foco estaba en el pósit, no se pierde: pasa al contenido de la página.
  const hadFocus = wrap.contains(document.activeElement);
  note.classList.remove('pegando');
  note.classList.add('despegando');
  note.addEventListener('animationend', () => wrap.remove(), { once: true });
  setTimeout(() => wrap.remove(), 700);
  if (hadFocus) document.getElementById('app')?.querySelector('h1, main')?.focus?.({ preventScroll: true });
}

function close() {
  gone = true;
  write({ ...read(), cerradoEn: Date.now(), visitas: 0 });
  trackEvent('postit/cerrado', 'Pósit: cerrado');
  peelOff();
}

function shared(event, title) {
  gone = true;
  write({ ...read(), compartido: true });
  trackEvent(event, title);
}

async function share(button, t) {
  const url = absoluteUrl(homePath(getLang()));
  try {
    // En el móvil, el menú del dispositivo (como el botón Compartir de cada simulación).
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      await navigator.share({ text: t.shareText, url });
      shared('postit/compartido', 'Pósit: compartido (menú)');
      setTimeout(peelOff, 400);
      return;
    }
    // En el ordenador: frase y enlace copiados, listos para pegar en la red que se quiera.
    await navigator.clipboard.writeText(`${t.shareText} ${url}`);
    shared('postit/compartido', 'Pósit: compartido (copiado)');
    button.querySelector('span').textContent = t.copied;
    setTimeout(peelOff, 2600);
  } catch {
    // Menú cancelado o portapapeles sin permiso: el pósit se queda como estaba.
  }
}

let prevInside = null;

// Se llama tras pintar cada página.
export function updatePostit(route) {
  remove();
  const first = prevInside === null;
  const back = first ? cameFromInside() : prevInside;
  prevInside = isInside(route);
  // HeadlessChrome: el pregenerado (scripts/prerender.mjs) no debe guardarlo en el HTML.
  if (/HeadlessChrome/.test(navigator.userAgent) || window.top !== window.self) return;
  if (prevInside || !back || !allowed() || document.getElementById('lang-notice')) return;

  const t = TEXT[getLang()];
  const float = matchMedia('(min-width: 768px)').matches;
  const wrap = document.createElement('div');
  wrap.id = 'postit-wrap';
  wrap.className = float ? 'float' : 'inline';
  wrap.setAttribute('data-print-hide', '');
  wrap.innerHTML = `
    <aside class="postit pegando" aria-label="${t.label}">
      <span class="cinta" aria-hidden="true"></span>
      <button type="button" class="cerrar" aria-label="${t.close}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      <p><b>${t.hello}</b> ${t.body} <span class="grac">${t.thanks}</span></p>
      <div class="acc">
        <button type="button" class="comp"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg><span aria-live="polite">${t.share}</span></button>
        ${SOCIAL.map((s) => `<a class="red" href="${s.url}" target="_blank" rel="noopener" data-red="${s.id}" aria-label="${t.on(s.name)}" title="${t.on(s.name)}">${s.icon(17)}</a>`).join('')}
        <span class="arr">@simulaciencia</span>
      </div>
    </aside>`;

  const note = wrap.querySelector('.postit');
  note.addEventListener('animationend', () => note.classList.remove('pegando'), { once: true });
  wrap.querySelector('.cerrar').addEventListener('click', close);
  wrap.querySelector('.comp').addEventListener('click', (e) => share(e.currentTarget, t));
  wrap.querySelectorAll('[data-red]').forEach((a) =>
    a.addEventListener('click', () => {
      shared(`postit/red-${a.dataset.red}`, `Pósit: ${a.dataset.red}`);
      setTimeout(peelOff, 600);
    }),
  );
  wrap.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  if (float) document.body.append(wrap);
  else {
    const hero = document.querySelector('#app .pv .hero');
    const main = document.querySelector('#app main');
    if (hero) hero.after(wrap);
    else if (main) main.prepend(wrap);
    else return;
  }

  if (!sessionSeen()) {
    markSession();
    const s = read();
    write({ ...s, visitas: (s.visitas || 0) + 1 });
  }
  trackEvent('postit/visto', 'Pósit: visto');
}
