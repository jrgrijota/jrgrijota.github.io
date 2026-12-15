// «Puertas vivas» de la portada: una puerta por familia, cada una con una escena en
// bucle lento que cuenta algo verdadero.
//   Simulaciones: gas en un cilindro con émbolo; a temperatura constante, P · V no cambia.
//   Prácticas: la muestra se pesa (27,4 g), cae en la probeta y el agua sube de 50 a
//              60 mL. Balanza, probeta y muestra de la biblioteca de materiales (src/lab/).
//   Formulación: un Mg²⁺ encaja con dos Cl⁻ y da MgCl₂, con las piezas del entrenador.
// Con «reducir movimiento» las escenas quedan quietas en un fotograma que se entiende.
// Fuera de la pantalla o con la pestaña oculta no se dibuja nada.
// ?t=<ms> en la dirección fija un fotograma (para capturas).
import { L } from '../i18n.js';
import { familyPath, simPath } from '../paths.js';
import { FAMILIES, familyCount } from '../data/families.js';

const NS = 'http://www.w3.org/2000/svg';
function el(t, a, p) {
  const e = document.createElementNS(NS, t);
  for (const k in a) e.setAttribute(k, a[k]);
  if (p) p.appendChild(e);
  return e;
}

const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true" class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

// Una puerta. `links`: [[texto, href, externo?]].
function door({ fam, count, tag, title, text, linksLabel, links, button, buttonShort, scene, sceneBg, lang }) {
  const F = FAMILIES[fam];
  const href = familyPath(F.page, lang);
  const lk = links
    .map(([t, h, ext]) => `<a href="${h}"${ext ? '' : ' data-route'} class="font-bold text-[#334155] underline-offset-4 hover:text-[#0f172a] hover:underline">${t}</a>`)
    .join(' · ');
  return `
    <article class="door door-${fam} group relative flex overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_1px_2px_rgba(15,23,42,.05),0_10px_28px_-14px_rgba(15,23,42,.2)] transition-[transform,box-shadow] duration-200 max-md:flex-row md:flex-col md:hover:-translate-y-[3px] md:hover:shadow-[0_2px_4px_rgba(15,23,42,.06),0_18px_36px_-16px_rgba(15,23,42,.3)]">
      <a href="${href}" data-route tabindex="-1" aria-hidden="true" class="door-scene relative block shrink-0 overflow-hidden max-md:w-[7.75rem] md:aspect-[16/10]" style="background:${sceneBg}">
        <span class="door-tag absolute left-3 top-3 z-[2] rounded-full px-2.5 py-1 text-[0.95rem] font-bold uppercase tracking-[0.04em] max-md:hidden">${tag}</span>
        ${scene}
      </a>
      <div class="flex min-w-0 flex-1 flex-col px-4 py-3 md:px-[1.375rem] md:pb-[1.375rem] md:pt-[1.125rem]">
        <p class="text-[0.8rem] font-bold uppercase tracking-[0.07em] md:text-[0.95rem]" style="color:${fam === 'for' ? '#4b3fb8' : F.color}">${count}</p>
        <h2 class="font-display mt-0.5 text-[1.3rem] font-bold leading-[1.1] text-[#0f172a] md:mt-1 md:text-[1.7rem]">${title}</h2>
        <p class="mt-2 text-base leading-relaxed text-[#334155] max-md:hidden">${text}</p>
        <p class="mt-auto border-t border-dashed border-[#e2e8f0] pt-3 text-[0.95rem] leading-snug text-[#64748b] max-md:hidden">${linksLabel} ${lk}</p>
        <a href="${href}" data-route class="door-button mt-2.5 flex min-h-11 items-center justify-between gap-2 rounded-xl px-4 text-base font-bold text-white transition-colors md:mt-4 md:min-h-[3.125rem] md:justify-center md:text-[1.05rem]">
          <span><span class="max-lg:hidden">${button}</span><span class="lg:hidden">${buttonShort}</span></span>${ARROW}
        </a>
      </div>
    </article>`;
}

export function doorsMarkup({ nSim, nLab, nFor, lang }) {
  return `
  <div class="doors grid gap-3 md:grid-cols-3 md:gap-4 lg:gap-6">
    ${door({
      fam: 'sim',
      lang,
      count: familyCount('sim', nSim),
      tag: FAMILIES.sim.name(),
      title: L('Ver lo invisible', 'See the invisible'),
      text: L('Moléculas, campos y electrones que en el laboratorio no se ven. Cambias un valor y miras qué pasa, a la velocidad que necesitas.', 'Molecules, fields and electrons you can’t see in the lab. Change a value and watch what happens, at the speed you need.'),
      linksLabel: L('Las más usadas:', 'Most used:'),
      links: [['Cambios de estado', simPath('sim-cambios-estado', lang)], ['Densidad', simPath('sim-densidad', lang)], ['Espectros', simPath('sim-espectros', lang)]],
      button: L('Explorar las simulaciones', 'Explore the simulations'),
      buttonShort: L('Explorar', 'Explore'),
      sceneBg: '#fff',
      scene: '<canvas data-door="gas" aria-hidden="true" class="absolute inset-0 block h-full w-full"></canvas>',
    })}
    ${door({
      fam: 'lab',
      lang,
      count: `${nLab} ${nLab === 1 ? L('práctica', 'practical') : L('prácticas', 'practicals')}<span class="max-lg:hidden"> ${L('de laboratorio', '')}</span>`,
      tag: L('Laboratorio virtual', 'Virtual lab'),
      title: L('Medir como en el laboratorio', 'Measure like in the lab'),
      text: L('Montas, mides y apuntas con material de verdad: cada medida con su instrumento y su incertidumbre, y la práctica revisa el cuaderno.', 'Set up, measure and record with real equipment: every reading has its instrument and its uncertainty, and the practical checks the notebook.'),
      linksLabel: L('Para empezar:', 'To start:'),
      links: [['Densidad de un sólido', simPath('sim-practica-densidad', lang)], ['Ley de Hooke', simPath('sim-practica-hooke', lang)]],
      button: L('Entrar al laboratorio', 'Enter the lab'),
      buttonShort: L('Entrar', 'Enter'),
      sceneBg: '#eef2f5',
      scene: '<svg data-door="lab" viewBox="150 160 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="absolute inset-0 block h-full w-full"></svg>',
    })}
    ${door({
      fam: 'for',
      lang,
      count: `${nFor} ${nFor === 1 ? FAMILIES.for.one() : FAMILIES.for.many()}<span class="max-lg:hidden"> ${L('de formulación', '')}</span>`,
      tag: L('Entrenadores', 'Trainers'),
      title: L('Formular hasta dominarlo', 'Formulate until you master it'),
      text: L('Inorgánica y orgánica con piezas que enseñan por qué la fórmula es así. Modo clase para el proyector y hojas para imprimir.', 'Inorganic and organic, with pieces that show why the formula is what it is. Class mode for the projector and printable sheets.'),
      linksLabel: L('Elige:', 'Choose:'),
      links: [['Inorgánica', 'https://jrgrijota.github.io/entrenador-formulacion/', true], ['Orgánica', 'https://jrgrijota.github.io/entrenador-formulacion-organica/', true]],
      button: L('Empezar a practicar', 'Start practising'),
      buttonShort: L('Practicar', 'Practise'),
      sceneBg: 'radial-gradient(120% 90% at 30% 0%, #2a2470, #191b4a)',
      scene: '<svg data-door="for" viewBox="0 0 520 325" preserveAspectRatio="xMidYMid meet" aria-hidden="true" class="absolute inset-0 block h-full w-full"></svg>',
    })}
  </div>`;
}

// ===== Simulaciones: gas en un cilindro con émbolo; las moléculas se ven, el gas no =====
function gasScene(cv, ctx) {
  const cx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1;
  function measure() {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = cv.clientWidth;
    H = cv.clientHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  measure();
  const N = 34, mol = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < N; i++) mol.push({ x: rnd(), y: rnd(), a: rnd() * 6.283, v: 0.55 + rnd() * 0.5, c: i % 3 });
  let last = null;
  return {
    measure,
    draw(t) {
      if (!W) return;
      const dt = last === null ? 16 : Math.min(48, t - last);
      last = t;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, W, H);
      cx.strokeStyle = '#e8eef5';
      cx.lineWidth = 1;
      for (let x = 0; x < W; x += 22) { cx.beginPath(); cx.moveTo(x + 0.5, 0); cx.lineTo(x + 0.5, H); cx.stroke(); }
      for (let y = 0; y < H; y += 22) { cx.beginPath(); cx.moveTo(0, y + 0.5); cx.lineTo(W, y + 0.5); cx.stroke(); }
      const narrow = W < 200;
      const u = narrow ? Math.min(W / 210, H / 215) : Math.min(W / 380, H / 225);
      const bx = (narrow ? W * 0.5 : W * 0.4) - 92 * u, bw = 184 * u, base = H - 22 * u;
      const phase = ctx.still ? 0.35 : (Math.sin(t / 2600) + 1) / 2;
      const top = base - (150 - 50 * phase) * u; // el émbolo sube y baja
      cx.fillStyle = 'rgba(0,200,255,.07)';
      cx.fillRect(bx, top, bw, base - top);
      // Misma temperatura: la rapidez media no cambia al comprimir; solo chocan más a menudo.
      for (const m of mol) {
        if (!ctx.still) {
          const k = dt / 16.7;
          m.x += Math.cos(m.a) * m.v * 0.0045 * k;
          m.y += Math.sin(m.a) * m.v * 0.0063 * k;
        }
        if (m.x < 0) { m.x = -m.x; m.a = Math.PI - m.a; }
        if (m.x > 1) { m.x = 2 - m.x; m.a = Math.PI - m.a; }
        if (m.y < 0) { m.y = -m.y; m.a = -m.a; }
        if (m.y > 1) { m.y = 2 - m.y; m.a = -m.a; }
        const px = bx + 9 * u + m.x * (bw - 18 * u), py = top + 9 * u + m.y * (base - top - 18 * u);
        cx.beginPath(); cx.arc(px, py, 5.2 * u, 0, 7);
        cx.fillStyle = m.c === 0 ? '#7c3aed' : '#0369a1'; cx.fill();
        cx.beginPath(); cx.arc(px - 1.6 * u, py - 1.8 * u, 1.6 * u, 0, 7);
        cx.fillStyle = 'rgba(255,255,255,.55)'; cx.fill();
      }
      cx.strokeStyle = '#1e293b'; cx.lineWidth = 3 * u; cx.lineCap = 'round';
      cx.beginPath(); cx.moveTo(bx, base - 175 * u); cx.lineTo(bx, base); cx.lineTo(bx + bw, base); cx.lineTo(bx + bw, base - 175 * u); cx.stroke();
      cx.fillStyle = '#94a3b8'; cx.fillRect(bx + 2 * u, top - 12 * u, bw - 4 * u, 12 * u);
      cx.fillStyle = '#cbd5e1'; cx.fillRect(bx + 2 * u, top - 12 * u, bw - 4 * u, 4 * u);
      cx.fillStyle = '#64748b'; cx.fillRect(bx + bw / 2 - 5 * u, top - 60 * u, 10 * u, 48 * u);
      if (!narrow) {
        // V de 0,60 a 1,00 L y P = 1 / V: el producto vale siempre 1 atm · L.
        const v = 0.6 + (0.4 * (top - (base - 150 * u))) / (50 * u);
        cx.font = `500 ${13 * u}px "JetBrains Mono", ui-monospace, monospace`;
        cx.fillStyle = '#0f172a'; cx.textAlign = 'left';
        cx.fillText(`P  ${(1 / v).toFixed(2).replace('.', ',')} atm`, bx + bw + 12 * u, base - 110 * u);
        cx.fillText(`V  ${v.toFixed(2).replace('.', ',')} L`, bx + bw + 12 * u, base - 88 * u);
        cx.fillStyle = '#64748b';
        cx.fillText('P · V = 1,00', bx + bw + 12 * u, base - 58 * u);
      }
    },
  };
}

// ===== Prácticas: se pesa la muestra, cae en la probeta y el agua sube =====
function labScene(s, ctx, LAB) {
  function frame() {
    s.setAttribute('viewBox', s.clientWidth < 200 ? '552 150 176 410' : '150 160 640 400');
  }
  frame();
  LAB.fondoDensidad(s, { placas: [{ x: 300, texto: 'Balanza · 0,1 g' }, { x: 640, texto: 'Probeta · 1 mL' }] });
  let gB = null, gP = null, gM = null;
  const CYCLE = 6400, XB = 345, XP = 640, PLATE = 552 - 133;
  let lastKey = '';
  return {
    measure: frame,
    draw(now) {
      const t = ctx.fixed ?? (ctx.still ? 5200 : now % CYCLE);
      // 0-1600 en la balanza · 1600-2600 vuela a la boca · 2600-3200 cae · 3200-4000 sube el agua · 4000-6400 lectura
      const fly = Math.min(1, Math.max(0, (t - 1600) / 1000));
      const fall = Math.min(1, Math.max(0, (t - 2600) / 600));
      const rise = Math.min(1, Math.max(0, (t - 3200) / 800));
      const inside = fall >= 1;
      // Quieto en la balanza o en la lectura: no se vuelve a dibujar.
      const key = fly === 0 ? 'b' : rise >= 1 ? 'l' : '';
      if (key && key === lastKey) return;
      lastKey = key;
      gB?.remove(); gP?.remove(); gM?.remove(); gM = null;
      gB = LAB.balanzaDensidad(s, { x: XB, y: 552, lectura: fly > 0 ? 0 : 27.4 });
      gP = LAB.probetaDensidad(s, {
        x: XP, y: 552, cap: 100,
        volumen: 50 + 10 * (1 - Math.pow(1 - rise, 3)),
        muestra: inside ? { w: 26, h: 56, forma: 1 } : null,
        burbujas: inside && rise < 1 ? [{ u: 0.3, v: 0.5, r: 3 }, { u: 0.7, v: 0.25, r: 2 }] : [],
      });
      if (!inside) {
        let x, y, turn;
        if (fly === 0) { x = XB; y = PLATE; turn = 0; }
        else if (fall === 0) { const k = fly * fly * (3 - 2 * fly); x = XB + (XP - XB) * k; y = PLATE + (119 - PLATE) * k - Math.sin(k * Math.PI) * 80; turn = k * 10; }
        else { x = XP; y = 119 + fall * fall * 410; turn = 10 - fall * 10; }
        gM = LAB.muestraDensidad(s, { x, y, ancho: 26, alto: 56, forma: 1, giro: turn });
      }
    },
  };
}

// ===== Formulación: Mg²⁺ baja y encaja con dos Cl⁻ (piezas del entrenador) =====
function forScene(s, ctx) {
  function piecePath(x, y, n, u, h, kind) {
    const r = u * 0.2, w = n * u, rc = 12;
    let d = '';
    if (kind === 'cat') {
      d += `M${x + rc},${y} H${x + w - rc} Q${x + w},${y} ${x + w},${y + rc} V${y + h}`;
      for (let i = n - 1; i >= 0; i--) { const c = x + (i + 0.5) * u; d += ` H${c + r} A${r},${r} 0 0 1 ${c - r},${y + h}`; }
      d += ` H${x} V${y + rc} Q${x},${y} ${x + rc},${y} Z`;
    } else {
      d += `M${x},${y}`;
      for (let i = 0; i < n; i++) { const c = x + (i + 0.5) * u; d += ` H${c - r} A${r},${r} 0 0 0 ${c + r},${y}`; }
      d += ` H${x + w} V${y + h - rc} Q${x + w},${y + h} ${x + w - rc},${y + h} H${x + rc} Q${x},${y + h} ${x},${y + h - rc} Z`;
    }
    return d;
  }
  function piece(p, x, y, n, u, h, kind, sym, charge) {
    const g = el('g', {}, p);
    const col = kind === 'cat' ? ['#ff9b54', '#c2561a', '#4a1d00'] : ['#58b9ff', '#1f74c4', '#06284d'];
    el('path', { d: piecePath(x, y + 4, n, u, h, kind), fill: '#0d0f2e' }, g);
    el('path', { d: piecePath(x, y, n, u, h, kind), fill: col[0], stroke: '#0d0f2e', 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
    el('path', { d: `M${x + 12},${y + 9} H${x + n * u - 12}`, stroke: 'rgba(255,255,255,.45)', 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    const t = el('text', { x: x + (n * u) / 2, y: y + h / 2 + 13, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 36, 'font-weight': 600, fill: col[2] }, g);
    t.textContent = sym;
    const sp = el('tspan', { 'font-size': 21, dy: -15 }, t);
    sp.textContent = charge;
    return g;
  }
  for (let i = 0; i < 26; i++) el('circle', { cx: (i * 97) % 520, cy: (i * 53) % 325, r: i % 4 === 0 ? 1.6 : 1, fill: '#b9bde8', opacity: 0.35 }, s);
  const u = 92, h = 68, x0 = 260 - u, yJ = 182;
  piece(s, x0, yJ + 4, 1, u, h, 'ani', 'Cl', '−');
  piece(s, x0 + u, yJ + 4, 1, u, h, 'ani', 'Cl', '−');
  const cat = el('g', {}, s);
  piece(cat, x0, yJ - h, 2, u, h, 'cat', 'Mg', '2+');
  const card = el('g', { opacity: 0 }, s);
  el('rect', { x: 196, y: 272, width: 128, height: 40, rx: 12, fill: '#fff8ec' }, card);
  const f = el('text', { x: 260, y: 300, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 25, 'font-weight': 600, fill: '#24203f' }, card);
  f.textContent = 'MgCl';
  const sb = el('tspan', { 'font-size': 16, dy: 6 }, f);
  sb.textContent = '2';
  const ok = el('g', { opacity: 0 }, s);
  el('circle', { cx: 356, cy: 292, r: 14, fill: '#2fd39a' }, ok);
  el('path', { d: 'M349 292 l5 5 l9 -10', fill: 'none', stroke: '#0c5a3f', 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ok);
  function frame() {
    const narrow = s.clientWidth < 200;
    s.setAttribute('viewBox', narrow ? '130 40 260 300' : '0 0 520 325');
    s.setAttribute('preserveAspectRatio', narrow ? 'xMidYMid slice' : 'xMidYMid meet');
  }
  frame();
  const CYCLE = 4800;
  return {
    measure: frame,
    draw(now) {
      const t = ctx.fixed ?? (ctx.still ? 3600 : now % CYCLE);
      // 0-900 arriba · 900-1700 baja con rebote · 1700-4300 encajado · 4300-4800 se separa
      let dy;
      if (t < 900) dy = -86;
      else if (t < 1700) { const k = (t - 900) / 800; dy = -86 * Math.pow(1 - k, 3) + (k > 0.85 ? Math.sin(((k - 0.85) / 0.15) * Math.PI) * -5 : 0); }
      else if (t < 4300) dy = 0;
      else dy = -86 * ((t - 4300) / 500);
      cat.setAttribute('transform', `translate(0 ${dy.toFixed(1)})`);
      card.setAttribute('opacity', t > 1800 && t < 4300 ? Math.min(1, (t - 1800) / 300) : 0);
      ok.setAttribute('opacity', t > 2100 && t < 4300 ? 1 : 0);
    },
  };
}

// Arranca las tres escenas dentro de `root`. Devuelve la función que las para.
export function startDoors(root) {
  const q = new URLSearchParams(location.search);
  const fixed = q.has('t') ? +q.get('t') : null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = { still: fixed !== null || reduce.matches || q.has('quieto'), fixed };
  const scenes = [];
  const gas = root.querySelector('[data-door="gas"]');
  const lab = root.querySelector('[data-door="lab"]');
  const form = root.querySelector('[data-door="for"]');
  if (gas) scenes.push(gasScene(gas, ctx));
  if (form) scenes.push(forScene(form, ctx));
  let raf = 0, alive = true, visible = true;
  const t0 = performance.now();
  const tick = (now) => {
    raf = 0;
    if (!alive) return;
    for (const s of scenes) s.draw(now - t0);
    if (!ctx.still && visible && !document.hidden) raf = requestAnimationFrame(tick);
  };
  const kick = () => { if (alive && !raf) raf = requestAnimationFrame(tick); };
  // La balanza y la probeta pesan 75 kB: llegan aparte, cuando la portada ya se ve.
  if (lab) {
    Promise.all([import('../lab/fondo-densidad.js'), import('../lab/probeta-densidad.js'), import('../lab/balanza-densidad.js'), import('../lab/muestra-densidad.js')])
      .then(() => {
        if (!alive || !window.LAB) return;
        scenes.push(labScene(lab, ctx, window.LAB));
        kick();
      })
      .catch(() => {});
  }
  const onResize = () => { for (const s of scenes) s.measure(); kick(); };
  const onVisibility = () => kick();
  const onMotion = () => { ctx.still = fixed !== null || reduce.matches; kick(); };
  addEventListener('resize', onResize);
  document.addEventListener('visibilitychange', onVisibility);
  reduce.addEventListener?.('change', onMotion);
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        visible = entries.some((e) => e.isIntersecting);
        kick();
      })
    : null;
  io?.observe(root);
  kick();
  return () => {
    alive = false;
    if (raf) cancelAnimationFrame(raf);
    removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibility);
    reduce.removeEventListener?.('change', onMotion);
    io?.disconnect();
  };
}
