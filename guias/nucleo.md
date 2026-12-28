# Guía docente: simulación del núcleo atómico

## Ficha rápida

La simulación del núcleo atómico reúne la radiactividad y la energía nuclear en cuatro modos con la misma pantalla: el modelo a la izquierda, una gráfica a escala en el centro y «La cuenta» y «Piensa y comprueba» a la derecha. En **Desintegraciones**, el núcleo emite α, β⁻, β⁺ o γ, la ecuación nuclear se completa sola y cada emisión es un salto en el mapa de núcleos, hasta recorrer la serie del uranio-238 al plomo-206. En **Semivida**, una muestra de núcleos que se desintegran al azar, de verdad, se compara con la ley, y se datan muestras con carbono-14 o uranio-238. En **Energía de enlace**, una balanza enseña el defecto de masa y la curva de energía de enlace por nucleón explica por qué la fusión y la fisión liberan energía. En **Reacción en cadena**, el núcleo de un reactor con barras de control y moderador. Los datos son reales (AME2020 y NUBASE2020, 3557 núcleos). Su uso principal es Física de 2.º de Bachillerato, con una versión para 4.º ESO.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/nucleo](https://simulaciencia.es/simulaciones/nucleo/) |
| Cursos | Física de 2.º Bachillerato (uso principal); 4.º ESO con el nivel ESO |
| Materia | Física y Química, Física |
| Duración orientativa | 15–20 minutos por modo con la simulación proyectada; la ficha de actividades da para una o dos sesiones |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Estructura del átomo, número atómico y másico, isótopos. Para Bachillerato, E = m · c² y funciones exponenciales |
| Accesibilidad | Botones grandes y números escritos en la gráfica. «La cuenta» y «Piensa y comprueba» se pueden ocultar. La página entera se escala a la ventana; en el móvil los paneles se apilan |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

### Desintegraciones

Se elige un núcleo y se pulsa α, β⁻, β⁺ o γ. La ecuación nuclear se completa sola (con las leyes de Soddy y Fajans) y el núcleo salta en el mapa N–Z: la α baja dos casillas en cada eje, la β⁻ cambia un neutrón por un protón. La emisión real del núcleo va marcada con contorno verde; las demás valen como ejercicio. «Lo que hace de verdad» recorre la serie del uranio-238 hasta el plomo-206. La franja **«¿Qué la detiene?»** pone láminas de papel, aluminio y plomo delante de la fuente. Un reto, **«Completa la ecuación»**, pide el número atómico y el másico del núcleo hijo. Con `nivel=eso` el lenguaje y las preguntas se adaptan a 4.º ESO.

### Semivida

Una muestra de 16 a 10 000 núcleos de carbono-14, yodo-131, cobalto-60 o uranio-238. Cada núcleo se sortea de verdad: con pocos núcleos la curva se aleja de la ley, con muchos se pega a ella. Se pueden repetir tentativas y superponerlas, ver la actividad y pasar a **«1 µg real»** para ver los becquerelios de una muestra de verdad. **«Datar una muestra»** propone madera de un barco, un hueso, una roca y un hueso de dinosaurio (con trampa: una roca nunca estuvo viva y el dinosaurio es demasiado antiguo para el carbono-14), y un meteorito con uranio-238.

### Energía de enlace

Una balanza compara la masa de los protones y neutrones sueltos con la del núcleo: falta masa (defecto de masa), y esa masa es la energía de enlace, E = Δm · c². La curva de energía de enlace por nucleón, también dibujada como valle, tiene el máximo cerca del hierro-56 y el níquel-62. **Fusión** (deuterio + tritio) y **fisión** (uranio-235) se calculan por masas y por energías de enlace: los productos están más abajo en el valle.

### Reacción en cadena

Una fisión de cerca (uranio-235 + n → uranio-236 → dos fragmentos + 2 o 3 neutrones + energía) y el núcleo de un reactor. Las **barras de control** absorben neutrones; el **moderador** (agua) los frena para que provoquen fisiones. El factor k y las fisiones por generación dicen si la reacción se apaga (k < 1), se mantiene (k = 1) o se desboca (k > 1); si se desboca, el reactor se para solo. Situaciones: Arrancar, Potencia estable, Parada y Un núcleo solo.

### Repartir la simulación ya preparada

| Ejemplo | Qué abre |
| --- | --- |
| `?modo=desint&nuc=C14&nivel=eso` | Desintegraciones con el carbono-14, nivel ESO |
| `?modo=semivida&iso=C14&n=400&t=1.4` | Semivida con 400 núcleos de C-14, a 1,4 semividas |
| `?modo=semivida&iso=C14&datar=madera` | Datar la madera de un barco |
| `?modo=enlace&A=56&ver=fision&valle=1` | Energía de enlace, fisión, curva como valle |
| `?modo=cadena&sit=arrancar&barras=30` | Reactor arrancando, barras al 30 % |

Otros parámetros: `laminas`, `fuente`, `reto` (Desintegraciones); `sem`, `real` (Semivida); `Z` (Energía de enlace); `agua=0` (Reacción en cadena, sin moderador).

## Uso en cada curso

### 4.º ESO: radiactividad y energía nuclear

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

El currículo de Madrid de 4.º ESO no nombra la energía nuclear de forma explícita; encaja en el bloque E, «La energía en nuestro mundo», y en la estructura atómica y los isótopos. Con `nivel=eso`: qué son las radiaciones α, β y γ y qué las detiene, qué es la semivida con el carbono-14 y cómo funciona una central nuclear (fisión, reacción en cadena, barras de control). Unos 30 minutos.

### Física de 2.º Bachillerato: física nuclear

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque D, «Física relativista, cuántica, nuclear y de partículas»: «Radiactividad natural y otros procesos nucleares. Tipos de radiaciones y desintegración radiactiva. Leyes de Soddy y Fajans. Núcleos atómicos y estabilidad de los isótopos. El núcleo atómico: fuerzas nucleares y energía de enlace. Reacciones nucleares. Leyes de la desintegración radiactiva. Actividad en una muestra radiactiva. Efectos de las radiaciones. Riesgos y aplicaciones en el campo de la ingeniería, la tecnología y la salud. Datación de fósiles y medicina nuclear».

**Propuesta (dos sesiones).**

1. **Desintegraciones (20 min).** Leyes de Soddy y Fajans con el mapa N–Z; la serie del uranio-238 (8 α y 6 β⁻).
2. **Semivida (30 min).** El azar de cada núcleo frente a la ley; N = N₀ · e^(−λt), λ = ln 2 / T; actividad; datación.
3. **Energía de enlace (25 min).** Defecto de masa del helio-4; la curva; por qué la fusión de núcleos ligeros y la fisión de pesados liberan energía.
4. **Reacción en cadena (15 min).** Factor k, barras y moderador.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Tras una semivida la muestra pesa la mitad» | La masa casi no cambia: los núcleos se transforman (el C-14 pasa a N-14) | «Piensa y comprueba» de Semivida |
| «Tras dos semividas no queda nada» | Queda una cuarta parte; la ley es exponencial | La curva a 2 semividas |
| «Se puede saber cuándo se desintegra un núcleo» | Cada núcleo es azar; solo la muestra grande sigue la ley | Muestra de 16 núcleos frente a 10 000 |
| «Calentar una muestra acelera la desintegración» | La semivida no depende de la temperatura ni de la presión | «Piensa y comprueba» |
| «La radiación α es la más peligrosa siempre» | Fuera del cuerpo la para la piel o un papel; dentro del cuerpo es la más dañina | «¿Qué la detiene?» y su pregunta |
| «El carbono-14 sirve para datar dinosaurios y rocas» | Solo seres que estuvieron vivos y hasta unos 50 000 años | Las trampas de «Datar una muestra» |
| «En la fisión el núcleo se rompe de un golpe» | El U-235 captura un neutrón, se forma U-236 y luego se parte | La fisión de cerca |
| «La energía nuclear sale de la masa que desaparece del todo» | Se libera como energía cinética de los fragmentos, que calienta el agua | La cuenta de la fisión |
| «Lo que sale de las torres de refrigeración es humo radiactivo» | Es vapor de agua | «Piensa y comprueba» de Reacción en cadena |
| «La radiactividad es siempre artificial» | Hay radiactividad natural; en el cuerpo hay unos 3000 Bq de C-14 | La ayuda |

## Simplificaciones que conviene conocer

1. **Semividas de los libros.** C-14 5730 años y U-238 4,47 · 10⁹ años (NUBASE da 5700 y 4,46 · 10⁹), como en los libros de texto.
2. **Masa nuclear** calculada como masa atómica menos la de los electrones, sin la pequeña energía de enlace de los electrones.
3. **Reactor sencillo.** El factor k depende solo de las barras y del moderador; no hay venenos, temperatura ni neutrones retardados.
4. **Serie radiactiva resumida.** Se recorre la rama principal.
5. **Colores como código.** Protones y neutrones se dibujan con colores que no tienen.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/nucleo/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º ESO | Actividades 1, 2 y 5 y Aplica lo aprendido (1 y 2) | Una sesión de 50 minutos |
| 2.º Bachillerato | Actividades 1 a 5, Aplica lo aprendido y Para ampliar | Dos sesiones |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: la masa casi no cambia (actividad 2). b) Falsa: queda una cuarta parte (actividad 2). c) Falsa: la para un papel, pero dentro del cuerpo es muy dañina (actividad 1). d) Falsa: el C-14 solo sirve para restos de seres vivos de menos de unos 50 000 años (actividad 3). e) Verdadera: los productos están más abajo en la curva (actividad 4) |
| Actividad 1 | U-238 emite α: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. C-14 emite β⁻: ¹⁴₆C → ¹⁴₇N + e⁻ + antineutrino. α: A − 4, Z − 2. β⁻: A igual, Z + 1. La α la para el papel; la β, el aluminio; la γ se atenúa con plomo |
| Actividad 2 | Tras 1 semivida queda la mitad; tras 2, un cuarto; tras 3, un octavo. Con 16 núcleos la curva se aleja mucho de la ley; con 10 000 casi coincide. La masa de la muestra casi no cambia: el C-14 se convierte en N-14 |
| Actividad 3 | Madera: 25 %, dos semividas, 2 · 5730 = 11 460 años. Hueso: 70 %, unos 2950 años (t = 5730 · log₂(1/0,70)). Roca: no se puede, nunca estuvo viva. Dinosaurio: demasiado antiguo, no queda C-14. Meteorito: 50 % de U-238, 4,47 · 10⁹ años |
| Actividad 4 | El núcleo de helio-4 tiene menos masa que sus 2 protones y 2 neutrones sueltos: unos 0,030 u, que son unos 28 MeV, 7,1 MeV por nucleón. El máximo de la curva, unos 8,8 MeV por nucleón, está en el hierro-56 y el níquel-62. La fusión de núcleos ligeros y la fisión de pesados llevan a núcleos más estables y liberan energía |
| Actividad 5 | Con las barras metidas k < 1 y la reacción se apaga; sacándolas k sube; a k = 1 la potencia es estable; con k > 1 se desboca y el reactor se para solo. Sin moderador los neutrones van demasiado rápidos y casi no provocan fisiones |
| Aplica lo aprendido | 1) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. 2) 8 días son una semivida del I-131: quedan 50 mg; tras 24 días (3 semividas), 12,5 mg. 3) De U-238 a Pb-206: A baja 32, 8 α; Z baja 16 por las α y debe bajar solo 10, así que hay 6 β⁻. 4) λ = ln 2 / 5730 = 1,21 · 10⁻⁴ años⁻¹ |
| Para ampliar | 1) Δm = 2 · 1,00728 + 2 · 1,00866 − 4,00151 = 0,0304 u; E = 0,0304 · 931,5 = 28,3 MeV. 2) Una fisión de U-235 libera unos 200 MeV, unos 0,85 MeV por nucleón; la fusión D + T, 17,6 MeV, unos 3,5 MeV por nucleón: la fusión libera más por unidad de masa. 3) A = λ · N; con 1 µg de C-14 (4,3 · 10¹⁶ núcleos), λ = ln 2 / (5730 · 3,16 · 10⁷ s) = 3,8 · 10⁻¹² s⁻¹ y A ≈ 1,6 · 10⁵ Bq |
