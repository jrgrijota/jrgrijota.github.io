# Guía docente: práctica de laboratorio «MRUA con fotopuertas»

## Ficha rápida

Práctica de laboratorio simulada en la que un carrito baja por un carril inclinado: lo suelta un electroimán y una **fotopuerta** con contador digital mide cuánto tarda en llegar (t) y cuánto tarda su bandera de 10,0 mm en cruzar el haz (Δt). El alumnado coloca la fotopuerta en varias posiciones, construye las gráficas x–t, x–t² y v–t, calcula la aceleración y comprueba que el movimiento es uniformemente acelerado. Al final pone a prueba su resultado colocando la fotopuerta donde el carrito tarde exactamente 1,500 s. No es una explicación proyectada, sino una práctica que hace cada alumno o cada pareja: la simulación no da la posición ni la aceleración, y el único ruido es el del electroimán, como en el laboratorio. Su uso principal es 4.º ESO y 1.º de Bachillerato.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/practica-mrua](https://simulaciencia.es/simulaciones/practica-mrua/) |
| Guion del alumnado | [simulaciencia.es/guiones/practica-mrua](https://simulaciencia.es/guiones/practica-mrua/), en Word y LibreOffice para adaptarlo, y en PDF |
| Cursos | 4.º ESO y 1.º Bachillerato |
| Materia | Física y Química |
| Duración orientativa | Una sesión de 50 minutos con el nivel guiado; otra con el nivel libre y el guion |
| Agrupamiento | Individual o por parejas, con un ordenador o tableta por grupo |
| Material | Navegador, sin instalar nada. El guion impreso o en digital, calculadora y papel milimetrado para el nivel libre |
| Conocimientos previos | Velocidad media, ecuaciones del MRUA, despejar en una fórmula y gráficas de proporcionalidad directa |
| Accesibilidad | Se maneja con ratón, con el dedo o con el teclado (foco en cada objeto); SOLTAR también con la barra espaciadora |

## Cómo funciona la práctica

En el banco hay un perfil de aluminio de 1 m con escala impresa, apoyado sobre un taco de madera que le da la inclinación, un carrito de dinámica con una bandera de 10,0 mm y un índice rojo, un electroimán en lo alto con el botón **SOLTAR**, una fotopuerta de horquilla que se desliza por el carril con un contador digital (t y Δt), dos pesas de 100 g y una lupa que amplía 6 veces la escala. En el mueble, un botón enciende las **fotos cada 0,1 s** de la última bajada, como una foto estroboscópica.

- La fotopuerta se arrastra por el carril; su posición se lee con la lupa sobre su índice.
- SOLTAR suelta el carrito; tocándolo, vuelve a subir al electroimán.
- El piloto de la fotopuerta se enciende mientras la bandera tapa el haz.
- **Las distancias se cuentan desde la salida** (el índice del carrito sujeto, en 10,0 cm de la escala), no desde el cero de la escala.

### Dos niveles

| Nivel | Qué hace el alumnado | Qué comprueba la simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Sigue nueve pasos con un cuaderno en pantalla. Rampas A, B y C (tacos de 5,0, 7,0 y 4,0 cm) | Un técnico revisa cada valor (unidades, cifras, x medida desde la salida, t repetido) y enseña la tira del contador |
| Libre (con guion) | Sigue el guion del alumnado con su rampa numerada (del 1 al 30), hace las gráficas en papel y calcula a | Nada. Corrige el profesorado con la clave de esta guía |

Los nueve pasos del nivel guiado son:

1. Ver dónde sale el carrito.
2. Fotopuerta a unos 20 cm: soltar tres veces.
3. Velocidad al pasar por la fotopuerta: v = 0,0100 m / Δt.
4. Cuatro posiciones más, hasta 90 cm de la salida.
5. ¿Baja más deprisa con más masa? Las dos pesas de 100 g.
6. Representar x frente a t y después frente a t², y trazar la recta.
7. Calcular la aceleración: la pendiente de x–t² es a / 2.
8. La velocidad frente al tiempo, con las fotos cada 0,1 s.
9. Reto: que tarde 1,500 s («¡Clavado!»).

En ESO la recta se traza a ojo por el origen. En Bachillerato, por mínimos cuadrados con su incertidumbre, v se representa en t + Δt/2 y se compara a con g · h / L.

### Errores con consecuencias

| Error | Qué pasa |
| --- | --- |
| Apuntar como x la lectura de la escala | x sale 10,0 cm larga: la recta x–t² no pasa por el origen y la pendiente cambia |
| Tomar x / t como la velocidad | Sale la mitad de la velocidad al pasar por la fotopuerta; en la gráfica v–t esos puntos siguen una recta con la mitad de pendiente |
| Confundir t y Δt | El técnico lo detecta; en papel, la velocidad sale absurda |
| Usar Δt en ms sin pasarlo a segundos | v sale mil veces menor |
| Leer la fotopuerta sin la lupa | Error de unos milímetros en x |
| Medir una sola vez | El electroimán suelta con 0,6–2,4 ms de retraso: los tiempos bailan en las milésimas y conviene repetir |

### Repartir la práctica ya preparada

| Parámetro | Efecto | Ejemplo |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Abre el nivel libre o el guiado | simulaciencia.es/simulaciones/practica-mrua/?nivel=libre |
| `rampa=N` | Rampa: de 1 a 30 en el nivel libre, A, B o C en el guiado | …/practica-mrua/?nivel=libre&rampa=7 |
| `fijo=1` | No deja cambiar de rampa | …/practica-mrua/?nivel=libre&rampa=7&fijo=1 |
| `curso=eso` o `bach` | En Bachillerato, mínimos cuadrados, v en t + Δt/2 y comparación con g · h / L | …/practica-mrua/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual | …/practica-mrua/?tema=claro |

## Clave de las rampas

Para corregir el nivel libre. La aceleración es a = g · (h / L − μ) · m / (m + m<sub>rot</sub>), con L = 1,000 m entre apoyos, g = 9,80 m/s², m = 250 g y m<sub>rot</sub> = 1,5 g (las ruedas); el rozamiento μ cambia un poco de un carril a otro (de 0,0020 a 0,0032). El alumnado debe acercarse a ± 1 % con una recta bien trazada. Se da también el tiempo hasta x = 50,0 cm (sin el retraso del electroimán, que suma de 0,6 a 2,4 ms) y la posición de la fotopuerta, desde la salida, para el reto de 1,500 s.

| Rampa | h (cm) | a (m/s²) | t para x = 50,0 cm (s) | x para t = 1,500 s (cm) |
| --- | --- | --- | --- | --- |
| 1 | 4,4 | 0,401 | 1,579 | 45,1 |
| 2 | 5,8 | 0,544 | 1,356 | 61,2 |
| 3 | 7,2 | 0,672 | 1,220 | 75,6 |
| 4 | 8,6 | 0,814 | 1,108 | 91,6 |
| 5 | 4,0 | 0,359 | 1,669 | 40,4 |
| 6 | 5,4 | 0,501 | 1,413 | 56,4 |
| 7 | 6,8 | 0,643 | 1,247 | 72,3 |
| 8 | 8,2 | 0,772 | 1,138 | 86,9 |
| 9 | 3,6 | 0,329 | 1,743 | 37,0 |
| 10 | 5,0 | 0,458 | 1,478 | 51,5 |
| 11 | 6,4 | 0,600 | 1,291 | 67,5 |
| 12 | 7,8 | 0,729 | 1,171 | 82,0 |
| 13 | 3,2 | 0,286 | 1,870 | 32,2 |
| 14 | 4,6 | 0,429 | 1,527 | 48,3 |
| 15 | 6,0 | 0,557 | 1,340 | 62,7 |
| 16 | 7,4 | 0,700 | 1,195 | 78,8 |
| 17 | 8,8 | 0,828 | 1,099 | 93,2 |
| 18 | 4,2 | 0,386 | 1,610 | 43,4 |
| 19 | 5,6 | 0,514 | 1,395 | 57,8 |
| 20 | 7,0 | 0,657 | 1,234 | 73,9 |
| 21 | 8,4 | 0,799 | 1,119 | 89,9 |
| 22 | 3,8 | 0,343 | 1,707 | 38,6 |
| 23 | 5,2 | 0,485 | 1,436 | 54,6 |
| 24 | 6,6 | 0,614 | 1,276 | 69,1 |
| 25 | 8,0 | 0,756 | 1,150 | 85,0 |
| 26 | 3,4 | 0,300 | 1,826 | 33,8 |
| 27 | 4,8 | 0,442 | 1,504 | 49,7 |
| 28 | 6,2 | 0,585 | 1,307 | 65,8 |
| 29 | 7,6 | 0,713 | 1,184 | 80,2 |
| 30 | 3,0 | 0,271 | 1,921 | 30,5 |

Las rampas del nivel guiado son A (h = 5,0 cm, a = 0,463 m/s², reto en x = 52,1 cm), B (7,0 cm, 0,658 m/s², 74,0 cm) y C (4,0 cm, 0,365 m/s², 41,1 cm).

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 4.º ESO: el movimiento uniformemente acelerado

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** Bloque D, «La interacción»: «Predicción y comprobación, utilizando la experimentación y el razonamiento matemático, de las principales magnitudes, ecuaciones y gráficas que describen el movimiento de un cuerpo […]. Movimiento rectilíneo uniformemente acelerado». Bloque A: «La medida y su error. Análisis de datos experimentales».

**Propuesta (50 min), con `curso=eso`.**

1. **Pregunta inicial (5 min).** «Si el carrito tarda 1 s en recorrer 20 cm, ¿cuánto tardará en recorrer 40 cm?». Muchos dicen 2 s.
2. **Nivel guiado por parejas (35 min).** Pasos 1 a 8, con la gráfica x–t (curva) y la de x–t² (recta).
3. **Reto y puesta en común (10 min).** ¿Quién ha clavado el 1,500 s? ¿Por qué x / t no es la velocidad al pasar por la fotopuerta?

### 1.º Bachillerato: cinemática con incertidumbre

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque D, «Cinemática»: «Variables cinemáticas: posición, desplazamiento, velocidad media e instantánea, aceleración», «Estudio y elaboración de gráficas de movimientos a partir de observaciones experimentales y/o simulaciones interactivas», «Estudio de los movimientos rectilíneo y uniforme, rectilíneo uniformemente acelerado […]». Bloque E, «Estática y dinámica», si se compara a con g · sen θ.

Con `curso=bach` el ajuste es por mínimos cuadrados con a ± u(a), la velocidad instantánea se sitúa en t + Δt/2 (el instante medio del paso de la bandera) y se compara a con g · h / L: la diferencia, de un 4 a un 8 % según la rampa, se explica con el rozamiento y la inercia de las ruedas. En la segunda sesión, el nivel libre con el guion.

## Evaluación

| Criterio | Qué se mira |
| --- | --- |
| Procedimiento | x medida desde la salida con la lupa, tres medidas en la primera posición y posiciones bien repartidas |
| Datos | Tiempos con milésimas, velocidades con v = 0,0100 m / Δt y unidades en cada columna |
| Gráficas | x–t curva, x–t² recta por el origen, v–t recta; ejes rotulados y escala bien elegida |
| Resultado | a dentro de un 1–2 % de la clave y fotopuerta del reto a menos de 1 cm de su sitio |
| Conclusión | Explica por qué es un MRUA y por qué la masa no cambia la aceleración |

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «x / t es la velocidad» | Es la velocidad media; al pasar por la fotopuerta va casi al doble | Comparar x / t con 0,0100 m / Δt; en v–t, recta con la mitad de pendiente |
| «Doble tiempo, doble camino» | En el MRUA, doble tiempo, cuádruple camino | La gráfica x–t se curva; la de x–t² es una recta |
| «La gráfica es un dibujo del camino» | El carril es recto y la gráfica x–t es curva | Las dos a la vez en pantalla |
| «Con más masa baja más deprisa» | La aceleración casi no cambia: con 200 g más, el tiempo cambia en milésimas | Paso 5, con las dos pesas |
| «Si v = 0, a = 0» | Al salir v = 0, pero ya acelera | La recta v–t tiene la misma pendiente desde el principio |
| «En cada décima recorre lo mismo» | Cada décima recorre más que la anterior, y siempre lo mismo de más | Fotos cada 0,1 s |

## Simplificaciones que conviene conocer

1. **Rozamiento de rodadura constante** (μ ≈ 0,0025) y sin rozamiento con el aire.
2. **Inercia de las ruedas** como una masa equivalente de 1,5 g.
3. **Electroimán** con un retraso al azar de 0,6 a 2,4 ms: es lo único que hace bailar los tiempos. No hay más ruido oculto.
4. **Fotopuerta ideal.** El haz es una línea y el contador mide en décimas de milisegundo.
