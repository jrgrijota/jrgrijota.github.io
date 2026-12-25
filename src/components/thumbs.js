// Miniaturas SVG de las tarjetas del catálogo: un esquema de lo que se ve en cada
// simulación, no una captura. Son decorativas (aria-hidden): el título y la
// descripción de la tarjeta ya dicen qué es. Lienzo de 320 × 180.
//
// Colores: tinta #0f172a, gris #64748b, azul #0369a1 (Física), naranja #c2410c
// (Química) y violeta #6d28d9.

const MONO = `font-family="'JetBrains Mono', ui-monospace, monospace"`;

// Flecha con punta propia (sin <marker>, para no repetir ids entre tarjetas).
function arrow(x1, y1, x2, y2, color, width = 2.5) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 8;
  const p1 = [x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)];
  const p2 = [x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)];
  const f = (n) => n.toFixed(1);
  return `<line x1="${x1}" y1="${y1}" x2="${f(x2 - 5 * Math.cos(a))}" y2="${f(y2 - 5 * Math.sin(a))}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/><path d="M${x2} ${y2}L${f(p1[0])} ${f(p1[1])}L${f(p2[0])} ${f(p2[1])}Z" fill="${color}"/>`;
}

// Mini tabla periódica del entrenador: casillas que se colorean por familia (lo
// dominado), el resto en azul pizarra y la casilla dorada que se pregunta.
function tablaThumb() {
  const fam = { 1: '#ff6b6b', 2: '#ff9f43', 13: '#e0b084', 14: '#a9b8cc', 15: '#25d0b0', 16: '#ff7eb3', 17: '#86d94f', 18: '#55dcff' };
  const hecho = new Set(['1-1', '2-1', '3-1', '4-1', '2-2', '3-2', '1-18', '2-18', '3-18', '2-17', '3-17', '4-17', '2-16', '2-15', '2-14', '4-8', '4-11', '3-13']);
  const c = 13, g = 2, x0 = 160 - (18 * (c + g) - g) / 2, y0 = 26;
  let r = '';
  for (let f = 1; f <= 7; f++) for (let k = 1; k <= 18; k++) {
    if ((f === 1 && k > 1 && k < 18) || (f <= 3 && k > 2 && k < 13)) continue;
    const x = x0 + (k - 1) * (c + g), y = y0 + (f - 1) * (c + g), clave = `${f}-${k}`;
    const col = clave === '5-6' ? '#ffd84a' : hecho.has(clave) ? (k > 2 && k < 13 ? '#5b8cff' : fam[k] || '#e8eef5') : '#1d4a72';
    r += `<rect x="${x}" y="${y}" width="${c}" height="${c}" rx="3" fill="${col}"${clave === '5-6' ? ' stroke="#fff" stroke-width="2"' : ''}/>`;
  }
  for (let k = 3; k <= 17; k++) for (let f = 0; f < 2; f++) r += `<rect x="${x0 + (k - 1) * (c + g)}" y="${y0 + 7 * (c + g) + 6 + f * (c + g)}" width="${c}" height="${c}" rx="3" fill="#1d4a72" opacity=".7"/>`;
  return `<rect width="320" height="180" fill="#0b2236"/>${r}
    <text x="${x0 + 5 * (c + g) + c / 2}" y="${y0 + 4 * (c + g) + 10}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="10" font-weight="600" fill="#3d2a00">?</text>
    <g font-family="Fredoka, sans-serif" font-weight="600" text-anchor="middle" fill="#0b2236" font-size="8"><text x="${x0 + c / 2}" y="${y0 + 9.5}">H</text><text x="${x0 + 17 * (c + g) + c / 2}" y="${y0 + 9.5}">He</text><text x="${x0 + 7 * (c + g) + c / 2}" y="${y0 + 3 * (c + g) + 9.5}">Fe</text></g>`;
}

const THUMBS = {
  'ent-tabla': tablaThumb(),

  // Entrenadores de formulación: fondo índigo como el entrenador, piezas de carga
  // (catión naranja con salientes abajo, aniones azules con huecos arriba).
  'ent-inorganica': `
    <rect width="320" height="180" fill="#211d5c"/>
    <circle cx="40" cy="30" r="1.4" fill="#b9bde8" opacity=".5"/><circle cx="282" cy="44" r="1.4" fill="#b9bde8" opacity=".5"/><circle cx="262" cy="150" r="1" fill="#b9bde8" opacity=".5"/><circle cx="58" cy="140" r="1" fill="#b9bde8" opacity=".5"/>
    <path d="M110 52H210V88H197A10 10 0 0 0 177 88H143A10 10 0 0 0 123 88H110Z" fill="#ff9b54" stroke="#0d0f2e" stroke-width="3" stroke-linejoin="round"/>
    <text x="160" y="80" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="24" font-weight="600" fill="#4a1d00">Mg<tspan font-size="14" dy="-10">2+</tspan></text>
    <path d="M110 92H123A10 10 0 0 0 143 92H160V128H110Z" fill="#58b9ff" stroke="#0d0f2e" stroke-width="3" stroke-linejoin="round"/>
    <path d="M160 92H177A10 10 0 0 0 197 92H210V128H160Z" fill="#58b9ff" stroke="#0d0f2e" stroke-width="3" stroke-linejoin="round"/>
    <text x="135" y="119" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="600" fill="#06284d">Cl<tspan font-size="13" dy="-8">−</tspan></text>
    <text x="185" y="119" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="20" font-weight="600" fill="#06284d">Cl<tspan font-size="13" dy="-8">−</tspan></text>
    <rect x="124" y="140" width="72" height="26" rx="8" fill="#fff8ec"/>
    <text x="160" y="159" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="17" font-weight="600" fill="#24203f">MgCl<tspan font-size="11" dy="4">2</tspan></text>`,

  // Butan-2-ol: cadena principal numerada en dorado y el –OH en rojo.
  'ent-organica': `
    <rect width="320" height="180" fill="#211d5c"/>
    <circle cx="40" cy="30" r="1.4" fill="#b9bde8" opacity=".5"/><circle cx="286" cy="150" r="1.4" fill="#b9bde8" opacity=".5"/>
    <path d="M70 118L125 88L180 118L235 88" fill="none" stroke="#ffc23d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M125 88V46" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
    <circle cx="70" cy="118" r="15" fill="#3a3f63" stroke="#0d0f2e" stroke-width="2.5"/><circle cx="125" cy="88" r="15" fill="#3a3f63" stroke="#0d0f2e" stroke-width="2.5"/><circle cx="180" cy="118" r="15" fill="#3a3f63" stroke="#0d0f2e" stroke-width="2.5"/><circle cx="235" cy="88" r="15" fill="#3a3f63" stroke="#0d0f2e" stroke-width="2.5"/>
    <g font-family="Fredoka, sans-serif" font-weight="600" text-anchor="middle"><text x="70" y="124" font-size="16" fill="#fff">C</text><text x="125" y="94" font-size="16" fill="#fff">C</text><text x="180" y="124" font-size="16" fill="#fff">C</text><text x="235" y="94" font-size="16" fill="#fff">C</text>
    <text x="70" y="152" font-size="13" fill="#ffc23d">1</text><text x="125" y="122" font-size="13" fill="#ffc23d">2</text><text x="180" y="152" font-size="13" fill="#ffc23d">3</text><text x="235" y="122" font-size="13" fill="#ffc23d">4</text></g>
    <circle cx="125" cy="34" r="17" fill="#e4572e" stroke="#0d0f2e" stroke-width="2.5"/>
    <text x="125" y="39" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="600" fill="#fff">OH</text>`,

  // Bloque en un líquido: empuje hacia arriba y peso hacia abajo.
  'sim-arquimedes': `
    <rect x="70" y="86" width="180" height="74" fill="#bae6fd"/>
    <path d="M70 86q22.5 -5 45 0t45 0t45 0t45 0" fill="none" stroke="#0284c7" stroke-width="1.5"/>
    <path d="M70 40V160H250V40" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="135" y="62" width="50" height="46" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
    ${arrow(160, 85, 160, 28, '#0369a1')}
    ${arrow(160, 85, 160, 142, '#c2410c')}
    <circle cx="160" cy="85" r="3" fill="#0f172a"/>
    <text x="168" y="38" ${MONO} font-size="13" fill="#0369a1">E</text>
    <text x="168" y="140" ${MONO} font-size="13" fill="#c2410c">P</text>`,

  // Balanza de brazos equilibrada: la misma masa de corcho (mucho volumen) y de plomo (poco).
  'sim-densidad': `
    <path d="M160 52V150M132 150H188" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 52H250" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="160" cy="52" r="5" fill="#0f172a"/>
    <path d="M80 52L66 100M80 52L94 100M240 52L226 100M240 52L254 100" stroke="#64748b" stroke-width="1.2"/>
    <path d="M56 100H104M216 100H264" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <rect x="60" y="56" width="40" height="42" rx="2" fill="#d6b48c" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="231" y="83" width="18" height="15" rx="1" fill="#64748b" stroke="#0f172a" stroke-width="1.5"/>
    <text x="80" y="122" text-anchor="middle" ${MONO} font-size="12" fill="#475569">1 kg</text>
    <text x="240" y="122" text-anchor="middle" ${MONO} font-size="12" fill="#475569">1 kg</text>`,

  // Práctica de densidad: probeta con agua y la muestra (ciruela) sumergida, y la
  // balanza electrónica con su lectura.
  'sim-practica-densidad': `
    <rect x="56" y="104" width="108" height="6" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M110 110V118" stroke="#0f172a" stroke-width="3"/>
    <path d="M40 160L48 118H172L180 160Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="66" y="128" width="88" height="24" rx="3" fill="#0f172a"/>
    <text x="110" y="145" text-anchor="middle" ${MONO} font-size="14" font-weight="500" fill="#7dd3fc">52,6 g</text>
    <rect x="226" y="72" width="40" height="84" fill="#bae6fd"/>
    <path d="M226 72q20 6 40 0" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
    <path d="M237 126l11 -7l10 5l-1 27l-13 4l-8 -7z" fill="#7c2d4f" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M222 20H270M226 20V156H266V20" fill="none" stroke="#0f172a" stroke-width="2"/>
    <path d="M214 160H278" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <g stroke="#475569" stroke-width="1.2">
      <path d="M266 36h-10M266 52h-6M266 68h-10M266 84h-6M266 100h-10M266 116h-6M266 132h-10M266 148h-6"/>
    </g>
    <text x="276" y="72" ${MONO} font-size="11" fill="#475569">mL</text>`,

  // Práctica de Boyle: manómetro de aguja unido por la llave a una jeringa tumbada,
  // con el aire encerrado (azul claro) a la izquierda de la goma del émbolo.
  // Práctica de Hooke: soporte con el muelle estirado por el portapesas, la regla
  // con su índice y la recta F–Δl que sale de las medidas.
  'sim-practica-hooke': `
    <path d="M40 162H180M150 162V18M150 22H104" stroke="#0f172a" stroke-width="3" stroke-linecap="round" fill="none"/>
    <path d="M110 22V36" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M110 36 L96 44 L124 51 L96 58 L124 65 L96 72 L124 79 L96 86 L124 93 L96 100 L124 107 L110 112" fill="none" stroke="#0369a1" stroke-width="2" stroke-linejoin="round"/>
    <path d="M110 112V120M100 120H128" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M110 120V132" stroke="#64748b" stroke-width="2"/>
    <rect x="96" y="132" width="28" height="7" rx="1.5" fill="#d6b48c" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="96" y="139" width="28" height="7" rx="1.5" fill="#d6b48c" stroke="#0f172a" stroke-width="1.3"/>
    <rect x="130" y="28" width="14" height="128" fill="#f8fafc" stroke="#0f172a" stroke-width="1.3"/>
    <g stroke="#475569" stroke-width="1"><path d="M130 40h6M130 52h4M130 64h6M130 76h4M130 88h6M130 100h4M130 112h6M130 124h4M130 136h6M130 148h4"/></g>
    <path d="M124 120H138" stroke="#c2410c" stroke-width="2"/>
    <path d="M204 156H296M210 162V28" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M210 156L290 44" stroke="#0369a1" stroke-width="2"/>
    <g fill="#0f172a"><circle cx="226" cy="133" r="3.2"/><circle cx="242" cy="112" r="3.2"/><circle cx="258" cy="88" r="3.2"/><circle cx="274" cy="67" r="3.2"/></g>
    <text x="216" y="40" ${MONO} font-size="12" fill="#475569">F</text>
    <text x="276" y="174" ${MONO} font-size="12" fill="#475569">Δl</text>`,
  'sim-practica-boyle': `
    <path d="M24 164H296" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <path d="M78 112V160M62 160H94" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <circle cx="78" cy="68" r="46" fill="#fff" stroke="#0f172a" stroke-width="2.5"/>
    <g stroke="#475569" stroke-width="1.5">
      <path d="M48 98l6 -5M40 68h8M48 38l6 5M78 30v8M108 38l-6 5M116 68h-8M108 98l-6 -5"/>
    </g>
    <path d="M78 68L92 33" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="78" cy="68" r="4" fill="#0f172a"/>
    <text x="78" y="96" text-anchor="middle" ${MONO} font-size="10" fill="#475569">kPa</text>
    <path d="M78 130H156" stroke="#0f172a" stroke-width="3"/>
    <circle cx="128" cy="130" r="7" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="125" y="102" width="6" height="22" rx="2" fill="#0284c7"/>
    <rect x="156" y="116" width="44" height="28" fill="#e0f2fe"/>
    <rect x="156" y="116" width="104" height="28" rx="2" fill="none" stroke="#0f172a" stroke-width="2"/>
    <g stroke="#475569" stroke-width="1.2">
      <path d="M164 116v7M174 116v4M184 116v7M194 116v4M204 116v7M214 116v4M224 116v7M234 116v4M244 116v7M254 116v4"/>
    </g>
    <rect x="200" y="117" width="8" height="26" fill="#7c2d4f"/>
    <path d="M208 130H284" stroke="#64748b" stroke-width="4"/>
    <path d="M260 110V150" stroke="#0f172a" stroke-width="2.5"/>
    <rect x="284" y="114" width="7" height="32" rx="2" fill="#0284c7"/>`,

  // Práctica de Gay-Lussac: matraz cerrado dentro de un baño de agua sobre la placa
  // calefactora, con el termómetro y el manómetro digital unido por un tubo.
  'sim-practica-gay-lussac': `
    <path d="M24 166H296" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <rect x="22" y="72" width="76" height="46" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="30" y="80" width="60" height="24" rx="2" fill="#0f172a"/>
    <text x="60" y="97" text-anchor="middle" ${MONO} font-size="13" font-weight="500" fill="#86efac">98,4</text>
    <text x="60" y="114" text-anchor="middle" ${MONO} font-size="8" fill="#475569">kPa</text>
    <path d="M60 118V160M44 160H76" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <path d="M98 95H120V22H170V34" fill="none" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
    <rect x="114" y="52" width="12" height="16" rx="2" fill="#0284c7"/>
    <rect x="132" y="146" width="104" height="18" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="150" cy="155" r="4" fill="#dc2626"/>
    <circle cx="218" cy="155" r="5" fill="#fff" stroke="#0f172a" stroke-width="1.2"/>
    <rect x="142" y="70" width="84" height="74" fill="#bae6fd"/>
    <path d="M142 70q21 -4 42 0t42 0" fill="none" stroke="#0284c7" stroke-width="1.2"/>
    <path d="M164 34H176V64L198 132H142L164 64Z" fill="#f8fafc" fill-opacity=".7" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
    <rect x="162" y="30" width="16" height="8" rx="1.5" fill="#64748b"/>
    <path d="M138 40V144H230V40" fill="none" stroke="#0f172a" stroke-width="2"/>
    <rect x="207" y="18" width="10" height="120" rx="5" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="210.5" y="58" width="3" height="78" fill="#dc2626"/>
    <circle cx="212" cy="136" r="6" fill="#dc2626" stroke="#0f172a" stroke-width="1.2"/>
    <g stroke="#475569" stroke-width="1"><path d="M217 30h5M217 46h5M217 62h5M217 78h5M217 94h5M217 110h5"/></g>
    <text x="250" y="66" ${MONO} font-size="12" fill="#475569">°C</text>`,

  // Espectro de emisión del hidrógeno: las tres líneas visibles de Balmer del modelo.
  'sim-espectros': `
    <text x="30" y="44" ${MONO} font-size="13" font-weight="500" fill="#334155">H</text>
    <rect x="30" y="54" width="260" height="52" rx="6" fill="#0f172a"/>
    <rect x="58" y="54" width="3" height="52" fill="#7c3aed"/>
    <rect x="103" y="54" width="3" height="52" fill="#22d3ee"/>
    <rect x="250" y="54" width="4" height="52" fill="#ef4444"/>
    <line x1="30" y1="118" x2="290" y2="118" stroke="#64748b" stroke-width="1.2"/>
    <g ${MONO} font-size="11" fill="#475569">
      <text x="59" y="134" text-anchor="middle">434</text>
      <text x="104" y="134" text-anchor="middle">486</text>
      <text x="252" y="134" text-anchor="middle">656</text>
      <text x="290" y="154" text-anchor="end">λ (nm)</text>
    </g>`,

  // Gas en un globo (membrana flexible, el modo inicial): la membrana roja se ajusta
  // a la presión del gas; la línea discontinua es el tamaño de referencia.
  'sim-gases': `
    <circle cx="128" cy="92" r="62" fill="none" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="4 4"/>
    <path d="M86 42C104 30 140 26 160 36C178 46 192 70 190 96C188 122 172 146 146 154C120 160 92 152 76 132C62 114 62 84 70 64C74 54 80 46 86 42Z" fill="#fee2e2" fill-opacity=".45" stroke="#dc2626" stroke-width="2.5" stroke-linejoin="round"/>
    <g fill="#0369a1">
      <circle cx="98" cy="64" r="3"/><circle cx="136" cy="54" r="3"/><circle cx="166" cy="78" r="3"/><circle cx="88" cy="100" r="3"/>
      <circle cx="124" cy="96" r="3"/><circle cx="170" cy="112" r="3"/><circle cx="108" cy="132" r="3"/><circle cx="146" cy="138" r="3"/>
    </g>
    <g fill="#7c3aed">
      <circle cx="116" cy="74" r="3"/><circle cx="150" cy="96" r="3"/><circle cx="92" cy="122" r="3"/><circle cx="132" cy="118" r="3"/><circle cx="154" cy="60" r="3"/>
    </g>
    <g ${MONO}>
      <text x="220" y="62" font-size="11" fill="#475569">P</text>
      <text x="220" y="82" font-size="16" font-weight="500" fill="#0f172a">1,22 atm</text>
      <text x="220" y="112" font-size="11" fill="#475569">V</text>
      <text x="220" y="132" font-size="16" font-weight="500" fill="#0f172a">0,89 L</text>
    </g>`,

  // Dispersión de partículas α: la fuente a la izquierda, un átomo de Thomson
  // (esfera con cargas positivas y electrones) y el detector en arco.
  'sim-modelos': `
    <rect x="22" y="22" width="26" height="136" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
    <text x="35" y="96" text-anchor="middle" ${MONO} font-size="16" font-weight="500" fill="#0f172a">α</text>
    <path d="M196 14A92 92 0 0 1 196 166" fill="none" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
    <g stroke="#0369a1" stroke-width="1.6" stroke-linecap="round" opacity=".7">
      <path d="M52 34H200"/><path d="M52 146H200"/>
    </g>
    <circle cx="170" cy="90" r="46" fill="#fde68a" fill-opacity=".6" stroke="#b45309" stroke-width="1.5"/>
    <g stroke="#b45309" stroke-width="1.6" stroke-linecap="round">
      <path d="M146 72h8M150 68v8M178 66h8M182 62v8M156 98h8M160 94v8M186 92h8M190 88v8M168 120h8M172 116v8M138 92h6M141 89v6M196 114h6M199 111v6"/>
    </g>
    <g fill="#0369a1">
      <circle cx="166" cy="78" r="2.5"/><circle cx="148" cy="112" r="2.5"/><circle cx="196" cy="74" r="2.5"/><circle cx="176" cy="104" r="2.5"/><circle cx="164" cy="56" r="2.5"/>
    </g>`,

  // Concentración de reactivo y de producto frente al tiempo.
  'sim-velocidad-reaccion': `
    <path d="M50 28V150H292" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M50 40C110 110 170 135 290 142" fill="none" stroke="#c2410c" stroke-width="2.6"/>
    <path d="M50 148C110 80 170 55 290 48" fill="none" stroke="#0369a1" stroke-width="2.6"/>
    <g ${MONO} font-size="12">
      <text x="270" y="130" fill="#c2410c">[A]</text>
      <text x="270" y="40" fill="#0369a1">[B]</text>
      <text x="286" y="168" fill="#475569">t</text>
      <text x="36" y="32" fill="#475569">c</text>
    </g>`,

  // Átomo de hidrógeno a escala: el núcleo, en el centro, es demasiado pequeño para
  // verse; la flecha lo señala. Debajo, el diámetro del átomo.
  'sim-atomo-real': `
    <circle cx="160" cy="76" r="60" fill="#e0f2fe" fill-opacity=".5" stroke="#0369a1" stroke-width="1.6"/>
    <circle cx="137" cy="131.5" r="3.5" fill="#0369a1"/>
    ${arrow(84, 18, 158, 74, '#dc2626', 2)}
    <circle cx="160" cy="76" r="1.2" fill="#0f172a"/>
    ${arrow(160, 152, 100, 152, '#0369a1', 1.8)}
    ${arrow(160, 152, 220, 152, '#0369a1', 1.8)}
    <path d="M100 145V159M220 145V159" stroke="#0369a1" stroke-width="1.8"/>
    <text x="160" y="172" text-anchor="middle" ${MONO} font-size="12" fill="#0369a1">D = 62 pm</text>`,

  // Red iónica: cationes y aniones alternados.
  'sim-enlaces-quimicos': (() => {
    let g = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const cat = (r + c) % 2 === 0;
        const x = 70 + c * 36;
        const y = 36 + r * 36;
        g += cat
          ? `<circle cx="${x}" cy="${y}" r="10" fill="#c2410c"/><path d="M${x - 4} ${y}H${x + 4}M${x} ${y - 4}V${y + 4}" stroke="#fff" stroke-width="1.8"/>`
          : `<circle cx="${x}" cy="${y}" r="14" fill="#bae6fd" stroke="#0369a1" stroke-width="1.5"/><path d="M${x - 4} ${y}H${x + 4}" stroke="#0369a1" stroke-width="1.8"/>`;
      }
    }
    return g;
  })(),

  // Órbita elíptica con la estrella en un foco y la velocidad del planeta.
  'sim-orbitas': `
    <ellipse cx="160" cy="90" rx="110" ry="66" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 5"/>
    <circle cx="74" cy="90" r="20" fill="#fde68a" opacity=".6"/>
    <circle cx="74" cy="90" r="12" fill="#f59e0b"/>
    ${arrow(244, 48, 282, 76, '#0369a1')}
    <circle cx="244" cy="48" r="7" fill="#0284c7" stroke="#0f172a" stroke-width="1.2"/>`,

  // Curva de calentamiento: temperatura frente al tiempo, con los cambios de estado.
  'sim-cambios-estado': `
    <path d="M50 24V150H292" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M56 140L96 112H150L180 70H246L284 36" fill="none" stroke="#c2410c" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M50 112H96M50 70H180" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
    <g ${MONO} font-size="11" fill="#475569">
      <text x="66" y="150">s</text>
      <text x="118" y="104">s + l</text>
      <text x="198" y="62">l + g</text>
      <text x="36" y="28">T</text>
      <text x="286" y="168">t</text>
    </g>`,

  // Ecuación ajustada con modelos de bolas: 2 H₂ + O₂ → 2 H₂O.
  'sim-ajuste-reaccion': (() => {
    const h = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>`;
    const o = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#c2410c" stroke="#0f172a" stroke-width="1.5"/>`;
    const h2 = (x, y) => h(x, y) + h(x + 12, y);
    const water = (x, y) => h(x - 11, y + 9) + h(x + 11, y + 9) + o(x, y);
    return `
      ${h2(34, 70)}${h2(34, 104)}
      <text x="72" y="93" ${MONO} font-size="18" fill="#475569">+</text>
      ${o(104, 87)}${o(124, 87)}
      ${arrow(150, 88, 190, 88, '#0369a1')}
      ${water(230, 66)}${water(230, 106)}
      <text x="160" y="160" text-anchor="middle" ${MONO} font-size="13" fill="#334155">2 H₂ + O₂ → 2 H₂O</text>`;
  })(),

  // Péndulo: posiciones extremas y central.
  'sim-energia-mecanica': `
    <path d="M100 24H220" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <path d="M98.3 97.5A96 96 0 0 0 221.7 97.5" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 5"/>
    <line x1="160" y1="24" x2="98.3" y2="97.5" stroke="#94a3b8" stroke-width="1.2"/>
    <circle cx="98.3" cy="97.5" r="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="160" y1="24" x2="160" y2="120" stroke="#0f172a" stroke-width="1.6"/>
    <circle cx="160" cy="120" r="12" fill="#0369a1" stroke="#0f172a" stroke-width="1.4"/>
    ${arrow(176, 120, 222, 120, '#c2410c')}
    <text x="230" y="124" ${MONO} font-size="13" fill="#c2410c">v</text>`,

  // Circuito con pila, interruptor y bombilla.
  'sim-circuitos': `
    <path d="M60 50H130M190 50H260V140H190M130 140H60V50" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M130 50L182 34" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="130" cy="50" r="3" fill="#0f172a"/><circle cx="190" cy="50" r="3" fill="#0f172a"/>
    <path d="M150 124V156M164 132V148" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <path d="M130 140H150M164 140H190" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="260" cy="95" r="16" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
    <path d="M249 84L271 106M271 84L249 106" stroke="#0f172a" stroke-width="1.6"/>
    <text x="134" y="120" ${MONO} font-size="11" fill="#475569">+</text>`,

  // Coche en una pista con las marcas de cada segundo y su gráfica x‑t (MRUA).
  'sim-cinematica': `
    <line x1="24" y1="44" x2="296" y2="44" stroke="#0f172a" stroke-width="2"/>
    <circle cx="40" cy="44" r="3.2" fill="#0369a1"/><circle cx="50" cy="44" r="3.2" fill="#0369a1"/>
    <circle cx="66" cy="44" r="3.2" fill="#0369a1"/><circle cx="90" cy="44" r="3.2" fill="#0369a1"/>
    <circle cx="122" cy="44" r="3.2" fill="#0369a1"/>
    <rect x="150" y="24" width="44" height="13" rx="4" fill="#0369a1"/>
    <path d="M158 24l6 -8h16l6 8z" fill="#0369a1"/>
    <circle cx="160" cy="38" r="4.5" fill="#0f172a"/><circle cx="184" cy="38" r="4.5" fill="#0f172a"/>
    ${arrow(200, 30, 236, 30, '#047857', 2.2)}
    <path d="M40 64V160H296" fill="none" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M40 158Q170 158 280 70" fill="none" stroke="#0369a1" stroke-width="2.8"/>
    <line x1="172" y1="64" x2="172" y2="160" stroke="#c2410c" stroke-width="1.4" stroke-dasharray="4 4"/>
    <circle cx="172" cy="133.4" r="4" fill="#c2410c"/>
    <text x="28" y="74" ${MONO} font-size="13" fill="#0f172a">x</text>
    <text x="286" y="176" ${MONO} font-size="13" fill="#0f172a">t</text>`,

  // Caja sobre el suelo con las fuerzas: tu fuerza, el rozamiento y la resultante.
  'sim-fuerzas': `
    <path d="M24 130H296" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="118" y="82" width="64" height="48" rx="3" fill="#fcd9a8" stroke="#0f172a" stroke-width="2"/>
    <path d="M124 124L176 88" stroke="#b9783a" stroke-width="3" stroke-linecap="round"/>
    ${arrow(182, 106, 270, 106, '#be185d', 3)}
    ${arrow(118, 106, 72, 106, '#c2410c', 3)}
    ${arrow(132, 52, 214, 52, '#0369a1', 2.4)}
    <text x="274" y="111" ${MONO} font-size="13" fill="#be185d">F</text>
    <text x="52" y="111" ${MONO} font-size="13" fill="#c2410c">R</text>
    <text x="220" y="56" ${MONO} font-size="13" fill="#0369a1">ΣF</text>
    <path d="M60 150H260" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4"/>`,
  // Escalera de energía con subniveles y flechas de espín (1s, 2s, 2p) y, a la derecha,
  // un trozo de la tabla periódica coloreado por bloques.
  'sim-configuracion-electronica': (() => {
    const caja = (x, y, up, down) => `<rect x="${x}" y="${y}" width="22" height="20" rx="3" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>` +
      (up ? `<path d="M${x + 8} ${y + 16}V${y + 5}M${x + 4.5} ${y + 8.5}L${x + 8} ${y + 4.5}L${x + 11.5} ${y + 8.5}" fill="none" stroke="#0369a1" stroke-width="1.8" stroke-linecap="round"/>` : '') +
      (down ? `<path d="M${x + 14} ${y + 4}V${y + 15}M${x + 10.5} ${y + 11.5}L${x + 14} ${y + 15.5}L${x + 17.5} ${y + 11.5}" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linecap="round"/>` : '');
    const col = { s: '#fb7185', p: '#fb923c', d: '#60a5fa' };
    let tabla = '';
    const celdas = [['s', 0, 0], ['s', 1, 0], ['s', 0, 1], ['s', 1, 1], ['p', 5, 1], ['p', 6, 1], ['p', 7, 1], ['s', 0, 2], ['s', 1, 2], ['d', 2, 3], ['d', 3, 3], ['d', 4, 3], ['p', 6, 2], ['p', 7, 2]];
    for (const [b, c, r] of celdas) tabla += `<rect x="${178 + c * 16}" y="${40 + r * 16}" width="14" height="14" rx="2" fill="${col[b]}" stroke="#0f172a" stroke-width="1.2"/>`;
    return `
    <path d="M30 150V26" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
    <path d="M25 33L30 24L35 33" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M38 150H150M38 104H150M38 58H150" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round"/>
    ${caja(70, 128, true, true)}
    ${caja(70, 82, true, true)}
    ${caja(52, 36, true, false)}${caja(78, 36, true, false)}${caja(104, 36, false, false)}
    <text x="44" y="144" ${MONO} font-size="12" fill="#0f172a">1s</text>
    <text x="44" y="98" ${MONO} font-size="12" fill="#0f172a">2s</text>
    <text x="156" y="30" ${MONO} font-size="12" fill="#0f172a">2p</text>
    ${tabla}
    <text x="178" y="130" ${MONO} font-size="12" fill="#0f172a">1s² 2s² 2p²</text>`;
  })(),

  // Orbital 3d_z² con sus dos fases (lóbulos naranja, anillo azul), ejes y la
  // gráfica de probabilidad radial al lado.
  'sim-orbitales': `
    <rect x="14" y="14" width="168" height="152" rx="10" fill="#0f1b26"/>
    <line x1="98" y1="26" x2="98" y2="154" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
    <line x1="30" y1="104" x2="166" y2="76" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 4"/>
    <ellipse cx="98" cy="90" rx="46" ry="15" fill="#3b82f6" stroke="#93c5fd" stroke-width="1.2"/>
    <ellipse cx="98" cy="88" rx="22" ry="6" fill="#0f1b26"/>
    <path d="M98 88C76 70 74 36 98 32C122 36 120 70 98 88Z" fill="#f97316" stroke="#fdba74" stroke-width="1.2"/>
    <path d="M98 92C76 110 74 144 98 148C122 144 120 110 98 92Z" fill="#f97316" stroke="#fdba74" stroke-width="1.2"/>
    <circle cx="90" cy="48" r="5" fill="#fed7aa" opacity=".8"/>
    <rect x="196" y="30" width="110" height="96" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M206 114C222 114 226 50 246 46C266 44 276 104 298 112" fill="#fed7aa" stroke="#c2410c" stroke-width="2.4" stroke-linejoin="round"/>
    <line x1="246" y1="46" x2="246" y2="114" stroke="#c2410c" stroke-width="1.2" stroke-dasharray="3 3"/>
    <line x1="204" y1="114" x2="300" y2="114" stroke="#0f172a" stroke-width="1.4"/>
    <text x="251" y="146" ${MONO} font-size="13" text-anchor="middle" fill="#0f172a">3d<tspan font-size="9" dy="3">z²</tspan></text>
    <text x="251" y="166" ${MONO} font-size="11" text-anchor="middle" fill="#64748b">ψ &gt; 0 · ψ &lt; 0</text>`,

  // Dos isómeros de C4H10 frente a frente: cadena lineal y ramificada en fórmula
  // esquemática, con la fórmula molecular común en medio.
  'sim-isomeros': `
    <rect x="18" y="30" width="118" height="120" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <rect x="184" y="30" width="118" height="120" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
    <path d="M36 104L58 86L80 104L102 86L118 98" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M243 58V92M243 92L214 112M243 92L272 112" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="243" cy="92" r="4" fill="#c2410c"/>
    <text x="77" y="50" ${MONO} font-size="13" text-anchor="middle" fill="#0f172a">A</text>
    <text x="243" y="50" ${MONO} font-size="13" text-anchor="middle" fill="#0f172a">B</text>
    <rect x="141" y="32" width="38" height="22" rx="4" fill="#fff" stroke="#0f172a" stroke-width="1.6"/>
    <text x="160" y="48" ${MONO} font-size="12" text-anchor="middle" fill="#0f172a">C<tspan font-size="8" dy="3">4</tspan><tspan dy="-3">H</tspan><tspan font-size="8" dy="3">10</tspan></text>
    <rect x="148" y="82" width="24" height="24" rx="4" fill="#c2410c"/>
    <text x="160" y="100" ${MONO} font-size="17" font-weight="700" text-anchor="middle" fill="#fff">≠</text>
    <text x="160" y="168" ${MONO} font-size="12" text-anchor="middle" fill="#64748b">misma fórmula · otra estructura</text>`,

  // Onda en una cuerda, con la amplitud y la longitud de onda.
  'sim-ondas': `
    <line x1="24" y1="90" x2="296" y2="90" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 5"/>
    <path d="M24 90C44 40 74 40 94 90S144 140 164 90S214 40 234 90S284 140 296 112" fill="none" stroke="#0369a1" stroke-width="2.8"/>
    <path d="M59 34H199" stroke="#c2410c" stroke-width="1.4"/>
    <path d="M59 28V40M199 28V40" stroke="#c2410c" stroke-width="1.4"/>
    <text x="129" y="26" text-anchor="middle" ${MONO} font-size="13" fill="#c2410c">λ</text>
    <path d="M250 90V52" stroke="#0f172a" stroke-width="1.4"/>
    <path d="M244 52H256M244 90H256" stroke="#0f172a" stroke-width="1.4"/>
    <text x="262" y="76" ${MONO} font-size="13" fill="#0f172a">A</text>`,
  // Tiro parabólico con estela de puntos a intervalos iguales, velocidad tangente y g hacia abajo.
  'sim-caida-libre': `
    <line x1="16" y1="150" x2="304" y2="150" stroke="#0f172a" stroke-width="2"/>
    <path d="M34 150Q160 -70 286 150" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 5"/>
    <circle cx="34.0" cy="150.0" r="5" fill="#0369a1"/>
    <circle cx="59.2" cy="110.4" r="4.2" fill="#0369a1"/>
    <circle cx="84.4" cy="79.6" r="4.2" fill="#0369a1"/>
    <circle cx="109.6" cy="57.6" r="4.2" fill="#0369a1"/>
    <circle cx="134.8" cy="44.4" r="4.2" fill="#0369a1"/>
    <circle cx="160.0" cy="40.0" r="4.2" fill="#0369a1"/>
    <circle cx="185.2" cy="44.4" r="4.2" fill="#0369a1"/>
    <circle cx="210.4" cy="57.6" r="4.2" fill="#0369a1"/>
    <circle cx="235.6" cy="79.6" r="4.2" fill="#0369a1"/>
    <circle cx="260.8" cy="110.4" r="4.2" fill="#0369a1"/>
    <circle cx="286.0" cy="150.0" r="4.2" fill="#0369a1"/>
    ${arrow(84.4, 79.6, 115.5, 47.1, '#0f172a')}
    ${arrow(210.4, 57.6, 210.4, 97.6, '#c2410c')}
    <text x="218.4" y="95.6" ${MONO} font-size="13" fill="#c2410c">g</text>
    <text x="94" y="46" ${MONO} font-size="13" fill="#0f172a">v</text>`,
};

// Miniatura en SVG (esquema dibujado). La usan las imágenes al compartir
// (scripts/og-images.mjs) y las tarjetas de las simulaciones sin captura.
export function thumbSvgMarkup(simId) {
  const body = THUMBS[simId];
  if (!body) return '';
  return `<svg viewBox="0 0 320 180" width="100%" height="100%" aria-hidden="true" focusable="false">${body}</svg>`;
}

// Capturas reales de las escenas (public/miniaturas/<id>.webp, 800 × 450). Las
// simulaciones que no tienen captura siguen con su esquema SVG.
const PHOTOS = new Set([
  'sim-arquimedes', 'sim-atomo-real', 'sim-caida-libre', 'sim-cambios-estado', 'sim-cinematica', 'sim-circuitos',
  'sim-configuracion-electronica', 'sim-densidad', 'sim-isomeros', 'sim-orbitales', 'sim-energia-mecanica', 'sim-enlaces-quimicos', 'sim-espectros', 'sim-fuerzas', 'sim-gases', 'sim-modelos', 'sim-ondas', 'sim-orbitas',
  'sim-velocidad-reaccion', 'sim-practica-boyle', 'sim-practica-densidad', 'sim-practica-gay-lussac', 'sim-practica-hooke',
]);

export function thumbMarkup(simId) {
  if (PHOTOS.has(simId))
    return `<img src="/miniaturas/${simId}.webp" alt="" width="800" height="450" loading="lazy" decoding="async" class="block h-full w-full object-cover" />`;
  return thumbSvgMarkup(simId);
}
