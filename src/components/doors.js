// Portada: «SimulaCiencia» con el lema a boli, el buscador y las tres puertas.
//
// Cada puerta es una familia y lleva una escena que se puede tocar. Nada se mueve
// solo: el gas se agita porque es un gas y lo demás espera a que alguien lo toque.
//   Simulaciones: gas ideal en un cilindro con émbolo. Se arrastra el émbolo (o
//                 flechas ↑ ↓) y el manómetro responde; a temperatura constante.
//   Prácticas virtuales: la muestra se lleva a la balanza (27,4 g, con el rebote de
//                 una balanza real) y a la probeta (de 50 a 60 mL). Los apuntes de
//                 la medida se escriben a mano: m, V y ρ = m / V ≈ 2,7 g/mL.
//                 Balanza, probeta y muestra de la biblioteca de materiales (src/lab/).
//   Entrenador de formulación: una pieza de C (+4) encaja sobre dos de O (−2): CO₂.
// Las indicaciones son notas de profe a boli (penNote): un texto que se escribe y
// una flecha hacia lo que se toca. El contorno de cada puerta también va a boli.
//
// Con «reducir movimiento» no hay animaciones de entrada y todo sigue respondiendo.
// Fuera de la pantalla o con la pestaña oculta no se dibuja nada.
// En la dirección: ?t=<ms> fija un fotograma, ?quieto para las animaciones y
// ?sinpista quita las notas (para capturas). window.__b expone las escenas a las
// comprobaciones de solapamientos (rects, set).
import '../portada.css';
import { L, getLang } from '../i18n.js';
import { FAMILIES } from '../data/families.js';
import { familyPath, coursePath } from '../paths.js';
import { courseLabel } from '../data/simulations.js';

const SANS = '"Atkinson Hyperlegible", sans-serif';
const MONO = '"JetBrains Mono", monospace';
// La pregeneración de páginas (scripts/prerender.mjs) guarda la portada sin notas,
// sin contorno y sin animaciones: dependen del ancho de la pantalla de quien la abre.
const PRERENDER = typeof navigator !== 'undefined' && navigator.userAgent.includes('SimulaCienciaPrerender');

// Orden de L(): es, en, ca, eu, gl, va, pt. Las notas a boli van cortas: caben
// justas en el móvil.
const texts = () => ({
  drag: L('Arrastra el émbolo', 'Drag the piston', 'Arrossega l’èmbol', 'Arrastatu enboloa', 'Arrastra o émbolo', 'Arrossega l’èmbol', 'Arraste o êmbolo'),
  keys: L('Usa ↑ ↓', 'Use ↑ ↓', 'Usa ↑ ↓', 'Erabili ↑ ↓', 'Usa ↑ ↓', 'Usa ↑ ↓', 'Use ↑ ↓'),
  watch: L('Observa los cambios', 'See what changes', 'Observa els canvis', 'Begiratu aldaketak', 'Observa os cambios', 'Observa els canvis', 'Veja o que muda'),
  watch2: L('Observa<br>los cambios', 'See<br>what changes', 'Observa<br>els canvis', 'Begiratu<br>aldaketak', 'Observa<br>os cambios', 'Observa<br>els canvis', 'Veja<br>o que muda'),
  enter: L('Pulsa Intro', 'Press Enter', 'Prem Retorn', 'Sakatu Enter', 'Preme Intro', 'Polsa Intro', 'Aperte Enter'),
  mass: L('Mide la masa', 'Weigh it', 'Pesa-la', 'Neurtu masa', 'Mide a masa', 'Pesa-la', 'Meça a massa'),
  cyl: L('A la probeta', 'To the cylinder', 'A la proveta', 'Probetara', 'Á probeta', 'A la proveta', 'Para a proveta'),
  fit: L('Encaja el carbono', 'Fit the carbon in', 'Encaixa el carboni', 'Ahokatu karbonoa', 'Encaixa o carbono', 'Encaixa el carboni', 'Encaixe o carbono'),
  gasAria: L(
    'Volumen del gas en el cilindro. Mueve el émbolo con las flechas arriba y abajo: al comprimir, la presión sube.',
    'Volume of the gas in the cylinder. Move the piston with the up and down arrows: compressing it raises the pressure.',
    'Volum del gas al cilindre. Mou l’èmbol amb les fletxes amunt i avall: en comprimir, la pressió puja.',
    'Zilindroko gasaren bolumena. Mugitu enboloa gora eta behera geziekin: konprimitzean, presioa igotzen da.',
    'Volume do gas no cilindro. Move o émbolo coas frechas arriba e abaixo: ao comprimir, a presión sobe.',
    'Volum del gas en el cilindre. Mou l’èmbol amb les fletxes amunt i avall: en comprimir, la pressió puja.',
    'Volume do gás no cilindro. Mova o êmbolo com as setas para cima e para baixo: ao comprimir, a pressão sobe.',
  ),
  gasValue: (v, p) => L(
    `Volumen ${v} litros, presión ${p} atmósferas`,
    `Volume ${v} litres, pressure ${p} atmospheres`,
    `Volum ${v} litres, pressió ${p} atmosferes`,
    `Bolumena ${v} litro, presioa ${p} atmosfera`,
    `Volume ${v} litros, presión ${p} atmosferas`,
    `Volum ${v} litres, pressió ${p} atmosferes`,
    `Volume ${v} litros, pressão ${p} atmosferas`,
  ),
  labAria: L(
    'Balanza y probeta. Pulsa Intro para pesar la muestra y otra vez para echarla en la probeta.',
    'Balance and measuring cylinder. Press Enter to weigh the sample and again to drop it into the cylinder.',
    'Balança i proveta. Prem Retorn per pesar la mostra i un altre cop per tirar-la a la proveta.',
    'Balantza eta probeta. Sakatu Enter lagina pisatzeko, eta berriro probetara botatzeko.',
    'Balanza e probeta. Preme Intro para pesar a mostra e outra vez para botala na probeta.',
    'Balança i proveta. Polsa Intro per a pesar la mostra i una altra vegada per a tirar-la a la proveta.',
    'Balança e proveta. Aperte Enter para pesar a amostra e de novo para colocá-la na proveta.',
  ),
  forAria: L(
    'Pieza de carbono, +4, sobre dos piezas de oxígeno, −2. Pulsa Intro para encajarlas.',
    'A carbon piece, +4, above two oxygen pieces, −2. Press Enter to fit them together.',
    'Peça de carboni, +4, sobre dues peces d’oxigen, −2. Prem Retorn per encaixar-les.',
    'Karbono-pieza bat, +4, bi oxigeno-piezaren gainean, −2. Sakatu Enter ahokatzeko.',
    'Peza de carbono, +4, sobre dúas pezas de osíxeno, −2. Preme Intro para encaixalas.',
    'Peça de carboni, +4, sobre dues peces d’oxigen, −2. Polsa Intro per a encaixar-les.',
    'Peça de carbono, +4, sobre duas peças de oxigênio, −2. Aperte Enter para encaixá-las.',
  ),
});

const GO_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>';
const go = (page, lang, text) => `<a class="go" href="${familyPath(page, lang)}" data-route>${text}<span class="ar" aria-hidden="true">${GO_ARROW}${GO_ARROW}</span></a>`;

// Nombre, lema y buscador. El lema marca entre corchetes la palabra que se subraya.
export function heroMarkup({ lang, courses }) {
  const lema = L(
    'La Física y la Química, para ver lo [invisible].',
    'Physics and Chemistry, made [visible].',
    'La Física i la Química, per veure l’[invisible].',
    'Fisika eta Kimika, [ikusezina] ikusteko.',
    'A Física e a Química, para ver o [invisible].',
    'La Física i la Química, per a veure l’[invisible].',
    'A Física e a Química, para ver o [invisível].',
  ).replace(/\[(.+?)\]/, '<span class="sub-boli">$1<svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M1,6.2 C14,3.6 27,7.4 41,5.2 S70,3.4 99,5.6" pathLength="100"/></svg></span>');
  const search = L('Buscar en simulaciones, prácticas y entrenadores', 'Search simulations, practicals and trainers', 'Cerca en simulacions, pràctiques i entrenadors', 'Bilatu simulazio, praktika eta entrenatzaileetan', 'Buscar en simulacións, prácticas e adestradores', 'Cerca en simulacions, pràctiques i entrenadors', 'Buscar em simuladores, práticas e treinadores');
  return `
  <section class="hero">
    <div class="mast">
      <h1 class="brand" aria-label="SimulaCiencia" translate="no"><img src="/logo.svg" alt="" width="64" height="64"><span class="letters" aria-hidden="true"><span class="wd"><i style="--i:0">Simula</i></span><span class="wd cie"><i style="--i:2">Ciencia</i></span></span></h1>
      <p class="lema">${lema}</p>
    </div>
    <div data-print-hide>
      <label class="search" id="buscar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="search" name="q" type="search" autocomplete="off" placeholder="${L('Busca: densidad, átomo, Boyle…', 'Search: density, atom, Boyle…', 'Cerca: densitat, àtom, Boyle…', 'Bilatu: dentsitatea, atomoa, Boyle…', 'Busca: densidade, átomo, Boyle…', 'Cerca: densitat, àtom, Boyle…', 'Busque: densidade, átomo, Boyle…')}" data-short="${L('Densidad, átomo, Boyle…', 'Density, atom, Boyle…', 'Densitat, àtom, Boyle…', 'Dentsitatea, atomoa, Boyle…', 'Densidade, átomo, Boyle…', 'Densitat, àtom, Boyle…', 'Densidade, átomo, Boyle…')}" aria-label="${search}"><kbd aria-hidden="true">/</kbd></label>
      <div class="courses">${L('Curso:', 'Year:', 'Curs:', 'Maila:', 'Curso:', 'Curs:', 'Série:')} ${courses.map((c) => `<a href="${coursePath(c.id, lang)}" data-route>${courseLabel(c.id, lang)}</a>`).join('')}</div>
    </div>
  </section>`;
}

export function doorsMarkup({ lang }) {
  const TX = texts();
  return `
  <section class="doors" aria-label="${L('Las tres familias', 'The three families', 'Les tres famílies', 'Hiru familiak', 'As tres familias', 'Les tres famílies', 'As três famílias')}">
    <article class="door d-sim">
      <div class="stage" id="gasStage" tabindex="0" role="slider" aria-orientation="vertical" aria-valuemin="0.4" aria-valuemax="1.5" aria-valuenow="1" aria-label="${TX.gasAria}">
        <canvas id="pvGas"></canvas>
        <div class="grip" id="gasGrip" aria-hidden="true"></div>
      </div>
      <div class="shade"></div>
      <div class="hint off" id="gasHint" aria-hidden="true"><span></span></div>
      <div class="copy">
        <p class="kick">${FAMILIES.sim.name()}</p>
        <h2>${L('Probar qué pasa si…', 'Try what happens if…', 'Provar què passa si…', 'Probatu zer gertatzen den…', 'Probar que pasa se…', 'Provar què passa si…', 'Testar o que acontece se…')}</h2>
        ${go('simulaciones', lang, L('Explorar', 'Explore', 'Explorar', 'Arakatu', 'Explorar', 'Explorar', 'Explorar'))}
      </div>
    </article>

    <article class="door d-lab">
      <div class="stage" id="labStage"><svg class="scene" id="pvLab" aria-hidden="true"></svg></div>
      <div class="shade"></div>
      <div class="hint off" id="labHint" aria-hidden="true"><span></span></div>
      <div class="apunte" id="labNote" role="img" aria-label="${L('Apuntes: m = 27,4 g; V = 10 mL; ρ ≈ 2,7 g/mL. ¿Qué material es?', 'Notes: m = 27.4 g; V = 10 mL; ρ ≈ 2.7 g/mL. What material is it?', 'Notes: m = 27,4 g; V = 10 mL; ρ ≈ 2,7 g/mL. Quin material és?', 'Oharrak: m = 27,4 g; V = 10 mL; ρ ≈ 2,7 g/mL. Zer material da?', 'Apuntamentos: m = 27,4 g; V = 10 mL; ρ ≈ 2,7 g/mL. Que material é?', 'Notes: m = 27,4 g; V = 10 mL; ρ ≈ 2,7 g/mL. Quin material és?', 'Anotações: m = 27,4 g; V = 10 mL; ρ ≈ 2,7 g/mL. Que material é?')}"><span>m = ${L('27,4', '27.4')} g</span><span>V = 60 − 50 <em>= 10 mL</em></span><span><svg class="gl" viewBox="0 0 12 24" aria-hidden="true"><path d="M2 23.6 C2.5 19 3 14 4 10.4 C5.2 6.4 10.3 5.9 11 10.3 C11.7 14.8 8.6 17.5 5.8 16.7 C4.6 16.3 3.8 15.3 3.4 14"/></svg> = m / V <em><svg class="gl ap" viewBox="0 0 14 24" aria-hidden="true"><path d="M1.8 11.4 C3.8 8.8 5.8 9.4 7.4 10.9 S10.9 12.4 12.4 10.2 M1.8 15.6 C3.8 13 5.8 13.6 7.4 15.1 S10.9 16.6 12.4 14.4"/></svg> <b>${L('2,7', '2.7')} g/mL<svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path d="M1 3 C22 1.2 55 4.6 99 2.2 M6 6.6 C36 5 70 7.4 96 5.6"/></svg></b></em></span><span>${L('¿Qué material es?', 'What material is it?', 'Quin material és?', 'Zer material da?', 'Que material é?', 'Quin material és?', 'Que material é?')}</span></div>
      <div class="copy">
        <p class="kick">${FAMILIES.lab.name()}</p>
        <h2>${L('Medir como en el laboratorio', 'Measure like in the lab', 'Mesurar com al laboratori', 'Laborategian bezala neurtu', 'Medir como no laboratorio', 'Mesurar com al laboratori', 'Medir como no laboratório')}</h2>
        <div class="result" id="labRes" hidden><button class="again" id="labAgain" type="button" aria-label="${L('Repetir la medida', 'Repeat the measurement', 'Repetir la mesura', 'Neurketa errepikatu', 'Repetir a medida', 'Repetir la mesura', 'Repetir a medição')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button></div>
        ${go('practicas', lang, L('Entrar', 'Enter', 'Entrar', 'Sartu', 'Entrar', 'Entrar', 'Entrar'))}
      </div>
    </article>

    <article class="door d-for">
      <div class="stage" id="forStage"><svg class="scene" id="pvFor" aria-hidden="true"></svg></div>
      <div class="shade"></div>
      <div class="hint off" id="forHint" aria-hidden="true"><span></span></div>
      <div class="copy">
        <p class="kick">${FAMILIES.for.name()}</p>
        <h2>${L('Practica todo lo que quieras', 'Practise as much as you like', 'Practica tant com vulguis', 'Praktikatu nahi beste', 'Practica todo o que queiras', 'Practica tant com vulgues', 'Pratique quanto quiser')}</h2>
        ${go('formulacion', lang, L('Practicar', 'Practise', 'Practicar', 'Praktikatu', 'Practicar', 'Practicar', 'Praticar'))}
      </div>
    </article>
  </section>`;
}

// Arranca el lema, el buscador y las tres escenas dentro de `pvEl` (el bloque .pv).
// Devuelve la función que lo para todo.
export function startDoors(pvEl) {
const Q = new URLSearchParams(location.search);
const FIX = Q.has('t') ? +Q.get('t') : null;
const STILL = PRERENDER || FIX !== null || Q.has('quieto') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const NOHINT = PRERENDER || Q.has('sinpista');
// La entrada animada solo al abrir la web: si el código llega tarde, la página ya se
// estaba viendo (pregenerada) y no se vuelve a escribir delante de quien la mira.
const ANIM = !STILL && performance.now() < 3500;
pvEl.classList.toggle('anim', ANIM);
const TX = texts();
const $ = (id) => pvEl.querySelector('#' + id);
const stop = new AbortController(), sig = { signal: stop.signal };
let alive = true, raf = 0, last = 0, drawPen = () => {};
const vis = new Map(), scenes = [];
function gridOff(el) { const p = pvEl.getBoundingClientRect(), r = el.getBoundingClientRect(), m = v => ((v % 24) + 24) % 24; return [m(p.left - r.left), m(p.top + 1 - r.top)]; }
function alignGrid() { pvEl.querySelectorAll('.door').forEach(d => { const o = gridOff(d); d.style.setProperty('--px', o[0] + 'px'); d.style.setProperty('--py', o[1] + 'px'); }); }
const fmt = (x, d = 2) => (getLang() === 'en' ? x.toFixed(d) : x.toFixed(d).replace('.', ','));
const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const NS = 'http://www.w3.org/2000/svg';
// Lo que se arrastra con el dedo no desplaza la página: touch-action no basta dentro de un SVG
// en todos los móviles, así que se anula el gesto del navegador en cuanto el dedo toca la pieza.
function noScroll(node) { for (const t of ['touchstart', 'touchmove']) node.addEventListener(t, e => { if (e.cancelable) e.preventDefault(); }, { passive: false }); }
function el(t, a, p) { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }

/* Notas del profe: texto que se escribe, flecha trazada a boli hacia lo que se toca y «ok» rodeado en verde */
function penNote(door, hint, wait) {
  const NS = 'http://www.w3.org/2000/svg', lab = hint.querySelector('span'), v = document.createElementNS(NS, 'svg'); v.setAttribute('class', 'nota off'); v.setAttribute('aria-hidden', 'true'); door.appendChild(v); hint.classList.add('off');
  const born = performance.now(); let cur = null, geo = '', t0 = 0, wd = 0;
  const rnd = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const line = pts => { let p = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`; for (let i = 1; i < pts.length - 1; i++) p += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${((pts[i][0] + pts[i + 1][0]) / 2).toFixed(1)},${((pts[i][1] + pts[i + 1][1]) / 2).toFixed(1)}`; const e = pts[pts.length - 1]; return p + ` L${e[0].toFixed(1)},${e[1].toFixed(1)}`; };
  function route(a, via, b, R) {                    // flecha que pasa por varios puntos (curva suave) y llega recta a la punta
    const P = [a, ...via, b], pts = [], cr = (p0, p1, p2, p3, t) => .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
    for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)], n = Math.max(2, Math.round(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 22));
      for (let k = i ? 1 : 0; k <= n; k++) { const t = k / n, last = i === P.length - 2 && k === n, j = (i || k) && !last ? 1.3 : 0; pts.push([cr(p0.x, p1.x, p2.x, p3.x, t) + (R() - .5) * j, cr(p0.y, p1.y, p2.y, p3.y, t) + (R() - .5) * j]); } }
    const q = pts[pts.length - 3] || pts[0], ang = Math.atan2(b.y - q[1], b.x - q[0]), hl = 12;
    return [line(pts), `M${(b.x - Math.cos(ang - .52) * hl).toFixed(1)},${(b.y - Math.sin(ang - .52) * hl).toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${(b.x - Math.cos(ang + .44) * hl * .88).toFixed(1)},${(b.y - Math.sin(ang + .44) * hl * .88).toFixed(1)}`];
  }
  function cubic(a, c1, c2, b, R) {                 // un solo gesto amplio: curva de Bézier con pulso mínimo y punta en la dirección de llegada
    const L = Math.hypot(b.x - a.x, b.y - a.y) + Math.hypot(c1.x - a.x, c1.y - a.y), n = Math.max(8, Math.round(L / 16)), pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n, q = 1 - t, j = i && i < n ? .9 : 0; pts.push([q * q * q * a.x + 3 * q * q * t * c1.x + 3 * q * t * t * c2.x + t * t * t * b.x + (R() - .5) * j, q * q * q * a.y + 3 * q * q * t * c1.y + 3 * q * t * t * c2.y + t * t * t * b.y + (R() - .5) * j]); }
    const ang = Math.atan2(b.y - c2.y, b.x - c2.x), hl = 12;
    return [line(pts), `M${(b.x - Math.cos(ang - .5) * hl).toFixed(1)},${(b.y - Math.sin(ang - .5) * hl).toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${(b.x - Math.cos(ang + .44) * hl * .9).toFixed(1)},${(b.y - Math.sin(ang + .44) * hl * .9).toFixed(1)}`];
  }
  function arrow(a, b, bend, R) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, c = { x: (a.x + b.x) / 2 - dy * bend, y: (a.y + b.y) / 2 + dx * bend }, n = Math.max(4, Math.round(L / 20)), pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n, q = 1 - t, j = i && i < n ? 1.5 : 0; pts.push([q * q * a.x + 2 * q * t * c.x + t * t * b.x + (R() - .5) * j, q * q * a.y + 2 * q * t * c.y + t * t * b.y + (R() - .5) * j]); }
    const ang = Math.atan2(b.y - c.y, b.x - c.x), hl = clamp(L * .17, 9, 13);
    return [line(pts), `M${(b.x - Math.cos(ang - .52) * hl).toFixed(1)},${(b.y - Math.sin(ang - .52) * hl).toFixed(1)} L${b.x.toFixed(1)},${b.y.toFixed(1)} L${(b.x - Math.cos(ang + .44) * hl * .88).toFixed(1)},${(b.y - Math.sin(ang + .44) * hl * .88).toFixed(1)}`];
  }
  function ring(cx, cy, rx, ry, R, rot = -.16, sq = 1) {                // óvalo de una pasada que no llega a cerrar igual: empieza arriba a la izquierda y se pasa un poco
    const pts = [], a0 = -2.5, a1 = a0 + Math.PI * 2 + .7;
    for (let a = a0; a <= a1 + .01; a += .3) { const k = .96 + (a - a0) / (a1 - a0) * .12, pw = v => Math.sign(v) * Math.pow(Math.abs(v), sq), x = pw(Math.cos(a)) * rx * k + (R() - .5) * 1.2, y = pw(Math.sin(a)) * ry * k + (R() - .5) * 1.2; pts.push([cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]); }
    return [line(pts)];
  }
  return { set(o) {
    if (o && ANIM && performance.now() - born < wait * 1000) o = null;       // el profe escribe después de dibujar el recuadro
    if (!o) { if (cur) { cur = null; geo = ''; hint.classList.add('off'); v.classList.add('off'); } return; }
    const fresh = !cur || cur.html !== o.html; if (fresh) { lab.innerHTML = o.html; hint.classList.toggle('ok', !!o.ok); v.classList.toggle('ok', !!o.ok); }
    const dw = door.offsetWidth, dh = door.offsetHeight, hw = hint.offsetWidth / 2, hh = hint.offsetHeight / 2, x = Math.min(Math.max((o.minX ?? 8) + hw, Math.min(o.x, (o.maxX ?? dw - 8) - hw)), Math.max(hw + 6, dw - 6 - hw)), y = clamp(o.y, hh + 8, dh - hh - 8);
    const key = [o.html, x, y, o.to ? o.to.x : 0, o.to ? o.to.y : 0, o.to2 ? o.to2.x : 0, o.to2 ? o.to2.y : 0, o.rings ? o.rings.map(r => Math.round(r.cx + r.cy + r.rx)).join('_') : ''].map(n => typeof n === 'number' ? Math.round(n) : n).join();
    if (key === geo && !fresh) return; geo = key; cur = o;
    hint.style.left = x + 'px'; hint.style.top = y + 'px'; hint.classList.remove('off'); v.classList.remove('off');
    if (fresh) { t0 = performance.now(); wd = clamp(lab.textContent.length * .06, .35, 1.1); hint.classList.remove('wr'); if (!STILL) { void hint.offsetWidth; hint.style.setProperty('--wd', wd + 's'); hint.classList.add('wr'); } }
    const R = rnd(31 + o.html.length * 17), st = (fx, fy) => ({ x: x + fx * (hw + 3), y: y + fy * (hh + 2) });
    const ds = o.ok ? ring(x, y + 1, hw + 7, hh + 1, R) : o.rings ? o.rings.flatMap(r => ring(r.cx, r.cy, r.rx, r.ry, R, r.rot, r.sq)) : o.cub ? cubic(st(o.fx, o.fy), o.cub[0], o.cub[1], o.to, R).concat(cubic(st(o.fx2, o.fy2), o.cub2[0], o.cub2[1], o.to2, R))
      : arrow({ x: o.fromX != null ? clamp(o.fromX, x - hw + 6, x + hw - 6) : x + o.fx * (hw + 3), y: y + o.fy * (hh + 2) }, o.to, o.bend, R).concat(o.to2 ? arrow(st(o.fx2, o.fy2), o.to2, o.bend2, R) : []);
    const el = (performance.now() - t0) / 1000, durs = o.ok ? [.75] : o.rings ? [.9, 1.2] : [.5, .22, o.cub ? 1.2 : .6, .22]; let del = wd + .12 - el; v.innerHTML = '';
    ds.forEach((dd, i) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', dd); p.setAttribute('filter', 'url(#tinta0)'); v.appendChild(p);
      if (!STILL && del + durs[i] > 0) { const len = Math.ceil(p.getTotalLength()); p.style.cssText = `stroke-dasharray:${len};stroke-dashoffset:${len};animation:pv-traza ${durs[i]}s cubic-bezier(.4,.1,.35,1) ${del.toFixed(2)}s forwards`; } del += durs[i] + .04; });
  } };
}

/* ═════════ Simulaciones: gas ideal en un cilindro con émbolo ═════════ */
function gasScene() {
  const stage = $('gasStage'), cv = $('pvGas'), x = cv.getContext('2d'), hint = $('gasHint');
  let W = 0, H = 0, DPR = 1, G = {}, backdrop, sprites = [];
  const N = 42, V0 = 120;
  let mols = [], hits = [], py = 0, pv = 0, pTarget = 0, T = 293, Psm = 1, needle = 1, needleV = 0, used = false;
  let seed = 20261215; const R0 = () => (seed = (seed * 16807) % 2147483647, (seed - 1) / 2147483646);
  const gauss = () => Math.sqrt(-2 * Math.log(Math.max(1e-6, R0()))) * Math.cos(2 * Math.PI * R0());

  function layout() {
    const r = stage.getBoundingClientRect(); if (!r.width) return;
    DPR = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    const big = getComputedStyle(stage).position === 'absolute';   // escritorio y tableta: la escena ocupa la puerta y el texto va a la derecha
    const s = big ? Math.min((W * .92) / 470, H / 560) : Math.min(W / 470, H / 400);
    // en móvil el manómetro no baja de 48 px de radio (para que sus cifras no se toquen) y el conjunto se centra
    const gr = Math.max(62 * s, 48), cxm = W * (big ? .5 : .5) - (289 * s + 2 * gr) / 2 + 148 * s;
    G = { s, iw: (big ? 210 : 230) * s, wall: 7 * s, r: 7.4 * s, gr,
      cx: cxm, top: H * (big ? .17 : .20), bot: H * (big ? .84 : .83),
      gx: cxm + 132 * s + gr, gy: H * (big ? .33 : .40) };
    G.l = G.cx - G.iw / 2; G.rr = G.cx + G.iw / 2;
    // letra de la escala y media anchura de la empuñadura: la empuñadura nunca llega a las cifras
    G.lf = Math.max(12, 13 * s); G.hw = Math.min(60 * s, G.iw / 2 - 26 * s - 1.85 * G.lf - 6);
    G.pMin = G.top + (G.bot - G.top) * .18; G.pMax = G.top + (G.bot - G.top) * .70; G.pRef = G.top + (G.bot - G.top) * .44;
    makeSprites(); makeBackdrop();
    if (!mols.length) {
      py = pTarget = G.pRef;
      for (let i = 0; i < N; i++) mols.push({ x: G.l + G.r + R0() * (G.iw - 2 * G.r), y: py + 18 * s + G.r + R0() * (G.bot - py - 18 * s - 2 * G.r), vx: gauss() * V0 * .7, vy: gauss() * V0 * .7, tr: [] });
    } else { py = clamp(py, G.pMin, G.pMax); mols.forEach(m => { m.x = clamp(m.x, G.l + G.r, G.rr - G.r); m.y = clamp(m.y, py + 18 * s + G.r, G.bot - G.r); m.tr = []; }); }
  }
  function makeSprites() {
    sprites = []; const R = G.r * DPR, size = Math.ceil(R * 4.4);
    for (let i = 0; i < 1; i++) {
      const [r, g, b] = [3, 105, 161], c = document.createElement('canvas'); c.width = c.height = size;
      const k = c.getContext('2d'), m = size / 2;
      const halo = k.createRadialGradient(m, m, R * .8, m, m, R * 2); halo.addColorStop(0, `rgba(${r},${g},${b},.22)`); halo.addColorStop(1, `rgba(${r},${g},${b},0)`);
      k.fillStyle = halo; k.fillRect(0, 0, size, size);
      const body = k.createRadialGradient(m - R * .38, m - R * .42, R * .1, m, m, R);
      body.addColorStop(0, '#fff'); body.addColorStop(.25, `rgb(${Math.min(255, r + 70)},${Math.min(255, g + 70)},${Math.min(255, b + 70)})`);
      body.addColorStop(.75, `rgb(${r},${g},${b})`); body.addColorStop(1, `rgb(${r * .45 | 0},${g * .45 | 0},${b * .55 | 0})`);
      k.fillStyle = body; k.beginPath(); k.arc(m, m, R, 0, 7); k.fill(); sprites.push(c);
    }
  }
  function makeBackdrop() {   // fondo transparente: solo la repisa y la sombra del cilindro; debajo se ve la cuadrícula de la página
    backdrop = document.createElement('canvas'); backdrop.width = cv.width; backdrop.height = cv.height;
    const k = backdrop.getContext('2d'); k.scale(DPR, DPR);
    const tY = G.bot + 26 * G.s, th = Math.max(8, 11 * G.s), tb = k.createLinearGradient(0, tY, 0, tY + th);
    tb.addColorStop(0, '#dfe6ee'); tb.addColorStop(.25, '#aab6c4'); tb.addColorStop(1, '#7b8794');
    k.fillStyle = tb; k.fillRect(0, tY, W, th);
    const sh = k.createRadialGradient(G.cx, tY, 2, G.cx, tY, G.iw * .8); sh.addColorStop(0, 'rgba(12,47,74,.28)'); sh.addColorStop(1, 'rgba(12,47,74,0)');
    k.save(); k.translate(0, tY); k.scale(1, .12); k.translate(0, -tY); k.fillStyle = sh; k.beginPath(); k.arc(G.cx, tY, G.iw * .8, 0, 7); k.fill(); k.restore();
  }
  const volume = () => (G.bot - py) / (G.bot - G.pRef);
  const hidden = yy => yy > py - G.lf / 2 - 3 && yy < py + 18 * G.s + G.lf / 2 + 3;
  function hit(hx, hy, o) { if (hits.length < 90) hits.push({ x: hx, y: hy, o, t: 0 }); }
  function step(dt) {
    const k = 60, c = 2 * Math.sqrt(k); pv += (k * (pTarget - py) - c * pv) * dt; const old = py; py = clamp(py + pv * dt, G.pMin, G.pMax);
    const vp = (py - old) / dt, sc = G.s, pist = py + 18 * sc; let ke = 0;
    for (const m of mols) {
      m.x += m.vx * sc * dt; m.y += m.vy * sc * dt;
      if (m.x < G.l + G.r) { m.x = G.l + G.r; m.vx = Math.abs(m.vx); hit(G.l, m.y, 'v'); }
      else if (m.x > G.rr - G.r) { m.x = G.rr - G.r; m.vx = -Math.abs(m.vx); hit(G.rr, m.y, 'v'); }
      if (m.y > G.bot - G.r) { m.y = G.bot - G.r; m.vy = -Math.abs(m.vy); hit(m.x, G.bot, 'h'); }
      else if (m.y < pist + G.r) { m.y = pist + G.r + .5; m.vy = Math.max(Math.abs(m.vy), 2 * vp / sc - m.vy); hit(m.x, pist, 'h'); }
      ke += m.vx * m.vx + m.vy * m.vy;
    }
    // choques elásticos entre moléculas (discos iguales): intercambian la velocidad a lo largo de la línea que une sus centros
    const D = 2 * G.r, D2 = D * D;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const a = mols[i], b = mols[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
      if (d2 >= D2 || d2 === 0) continue;
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, dv = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (dv > 0) { a.vx -= dv * nx; a.vy -= dv * ny; b.vx += dv * nx; b.vy += dv * ny; }
      const o = (D - d) / 2; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
    }
    for (const m of mols) { m.x = clamp(m.x, G.l + G.r, G.rr - G.r); m.y = clamp(m.y, pist + G.r, G.bot - G.r); }
    // a temperatura constante (ley de Boyle): un termostato devuelve la energía a 293 K
    const Tnow = 293 * (ke / N) / (V0 * V0 * .98), want = 293 + (Tnow - 293) * Math.exp(-dt * 9), f = Math.sqrt(want / Math.max(1, Tnow));
    for (const m of mols) { m.vx *= f; m.vy *= f; }
    T += (want - T) * Math.min(1, dt * 4);
    Psm += ((T / 293) / volume() - Psm) * Math.min(1, dt * 6);
    needleV += (90 * (Psm - needle) - 12 * needleV) * dt; needle += needleV * dt;
    for (const h of hits) h.t += dt; hits = hits.filter(h => h.t < .42);
  }
  function rr(X, Y, w, h, r) { x.beginPath(); x.roundRect(X, Y, w, h, r); }
  function metal(x0, x1) { const g = x.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#607084'); g.addColorStop(.18, '#e9eef4'); g.addColorStop(.42, '#aab6c4'); g.addColorStop(.7, '#d5dde6'); g.addColorStop(1, '#5d6b7c'); return g; }
  function draw() {
    if (!W) return;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(backdrop, 0, 0); x.setTransform(DPR, 0, 0, DPR, 0, 0);
    const { l, rr: R, top, bot, wall, cx: C } = G, sc = G.s, pist = py + 18 * sc;
    // tubo de cobre
    x.save(); x.lineCap = 'round'; const tY = bot - 26 * sc;
    const path = () => { x.beginPath(); x.moveTo(R + wall, tY); x.bezierCurveTo(R + 70 * sc, tY, G.gx, tY + 10 * sc, G.gx, G.gy + G.gr + 8 * sc); };
    path(); x.strokeStyle = '#334155'; x.lineWidth = 9 * sc; x.stroke(); path(); x.strokeStyle = '#64748b'; x.lineWidth = 6 * sc; x.stroke();
    x.translate(0, -1.6 * sc); path(); x.strokeStyle = 'rgba(226,232,240,.8)'; x.lineWidth = 1.6 * sc; x.stroke(); x.restore();
    // gas
    const pr = clamp((Psm - .6) / 2.6, 0, 1), gas = x.createLinearGradient(0, pist, 0, bot);
    gas.addColorStop(0, `rgba(3,105,161,${.10 + pr * .12})`); gas.addColorStop(1, 'rgba(3,105,161,.07)');
    x.fillStyle = gas; x.fillRect(l, pist, R - l, bot - pist); x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(l, top, R - l, pist - top);
    // moléculas: todas iguales (mismo gas, mismo color)
    const sz = sprites[0].width / DPR;
    for (const m of mols) x.drawImage(sprites[0], m.x - sz / 2, m.y - sz / 2, sz, sz);
    // chispas de choque
    for (const h of hits) {
      const k = h.t / .42, a = Math.pow(1 - k, 1.4), rad = (5 + k * 20) * sc, g = x.createRadialGradient(h.x, h.y, 0, h.x, h.y, rad);
      g.addColorStop(0, `rgba(3,105,161,${a * .7})`); g.addColorStop(.4, `rgba(56,189,248,${a * .45})`); g.addColorStop(1, 'rgba(56,189,248,0)');
      x.fillStyle = g; x.beginPath(); h.o === 'v' ? x.ellipse(h.x, h.y, rad * .45, rad * 1.1, 0, 0, 7) : x.ellipse(h.x, h.y, rad * 1.1, rad * .45, 0, 0, 7); x.fill();
    }
    x.globalCompositeOperation = 'source-over';
    // vidrio
    const glass = (x0, w) => { const g = x.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, 'rgba(71,110,145,.75)'); g.addColorStop(.5, 'rgba(160,190,215,.45)'); g.addColorStop(1, 'rgba(71,110,145,.65)'); x.fillStyle = g; x.fillRect(x0, top, w, bot - top + wall); };
    glass(l - wall, wall); glass(R, wall);
    x.fillStyle = 'rgba(30,64,96,.55)'; for (const gx0 of [l - wall, l - 1, R, R + wall - 1]) x.fillRect(gx0, top, 1, bot - top + wall); x.fillRect(l - wall, bot + wall - 1, R - l + 2 * wall, 1);
    x.fillStyle = 'rgba(255,255,255,.75)'; x.fillRect(l - wall + 2 * sc, top + 6 * sc, 1.6 * sc, bot - top - 12 * sc); x.fillRect(R + 2 * sc, top + 6 * sc, 1.6 * sc, bot - top - 12 * sc);
    x.fillStyle = 'rgba(71,110,145,.6)'; x.fillRect(l - wall, bot, R - l + 2 * wall, wall);
    const sh = x.createLinearGradient(l, 0, l + G.iw * .2, 0); sh.addColorStop(0, 'rgba(255,255,255,.20)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = sh; x.fillRect(l + 5 * sc, top + 8 * sc, G.iw * .09, bot - top - 16 * sc);
    x.fillStyle = 'rgba(255,255,255,.10)'; x.fillRect(R - G.iw * .11, top + 8 * sc, 3 * sc, bot - top - 16 * sc);
    x.fillStyle = '#6f8ba3'; rr(l - wall - 4 * sc, top - 4 * sc, wall + 8 * sc, 6 * sc, 3 * sc); x.fill(); rr(R - 4 * sc, top - 4 * sc, wall + 8 * sc, 6 * sc, 3 * sc); x.fill();
    // émbolo
    const ph = 18 * sc;
    x.fillStyle = metal(l, R); rr(l, py, R - l, ph, 3 * sc); x.fill();
    x.fillStyle = '#1e2836'; x.fillRect(l, py + ph * .3, R - l, 2.2 * sc); x.fillRect(l, py + ph * .66, R - l, 2.2 * sc);
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(l + 2 * sc, py + 1, R - l - 4 * sc, 1.2 * sc);
    const rodW = 12 * sc, rodTop = py - (bot - top) * .2;
    x.fillStyle = metal(C - rodW / 2, C + rodW / 2); x.fillRect(C - rodW / 2, rodTop, rodW, py - rodTop);
    const hw = G.hw * 2, hh = 20 * sc, hg = x.createLinearGradient(0, rodTop - hh, 0, rodTop);
    hg.addColorStop(0, '#7dd3fc'); hg.addColorStop(.4, '#0ea5e9'); hg.addColorStop(1, '#075985');
    x.fillStyle = hg; rr(C - hw / 2, rodTop - hh, hw, hh, hh / 2); x.fill(); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 1; x.stroke();
    x.fillStyle = 'rgba(4,18,31,.25)'; for (let i = -2; i <= 2; i++) x.fillRect(C + i * 9 * sc - .6 * sc, rodTop - hh * .72, 1.2 * sc, hh * .44);
    G.handle = { x: C, y: rodTop - hh / 2 };
    // fuerza que sostiene el émbolo: aprieta si el gas está comprimido (P > 1 atm), tira si está expandido
    { const dP = 1 / volume() - 1, L = clamp(Math.abs(dP) * 62 * sc, 0, 74 * sc);
      if (L > 9 * sc) { const down = dP > 0, yT = rodTop - hh - 7 * sc, y0 = down ? yT - L : yT, y1 = down ? yT : yT - L, a = 9 * sc, w = 5 * sc;
        x.strokeStyle = x.fillStyle = '#0c4a6e'; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(C, y0); x.lineTo(C, y1 + (down ? -a : a)); x.stroke();
        x.beginPath(); x.moveTo(C, y1); x.lineTo(C - a, y1 + (down ? -a * 1.5 : a * 1.5)); x.lineTo(C + a, y1 + (down ? -a * 1.5 : a * 1.5)); x.closePath(); x.fill();
        x.font = `700 ${Math.max(15, 17 * sc)}px ${SANS}`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('F', C + 12 * sc, (y0 + y1) / 2); } }
    // graduación
    x.font = `500 ${G.lf}px ${MONO}`; x.textAlign = 'right'; x.textBaseline = 'middle';
    for (let i = 2; i <= 11; i++) {
      const v = i / 5, yy = bot - v * (bot - G.pRef); if (yy < top + 10 * sc) break; const big = i % 2 === 0;
      x.fillStyle = 'rgba(12,47,74,.6)'; x.fillRect(R - (big ? 22 : 13) * sc, yy, (big ? 22 : 13) * sc, 1.3 * sc);
      if (big && !hidden(yy)) { const t = fmt(v, 1), tw = x.measureText(t).width, bh = G.lf + 6; x.fillStyle = 'rgba(255,255,255,.92)'; rr(R - 26 * sc - tw - 5, yy - bh / 2, tw + 10, bh, 5); x.fill(); x.fillStyle = '#0c2f4a'; x.fillText(t, R - 26 * sc, yy); }   // la cifra que queda detrás del émbolo no se pinta
    }
    x.textAlign = 'left'; x.fillStyle = '#33475b'; x.fillText('L', R - 20 * sc, top + 16 * sc);
    // pie
    const fy = bot + wall; x.fillStyle = metal(l - 26 * sc, R + 26 * sc); rr(l - 26 * sc, fy, R - l + 52 * sc, 16 * sc, 5 * sc); x.fill();
    x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(l - 22 * sc, fy + 1, R - l + 44 * sc, 1);
    gauge(sc);
  }
  function gauge(sc) {
    const { gx, gy, gr } = G, bez = x.createLinearGradient(gx - gr, gy - gr, gx + gr, gy + gr);
    bez.addColorStop(0, '#f1f5f9'); bez.addColorStop(.5, '#7b8899'); bez.addColorStop(1, '#2b3442');
    x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.arc(gx + 3 * sc, gy + 6 * sc, gr + 9 * sc, 0, 7); x.fill();
    x.fillStyle = bez; x.beginPath(); x.arc(gx, gy, gr + 8 * sc, 0, 7); x.fill();
    const face = x.createRadialGradient(gx - gr * .3, gy - gr * .35, gr * .1, gx, gy, gr); face.addColorStop(0, '#fff'); face.addColorStop(1, '#dfe6ee');
    x.fillStyle = face; x.beginPath(); x.arc(gx, gy, gr, 0, 7); x.fill();
    const a0 = Math.PI * .75, span = Math.PI * 1.5, max = 4;
    x.lineWidth = 5 * sc; x.strokeStyle = 'rgba(220,38,38,.85)'; x.beginPath(); x.arc(gx, gy, gr * .8, a0 + span * .75, a0 + span); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i <= 40; i++) {
      const a = a0 + span * i / 40, big = i % 10 === 0, mid = i % 5 === 0, r1 = gr * .9, r2 = gr * (big ? .72 : mid ? .78 : .83);
      x.strokeStyle = '#1f2937'; x.lineWidth = (big ? 2.2 : 1) * sc; x.beginPath(); x.moveTo(gx + Math.cos(a) * r1, gy + Math.sin(a) * r1); x.lineTo(gx + Math.cos(a) * r2, gy + Math.sin(a) * r2); x.stroke();
      if (big) { x.fillStyle = '#111827'; x.font = `700 ${Math.max(12, 14 * sc)}px ${SANS}`; x.fillText(String(i / 10), gx + Math.cos(a) * gr * .56, gy + Math.sin(a) * gr * .56); }
    }
    x.fillStyle = '#475569'; x.font = `700 ${Math.max(12, 12 * sc)}px ${SANS}`; x.fillText('atm', gx, gy + gr * .5);
    const a = a0 + span * clamp(needle, 0, max * 1.02) / max;
    x.save(); x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 4 * sc; x.shadowOffsetY = 2 * sc; x.strokeStyle = '#dc2626'; x.lineCap = 'round'; x.lineWidth = 3 * sc;
    x.beginPath(); x.moveTo(gx - Math.cos(a) * gr * .16, gy - Math.sin(a) * gr * .16); x.lineTo(gx + Math.cos(a) * gr * .82, gy + Math.sin(a) * gr * .82); x.stroke(); x.restore();
    x.fillStyle = '#111827'; x.beginPath(); x.arc(gx, gy, 6 * sc, 0, 7); x.fill(); x.fillStyle = '#9ca3af'; x.beginPath(); x.arc(gx - 1.5 * sc, gy - 1.5 * sc, 2 * sc, 0, 7); x.fill();
    x.save(); x.beginPath(); x.arc(gx, gy, gr, 0, 7); x.clip(); const gl = x.createLinearGradient(gx - gr, gy - gr, gx + gr * .2, gy + gr * .2);
    gl.addColorStop(0, 'rgba(255,255,255,.55)'); gl.addColorStop(.45, 'rgba(255,255,255,.08)'); gl.addColorStop(.46, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(gx - gr, gy - gr, gr * 2, gr * 2); x.restore();
    x.fillStyle = metal(gx - 8 * sc, gx + 8 * sc); x.fillRect(gx - 7 * sc, gy + gr + 6 * sc, 14 * sc, 10 * sc);
  }
  let lastTxt = -1e9;
  function readouts(now) { if (now - lastTxt < 120) return; lastTxt = now; const V = volume(); stage.setAttribute('aria-valuenow', V.toFixed(2)); stage.setAttribute('aria-valuetext', TX.gasValue(fmt(V), fmt(Psm))); }
  function auto(t) { const p = (t / 1000) % 9, u = p < 3.5 ? ease(p / 3.5) : p < 4.5 ? 1 : p < 8 ? 1 - ease((p - 4.5) / 3.5) : 0; pTarget = G.pRef + (G.top + (G.bot - G.top) * .66 - G.pRef) * u; }
  function touch() { used = true; }
  let kbd = false; stage.addEventListener('focus', () => { kbd = stage.matches(':focus-visible'); kick(); }); stage.addEventListener('blur', () => { kbd = false; kick(); });
  let drag = false;
  const fromPtr = e => { const r = stage.getBoundingClientRect(); pTarget = clamp(e.clientY - r.top + (G.bot - G.top) * .2 + 10 * G.s, G.pMin, G.pMax); };
  const grip = $('gasGrip');
  noScroll(grip);
  grip.addEventListener('pointerdown', e => { drag = true; grip.setPointerCapture(e.pointerId); fromPtr(e); touch(); kick(); });
  grip.addEventListener('pointermove', e => { if (drag) { fromPtr(e); touch(); kick(); } });
  grip.addEventListener('pointerup', () => drag = false); grip.addEventListener('pointercancel', () => drag = false);
  // con ratón se puede arrastrar desde cualquier punto del cilindro; con el dedo, solo desde el émbolo (así la página se puede desplazar)
  stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target === grip) return; drag = true; stage.setPointerCapture(e.pointerId); fromPtr(e); touch(); kick(); });
  stage.addEventListener('pointermove', e => { if (drag && e.pointerType === 'mouse') { fromPtr(e); touch(); kick(); } });
  stage.addEventListener('pointerup', () => drag = false);
  function placeGrip() { if (!G.handle) return; const w = 150 * G.s; grip.style.setProperty('--gs', G.s); grip.style.setProperty('--hw', (G.hw * 2 + 22) + 'px'); grip.style.setProperty('--hh', (20 * G.s + 22) + 'px'); grip.style.left = (G.handle.x - w / 2) + 'px'; grip.style.top = (G.handle.y - 26 * G.s) + 'px'; grip.style.width = w + 'px'; grip.style.height = (py + 24 * G.s - G.handle.y + 26 * G.s) + 'px'; }
  stage.addEventListener('keydown', e => { const d = (G.pMax - G.pMin) / 10; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { pTarget = clamp(pTarget + (e.key === 'ArrowDown' ? d : -d), G.pMin, G.pMax); touch(); kick(); e.preventDefault(); } });
  // nota del profe: primero dónde se agarra; después de tocar, dónde mirar
  const note = penNote(stage.parentElement, hint, 2.4); let mute = NOHINT, fix = null;
  function placeHint() { if (!G.l) return; if (mute) { note.set(null); return; }
    const dr = stage.getBoundingClientRect(), d = stage.parentElement.getBoundingClientRect(), ox = dr.left - d.left, oy = dr.top - d.top, big = getComputedStyle(stage).position === 'absolute', sc = G.s;
    const y = big ? oy + G.top - 50 * sc : 0, minX = big ? d.width * .42 + 10 : 8;
    if (!used) note.set({ html: kbd ? TX.keys : TX.drag, x: ox + G.cx - 4 * sc, y, minX, fx: -.5, fy: 1, to: { x: ox + G.cx - G.hw - 8, y: oy + G.handle.y - 6 }, bend: .14 });
    else { const y0 = y; const key = ox + '|' + oy + '|' + sc + '|' + d.width; if (fix && fix.k !== key) fix = null;      // solo se recoloca si cambia el tamaño de la puerta, nunca al mover el émbolo
      if (!fix) { const two = !big && d.width < 480, gR = ox + G.gx + G.gr + 9 * sc, wide = d.width - gR >= 20;
        if (wide) {   // como en el dibujo de Juanra: las dos flechas salen del final del texto; una cae al manómetro y la otra baja por su derecha y entra al gas por debajo del tubo
          const yT = oy + G.pMin + (G.handle.y - py) - 12 * sc - 34, up = yT >= 26; const y = up ? Math.min(y0, yT) : y0, minX = up ? (big ? d.width * .42 + 10 : 8) : ox + G.cx + G.hw + 7;   // el texto queda por encima del punto más alto de la empuñadura, o a su derecha si no hay sitio
          const mx = d.width - 6, a = -1.02, xe = Math.max(ox + G.gx + G.gr * .3, up ? 0 : minX + hint.offsetWidth + 2), gc = { x: ox + G.gx, y: oy + G.gy }, r = G.gr + 13 * sc, g = { x: gc.x + Math.cos(a) * r, y: gc.y + Math.sin(a) * r }, ty = oy + G.bot - 9 * sc;
          fix = { k: key, wide, html: TX.watch, x: 0, y, minX, maxX: Math.max(minX + hint.offsetWidth + 4, ox + G.rr + 34 * sc), g, c: { x: ox + G.rr - 12 * sc, y: ty },
            cub: [{ x: xe + 34 * sc, y: y + 2 * sc }, { x: gc.x + Math.cos(a) * (r + 26 * sc), y: gc.y + Math.sin(a) * (r + 26 * sc) }],
            cub2: [{ x: Math.min(mx + 30, gR + 78 * sc), y: y - 14 * sc }, { x: Math.min(mx + 22, gR + 60 * sc), y: ty + 30 * sc }] }; }
        else fix = { k: key, two, html: two ? TX.watch2 : TX.watch, x: big ? ox + G.gx - 30 * sc : 1e4, y, minX: two ? ox + G.rr + G.wall + 27 * sc : ox + G.cx + G.hw + 7, gx: ox + G.gx, g: { x: ox + G.gx, y: oy + G.gy - G.gr - 13 * sc }, c: { x: ox + G.cx + (two ? 10 : -6) * sc, y: oy + G.top - 6 * sc } }; }
      // con contención: el texto y una sola flecha corta y recta al manómetro (lo que no se mira solo); el gas ya está bajo la mano
      const g = { x: ox + G.gx, y: oy + G.gy - G.gr - 12 * sc };
      if (fix.wide) note.set({ html: fix.html, y: fix.y, minX: fix.minX, maxX: ox + G.gx + G.gr * .75, x: 1e4, fromX: ox + G.gx, fx: 0, fy: 1, to: g, bend: .04 });
      else note.set({ html: fix.html, x: fix.x, y: fix.y, minX: fix.minX, fromX: ox + G.gx, fx: 0, fy: 1, to: g, bend: .04 }); } }
  return {
    el: stage, layout,
    rects() { const o = stage.getBoundingClientRect(), sc = G.s, R = (n, x0, y0, x1, y1) => ({ n, x0: o.left + x0, y0: o.top + y0, x1: o.left + x1, y1: o.top + y1 });
      const rodTop = py - (G.bot - G.top) * .2;
      const out = [R('cilindro', G.l - G.wall - 26 * sc, G.top - 4 * sc, G.rr + G.wall + 26 * sc, G.bot + G.wall + 16 * sc), R('manómetro', G.gx - G.gr - 9 * sc, G.gy - G.gr - 9 * sc, G.gx + G.gr + 9 * sc, G.gy + G.gr + 16 * sc), R('empuñadura', G.cx - G.hw, rodTop - 20 * sc, G.cx + G.hw, rodTop), R('émbolo', G.l, py, G.rr, py + 18 * sc)];
      // letra pintada dentro del dibujo: cifras de la escala y de la esfera del manómetro
      x.font = `500 ${G.lf}px ${MONO}`;
      for (let i = 2; i <= 11; i += 2) { const v = i / 5, yy = G.bot - v * (G.bot - G.pRef); if (yy < G.top + 10 * sc) break; if (hidden(yy)) continue; const w = x.measureText(fmt(v, 1)).width; out.push(R('cifra ' + fmt(v, 1), G.rr - 26 * sc - w, yy - G.lf / 2, G.rr - 26 * sc, yy + G.lf / 2)); }
      const gf = Math.max(12, 14 * sc), a0 = Math.PI * .75, span = Math.PI * 1.5; x.font = `700 ${gf}px ${SANS}`;
      for (let i = 0; i <= 4; i++) { const a = a0 + span * i / 4, cx = G.gx + Math.cos(a) * G.gr * .56, cy = G.gy + Math.sin(a) * G.gr * .56, w = x.measureText(String(i)).width; out.push(R('esfera ' + i, cx - w / 2, cy - gf * .4, cx + w / 2, cy + gf * .4)); }
      x.font = `700 ${Math.max(12, 12 * sc)}px ${SANS}`; { const w = x.measureText('atm').width, f = Math.max(12, 12 * sc); out.push(R('esfera atm', G.gx - w / 2, G.gy + G.gr * .5 - f * .4, G.gx + w / 2, G.gy + G.gr * .5 + f * .4)); }
      return out; },
    set(u) { touch(); py = pTarget = G.pMin + (G.pMax - G.pMin) * u; pv = 0; for (let i = 0; i < 240; i++) step(.016 / 3); draw(); lastTxt = -1e9; readouts(0); placeGrip(); placeHint(); },
    tick(dt, now) {
      for (let i = 0; i < 3; i++) step(dt / 3); draw(); readouts(now); placeHint(); placeGrip();
      return STILL ? Math.abs(pv) > .5 || Math.abs(pTarget - py) > .5 : true;   // quieto: solo mientras el émbolo se mueve
    },
    prime(ms) { for (let t = 0; t < ms; t += 16) { auto(t); for (let i = 0; i < 3; i++) step(.016 / 3); } draw(); lastTxt = -1e9; readouts(0); placeHint(); placeGrip(); },
    hideHint() { mute = true; note.set(null); },
  };
}

/* ═════════ Prácticas: pesar la muestra y medir su volumen ═════════ */
function labScene(LAB) {
  const stage = $('labStage'), svg = $('pvLab'), hint = $('labHint');
  const res = $('labRes'), again = $('labAgain');
  const XB = 640, XP = 950, BENCH = 552, PLATE = BENCH - 133, REST = { x: 846, y: BENCH };
  const MASS = 27.4, MOUTH = BENCH - 440;
  // pared y encimera más anchas que cualquier puerta, sin placas ni regla (quedarían cortadas por el borde)
  { const d = el('defs', {}, svg), g = el('linearGradient', { id: 'repisa', x1: 0, y1: 0, x2: 0, y2: 1 }, d); el('stop', { offset: 0, 'stop-color': '#dfe6ee' }, g); el('stop', { offset: .25, 'stop-color': '#aab6c4' }, g); el('stop', { offset: 1, 'stop-color': '#7b8794' }, g);
    el('rect', { x: -3000, y: 552, width: 8000, height: 16, fill: 'url(#repisa)' }, svg); }
  const layer = el('g', {}, svg), front = el('g', {}, svg);
  let stable = true, weighed = false, gB, gP, state = 'mesa', reading = 0, vol = 50, pos = { ...REST }, turn = 0, anim = null, dirty = true;
  const sample = el('g', { style: 'cursor:pointer;touch-action:none' }, front); noScroll(sample);
  el('rect', { x: -48, y: -100, width: 96, height: 112, fill: 'transparent' }, sample);
  LAB.muestraDensidad(sample, { x: 0, y: 0, ancho: 34, alto: 64, forma: 1 });
  function frame() {
    const r = stage.getBoundingClientRect(); if (!r.width) return;
    // encuadre: balanza, muestra y probeta (caja medida en unidades del banco) dentro de la zona libre de texto
    const W = r.width, H = r.height, stacked = getComputedStyle(stage).position === 'relative', CB = { x0: 458, x1: 1004, y0: 66, y1: 580 };
    const L0 = stacked ? 14 : W * .5, R0 = W - 14, T0 = 12, B0 = H;
    const k = Math.min((R0 - L0) / (CB.x1 - CB.x0), (B0 - T0) / (CB.y1 - CB.y0));
    const extra = (R0 - L0) - (CB.x1 - CB.x0) * k;
    svg.setAttribute('viewBox', `${CB.x0 - (L0 + extra / 2) / k} ${CB.y1 - B0 / k} ${W / k} ${H / k}`);
  }
  function drawInstruments() {
    gB?.remove(); gP?.remove();
    gB = LAB.balanzaDensidad(layer, { x: XB, y: BENCH, lectura: reading, estable: stable });
    gP = LAB.probetaDensidad(layer, { x: XP, y: BENCH, cap: 100, volumen: vol, muestra: state === 'dentro' ? { w: 30, h: 58, forma: 1 } : null,
      burbujas: state === 'dentro' && vol < 59.9 ? [{ u: .3, v: .5, r: 3 }, { u: .7, v: .25, r: 2 }] : [] });
    dirty = false;
  }
  function place() { sample.setAttribute('transform', `translate(${pos.x.toFixed(1)} ${pos.y.toFixed(1)}) rotate(${turn.toFixed(1)})`); sample.style.display = state === 'dentro' ? 'none' : ''; }
  function go(to, ms, then, arc = 0) { const from = { ...pos }, t0 = performance.now(); anim = { step(now) { const k = Math.min(1, (now - t0) / (STILL ? 1 : ms)), e = ease(k); pos.x = from.x + (to.x - from.x) * e; pos.y = from.y + (to.y - from.y) * e - Math.sin(e * Math.PI) * arc; if (k >= 1) { anim = null; then && then(); } } }; }
  const SETTLE = [0, 31.2, 25.9, 28.1, 27.1, 27.6, 27.3, 27.4, 27.4];   // una balanza real refresca la pantalla a saltos, se pasa y se asienta
  function onPlate() { state = 'balanza'; stable = false; const t0 = performance.now(); anim = { step(now) { const i = STILL ? SETTLE.length : Math.floor((now - t0) / 140); if (i >= SETTLE.length) { anim = null; reading = MASS; stable = true; weighed = true; dirty = true; return; } if (reading !== SETTLE[i]) { reading = SETTLE[i]; dirty = true; } } }; }
  function drop() {
    if (state === 'balanza') { reading = 0; stable = true; dirty = true; }
    state = 'cayendo'; const from = { ...pos }, t0 = performance.now();
    anim = { step(now) {
      const k = Math.min(1, (now - t0) / (STILL ? 1 : 1500));
      if (k < .35) { const f = k / .35; pos.y = from.y + (BENCH - 30 - from.y) * f * f; pos.x = XP; turn = 10 * (1 - f); }
      else { if (state !== 'dentro') { state = 'dentro'; } vol = 50 + 10 * (1 - Math.pow(1 - (k - .35) / .65, 3)); dirty = true; }
      if (k >= 1) { anim = null; vol = 60; dirty = true; showRes(true); again.classList.add('on'); }
    } };
  }
  function reset() { weighed = false; state = 'mesa'; stable = true; reading = 0; vol = 50; pos = { ...REST }; turn = 0; anim = null; dirty = true; showRes(false); again.classList.remove('on'); }
  function showRes(on) { res.hidden = !on; }
  again.addEventListener('click', () => { reset(); touch(); kick(); });
  function touch() {}
  const toSvg = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  let drag = null;
  sample.addEventListener('pointerdown', e => { if (state === 'dentro' || state === 'cayendo') return; const p = toSvg(e); drag = { dx: pos.x - p.x, dy: pos.y - p.y }; anim = null; if (state === 'balanza') { reading = 0; stable = true; dirty = true; } state = 'mano'; sample.setPointerCapture(e.pointerId); sample.style.cursor = 'pointer'; touch(); kick(); e.stopPropagation(); });
  sample.addEventListener('pointermove', e => { if (!drag) return; const p = toSvg(e); pos.x = p.x + drag.dx; pos.y = Math.min(BENCH, p.y + drag.dy); turn = clamp((p.x + drag.dx - pos.x) * .2, -8, 8); touch(); kick(); });
  const release = () => {
    if (!drag) return; drag = null; sample.style.cursor = 'pointer';
    // primero se pesa: hasta entonces la probeta no admite la muestra (vuelve a la mesa)
    if (weighed && Math.abs(pos.x - XP) < 70 && pos.y < BENCH - 300) { pos.x = XP; drop(); }
    else if (Math.abs(pos.x - XB) < 130 && pos.y < PLATE + 90 && pos.y > PLATE - 170) go({ x: XB, y: PLATE }, 260, onPlate);
    else go({ ...REST }, 380, () => { state = 'mesa'; });
    kick();
  };
  sample.addEventListener('pointerup', release); sample.addEventListener('pointercancel', release);
  stage.tabIndex = 0; stage.setAttribute('role', 'button'); stage.setAttribute('aria-label', TX.labAria);
  let kb = false; stage.addEventListener('focus', () => { kb = stage.matches(':focus-visible'); kick(); }); stage.addEventListener('blur', () => { kb = false; kick(); });
  stage.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); touch(); next(); kick(); });
  function next() { if (anim) return; if (state === 'mesa' && !weighed) go({ x: XB, y: PLATE }, 900, onPlate, 60); else if (state === 'mesa' || state === 'balanza') go({ x: XP, y: MOUTH - 40 }, 1000, drop, 90); else if (state === 'dentro') reset(); }
  const door = stage.parentElement;
  // notas del profe, siempre sobre la balanza: «Pesa la muestra», después «A la probeta» y, mientras tanto, los apuntes a boli: m, V y el cálculo de ρ
  const note = penNote(door, hint, 3.2), ap = $('labNote'), apL = ap.children; let mute = NOHINT, apKey = ''; if (STILL) ap.classList.add('quieto');
  function placeHint() {
    const m = svg.getScreenCTM(), d = door.getBoundingClientRect(); if (!m || !gP) return;
    const side = getComputedStyle(stage).position === 'absolute', haveM = !mute && weighed, haveV = !mute && state === 'dentro' && !anim;
    const apX = side ? d.width * .5 + 14 : 14, room = gP.getBoundingClientRect().left - d.left - 12 - apX, key = Math.round(room) + (side ? 's' : 'c');
    if (key !== apKey) { apKey = key; ap.style.fontSize = ''; const f0 = parseFloat(getComputedStyle(ap).fontSize); ap.style.fontSize = clamp(f0 * room / (ap.scrollWidth + 4), 17, f0).toFixed(1) + 'px'; }   // los apuntes nunca llegan a la probeta
    ap.style.left = apX + 'px'; ap.style.top = (side ? 14 : 10) + 'px'; apL[0].classList.toggle('on', haveM); apL[1].classList.toggle('on', haveV); apL[2].classList.toggle('on', haveV); apL[3].classList.toggle('on', haveV);
    if (mute || anim || drag || (state !== 'mesa' && state !== 'balanza')) { note.set(null); return; }
    const P = (x, y) => { const p = svg.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m); return { x: q.x - d.left, y: q.y - d.top }; };
    const minX = side ? d.width * .5 + 10 : 8, maxX = gP.getBoundingClientRect().left - d.left - 7, c = P(XB + 30, PLATE - 205);
    if (state === 'mesa') note.set({ html: kb ? TX.enter : weighed ? TX.cyl : TX.mass, x: c.x, y: c.y, minX, maxX, fx: .75, fy: 1, to: P(REST.x - 6, BENCH - 80), bend: -.22 });
    else note.set({ html: kb ? TX.enter : TX.cyl, x: c.x, y: c.y, minX, maxX, fx: -.35, fy: 1, to: P(XB - 8, PLATE - 76), bend: .14 });
  }
  return {
    el: stage, layout() { frame(); placeHint(); },
    rects() { const B = (n, g) => { const r = g.getBoundingClientRect(); return { n, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; }; const out = [B('balanza', gB), B('probeta', gP)]; if (state !== 'dentro') out.push(B('muestra', sample.lastChild)); return out; },
    set(st) { anim = null; reset(); if (st !== 'mesa') { pos = { x: XB, y: PLATE }; state = 'balanza'; reading = MASS; stable = true; weighed = true; } if (st === 'dentro') { state = 'dentro'; vol = 60; reading = 0; showRes(true); again.classList.add('on'); } dirty = true; drawInstruments(); place(); placeHint(); },
    tick(dt, now) {
      if (anim) anim.step(now); if (dirty) drawInstruments(); place(); placeHint();
      return !!anim || !!drag || !STILL;
    },
    prime(ms) { // fotograma fijo: estado de la secuencia a los ms dados
      const p = ms % 9000; if (p > 2000) { pos = { x: XB, y: PLATE }; state = 'balanza'; reading = MASS; stable = true; weighed = true; } if (p > 4200) { state = 'dentro'; vol = 60; reading = 0; showRes(true); again.classList.add('on'); }
      dirty = true; drawInstruments(); place(); placeHint();
    },
    hideHint() { mute = true; placeHint(); },
  };
}

/* ═════════ Formulación: encajar un C (+4) con dos O (−2): CO₂, compuesto molecular en proporción 1:2 ═════════ */
function forScene() {
  const stage = $('forStage'), s = $('pvFor'), hint = $('forHint');
  function piecePath(x0, y0, n, u, h, kind) {
    const r = u * .2, w = n * u, rc = 12; let d = '';
    if (kind === 'cat') { d += `M${x0 + rc},${y0} H${x0 + w - rc} Q${x0 + w},${y0} ${x0 + w},${y0 + rc} V${y0 + h}`; for (let i = n - 1; i >= 0; i--) { const c = x0 + (i + .5) * u; d += ` H${c + r} A${r},${r} 0 0 1 ${c - r},${y0 + h}`; } d += ` H${x0} V${y0 + rc} Q${x0},${y0} ${x0 + rc},${y0} Z`; }
    else { d += `M${x0},${y0}`; for (let i = 0; i < n; i++) { const c = x0 + (i + .5) * u; d += ` H${c - r} A${r},${r} 0 0 0 ${c + r},${y0}`; } d += ` H${x0 + w} V${y0 + h - rc} Q${x0 + w},${y0 + h} ${x0 + w - rc},${y0 + h} H${x0 + rc} Q${x0},${y0 + h} ${x0},${y0 + h - rc} Z`; }
    return d;
  }
  function piece(p, x0, y0, n, u, h, kind, sym, charge) {
    const g = el('g', {}, p), c = kind === 'cat' ? ['#ff9b54', '#ffc08f', '#4a1d00'] : ['#58b9ff', '#a7dcff', '#06284d'];
    const id = 'g' + Math.random().toString(36).slice(2), gr = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, el('defs', {}, g));
    el('stop', { offset: 0, 'stop-color': c[1] }, gr); el('stop', { offset: .45, 'stop-color': c[0] }, gr); el('stop', { offset: 1, 'stop-color': c[0] }, gr);
    el('path', { d: piecePath(x0, y0 + 5, n, u, h, kind), fill: '#0d0f2e' }, g);
    el('path', { d: piecePath(x0, y0, n, u, h, kind), fill: `url(#${id})`, stroke: '#0d0f2e', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    el('path', { d: `M${x0 + 14},${y0 + 9} H${x0 + n * u - 14}`, stroke: 'rgba(255,255,255,.6)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    const t = el('text', { x: x0 + n * u / 2, y: y0 + h / 2 + 13, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 36, 'font-weight': 600, fill: c[2] }, g);
    t.textContent = sym; const sp = el('tspan', { 'font-size': 21, dy: -15 }, t); sp.textContent = charge;
    return g;
  }
  const u = 46, h = 68, x0 = 260 - 2 * u, yJ = 182;
  const socket = el('g', {}, s);
  piece(socket, x0, yJ + 4, 2, u, h, 'ani', 'O', '−2'); piece(socket, x0 + 2 * u, yJ + 4, 2, u, h, 'ani', 'O', '−2');
  // huecos libres en rojo mientras falta el catión
  const holes = el('g', {}, s);
  for (let i = 0; i < 4; i++) el('circle', { cx: x0 + (i + .5) * u, cy: yJ + 4, r: u * .2 - 2, fill: 'none', stroke: '#dc2626', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, holes);
  const cat = el('g', { style: 'cursor:pointer;touch-action:none' }, s); noScroll(cat);
  el('rect', { x: x0 - 20, y: yJ - h - 30, width: 4 * u + 40, height: h + 50, fill: 'transparent' }, cat);
  piece(cat, x0, yJ - h, 4, u, h, 'cat', 'C', '+4');
  const card = el('g', { opacity: 0 }, s);
  el('rect', { x: 186, y: 276, width: 148, height: 44, rx: 13, fill: '#fff', stroke: '#a9d3ef', 'stroke-width': 1.5 }, card);
  const f = el('text', { x: 260, y: 306, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 27, 'font-weight': 600, fill: '#24203f' }, card);
  f.textContent = 'CO'; const sb = el('tspan', { 'font-size': 17, dy: 6 }, f); sb.textContent = '2';
  const why = el('text', { x: 260, y: 356, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 24, 'font-weight': 500, fill: '#0c4a6e', opacity: 0 }, s);
  why.textContent = '(+4) + 2 · (−2) = 0';
  let off = { x: 0, y: -92 }, fitted = false, anim = null;
  function frame() { const r = stage.getBoundingClientRect(); if (!r.width) return; const stacked = getComputedStyle(stage).position === 'relative', H = stacked ? 372 : 400, W = H * r.width / r.height; s.setAttribute('viewBox', `${stacked ? 260 - W / 2 : 440 - W} ${stacked ? 2 : -25} ${W} ${H}`); }
  function render() {
    cat.setAttribute('transform', `translate(${off.x.toFixed(1)} ${off.y.toFixed(1)})`);
    const near = Math.max(0, 1 - Math.hypot(off.x, off.y) / 120);
    holes.setAttribute('opacity', fitted ? 0 : (.55 + .45 * near).toFixed(2));
    card.setAttribute('opacity', fitted ? 1 : 0); why.setAttribute('opacity', fitted ? 1 : 0);
  }
  function go(to, ms, then) { const from = { ...off }, t0 = performance.now(); anim = { step(now) { const k = Math.min(1, (now - t0) / (STILL ? 1 : ms)); let e = ease(k); if (to.y === 0 && to.x === 0) e = 1 - Math.pow(1 - k, 3) + (k > .8 ? Math.sin((k - .8) / .2 * Math.PI) * -.03 : 0); off.x = from.x + (to.x - from.x) * e; off.y = from.y + (to.y - from.y) * e; if (k >= 1) { anim = null; then && then(); } } }; }
  const snap = () => { fitted = true; };
  const lift = () => { fitted = false; go({ x: 0, y: -92 }, 500); };
  const toSvg = e => { const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(s.getScreenCTM().inverse()); };
  let drag = null;
  cat.addEventListener('pointerdown', e => { const p = toSvg(e); drag = { dx: off.x - p.x, dy: off.y - p.y }; anim = null; fitted = false; cat.setPointerCapture(e.pointerId); cat.style.cursor = 'pointer'; touch(); kick(); });
  cat.addEventListener('pointermove', e => { if (!drag) return; const p = toSvg(e); off.x = clamp(p.x + drag.dx, -240, 200); off.y = clamp(p.y + drag.dy, -200, 0); touch(); kick(); });
  const release = () => { if (!drag) return; drag = null; cat.style.cursor = 'pointer'; if (Math.hypot(off.x, off.y) < 70) go({ x: 0, y: 0 }, 380, snap); else go({ x: 0, y: -92 }, 450); kick(); };
  cat.addEventListener('pointerup', release); cat.addEventListener('pointercancel', release);
  stage.tabIndex = 0; stage.setAttribute('role', 'button'); stage.setAttribute('aria-label', TX.forAria);
  let kb = false; stage.addEventListener('focus', () => { kb = stage.matches(':focus-visible'); kick(); }); stage.addEventListener('blur', () => { kb = false; kick(); });
  stage.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); touch(); if (anim) return; fitted ? lift() : go({ x: 0, y: 0 }, 800, snap); kick(); });
  function touch() {}
  const door = stage.parentElement;
  // nota del profe bajo las piezas: «Encaja el carbono» con flecha a la pieza; al encajar, «ok» rodeado en verde junto a la fórmula
  const note = penNote(door, hint, 4); let mute = NOHINT;
  function placeHint() {
    const m = s.getScreenCTM(), d = door.getBoundingClientRect(); if (!m) return;
    if (mute || anim || drag) { note.set(null); return; }
    const P = (x, y) => { const p = s.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m); return { x: q.x - d.left, y: q.y - d.top }; };
    const side = getComputedStyle(stage).position === 'absolute', minX = side ? d.width * .5 + 10 : 8;
    if (fitted) { const c = side ? P(397, 258) : P(x0 + 4 * u + 62, yJ + 6); note.set({ html: 'ok', ok: true, x: c.x, y: c.y, minX }); }
    else { const c = P(246, yJ + h + 46); note.set({ html: kb ? TX.enter : TX.fit, x: c.x, y: c.y, minX, fx: 1, fy: -.3, to: P(x0 + 4 * u + 14, yJ - 92 - h / 2 + 6), bend: .3 }); }
  }
  return {
    el: stage, layout() { frame(); placeHint(); },
    rects() { const B = (n, g) => { const r = g.getBoundingClientRect(); return { n, x0: r.left, y0: r.top, x1: r.right, y1: r.bottom }; }; const out = [B('pieza C', cat.querySelector('g')), B('piezas O', socket)]; if (fitted) out.push(B('tarjeta CO2', card), B('texto cargas', why)); return out; },
    set(f) { anim = null; fitted = !!f; off = f ? { x: 0, y: 0 } : { x: 0, y: -92 }; render(); placeHint(); },
    tick(dt, now) { if (anim) anim.step(now); render(); placeHint(); return !!anim || !!drag || !STILL; },
    prime(ms) { const p = ms % 6000; if (p > 2400) { off = { x: 0, y: 0 }; fitted = true; } render(); placeHint(); },
    hideHint() { mute = true; placeHint(); },
  };
}

function kick() { if (!raf) raf = requestAnimationFrame(loop); }
function loop(now) {
  raf = 0; if (!alive) return; const dt = Math.min(.033, (now - last) / 1000 || .016); last = now;
  if (document.hidden) return;
  let more = false;
  for (const sc of scenes) if (vis.get(sc.el) !== false) more = sc.tick(dt, now) || more;
  if (more) kick();
}


// Contorno a boli azul: recuadro trazado a mano alrededor de cada puerta (pulso irregular, esquinas pasadas y una segunda pasada)
function initPen() { const NS = 'http://www.w3.org/2000/svg', wrap = pvEl.querySelector('.doors'), doorsEl = [...pvEl.querySelectorAll('.door')];
    const rnd = seed => () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
    function stroke(w, h, R, pass) {              // un recorrido completo, empezando cerca de la esquina superior izquierda
      const m = 5, pts = [], side = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, Math.round(L / 46)), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; let drift = (R() - .5) * 2.4;
        const bow = (R() - .5) * 3.2;
        for (let i = 0; i <= n; i++) { const t = i / n; drift += (R() - .5) * 1.5; drift *= .78; const o = drift + Math.sin(t * Math.PI) * bow; pts.push([x0 + (x1 - x0) * t + nx * o, y0 + (y1 - y0) * t + ny * o]); } };
      const j = () => (R() - .5) * (pass ? 2.2 : 1.6), a = [m + j(), m + j()], b = [w - m + j(), m + j()], c = [w - m + j(), h - m + j()], d = [m + j(), h - m + j()];
      const over = 7 + R() * 12;
      side(a[0] - over * .6, a[1] + (R() - .5) * 2, b[0], b[1]); side(b[0], b[1], c[0], c[1]); side(c[0], c[1], d[0], d[1]); side(d[0], d[1], a[0] + (R() - .5) * 3, a[1] - over * .5);
      let p = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
      for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; p += ` Q${pts[i][0].toFixed(1)},${pts[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`; }
      const e = pts[pts.length - 1]; return p + ` L${e[0].toFixed(1)},${e[1].toFixed(1)}`; }
    const svgs = doorsEl.map(() => { const v = document.createElementNS(NS, 'svg'); v.setAttribute('class', 'boli'); v.setAttribute('aria-hidden', 'true'); wrap.appendChild(v); return v; });
    let lastKey = '';
    drawPen = () => { const key = doorsEl.map(d => [d.offsetLeft, d.offsetTop, d.offsetWidth, d.offsetHeight].join()).join('|'); if (key === lastKey) return; const first = !lastKey; lastKey = key;
      doorsEl.forEach((d, k) => { const v = svgs[k], w = d.offsetWidth + 14, h = d.offsetHeight + 14; v.style.left = (d.offsetLeft - 7) + 'px'; v.style.top = (d.offsetTop - 7) + 'px'; v.setAttribute('width', w); v.setAttribute('height', h); v.setAttribute('viewBox', `0 0 ${w} ${h}`);
        v.innerHTML = `<defs><filter id="tinta${k}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="${k + 3}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.1"/></filter></defs>`;
        const R = rnd(977 + k * 131);
        [[1.6, .92, 0], [1.1, .42, 1]].forEach(([sw, op, pass]) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', stroke(w, h, R, pass)); p.setAttribute('stroke-width', sw); p.setAttribute('opacity', op); p.setAttribute('filter', `url(#tinta${k})`); v.appendChild(p);
          const len = Math.ceil(p.getTotalLength()); p.style.setProperty('--len', len); p.style.setProperty('--dur', (first ? 3.4 + pass * .4 : 0) + 's'); p.style.setProperty('--del', (first ? 1 + k * 1.5 + pass * 3.2 : 0) + 's'); }); }); };
  }

document.addEventListener('visibilitychange', () => { last = performance.now(); kick(); }, sig);
const io = new IntersectionObserver(es => { for (const e of es) vis.set(e.target, e.isIntersecting); kick(); });
const ro = new ResizeObserver(() => { alignGrid(); drawPen(); for (const sc of scenes) sc.layout(); kick(); });
function add(name, sc) {
  scenes.push(sc); (window.__b ||= {})[name] = sc;
  sc.layout(); io.observe(sc.el); ro.observe(sc.el);
  if (FIX !== null) sc.prime(FIX);
  if (NOHINT) sc.hideHint();
  kick();
}

// El lema se escribe palabra a palabra, a la velocidad de una mano, y al acabar se subraya la palabra marcada.
{ const lema = pvEl.querySelector('.lema'); let t = .7;
  for (const n of [...lema.childNodes]) {
    const put = w => { const wd = Math.max(.12, w.textContent.length * .05); w.style.setProperty('--wd', wd.toFixed(2) + 's'); w.style.setProperty('--dl', t.toFixed(2) + 's'); t += wd + .07; };
    if (n.nodeType === 3) { const fr = document.createDocumentFragment(); for (const part of n.textContent.split(/(\s+)/)) { if (!part) continue; if (/^\s+$/.test(part)) { fr.append(' '); continue; } const w = document.createElement('span'); w.className = 'pw'; w.textContent = part; put(w); fr.append(w); } n.replaceWith(fr); }
    else { n.classList.add('pw'); put(n); lema.style.setProperty('--ul', (t + .1).toFixed(2) + 's'); } } 
  // el signo que sigue a la palabra subrayada no se queda solo en otra línea
  const sub = lema.querySelector('.sub-boli'), after = sub?.nextSibling;
  if (after && after.nodeType === 1) { const nb = document.createElement('span'); nb.style.whiteSpace = 'nowrap'; sub.before(nb); nb.append(sub, after); } }

// El borde inferior del buscador coincide con la base de las letras de «SimulaCiencia».
const hero = pvEl.querySelector('.hero'), col = hero.lastElementChild, sr = col.querySelector('.search'), probe = document.createElement('b');
probe.style.cssText = 'display:inline-block;width:0;height:0'; pvEl.querySelector('.brand .cie').appendChild(probe);
const fit = () => { col.style.alignSelf = ''; col.style.marginTop = ''; if (PRERENDER || getComputedStyle(hero).gridTemplateColumns.split(' ').length < 2) return; col.style.alignSelf = 'start'; col.style.marginTop = Math.max(0, probe.getBoundingClientRect().bottom - sr.getBoundingClientRect().bottom) + 'px'; };
fit(); addEventListener('resize', fit, sig); document.fonts.ready.then(() => alive && fit());
col.addEventListener('animationend', e => { if (e.target === col) fit(); }, sig);   // mientras entra, la columna está desplazada y la medida no vale

// Buscador: frase corta donde no cabe la larga y «/» para ir a él.
const input = sr.querySelector('input'), long = input.placeholder, mq = matchMedia('(max-width: 1000px)');
const ph = () => { input.placeholder = mq.matches ? input.dataset.short : long; }; ph(); mq.addEventListener('change', ph, sig);
addEventListener('keydown', e => { if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); input.focus(); } }, sig);

// Botones con imán: el botón de la puerta se acerca un poco al cursor.
if (!STILL && matchMedia('(hover: hover) and (pointer: fine)').matches) pvEl.querySelectorAll('.door').forEach(d => {
  const b = d.querySelector('.go');
  d.addEventListener('pointermove', e => { if (e.buttons) return; const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), near = Math.abs(dx) < r.width / 2 + 46 && Math.abs(dy) < r.height / 2 + 46; b.style.transform = near ? `translate(${clamp(dx * .16, -8, 8)}px, ${clamp(dy * .22, -6, 6)}px)` : ''; });
  d.addEventListener('pointerleave', () => { b.style.transform = ''; });
});

alignGrid();
// Las escenas escriben con las letras de la web: se espera a tenerlas (sin pasar de 1,5 s).
const fonts = ['700 60px "Bricolage Grotesque Variable"', '700 28px Caveat', '700 16px "Atkinson Hyperlegible"', '500 13px "JetBrains Mono"', '600 36px Fredoka'].map(f => document.fonts.load(f).catch(() => {}));
Promise.race([Promise.all(fonts), new Promise(ok => setTimeout(ok, 1500))]).then(() => {
  if (!alive) return;
  fit(); if (!PRERENDER) { initPen(); drawPen(); }
  add('gas', gasScene()); add('for', forScene());
  // La balanza y la probeta pesan 75 kB: llegan aparte, cuando la portada ya se ve.
  Promise.all([import('../lab/fondo-densidad.js'), import('../lab/probeta-densidad.js'), import('../lab/balanza-densidad.js'), import('../lab/muestra-densidad.js')])
    .then(() => { if (alive && window.LAB) add('lab', labScene(window.LAB)); })
    .catch(() => {});
});

return () => {
  alive = false; stop.abort(); io.disconnect(); ro.disconnect();
  if (raf) cancelAnimationFrame(raf);
  delete window.__b;
};
}
