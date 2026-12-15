// Boletín: una casilla discreta (pie de todas las páginas y Novedades) para recibir un
// correo cuando haya escenas nuevas. El envío es de MailerLite (UE), con doble
// confirmación: la web no guarda nada, solo reenvía el correo al formulario alojado.
//
// Para activarlo: en MailerLite, Formularios → crear formulario incrustado → copiar de la
// dirección «.../jsonp/<CUENTA>/forms/<FORMULARIO>/subscribe» los dos números aquí abajo.
// Si se vaciaran, la casilla dejaría de mostrarse (salvo con ?boletin=1 para ver cómo queda).
import { L, getLang } from '../i18n.js';
import { PAGE_PATHS } from '../paths.js';
import { trackEvent } from '../analytics.js';

const ML_ACCOUNT = '2843584';
const ML_FORM = '205833141369177295';
const ENDPOINT = `https://assets.mailerlite.com/jsonp/${ML_ACCOUNT}/forms/${ML_FORM}/subscribe`;

const configured = () => Boolean(ML_ACCOUNT && ML_FORM);
const preview = () => new URLSearchParams(location.search).has('boletin');

const FIELD = 'min-h-11 w-full min-w-0 flex-1 rounded-md border border-[#cbd5e1] bg-white px-3 text-sm text-[#0f172a] focus:border-[#0369a1] focus:outline-2 focus:outline-[#0369a1]/30';
const BUTTON = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0369a1] px-4 text-sm font-bold text-white transition-colors hover:bg-[#075985] disabled:opacity-60';

const t = {
  title: () => L('Entérate de las escenas nuevas', 'Hear about new scenes', 'Assabenta’t de les escenes noves', 'Jakin eszena berriak noiz iristen diren', 'Entérate das escenas novas', 'Assabenta’t de les escenes noves', 'Fique sabendo das cenas novas'),
  text: () =>
    L(
      'Te escribiré unas pocas veces al año, cuando haya simulaciones o materiales nuevos. Nada más.',
      'I’ll write a few times a year, when there are new simulations or materials. Nothing else. (The newsletter is in Spanish.)',
      'T’escriuré unes poques vegades l’any, quan hi hagi simulacions o materials nous. Res més. (El butlletí és en castellà.)',
      'Urtean behin edo birritan idatziko dizut, simulazio edo material berriak daudenean. Besterik ez. (Buletina gaztelaniaz dago.)',
      'Escribireiche unhas poucas veces ao ano, cando haxa simulacións ou materiais novos. Nada máis. (O boletín está en castelán.)', 'T’escriuré unes poques vegades l’any, quan hi haja simulacions o materials nous. Res més. (El butlletí és en castellà.)', 'Vou escrever algumas vezes por ano, quando houver simuladores ou materiais novos. Nada mais. (O boletim é em espanhol.)',
    ),
  label: () => L('Tu correo electrónico', 'Your email address', 'El teu correu electrònic', 'Zure helbide elektronikoa', 'O teu correo electrónico', 'El teu correu electrònic', 'Seu e-mail'),
  button: () => L('Suscribirme', 'Subscribe', 'Subscriu-me', 'Harpidetu', 'Subscribirme', 'Subscriu-me', 'Inscrever-me'),
  privacy: () =>
    L('Recibirás un correo para confirmar. Puedes darte de baja cuando quieras.', 'You’ll get an email to confirm. You can unsubscribe at any time.', 'Rebràs un correu per confirmar. Et pots donar de baixa quan vulguis.', 'Baieztatzeko mezu bat jasoko duzu. Noiznahi utz dezakezu harpidetza.', 'Recibirás un correo para confirmar. Podes darte de baixa cando queiras.', 'Rebràs un correu per confirmar. Et pots donar de baixa quan vulguis.', 'Você vai receber um e-mail para confirmar. Pode cancelar quando quiser.'),
  privacyLink: () => L('Privacidad', 'Privacy', 'Privacitat', 'Pribatutasuna', 'Privacidade', 'Privacitat', 'Privacidade'),
  done: () =>
    L(
      'Casi está: te he enviado un correo para confirmar tu suscripción. Si no lo ves, mira en el correo no deseado.',
      'Almost there: I’ve sent you an email to confirm your subscription. If you can’t see it, check your spam folder.',
      'Gairebé està: t’he enviat un correu per confirmar la subscripció. Si no el veus, mira a la carpeta de correu brossa.',
      'Ia eginda: harpidetza baieztatzeko mezu bat bidali dizut. Ez baduzu ikusten, begiratu spam karpetan.',
      'Case está: enviocheiche un correo para confirmar a subscrición. Se non o ves, mira no correo non desexado.', 'Gairebé està: t’he enviat un correu per confirmar la subscripció. Si no el veus, mira a la carpeta de correu brossa.', 'Quase lá: enviei um e-mail para confirmar sua inscrição. Se não o encontrar, olhe na caixa de spam.',
    ),
  error: () =>
    L(
      'No he podido guardarlo. Revisa el correo o inténtalo más tarde.',
      'I couldn’t save it. Check the address or try again later.',
      'No he pogut desar-ho. Revisa el correu o torna-ho a provar més tard.',
      'Ezin izan dut gorde. Berrikusi helbidea edo saiatu geroago.',
      'Non puiden gardalo. Revisa o correo ou téntao máis tarde.', 'No he pogut desar-ho. Revisa el correu o torna-ho a provar més tard.', 'Não consegui salvar. Revise o e-mail ou tente mais tarde.',
    ),
};

export function subscribeMarkup({ large = false } = {}) {
  if (!configured() && !preview()) return '';
  const lang = getLang();
  return `
    <aside data-print-hide data-subscribe aria-labelledby="subscribe-title" class="mb-5 w-full rounded-lg border border-[#bae6fd] bg-[#f0f9ff] p-4 text-left sm:p-5 md:flex md:items-center md:gap-8">
      <div class="md:w-1/2">
        <h2 id="subscribe-title" class="${large ? 'text-lg' : 'text-base'} font-bold text-[#0f172a]">${t.title()}</h2>
        <p class="mt-1 text-sm leading-relaxed text-[#334155]">${t.text()}</p>
      </div>
      <div class="mt-3 md:mt-0 md:w-1/2">
      <form data-subscribe-form novalidate>
        <div class="flex flex-col gap-2 sm:flex-row">
          <label class="sr-only" for="subscribe-email${large ? '-news' : ''}">${t.label()}</label>
          <input id="subscribe-email${large ? '-news' : ''}" type="email" name="fields[email]" required autocomplete="email" inputmode="email" placeholder="${t.label()}" class="${FIELD}" />
          <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />
          <button type="submit" class="${BUTTON}"><i data-lucide="mail" class="h-4 w-4"></i><span>${t.button()}</span></button>
        </div>
        <input type="hidden" name="ml-submit" value="1" />
        <input type="hidden" name="anticsrf" value="true" />
        <p class="mt-2 text-xs text-[#475569]">${t.privacy()} <a href="${PAGE_PATHS.legal}" data-route${lang !== 'es' ? ' hreflang="es"' : ''} class="underline hover:text-[#0369a1]">${t.privacyLink()}</a></p>
        <p data-subscribe-error hidden role="alert" class="mt-2 text-sm font-bold text-[#b91c1c]">${t.error()}</p>
      </form>
      <p data-subscribe-done hidden role="status" class="text-sm font-bold text-[#047857]">${t.done()}</p>
      </div>
    </aside>`;
}

// Un solo escuchador para toda la web: cualquier formulario del boletín.
export function installSubscribe() {
  document.addEventListener('submit', async (e) => {
    const form = e.target.closest?.('[data-subscribe-form]');
    if (!form) return;
    e.preventDefault();
    const box = form.closest('[data-subscribe]');
    const error = box.querySelector('[data-subscribe-error]');
    const button = form.querySelector('button[type="submit"]');
    error.hidden = true;
    const email = form.elements['fields[email]'];
    if (!email.value.trim() || !email.checkValidity()) {
      error.hidden = false;
      email.focus();
      return;
    }
    if (form.elements.website.value) return; // trampa para robots
    if (!configured()) {
      box.querySelector('[data-subscribe-done]').hidden = false; // solo vista previa
      form.hidden = true;
      return;
    }
    button.disabled = true;
    try {
      const data = new FormData(form);
      data.delete('website');
      const res = await fetch(ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.success === false) throw new Error(`HTTP ${res.status}`);
      form.hidden = true;
      box.querySelector('[data-subscribe-done]').hidden = false;
      trackEvent('boletin/alta', 'Boletín: alta enviada');
    } catch {
      error.hidden = false;
      button.disabled = false;
    }
  });
}
