# Guía docente: simulación de presión en fluidos

## Ficha rápida

La simulación de presión en fluidos enseña, en corte lateral y con una sola idea común, que en un fluido en reposo la presión solo depende de la profundidad y empuja igual en todas las direcciones. Tiene tres modos. **Bajo el agua**: una sonda recorre una piscina de buceo dibujada a escala, con una parte ancha, un pozo de 40 m y una gruta lateral, y mide la presión en atm y kPa. **La prensa hidráulica**: un elevador de taller en corte, con pesas en el émbolo pequeño, un coche en el grande y un manómetro; lo que se gana en fuerza se pierde en recorrido. **El aire pesa**: el experimento de Torricelli, con el tubo de mercurio al nivel del mar, en Madrid, en el Teide y en el Everest. Su uso principal es 4.º ESO.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/presion-fluidos](https://simulaciencia.es/simulaciones/presion-fluidos/) |
| Cursos | 4.º ESO (uso principal); 1.º Bachillerato como repaso |
| Materia | Física y Química |
| Duración orientativa | 15 minutos por modo con la simulación proyectada; la ficha de actividades da para una sesión |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Fuerza, peso (P = m · g), superficie, densidad y cambio de unidades |
| Accesibilidad | Cuatro temas visuales en el engranaje (SimulaCiencia, Oscuro, Claro y Alto contraste) y pantalla completa. Deslizadores con teclado. Los valores medidos se anuncian con lector de pantalla |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Flechas **rosas**: la presión, todas del mismo tamaño alrededor de un punto, porque el fluido empuja igual en todas las direcciones. Flechas **amarillas**: fuerzas, con su valor.

### Bajo el agua

Una piscina de buceo a escala (parte ancha de 6 m, repisa a 14 m, pozo de 40 m y gruta lateral a 20 m; la persona mide 1,8 m). La sonda se arrastra o se mueve con el deslizador «Profundidad de la sonda» (atajos: superficie, piscina 3 m, gruta 20 m, fondo 39 m).

- **Presión total · Solo la del líquido**: la total suma 1 atm del aire de encima; los manómetros de buceo suelen marcar solo la del agua.
- **📌 Dejar marca** para comparar dos puntos a igual profundidad; **⟳ Girar la sonda** para ver que marca lo mismo en cualquier orientación.
- **Columna equivalente**: la presión equivale al peso de una columna de líquido de esa altura, aunque justo encima haya roca, como en la gruta.
- **Líquido**: agua (1000 kg/m³), agua de mar (1025), aceite (920), glicerina (1260) y un líquido misterio.
- Gráfica presión–profundidad: una recta.

### La prensa hidráulica

Un esquema sin escala de un elevador. El émbolo pequeño mide 8 cm de diámetro; el grande, de 16 a 80 cm. Encima del grande, una moto (300 kg), un coche (1200 kg) o una furgoneta (2400 kg). Las pesas (0 a 96 kg) se ponen en el pequeño. El manómetro marca la presión que añaden las pesas. **Bombear** baja el pequeño y sube el grande, por emboladas con contador; un recuadro dice «lo que ganas en fuerza lo pierdes en recorrido».

### El aire pesa

El tubo de Torricelli, de 90 cm, empieza lleno de mercurio. Al darle la vuelta sobre la cubeta, la columna baja hasta 760 mm. Se puede cambiar la **altitud** (mar 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm medidos en 1981), **inclinar** el tubo, usar un **tubo ancho** o **sacar el aire** con una campana de vacío. Con agua o aceite el plano se aleja: el tubo tendría que medir unos 12 m.

### Retos

1. En agua, encuentra la profundidad a la que la presión total es el triple que en la superficie.
2. Deja una marca en el pozo y lleva la sonda a la gruta, a la misma profundidad. ¿Marcan lo mismo?
3. Con el líquido misterio, encuentra a qué profundidad hay 2 atm. ¿Es más o menos denso que el agua?
4. Sostén la furgoneta con solo 24 kg de pesas.
5. Sube el coche 10 cm bombeando. ¿Cuántas emboladas hacen falta?
6. Da la vuelta al tubo y súbelo al Everest. ¿Cuánto mide la columna de mercurio?
7. Inclina el tubo hasta que no quede vacío arriba.

### Repartir la simulación ya preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=agua`, `prensa` o `aire` | Abre uno de los tres modos |
| `liquido=` | `agua`, `mar`, `aceite`, `glicerina` o `misterio` |
| `h=` (0 a 39), `x=` | Profundidad y posición horizontal de la sonda, en m |
| `presion=liquido` | Solo la presión del líquido |
| `flechas=0`, `columna=1` | Quita las flechas o enseña la columna equivalente |
| `carga=` | `moto`, `coche` o `furgoneta` |
| `pesas=` (0 a 120), `d=` (16 a 80) | Pesas en kg y diámetro del émbolo grande en cm |
| `tubo=` | `mercurio`, `agua` o `aceite` |
| `vuelta=1`, `altitud=`, `inclinar=`, `ancho=1`, `vacio=1` | Tubo ya girado, altitud en m, inclinación en grados, tubo ancho, sin aire |
| `retos=1` | Abre el panel de retos |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid para Física y Química.

### 4.º ESO: presión hidrostática, Pascal y Torricelli

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** Bloque D, «La interacción»: «Fuerzas y presión en los fluidos: efectos de las fuerzas y la presión sobre los líquidos y los gases, estudiando los principios fundamentales que las describen. Concepto de Presión. Presión hidrostática. Presión atmosférica. Principio de Arquímedes y Principio de Pascal. Física de la atmósfera».

**Objetivos.** Calcular la presión hidrostática con p = d · g · h. Explicar que solo depende de la profundidad y de la densidad, no de la forma del recipiente ni de la cantidad de líquido. Aplicar el principio de Pascal a la prensa. Explicar el experimento de Torricelli y la disminución de la presión con la altitud.

**Propuesta (dos sesiones de 50 min o una larga).**

1. **Pregunta inicial (5 min).** «¿Hay más presión en el fondo de una piscina ancha o en el de un pozo estrecho de la misma profundidad?».
2. **Bajo el agua (20 min).** Profundidad, marca y gruta; girar la sonda; columna equivalente; el líquido misterio.
3. **La prensa (15 min).** Por qué 12 kg sostienen un coche con el émbolo de 80 cm; las emboladas y el trabajo.
4. **El aire pesa (15 min).** Dar la vuelta al tubo, subir al Everest, inclinar y sacar el aire.

### 1.º Bachillerato

Como repaso rápido al empezar la estática de fluidos, o para enlazar el trabajo de la prensa con la conservación de la energía.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «La presión solo empuja hacia abajo» | Empuja en todas las direcciones | Girar la sonda: marca lo mismo |
| «Cuanta más agua haya, más presión» | Solo cuenta la profundidad | Marca en el pozo y en la parte ancha a la misma profundidad |
| «En la gruta, con roca encima, la presión es menor» | Es la misma que a esa profundidad en cualquier otro punto | Reto 2 |
| «La prensa multiplica la energía» | Multiplica la fuerza a cambio de recorrido: el trabajo es el mismo | Las emboladas para subir el coche |
| «El vacío chupa» | El vacío no tira de nada: el aire de fuera empuja | «Sacar el aire»: la columna baja |
| «Si inclino el tubo, la columna mide menos» | La altura vertical sigue siendo 760 mm | Inclinar el tubo |
| «El aire no pesa» | Una columna de aire de toda la atmósfera pesa lo mismo que 760 mm de mercurio | Torricelli al nivel del mar |

## Simplificaciones que conviene conocer

1. **g = 9,8 m/s²** y densidades a 20 °C. 1 atm = 101 325 Pa = 760 mmHg.
2. **Líquidos incompresibles.** La densidad no cambia con la profundidad.
3. **Prensa sin escala y sin rozamiento.** Las válvulas y el depósito que rellenan el émbolo pequeño no se dibujan.
4. **Atmósfera media.** La presión con la altitud sigue la atmósfera estándar internacional, salvo en el Everest, donde se usa el valor medido (253 mmHg, más que en la atmósfera media).
5. **Columna de agua ideal.** Con agua, la simulación da 10,3 m; en la realidad sale algo menos, porque arriba no queda vacío del todo, sino vapor de agua.
6. **Modelos de partículas** muy ampliados y simplificados.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/presion-fluidos/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º ESO | Actividades 1 a 6, retos y Aplica lo aprendido | Una o dos sesiones de 50 minutos |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: empuja en todas las direcciones (actividad 1). b) Falsa: solo cuenta la profundidad (actividad 2). c) Falsa: el trabajo es el mismo (actividad 4). d) Falsa: el aire de fuera empuja (actividad 6). e) Verdadera (actividad 5) |
| Actividad 1 | A 10 m en agua: solo el líquido, 98 kPa (0,97 atm); total, 199 kPa (1,97 atm). Al girar la sonda marca lo mismo: la presión empuja igual en todas las direcciones. A 20 m, 196 kPa del líquido: el doble que a 10 m |
| Actividad 2 | A 20 m, el pozo y la gruta marcan lo mismo. La presión solo depende de la profundidad, no de cuánta agua haya alrededor ni de qué haya justo encima. Total de 3 atm a 20,7 m (reto 1) |
| Actividad 3 | El líquido misterio suma 1 atm cada 6,5 m, en vez de 10,3 m: es 10,3 / 6,5 = 1,6 veces más denso, unos 1600 kg/m³. 2 atm a unos 6,5 m |
| Actividad 4 | Émbolo pequeño Ø 8 cm; con el grande de 80 cm la superficie es 100 veces mayor. El coche (1200 kg) se sostiene con 12 kg y el manómetro marca unos 23 kPa; con el émbolo de 40 cm (25 veces) hacen falta 48 kg y unos 94 kPa. La furgoneta (2400 kg), con 24 kg y el émbolo de 80 cm. Con el émbolo de 40 cm (25 veces), cada embolada sube el coche 1 cm: 10 emboladas para 10 cm y 100 para 1 m; la fuerza se multiplica por 25 y el recorrido se divide entre 25 |
| Actividad 5 | Mar 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm. Al subir hay menos aire encima y pesa menos. Con agua, unos 10,3 m: el agua es 13,6 veces menos densa que el mercurio |
| Actividad 6 | Al inclinar, el mercurio avanza por el tubo, pero la altura vertical sigue siendo 760 mm; con el tubo ancho, también. Al sacar el aire de alrededor, la columna baja hasta igualarse con la cubeta: era el aire de fuera el que la sostenía |
| Aplica lo aprendido | 1) p = 1025 · 9,8 · 30 = 301 000 Pa = 301 kPa; total 402 kPa, unas 4 atm. 2) 1 atm = 101 325 Pa; h = 101 325 / (1000 · 9,8) = 10,3 m. 3) F₂ = F₁ · S₂ / S₁ = 200 · 50 = 10 000 N. 4) p = 13 600 · 9,8 · 0,760 = 101 300 Pa |
