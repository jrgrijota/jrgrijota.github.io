# Guía docente: práctica de laboratorio «Banco óptico: la lente convergente»

## Ficha rápida

Práctica de laboratorio simulada en la que, en un banco óptico de un metro, el alumnado busca con una pantalla la imagen que una lente convergente forma de una letra R iluminada, mide las distancias en la regla del banco y obtiene la **distancia focal** y la **potencia** de la lente con la recta de los inversos de las distancias. Con la luz de la sala apagada y **niebla**, se ve por dónde va la luz: la que sale de cada punto de la R se abre, la lente la vuelve a juntar en un punto (la imagen) y, pasado ese punto, se abre otra vez. Eso no se ve en un banco real sin humo ni en un dibujo de tres rayos. Su uso principal es Física de 2.º de Bachillerato, con una versión para 4.º ESO.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/practica-banco-optico](https://simulaciencia.es/simulaciones/practica-banco-optico/) |
| Guion del alumnado | [simulaciencia.es/guiones/practica-banco-optico](https://simulaciencia.es/guiones/practica-banco-optico/), en Word y LibreOffice para adaptarlo, y en PDF |
| Cursos | Física de 2.º Bachillerato (uso principal) y 4.º ESO |
| Materia | Física y Química, Física |
| Duración orientativa | Una sesión de 50 minutos con el nivel guiado; otra con el nivel libre y el guion |
| Agrupamiento | Individual o por parejas, con un ordenador o tableta por grupo |
| Material | Navegador, sin instalar nada. El guion impreso o en digital, calculadora y papel milimetrado para el nivel libre |
| Conocimientos previos | Para ESO, que la luz viaja en línea recta y se desvía al cambiar de medio. Para Bachillerato, la ecuación de las lentes delgadas y el convenio de signos DIN |
| Accesibilidad | Se maneja con ratón, con el dedo o con el teclado: con el foco en un jinete, las flechas lo mueven 1 mm (con Mayús, 1 cm) |

## Cómo funciona la práctica

En el banco hay una lámpara con una diapositiva con la letra **R**, una lente convergente y una pantalla, cada una sobre su **jinete** con un índice rojo, y una regla milimetrada a lo largo del perfil. La diapositiva y la lámpara están fijas; la lente y la pantalla se arrastran. Al tocar un jinete, la **vista ampliada 6 veces** enseña su índice sobre la regla. El recuadro **«La pantalla, mirando hacia la lámpara»** enseña la imagen de frente.

Botones: **Luz de la sala**, **Niebla**, **Cartulina** (tapa la mitad de arriba de la lente), **Rayos de los libros** (Bachillerato) y **Mirar por la lente** (imagen virtual). Una vista **«El vidrio, de canto»** enseña que la luz se desvía en las dos caras del vidrio.

**La imagen no salta de borrosa a nítida.** Hay unos milímetros en los que se ve igual de bien, más cuanto más lejos se forma. Por eso se apunta la primera y la última marca en que se ve nítida y se toma el punto medio. Es lo único que hace bailar las medidas: no hay ruido oculto.

### Dos niveles

| Nivel | Qué hace el alumnado | Qué comprueba la simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Sigue diez pasos con un cuaderno en pantalla. Lentes A, B y C | Un técnico revisa cada valor: si lo apuntado es lo que marca el índice del jinete, si la pantalla está de verdad en el borde de la zona nítida y si se ha confundido la marca de la regla con una distancia |
| Libre (con guion) | Sigue el guion del alumnado con su lente numerada (del 1 al 30) | Nada. Corrige el profesorado con la clave de esta guía |

Los diez pasos del nivel guiado son:

1. Leer en qué marca de la regla está la R.
2. Poner la lente a 20,0 cm de la R.
3. Buscar la imagen nítida con la pantalla: primera y última marca nítidas.
4. Mirar cómo es la imagen; después, luz apagada y niebla.
5. Repetir con cuatro distancias más, entre 14 y 36 cm.
6. Tapar la mitad de arriba de la lente con la cartulina.
7. Acercar la lente a 7 cm de la R y mirar por la lente.
8. Representar 1/d<sub>i</sub> frente a 1/d<sub>o</sub> (en Bachillerato, 1/s′ frente a 1/s) y trazar la recta.
9. Calcular la distancia focal y la potencia.
10. Reto. ESO: predecir dónde saldrá la imagen con la lente a 18,0 cm. Bachillerato: método de Bessel con la pantalla fija a 50,0 cm.

En la ESO las distancias se apuntan en positivo (d<sub>o</sub>, d<sub>i</sub>) y la recta de pendiente −1 se coloca a ojo: 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/f. En Bachillerato se usa el convenio DIN (s negativa), 1/s′ − 1/s = 1/f′, y la recta se ajusta por mínimos cuadrados.

### Errores con consecuencias

| Error | Qué pasa |
| --- | --- |
| Apuntar la marca de la regla como si fuera la distancia | Todas las distancias salen mal salvo que la R esté en el cero. El técnico lo detecta; en papel, la recta no da pendiente −1 |
| Tomar la primera posición nítida en vez del punto medio | d<sub>i</sub> sale corta unos milímetros, más con la lente cerca de la R |
| Leer el jinete sin la vista ampliada | Error de unos milímetros |
| Buscar imagen con la lente más cerca que f | No hay imagen en la pantalla: es virtual, se ve mirando por la lente |
| Usar las distancias en cm al calcular la potencia | P sale cien veces menor: la potencia en dioptrías pide f en metros |

### Repartir la práctica ya preparada

| Parámetro | Efecto | Ejemplo |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Abre el nivel libre o el guiado | simulaciencia.es/simulaciones/practica-banco-optico/?nivel=libre |
| `lente=N` | Lente: de 1 a 30 en el nivel libre, A, B o C en el guiado | …/practica-banco-optico/?nivel=libre&lente=7 |
| `fijo=1` | No deja cambiar de lente | …/practica-banco-optico/?nivel=libre&lente=7&fijo=1 |
| `curso=eso` o `bach` | ESO: distancias positivas y recta a ojo. Bachillerato: convenio DIN, mínimos cuadrados y Bessel | …/practica-banco-optico/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual | …/practica-banco-optico/?tema=claro |

## Clave de las lentes

Para corregir el nivel libre. Las 30 focales van de 7,5 a 10,4 cm, de milímetro en milímetro, y no hay dos iguales; todas las lentes van en la misma montura, sin la focal escrita. Se da también dónde sale la imagen con la lente a 18,0 cm de la R (reto de ESO) y las dos posiciones de la lente, medidas desde la R, que dan imagen nítida con la pantalla a 50,0 cm (método de Bessel). Con una buena recta, f sale dentro de unos 2 mm.

| Lente | f (cm) | P (D) | d<sub>i</sub> con d<sub>o</sub> = 18,0 cm (cm) | Lente, para Bessel (cm desde la R) |
| --- | --- | --- | --- | --- |
| 1 | 8,9 | 11,2 | 17,6 | 11,6 y 38,4 |
| 2 | 7,8 | 12,8 | 13,8 | 9,7 y 40,3 |
| 3 | 10,2 | 9,8 | 23,5 | 14,3 y 35,7 |
| 4 | 8,4 | 11,9 | 15,8 | 10,7 y 39,3 |
| 5 | 9,6 | 10,4 | 20,6 | 13,0 y 37,0 |
| 6 | 7,5 | 13,3 | 12,9 | 9,2 y 40,8 |
| 7 | 9,2 | 10,9 | 18,8 | 12,2 y 37,8 |
| 8 | 10,0 | 10,0 | 22,5 | 13,8 y 36,2 |
| 9 | 8,1 | 12,3 | 14,7 | 10,2 y 39,8 |
| 10 | 8,7 | 11,5 | 16,8 | 11,2 y 38,8 |
| 11 | 10,4 | 9,6 | 24,6 | 14,8 y 35,2 |
| 12 | 7,9 | 12,7 | 14,1 | 9,8 y 40,2 |
| 13 | 9,4 | 10,6 | 19,7 | 12,6 y 37,4 |
| 14 | 8,5 | 11,8 | 16,1 | 10,9 y 39,1 |
| 15 | 9,8 | 10,2 | 21,5 | 13,4 y 36,6 |
| 16 | 7,6 | 13,2 | 13,2 | 9,3 y 40,7 |
| 17 | 9,1 | 11,0 | 18,4 | 12,0 y 38,0 |
| 18 | 10,3 | 9,7 | 24,1 | 14,5 y 35,5 |
| 19 | 8,2 | 12,2 | 15,1 | 10,3 y 39,7 |
| 20 | 8,8 | 11,4 | 17,2 | 11,4 y 38,6 |
| 21 | 9,7 | 10,3 | 21,0 | 13,2 y 36,8 |
| 22 | 7,7 | 13,0 | 13,5 | 9,5 y 40,5 |
| 23 | 10,1 | 9,9 | 23,0 | 14,0 y 36,0 |
| 24 | 8,6 | 11,6 | 16,5 | 11,0 y 39,0 |
| 25 | 9,3 | 10,8 | 19,2 | 12,4 y 37,6 |
| 26 | 8,0 | 12,5 | 14,4 | 10,0 y 40,0 |
| 27 | 9,9 | 10,1 | 22,0 | 13,6 y 36,4 |
| 28 | 8,3 | 12,0 | 15,4 | 10,5 y 39,5 |
| 29 | 9,5 | 10,5 | 20,1 | 12,8 y 37,2 |
| 30 | 9,0 | 11,1 | 18,0 | 11,8 y 38,2 |

Las lentes del nivel guiado son A (f = 9,6 cm, 10,4 D), B (9,0 cm, 11,1 D) y C (8,4 cm, 11,9 D).

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 4.º ESO: cómo forma imágenes una lente

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** El currículo de Madrid para 4.º ESO no nombra las lentes; la práctica encaja en el bloque A, «Las destrezas científicas básicas» («La medida y su error. Análisis de datos experimentales», «Utilización adecuada del material de laboratorio e instrumentos de medida»), y en el bloque E, «La luz y el sonido como ondas que transfieren energía».

**Propuesta (50 min), con `curso=eso`.** Pregunta inicial: «Si tapo media lente, ¿qué le pasa a la imagen?». Nivel guiado por parejas con la niebla y la cartulina; la recta de pendiente −1 a ojo y el reto de predecir dónde saldrá la imagen.

### Física de 2.º Bachillerato: lentes delgadas

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque C, «Vibraciones y ondas»: «Formación de imágenes en medios y objetos con distinto índice de refracción. Sistemas ópticos: lentes delgadas, espejos planos y curvos. Aplicaciones tecnológicas: el microscopio y el telescopio».

**Propuesta.** Nivel guiado con `curso=bach`: convenio DIN, ajuste por mínimos cuadrados de 1/s′ frente a 1/s, la ordenada en el origen como 1/f′ y la potencia en dioptrías. Los «rayos de los libros» superpuestos a la luz real y la cartulina que para alguno: la imagen sigue ahí. El método de Bessel como segunda medida independiente de f′. En otra sesión, el nivel libre con el guion.

## Evaluación

| Criterio | Qué se mira |
| --- | --- |
| Procedimiento | Lee la R, la lente y la pantalla con el índice del jinete; apunta la primera y la última posición nítidas |
| Datos | Distancias con milímetros, calculadas restando marcas, y sus inversos en m⁻¹ |
| Gráfica | Recta de pendiente −1 (ESO) o ajustada (Bachillerato), con ejes rotulados |
| Resultado | f dentro de unos 2 mm de la clave y potencia en dioptrías bien calculada |
| Conclusión | Describe la imagen (real, invertida, mayor o menor) y explica qué pasa al tapar media lente |

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Si tapo media lente, sale media imagen» | La imagen sigue entera, con menos luz: cada parte de la lente forma la imagen completa | Cartulina sobre la mitad de arriba |
| «Sin pantalla no hay imagen» | La luz se junta en el mismo sitio aunque no haya pantalla | Niebla con la pantalla apartada |
| «La imagen la forman tres rayos» | Los tres rayos son una forma de dibujarla; llega luz por toda la lente | Rayos de los libros y cartulina que tapa alguno |
| «La imagen solo está invertida de arriba abajo» | Está girada media vuelta: también de izquierda a derecha | La R no es simétrica; el recuadro dice desde dónde se mira |
| «Cuanto más lejos la pantalla, más grande y nítida» | Pasado el cruce, la pantalla recoge manchas | Alejar la pantalla con niebla |
| «Tan cerca no hay imagen» | Hay imagen virtual, que se ve mirando por la lente | Lente a 7 cm y «Mirar por la lente» |

## Simplificaciones que conviene conocer

1. **Lente delgada** sin aberraciones: todos los puntos de la R se enfocan a la vez.
2. **Zona nítida.** Se considera nítida mientras la mancha de luz de cada punto mide menos de 1,6 mm.
3. **Diapositiva fija** en el banco; solo se mueven la lente y la pantalla.
4. **Vista de tres cuartos.** Una sola proyección para toda la escena; las distancias se leen en la regla, no en la pantalla del ordenador.
