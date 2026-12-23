# Guía docente: práctica de laboratorio «Refracción: la ley de Snell»

## Ficha rápida

Práctica de laboratorio simulada en la que un láser rojo de 650 nm atraviesa un semicilindro de metacrilato colocado sobre un **disco óptico** graduado (Ø 260 mm, escala de 1°). Girando el disco, el alumnado mide los ángulos de incidencia y de refracción, descubre qué se mantiene constante, encuentra el ángulo límite y calcula el índice de refracción por dos caminos. Con **«Lo que no se ve»**, la onda de luz, muy ampliada, cruza la cara plana: las crestas se juntan dentro del metacrilato y la onda gira. No es una explicación proyectada, sino una práctica que hace cada alumno o cada pareja: la simulación no da ningún ángulo, hay que leerlo en la escala. Su uso principal es 4.º ESO y Física de 2.º de Bachillerato.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/practica-snell](https://simulaciencia.es/simulaciones/practica-snell/) |
| Guion del alumnado | [simulaciencia.es/guiones/practica-snell](https://simulaciencia.es/guiones/practica-snell/), en Word y LibreOffice para adaptarlo, y en PDF |
| Cursos | 4.º ESO y Física de 2.º Bachillerato |
| Materia | Física y Química, Física |
| Duración orientativa | Una sesión de 50 minutos con el nivel guiado; otra con el nivel libre y el guion |
| Agrupamiento | Individual o por parejas, con un ordenador o tableta por grupo |
| Material | Navegador, sin instalar nada. El guion impreso o en digital y calculadora científica (seno y arcoseno) |
| Conocimientos previos | Medir ángulos con un transportador y la función seno |
| Accesibilidad | Se maneja con ratón, con el dedo o con el teclado (foco en cada objeto); el disco gira de medio en medio grado |

## Cómo funciona la práctica

En el banco hay un láser rojo con su caja de pilas e interruptor, un disco óptico graduado que gira desde un pomo, un taco con el semicilindro A (metacrilato) y otras piezas, y una **vista ampliada 5 veces** de la escala que se lleva al rayo que se quiere leer. Con la **luz de la sala** apagada se ven los rayos sobre el disco y dentro del metacrilato; en el aire el haz no se ve.

- **Los dos ángulos se cuentan desde la normal** (la línea roja del 0), no desde la cara plana.
- El rayo **reflejado** se dibuja con su brillo real (Fresnel): un 4 % a 30°, que va creciendo hasta llevarse toda la luz pasado el ángulo límite.
- El semicilindro se puede **dar la vuelta** para que la luz entre por la cara curva y encontrar el ángulo límite.

### Dos niveles

| Nivel | Qué hace el alumnado | Qué comprueba la simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Sigue diez pasos con un cuaderno en pantalla. Semicilindro A (metacrilato, n = 1,49) y, para el reto final, la pieza B (vidrio, n = 1,52) | Un técnico revisa cada valor y detecta, por ejemplo, el ángulo medido desde la superficie (90° − r) |
| Libre (con guion) | Sigue el guion del alumnado con el metacrilato y su pieza numerada (del 1 al 20), de índice desconocido | Nada. Corrige el profesorado con la clave de esta guía |

Los diez pasos del nivel guiado son:

1. Colocar el semicilindro.
2. Disco a 0°: ¿se desvía la luz?
3. Girar el disco de 10 en 10° hasta 70° y leer el ángulo de refracción.
4. Comparar las medidas: ¿qué se mantiene igual de una fila a otra?
5. Mirar la luz que vuelve: el ángulo del reflejado.
6. Encender «Lo que no se ve».
7. Calcular el índice de refracción: en ESO, la media de los cocientes sen i / sen r; en Bachillerato, la pendiente de la recta sen i frente a sen r.
8. Dar la vuelta al semicilindro y buscar el ángulo límite L.
9. Calcular n = 1 / sen L y compararlo con el paso 7.
10. Reto: medir el índice de la pieza B, con el método que se elija.

### Errores con consecuencias

| Error | Qué pasa |
| --- | --- |
| Medir el ángulo desde la cara plana | Se apunta 90° − r: los cocientes salen absurdos. El técnico lo detecta |
| Leer sin la vista ampliada | Error de hasta 1° en cada ángulo |
| Calcular i / r en lugar de sen i / sen r | El cociente crece con el ángulo: no es constante |
| Calculadora en radianes | Los senos salen sin sentido (incluso negativos) |
| Buscar el ángulo límite con la luz entrando por la cara plana | No hay reflexión total: hay que dar la vuelta al semicilindro |

### Repartir la práctica ya preparada

| Parámetro | Efecto | Ejemplo |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Abre el nivel libre o el guiado | simulaciencia.es/simulaciones/practica-snell/?nivel=libre |
| `pieza=N` | Pieza: `M` (metacrilato) o de 1 a 20 en el nivel libre | …/practica-snell/?nivel=libre&pieza=7 |
| `fijo=1` | No deja cambiar de pieza | …/practica-snell/?nivel=libre&pieza=7&fijo=1 |
| `curso=eso` o `bach` | ESO: media de los cocientes. Bachillerato: pendiente de la recta sen i–sen r | …/practica-snell/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual | …/practica-snell/?tema=claro |

## Clave de las piezas

Para corregir el nivel libre. Índices a 650 nm, de 1,41 a 1,72, sin dos iguales. Se dan los ángulos de refracción para i = 30° y 60° y el ángulo límite, L = arcsen (1 / n). Como los ángulos se leen con ± 0,5°, n debe salir dentro de ± 0,02.

| Pieza | n | r con i = 30° | r con i = 60° | Ángulo límite L |
| --- | --- | --- | --- | --- |
| M (metacrilato) | 1,49 | 19,6° | 35,5° | 42,2° |
| 1 | 1,41 | 20,8° | 37,9° | 45,2° |
| 2 | 1,44 | 20,3° | 37,0° | 44,0° |
| 3 | 1,46 | 20,0° | 36,4° | 43,2° |
| 4 | 1,47 | 19,9° | 36,1° | 42,9° |
| 5 | 1,50 | 19,5° | 35,3° | 41,8° |
| 6 | 1,51 | 19,3° | 35,0° | 41,5° |
| 7 | 1,53 | 19,1° | 34,5° | 40,8° |
| 8 | 1,54 | 18,9° | 34,2° | 40,5° |
| 9 | 1,55 | 18,8° | 34,0° | 40,2° |
| 10 | 1,56 | 18,7° | 33,7° | 39,9° |
| 11 | 1,57 | 18,6° | 33,5° | 39,6° |
| 12 | 1,58 | 18,4° | 33,2° | 39,3° |
| 13 | 1,59 | 18,3° | 33,0° | 39,0° |
| 14 | 1,61 | 18,1° | 32,5° | 38,4° |
| 15 | 1,62 | 18,0° | 32,3° | 38,1° |
| 16 | 1,64 | 17,8° | 31,9° | 37,6° |
| 17 | 1,65 | 17,6° | 31,7° | 37,3° |
| 18 | 1,67 | 17,4° | 31,2° | 36,8° |
| 19 | 1,69 | 17,2° | 30,8° | 36,3° |
| 20 | 1,72 | 16,9° | 30,2° | 35,5° |

La pieza B del reto del nivel guiado es vidrio: n = 1,52, r = 19,2° con i = 30° y L = 41,1°.

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 4.º ESO: la refracción de la luz

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** El currículo de Madrid para 4.º ESO trata la luz en el bloque E («La luz y el sonido como ondas que transfieren energía»); la práctica trabaja sobre todo el bloque A, «Las destrezas científicas básicas»: «La medida y su error. Análisis de datos experimentales».

**Propuesta (50 min), con `curso=eso`.** Pregunta inicial: «¿La luz se desvía siempre que cambia de medio?». Nivel guiado por parejas: la luz a 0° sale recta, la tabla con i / r (que crece) y sen i / sen r (que no), «Lo que no se ve» y el ángulo límite como fibra óptica.

### Física de 2.º Bachillerato: leyes de la refracción

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque C, «Vibraciones y ondas»: «Velocidad de propagación de la luz. Índice de refracción», «Fenómenos luminosos: Reflexión y refracción de la luz y sus leyes».

**Propuesta.** Con `curso=bach`, la recta sen i frente a sen r por el origen con pendiente n, el índice por dos caminos (pendiente y ángulo límite), la longitud de onda dentro del metacrilato (650 / 1,49 = 436 nm) y la velocidad de la luz en él (c / n = 2,0 · 10⁸ m/s). En otra sesión, el nivel libre con la pieza numerada.

## Evaluación

| Criterio | Qué se mira |
| --- | --- |
| Procedimiento | Ángulos medidos desde la normal con la vista ampliada; semicilindro centrado; vuelta al semicilindro para el ángulo límite |
| Datos | Ángulos con medio grado, senos con tres cifras |
| Resultado | n dentro de ± 0,02 de la clave por los dos caminos |
| Conclusión | Explica qué se mantiene constante y por qué la luz se desvía hacia la normal al entrar en el metacrilato |

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «El ángulo se mide desde la superficie» | Se mide desde la normal | El técnico detecta 90° − r |
| «La luz siempre se desvía al cambiar de medio» | A 0° sale recta | Paso 2 |
| «El ángulo refractado es proporcional al incidente» | Lo constante es sen i / sen r | La columna i / r crece; sen i / sen r, no |
| «O entra o se refleja: todo o nada» | Siempre hay un reflejado débil, que crece con el ángulo | El reflejado con su brillo real |
| «En un material denso la luz va más deprisa» o «cambia de color» | Va más despacio y su longitud de onda se acorta; el color (la frecuencia) no cambia | «Lo que no se ve»: las crestas se juntan |
| «En la reflexión total la luz se queda dentro» | Sale entera por la cara curva | El rayo reflejado pasado el ángulo límite |

## Simplificaciones que conviene conocer

1. **Luz monocromática** de 650 nm: no hay dispersión.
2. **Semicilindro perfecto y centrado:** la luz cruza la cara curva sin desviarse, siempre por la normal.
3. **Reflectancia de Fresnel** para luz no polarizada.
4. **Disco de medio en medio grado.** Las medidas bailan solo por la lectura de la escala (± 0,5°).
5. **«Lo que no se ve»** es un dibujo de la onda muy ampliado, no a escala.
