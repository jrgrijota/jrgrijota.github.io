# Guía docente: simulación del plano inclinado

## Ficha rápida

La simulación del plano inclinado pone la trigonometría en el centro: una rampa de laboratorio de 1 m con un bloque, y el peso partido en sus dos componentes, Px = P · sen α a lo largo de la rampa y Py = P · cos α contra ella. Al arrastrar el extremo alto de la rampa, las fuerzas (a escala) y la gráfica de las componentes frente al ángulo cambian en directo, y dos triángulos semejantes, el de la rampa y el del peso, explican por qué va un seno y no un coseno. Tiene tres modos: **Descomponer el peso**, **¿Cuándo desliza?** (el ángulo límite, tan α = μe, también con una superficie misteriosa) y **Subir y bajar** (lanzar el bloque o tirar de él con un dinamómetro, con la gráfica velocidad–tiempo). Su uso principal es 1.º de Bachillerato, con aplicación en 4.º ESO.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/plano-inclinado](https://simulaciencia.es/simulaciones/plano-inclinado/) |
| Cursos | 1.º Bachillerato (uso principal) y 4.º ESO |
| Materia | Física y Química |
| Duración orientativa | 15–20 minutos por modo con la simulación proyectada; la ficha de actividades da para una sesión |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Peso, normal y rozamiento; seno, coseno y tangente; segunda ley de Newton |
| Accesibilidad | Cuatro temas visuales en el engranaje (SimulaCiencia, Oscuro, Claro y Alto contraste) y pantalla completa. Pausa, avance paso a paso y ritmo para verlo a cámara lenta. Teclas: ← → el ángulo y ↑ ↓ la masa |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Una rampa de 1 m con un bloque. El **extremo alto** (círculo cian) se arrastra para inclinarla; se queda pegada a 30°, 45° y 60°, y el ángulo también se puede escribir. Las fuerzas se dibujan a escala (la escala está junto al título): peso P (salmón), normal N (lila) y rozamiento Fr (naranja). Las **componentes del peso** van discontinuas: no son fuerzas nuevas, sino el mismo peso partido en dos. P, N y las componentes salen del centro del bloque, para que se vea que N y Py son iguales y opuestas; el rozamiento, en la cara de contacto.

- **Superficie**: sin rozamiento (liso), madera (μe = 0,40, μd = 0,30), goma (μe = 0,80, μd = 0,60) o misteriosa (cambia cada vez que se abre la página).
- **Masa del bloque** de 0,5 a 10 kg.
- **Ejes**: ninguno, inclinados u horizontales.
- **Dos triángulos semejantes**: el de la rampa (altura h, base b, largo L) y el del peso (Px, Py, P), con los lados correspondientes del mismo color. **«Ver por qué es α»** gira el ángulo de la rampa 90° para ver que el ángulo entre P y Py también es α.

### Los tres modos

| Modo | Qué se hace |
| --- | --- |
| Descomponer el peso | Inclinar y ver Px, Py, N y el rozamiento, con la gráfica de las componentes frente al ángulo. Casos límite: a 0°, Px = 0 y N = P; a 90°, Px = P, N = 0 y el bloque cae libre |
| ¿Cuándo desliza? | Inclinar despacio. Mientras el bloque está quieto, el rozamiento estático vale lo que haga falta, hasta μe · N (el panel da el valor real y el máximo entre paréntesis). Al pasar del ángulo límite, tan α = μe, el bloque tiembla y baja al pulsar «▶ Soltar el bloque»; el rozamiento cae a μd · N y sale «de golpe». La masa no cuenta |
| Subir y bajar | Lanzar el bloque rampa arriba con una velocidad inicial (0 a 6 m/s) o tirar de él con un dinamómetro paralelo a la rampa (0 a 60 N). Gráfica v–t con la aceleración de subida y la de bajada; el eje x es positivo rampa arriba |

### Retos

1. Comprueba los dos casos límite: a qué ángulo Px vale 0 y a cuál vale todo el peso.
2. Encuentra el ángulo al que la normal vale la mitad del peso.
3. Mira por qué el ángulo del triángulo del peso también es α.
4. Mide el ángulo límite de la madera inclinando la rampa despacio.
5. Mide el μe de la superficie misteriosa.
6. Lanza el bloque de goma rampa arriba a 30°: ¿vuelve a bajar?
7. Sube el bloque de madera a velocidad constante con el dinamómetro.
8. Lanza el bloque para que se pare justo al final de la rampa, a menos de 3 cm.

### Repartir la simulación ya preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=` | `descomponer`, `desliza` o `subir` |
| `a=` | Ángulo en grados |
| `sup=` | `lisa`, `madera`, `goma` o `misteriosa` |
| `m=` | Masa en kg (0,5 a 10) |
| `v=`, `f=` | Velocidad inicial en m/s y fuerza del dinamómetro en N |
| `ejes=` | `ninguno`, `inclinados` u `horizontales` |
| `descomponer=1` | Dibuja las componentes del peso |
| `ritmo=0.5`, `pausa=1`, `retos=1` | Cámara lenta, empezar en pausa, abrir los retos |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid para Física y Química.

### 4.º ESO: fuerzas y su descomposición

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** Bloque D: «Carácter vectorial de las fuerzas: uso del álgebra vectorial básica para la realización gráfica y numérica de operaciones con fuerzas […]» y «Principales fuerzas del entorno cotidiano: reconocimiento del peso, la normal, el rozamiento, la tensión o el empuje».

Solo **Descomponer el peso** y los casos límite, sin rozamiento y luego con madera. Por qué un camión sube despacio una cuesta y por qué es más fácil empujar una carga por una rampa que levantarla. Unos 25 minutos.

### 1.º Bachillerato: dinámica en el plano inclinado

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque E, «Estática y dinámica»: leyes de Newton, fuerzas de rozamiento y su aplicación a planos inclinados.

**Propuesta (50 min).**

1. **Pregunta inicial (5 min).** «En la componente a lo largo de la rampa, ¿va seno o coseno?».
2. **Descomponer el peso (15 min).** Los dos triángulos semejantes y «Ver por qué es α». Casos límite.
3. **¿Cuándo desliza? (15 min).** Ángulo límite de la madera (21,8°); un bloque de 5 kg y otro de 1 kg deslizan a la vez; μe de la superficie misteriosa por parejas.
4. **Subir y bajar (15 min).** Aceleración de subida y de bajada con rozamiento; ¿vuelve a bajar? Fuerza para subir a velocidad constante.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Al inclinar la rampa, el peso disminuye» | El peso no cambia; cambia cómo se reparte | La flecha P no cambia al inclinar |
| «Las componentes son fuerzas que se suman al peso» | Son el mismo peso partido en dos | Las flechas discontinuas y la ayuda |
| «Px siempre va con coseno» | Depende de qué ángulo se mida; con α el de la rampa, Px = P · sen α | Casos límite y «Ver por qué es α» |
| «La normal siempre vale m · g» | En la rampa, N = P · cos α | A 60°, N es la mitad del peso |
| «La normal es la reacción del peso» | Las dos actúan sobre el bloque; la reacción del peso es la fuerza con la que el bloque atrae a la Tierra | La ayuda |
| «El rozamiento estático siempre vale μe · N» | Vale lo que haga falta, hasta ese máximo | El panel con el valor real y el máximo entre paréntesis |
| «Un bloque más pesado desliza antes» | Desliza al mismo ángulo: tan α = μe, la masa se va | Cambiar la masa en «¿Cuándo desliza?» |
| «Si lanzo el bloque hacia arriba, siempre vuelve a bajar» | Solo si tan α > μe | Reto 6 con la goma a 30° |

## Simplificaciones que conviene conocer

1. **Bloque que no gira.** Para su movimiento da igual dónde se dibujen las fuerzas.
2. **Coeficientes orientativos.** Dependen del acabado de las superficies. g = 9,8 m/s².
3. **Rozamiento de Coulomb.** El dinámico es constante y no depende de la velocidad. Al pasar el ángulo límite, el bloque solo baja al pulsar «Soltar el bloque», para poder leer los valores.
4. **Rampa de 1 m.** Los lanzamientos se limitan a la longitud de la rampa.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/plano-inclinado/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º ESO | Actividades 1 y 2 y Aplica lo aprendido (1) | Media sesión |
| 1.º Bachillerato | Actividades 1 a 5, retos y Aplica lo aprendido | Una sesión de 50 minutos |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: el peso no cambia (actividad 1). b) Falsa: N = P · cos α (actividad 2). c) Falsa: deslizan a la vez (actividad 3). d) Falsa: vale lo que haga falta, hasta μe · N (actividad 3). e) Falsa: solo si tan α > μe (actividad 4) |
| Actividad 1 | Con 2 kg, P = 19,6 N siempre. A 0°: Px = 0, Py = 19,6 N. A 30°: Px = 9,8 N, Py = 17,0 N. A 60°: Px = 17,0 N, Py = 9,8 N. A 90°: Px = 19,6 N, Py = 0. Px crece como el seno y Py baja como el coseno. sen α = h / L = Px / P |
| Actividad 2 | A 60° la normal vale la mitad del peso: N = P · cos 60° = 0,5 · P. N y Py son iguales y opuestas, por eso el bloque no se hunde ni se separa de la rampa |
| Actividad 3 | Madera: arranca a 21,8°, tan 21,8° = 0,40 = μe. Con 1 kg y con 5 kg, al mismo ángulo: Px y el rozamiento máximo crecen igual con la masa. Antes de deslizar el rozamiento vale Px, no μe · N. La superficie misteriosa: μe = tan del ángulo medido |
| Actividad 4 | Goma a 30°: sube, se para y se queda, porque tan 30° = 0,58 < 0,80 (con 2 kg, Px = 9,8 N frente a un rozamiento máximo de 13,6 N). Madera a 30° con 2,5 m/s: sube con a = −9,8 · (0,5 + 0,30 · 0,866) = −7,4 m/s², recorre 0,42 m y vuelve a bajar con a = 9,8 · (0,5 − 0,30 · 0,866) = 2,4 m/s², porque tan 30° > 0,40 |
| Actividad 5 | Madera, 30°, 2 kg: F = P · sen α + μd · P · cos α = 9,8 + 5,1 = 14,9 N. Con esa fuerza la resultante es cero y el bloque sube a velocidad constante |
| Aplica lo aprendido | 1) P = 98 N; Px = 98 · sen 20° = 33,5 N; N = 98 · cos 20° = 92,1 N. 2) μe = tan 35° = 0,70. 3) a = 9,8 · (sen 40° − 0,2 · cos 40°) = 9,8 · (0,643 − 0,153) = 4,8 m/s². 4) Sin rozamiento, a = −g · sen 30° = −4,9 m/s²; d = 3² / (2 · 4,9) = 0,92 m |
