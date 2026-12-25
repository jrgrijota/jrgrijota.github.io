# SimulaCiencia

**Simulaciones interactivas de Física y Química para el aula** · [simulaciencia.es](https://simulaciencia.es)

![SimulaCiencia](public/og-image.png)

SimulaCiencia es un catálogo de simulaciones gratuitas para ESO y Bachillerato. Se abren en el
navegador, en el ordenador del aula, en la pizarra digital o en el móvil, sin instalar nada ni
crear una cuenta. Están pensadas para que el alumnado pueda «ver» y manipular lo que ocurre a
escala microscópica o lo que no se puede reproducir en el laboratorio.

Las crea Juanra, profesor de Física y Química en la Comunidad de Madrid. Puedes leer cómo nació el
proyecto en [Sobre el proyecto](https://simulaciencia.es/sobre-el-proyecto/).

## Simulaciones

| Simulación | Materia | Nivel | Qué trabaja |
|---|---|---|---|
| [Principio de Arquímedes](https://simulaciencia.es/simulaciones/arquimedes/) | Física | ESO, Bachillerato | Flotabilidad y empuje: cuándo un cuerpo flota, se hunde o queda en equilibrio. |
| [Densidad](https://simulaciencia.es/simulaciones/densidad/) | Física, Química | ESO | Relación entre masa, volumen y densidad con distintos materiales y líquidos. |
| [Cambios de Estado](https://simulaciencia.es/simulaciones/cambios-estado/) | Física, Química | ESO | Recipiente, partículas y curva de calentamiento a la vez, con diagrama de fases. |
| [Enlaces Químicos](https://simulaciencia.es/simulaciones/enlaces-quimicos/) | Química | ESO, Bachillerato | Enlace iónico, covalente y metálico sobre el modelo de Bohr. |
| [Modelos Atómicos](https://simulaciencia.es/simulaciones/modelos/) | Física, Química | Bachillerato | Dispersión de Rutherford frente al modelo de Thomson. |
| [El Átomo a Escala](https://simulaciencia.es/simulaciones/atomo-real/) | Física, Química | Bachillerato | Zoom desde el átomo completo hasta su núcleo, a escala real. |
| [Configuración electrónica](https://simulaciencia.es/simulaciones/configuracion-electronica/) | Química | ESO, Bachillerato | Llena un átomo electrón a electrón en una escalera de energía y mira cómo se colorea la tabla periódica; Hund, Pauli, iones y excepciones reales. |
| [Espectros Atómicos](https://simulaciencia.es/simulaciones/espectros/) | Química | Bachillerato | Espectros de emisión y absorción y transiciones electrónicas. |
| [Cinética de Gases](https://simulaciencia.es/simulaciones/gases/) | Física | Bachillerato | Presión, temperatura y volumen con la teoría cinético-molecular. |
| [Velocidad de Reacción](https://simulaciencia.es/simulaciones/velocidad-reaccion/) | Química | Bachillerato | Efecto de la temperatura, la concentración y el catalizador. |
| [Orbitales Atómicos](https://simulaciencia.es/simulaciones/orbitales/) | Química | Bachillerato | Orbitales calculados en 3D con su fase, nodos, cortes y probabilidad radial; átomos de H a Kr. |
| [Isómeros](https://simulaciencia.es/simulaciones/isomeros/) | Química | Bachillerato | Compara dos isómeros con su modelo 3D y sus fórmulas: cadena, posición, función, cis-trans y enantiómeros. |
| [Ajuste de Reacciones](https://simulaciencia.es/simulaciones/ajuste-reaccion/) | Química | ESO, Bachillerato | Ajuste de ecuaciones, leyes de Lavoisier y Proust, reactivo limitante y rendimiento. |
| [Ondas](https://simulaciencia.es/simulaciones/ondas/) | Física | ESO, Bachillerato | Ondas transversales y longitudinales, amplitud, longitud de onda, período y energía. |
| [Gráficas del Movimiento](https://simulaciencia.es/simulaciones/cinematica/) | Física | ESO | MRU y MRUA con gráficas x‑t, v‑t y a‑t en vivo, 10 retos y modo para moverlo con la mano. |
| [Caída Libre y Tiro Parabólico](https://simulaciencia.es/simulaciones/caida-libre/) | Física | ESO, Bachillerato | Caída libre, tiro vertical, tiro horizontal y oblicuo, con y sin aire; estela, vectores, gráficas y retos. |
| [Fuerzas y leyes de Newton](https://simulaciencia.es/simulaciones/fuerzas/) | Física | ESO | Empuja una caja con distintos suelos y ve fuerzas, resultante y velocidad; acción y reacción con dos patinadores. |
| [Órbitas y Gravitación](https://simulaciencia.es/simulaciones/orbitas/) | Física | Bachillerato | Bala de cañón de Newton, Sistema Solar, leyes de Kepler y estrellas binarias. |

## Cómo usarlas en clase

- **Enlace directo:** cada simulación tiene su propia dirección (por ejemplo,
  `https://simulaciencia.es/simulaciones/densidad/`) para pegarla en Classroom, Moodle o Teams.
- **Insertarla en tu aula virtual:** el botón *Compartir* de cada simulación da el código
  `<iframe>` listo para pegar.
- **Pantalla completa** para proyectar, y una versión imprimible con `Ctrl + P`.
- **Guía docente:** cada simulación tiene la suya, con los cursos y saberes básicos que trabaja,
  una secuencia para explicarla en clase, las concepciones alternativas que ayuda a corregir y
  sus simplificaciones. Se lee en la web (por ejemplo,
  `https://simulaciencia.es/guias/densidad/`, y en inglés `https://simulaciencia.es/en/guides/densidad/`)
  o se descarga en PDF, Word o LibreOffice.

Las simulaciones simplifican la física para que se entienda lo importante. No sustituyen al
laboratorio ni pretenden ser software de precisión científica.

## Sugerencias y errores

Escribe a **contacto@simulaciencia.es** o abre una
[incidencia en GitHub](https://github.com/jrgrijota/jrgrijota.github.io/issues). Las ideas para nuevas
simulaciones son bienvenidas.

## Licencia

Autor: Juan Ramón Grijota (2026).

- Código: [MIT](LICENSE).
- Contenido educativo (textos, explicaciones, imágenes y diseño didáctico):
  [CC BY-SA 4.0](LICENSE-CONTENT.md).

Puedes usar, adaptar y compartir este material citando la autoría.

---

## Para desarrolladores

Este repositorio es el portal: una SPA hecha con Vite, Tailwind CSS 4 y JavaScript sin framework.
Cada simulación vive en su propio repositorio (`simulacion-*`), se publica por separado en GitHub
Pages y el portal la carga en un `<iframe>`.

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera dist/ (páginas pregeneradas, sitemap.xml y descargas de las guías)
```

Para pregenerar las páginas y generar las descargas de las guías en local hacen falta Chrome (o Edge) y
[Pandoc](https://pandoc.org) 3.12.1. Si no se encuentran, el build avisa y se salta esos formatos;
sus rutas se pueden indicar con `CHROME_PATH` y `PANDOC_PATH`.

- **Catálogo:** [`src/data/simulations.js`](src/data/simulations.js) es la única fuente de verdad.
  Para añadir una simulación basta con añadir una entrada (y su id en el bloque temático que le toque,
  `TOPICS` en el mismo archivo); el sitemap se regenera solo.
- **Portada:** [`src/views/catalog.js`](src/views/catalog.js). Cada tarjeta lleva una miniatura SVG de [`src/components/thumbs.js`](src/components/thumbs.js):
  al añadir una simulación, dibuja también la suya. La portada muestra tarjetas por tema (bloques de `TOPICS`)
  y por curso; el catálogo completo sale al buscar o con `?todas`, y los enlaces antiguos `?tema=`/`?curso=`
  llevan a la página del tema o del curso. Fuentes: Bricolage Grotesque (títulos), Atkinson Hyperlegible (texto) y
  JetBrains Mono (datos), servidas con Fontsource.
- **Guías docentes:** cada archivo `guias/<nombre>.md` es la guía de la simulación `sim-<nombre>`.
  Al añadir o sustituir uno, el build crea su página, el botón «Guía docente», la entrada del
  sitemap y las descargas (`scripts/build-guides.mjs`). Los enlaces a `jrgrijota.github.io` se
  reescriben solos a simulaciencia.es. La traducción inglesa de cada guía es `guias/en/<nombre>.md`
  (mismo nombre de archivo) y se publica en `/en/guides/<nombre>/`.
- **Prácticas de laboratorio:** en `src/data/simulations.js` llevan `kind: 'practica'` y aparecen en el
  filtro «Tipo» (`?tipo=simulaciones` o `?tipo=practicas`) con su etiqueta y su franja ciruela. Además
  de la guía docente, cada una tiene un guion del alumnado, `guiones/<nombre>.md`, que se publica en
  `/guiones/<nombre>/` y se descarga en Word, LibreOffice y PDF (`guiones/guion-<nombre>.*`). Por ahora
  solo están en español (`langs: ['es']`): no salen en los catálogos de otros idiomas. La página de la
  práctica pasa a la práctica los parámetros de su dirección (`params`): en la de densidad, `nivel`, `muestra`
  y `probeta`; en las de Boyle y Gay-Lussac, `nivel` y `montaje`, y en la de Boyle, también `jeringa` y `manometro`.
- **Rutas:** `/simulaciones/<nombre>/` abre una simulación, `/guias/<nombre>/` su guía docente, `/guiones/<nombre>/` el guion de una práctica,
  y `/sobre-el-proyecto/` y `/aviso-legal/` las páginas fijas ([`src/paths.js`](src/paths.js)).
  Los enlaces antiguos (`?sim=`, `?guia=`, `?page=`) redirigen a la dirección nueva.
- **Otros idiomas:** inglés (`/en/`, `/en/simulations/<nombre>/`, `/en/guides/<nombre>/`, `/en/about/`), catalán (`/ca/`,
  `/ca/simulacions/<nombre>/`, `/ca/sobre-el-projecte/`), euskera (`/eu/`, `/eu/simulazioak/<nombre>/`,
  `/eu/proiektuari-buruz/`) y gallego (`/gl/`, `/gl/simulacions/<nombre>/`, `/gl/sobre-o-proxecto/`);
  cada simulación se carga con `?lang=en`, `?lang=ca`, `?lang=eu` o `?lang=gl`. Las guías
  docentes están en español e inglés, y el aviso legal solo en español. Los textos traducidos de la web están junto a los
  españoles (`L('es', 'en', 'ca', 'eu', 'gl')`, ver [`src/i18n.js`](src/i18n.js)) y los del catálogo en los
  campos `en`, `ca`, `eu` y `gl` de cada simulación. Las páginas que existen en más de un idioma se enlazan
  entre sí con `hreflang` en el `<head>` y en el sitemap. El selector de idioma
  ([`src/components/lang-switch.js`](src/components/lang-switch.js)) es un desplegable accesible
  (teclado, Esc, lector de pantalla) con la bandera y el nombre de cada idioma en ese idioma.
- **Páginas pregeneradas:** tras el build, `scripts/prerender.mjs` abre cada ruta en Chrome sin
  interfaz y guarda su HTML en `dist/<ruta>/index.html`, para que buscadores y vistas previas al
  compartir vean el contenido sin ejecutar JavaScript. Sin Chrome, cada ruta recibe una copia de
  `index.html`.
- **Despliegue:** cada push a `main` publica la web en simulaciencia.es mediante GitHub Actions.
