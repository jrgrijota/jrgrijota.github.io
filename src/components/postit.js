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
  idiomas: ['es', 'en', 'ca', 'va', 'eu', 'gl', 'pt'], // idiomas en los que sale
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
  en: {
    label: 'A message from Juanra',
    hello: 'Hi, I’m Juanra, a Physics and Chemistry teacher.',
    body: 'I make SimulaCiencia in my spare time, with the sole aim of helping those who teach and learn Physics and Chemistry. As it is a personal project with no advertising behind it, it is not easy for it to reach the people who could make use of it. If you have liked it, tell others: a short post on social media is a great help for SimulaCiencia.',
    thanks: 'Thank you!',
    share: 'Share',
    copied: 'Copied! Paste it in a post',
    shareText: 'Here is a website of Physics and Chemistry simulations. I am finding it really useful.',
    close: 'Close',
    on: (name) => `SimulaCiencia on ${name}`,
  },
  ca: {
    label: 'Un missatge d’en Juanra',
    hello: 'Hola, soc en Juanra, professor de Física i Química.',
    body: 'Faig SimulaCiencia en el meu temps lliure, amb l’única idea d’ajudar els qui ensenyen i aprenen Física i Química. Com que és un projecte personal i sense publicitat, no és fàcil que arribi a qui el podria aprofitar. Si t’ha agradat, explica-ho: una petita publicació a les xarxes és una gran ajuda per a SimulaCiencia.',
    thanks: 'Gràcies!',
    share: 'Comparteix',
    copied: 'Copiat! Enganxa’l a la teva xarxa',
    shareText: 'Et passo aquest web de simulacions de Física i Química. A mi m’està servint molt.',
    close: 'Tanca',
    on: (name) => `SimulaCiencia a ${name}`,
  },
  va: {
    label: 'Un missatge d’en Juanra',
    hello: 'Hola, soc en Juanra, professor de Física i Química.',
    body: 'Faig SimulaCiencia en el meu temps lliure, amb l’única idea d’ajudar els qui ensenyen i aprenen Física i Química. Com que és un projecte personal i sense publicitat, no és fàcil que arribe a qui el podria aprofitar. Si t’ha agradat, conta-ho: una xicoteta publicació a les xarxes és una gran ajuda per a SimulaCiencia.',
    thanks: 'Gràcies!',
    share: 'Compartix',
    copied: 'Copiat! Apega’l a la teua xarxa',
    shareText: 'Et passe este web de simulacions de Física i Química. A mi m’està servint molt.',
    close: 'Tanca',
    on: (name) => `SimulaCiencia a ${name}`,
  },
  eu: {
    label: 'Juanraren mezu bat',
    hello: 'Kaixo, Juanra naiz, Fisika eta Kimikako irakaslea.',
    body: 'SimulaCiencia nire denbora librean egiten dut, Fisika eta Kimika irakasten eta ikasten dutenei laguntzeko asmo bakarrarekin. Proiektu pertsonala eta publizitaterik gabea denez, ez da erraza aprobetxa dezaketenengana iristea. Gustatu bazaizu, kontatu: sare sozialetan argitalpen txiki bat egitea laguntza handia da SimulaCienciarentzat.',
    thanks: 'Eskerrik asko!',
    share: 'Partekatu',
    copied: 'Kopiatuta! Itsatsi zure sarean',
    shareText: 'Fisika eta Kimikako simulazioen webgune hau pasatzen dizut. Niri asko laguntzen dit.',
    close: 'Itxi',
    on: (name) => `SimulaCiencia: ${name}`,
  },
  gl: {
    label: 'Unha mensaxe de Juanra',
    hello: 'Ola, son Juanra, profesor de Física e Química.',
    body: 'Fago SimulaCiencia no meu tempo libre, coa única idea de axudar a quen ensina e aprende Física e Química. Ao ser un proxecto persoal e sen publicidade, non é doado que chegue a quen podería aproveitalo. Se che gustou, cóntao: unha pequena publicación nas redes é unha grande axuda para SimulaCiencia.',
    thanks: 'Grazas!',
    share: 'Compartir',
    copied: 'Copiado! Pégao na túa rede',
    shareText: 'Pásoche esta web de simulacións de Física e Química. A min estame servindo moito.',
    close: 'Pechar',
    on: (name) => `SimulaCiencia en ${name}`,
  },
  pt: {
    label: 'Uma mensagem do Juanra',
    hello: 'Olá, sou o Juanra, professor de Física e Química.',
    body: 'Faço o SimulaCiencia no meu tempo livre, com a única intenção de ajudar quem ensina e aprende Física e Química. Por ser um projeto pessoal e sem publicidade, não é fácil que ele chegue a quem poderia aproveitá-lo. Se você gostou, conte para outras pessoas: uma pequena publicação nas redes sociais é uma grande ajuda para o SimulaCiencia.',
    thanks: 'Obrigado!',
    share: 'Compartilhar',
    copied: 'Copiado! Cole na sua rede',
    shareText: 'Estou te passando este site de simulações de Física e Química. Para mim, está sendo muito útil.',
    close: 'Fechar',
    on: (name) => `SimulaCiencia no ${name}`,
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
