// Genera un HTML completo por página (dist/guias/densidad/index.html…) tras
// `vite build`. Cada página se abre en Chrome sin interfaz con la propia web y
// se guarda el DOM resultante: el mismo marcado que pinta el navegador, con su
// título, descripción, URL canónica y vista previa al compartir. Así Google lee
// cada guía sin ejecutar JavaScript y WhatsApp o Classroom muestran la página
// concreta. Al cargarla, main.js vuelve a pintarla igual y le añade los eventos.
//
// Sin Chrome (en local) cada página recibe una copia de index.html: la web
// funciona igual, solo que sin contenido pregenerado.

import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { promisify } from 'node:util';
import { simulationsIn } from '../src/data/simulations.js';
import { guideIdFromFile } from '../src/guides/shared.js';
import { simPath, guidePath, guionPath, homePath, PAGE_PATHS, LANGS, GUIDE_LANGS, FICHA_LANGS, pagePaths, STUDENT_DOC_DIRS, collectionPaths, trainerPaths } from '../src/paths.js';
import { findChrome } from './tools.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'dist');
const INDEX = readFileSync(join(OUT, 'index.html'));

// Guías de un idioma: guias/*.md (español) o guias/<idioma>/*.md.
const guideRoutes = (lang) => {
  const dir = join(ROOT, 'guias', lang === 'es' ? '' : lang);
  return !existsSync(dir) ? [] : readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => guidePath(guideIdFromFile(f), lang));
};

// Guiones de las prácticas (guiones/*.md) y fichas de las simulaciones (fichas/*.md), en español.
const guionRoutes = () =>
  STUDENT_DOC_DIRS.filter((d) => existsSync(join(ROOT, d))).flatMap((d) =>
    readdirSync(join(ROOT, d))
      .filter((f) => f.endsWith('.md'))
      .map((f) => guionPath(guideIdFromFile(f))),
  );

// Fichas de actividades y guiones traducidos: fichas/<idioma>/*.md y guiones/<idioma>/*.md.
const fichaRoutes = (lang) =>
  FICHA_LANGS.includes(lang)
    ? STUDENT_DOC_DIRS.filter((d) => existsSync(join(ROOT, d, lang))).flatMap((d) =>
        readdirSync(join(ROOT, d, lang))
          .filter((f) => f.endsWith('.md'))
          .map((f) => guionPath(guideIdFromFile(f), lang)),
      )
    : [];

const routes = [
  '/',
  ...simulationsIn('es').map((s) => simPath(s.id)),
  ...guideRoutes('es'),
  ...guionRoutes(),
  ...Object.values(PAGE_PATHS),
  ...trainerPaths('es'),
  ...collectionPaths('es'),
  // Resto de idiomas (sin aviso legal, que solo está en español; guías solo en inglés)
  ...LANGS.filter((l) => l !== 'es').flatMap((l) => [
    homePath(l),
    ...simulationsIn(l).map((s) => simPath(s.id, l)),
    ...collectionPaths(l),
    ...(GUIDE_LANGS.includes(l) ? guideRoutes(l) : []),
    ...fichaRoutes(l),
    ...pagePaths(l),
    ...trainerPaths(l),
  ]),
];

// GitHub Pages sirve 404.html en las direcciones que no existen; la web las
// lleva al catálogo.
copyFileSync(join(OUT, 'index.html'), join(OUT, '404.html'));

const chrome = findChrome('Las páginas no se pregeneran.');

// Servidor de dist/ como GitHub Pages: archivo si existe, si no index.html.
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain',
};
const server = createServer((req, res) => {
  const file = join(OUT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const isFile = file.startsWith(OUT) && existsSync(file) && statSync(file).isFile();
  res.writeHead(200, { 'Content-Type': TYPES[isFile ? extname(file) : '.html'] || 'application/octet-stream' });
  res.end(isFile ? readFileSync(file) : INDEX);
});

async function snapshot(origin, route) {
  const { stdout } = await promisify(execFile)(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-first-run',
      `--user-data-dir=${join(tmpdir(), `simulaciencia-prerender-${process.pid}`)}`,
      // Solo la propia web: ni analítica ni las simulaciones de los iframes.
      '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost',
      // Tiempo virtual para que terminen las cargas diferidas (el Markdown de las guías).
      '--virtual-time-budget=10000',
      '--window-size=1280,800',
      // La portada se guarda sin lo que depende del ancho de la pantalla (ver src/components/doors.js).
      '--user-agent=Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36 SimulaCienciaPrerender',
      ...(process.env.CI ? ['--no-sandbox'] : []),
      '--dump-dom',
      origin + route,
    ],
    { maxBuffer: 32 * 1024 * 1024 },
  );
  if (!/<div id="app">\s*</.test(stdout)) throw new Error(`${route}: la página quedó vacía`);
  const LOADING = ['Cargando la guía…', 'Cargando el guion…', 'Loading the guide…', 'Cargando la ficha de actividades…', 'Loading the activity worksheet…', 'S’està carregant la fitxa d’activitats…', 'Jarduera-fitxa kargatzen…', 'Cargando a ficha de actividades…'];
  if (LOADING.some((t) => stdout.includes(t))) throw new Error(`${route}: la guía no terminó de cargar`);
  if (stdout.includes('id="lab-about-guide" data-pending')) throw new Error(`${route}: el resumen de la guía no terminó de cargar`);
  // El iframe lo vuelve a crear main.js al cargar; sin src no se descarga dos veces.
  return stdout.replace(/(<iframe id="lab-frame"[^>]*?) src="[^"]*"/, '$1');
}

let pages = 0;
if (chrome) {
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const origin = `http://localhost:${server.address().port}`;
  try {
    const html = [];
    for (const route of routes) html.push(await snapshot(origin, route));
    routes.forEach((route, i) => {
      const file = join(OUT, route, 'index.html');
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, html[i]);
    });
    pages = routes.length;
  } finally {
    server.close();
  }
} else {
  for (const route of routes.slice(1)) {
    mkdirSync(join(OUT, route), { recursive: true });
    copyFileSync(join(OUT, 'index.html'), join(OUT, route, 'index.html'));
  }
}
console.log(`Páginas: ${routes.length} (${pages ? 'pregeneradas' : 'sin pregenerar'})`);
