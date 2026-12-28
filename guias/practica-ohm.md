# Guía docente: práctica de laboratorio «Ley de Ohm con polímetro»

## Ficha rápida

Práctica de laboratorio simulada en la que el alumnado lee el código de colores de una resistencia, monta un circuito con una fuente de 0 a 12 V, un portarresistencias y dos polímetros (amperímetro en serie y voltímetro en paralelo), mide cinco pares de tensión e intensidad, obtiene R de la pendiente de la recta V–I y la comprueba con el óhmetro. No hay botones en el banco: los cables se arrastran de borna a borna y los selectores se giran. Los errores dejan huella: el fusible de mA se funde si el amperímetro se pone en paralelo y la resistencia de 1/4 W se calienta y se quema por encima de su potencia. Su uso principal es 3.º ESO, con ampliación en Bachillerato.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/practica-ohm](https://simulaciencia.es/simulaciones/practica-ohm/) |
| Guion del alumnado | [simulaciencia.es/guiones/practica-ohm](https://simulaciencia.es/guiones/practica-ohm/), en Word y LibreOffice para adaptarlo, y en PDF |
| Cursos | 3.º ESO (uso principal); Bachillerato con la incertidumbre de los polímetros |
| Materia | Física y Química |
| Duración orientativa | Una sesión de 50 minutos |
| Agrupamiento | Individual o por parejas, con un ordenador o tableta por grupo |
| Material | Navegador, sin instalar nada. El guion impreso o en digital, calculadora y papel milimetrado para el nivel libre |
| Conocimientos previos | Circuito, tensión, intensidad y resistencia; paso de mA a A |
| Accesibilidad | Se maneja con ratón, con el dedo o con el teclado (foco en cada borna y cada mando) |

## Cómo funciona la práctica

En el banco hay una fuente de alimentación de 0 a 12 V con su mando e interruptor, un portarresistencias con pinzas, dos polímetros con selector giratorio y bornas COM, VΩ y mA, cables de colores, una caja con las resistencias y una lupa de 5 aumentos para leer el código de colores. En el nivel libre hay además una bombilla de linterna de 6 V para el reto final.

- Los cables se arrastran de borna a borna.
- El selector de cada polímetro se gira hasta la función y la escala.
- El mando de la fuente sube la tensión; la fuente se enciende con su interruptor.
- La resistencia se calienta si se pasa de su potencia (1/4 W) y acaba quemándose.
- El polímetro fundido y la resistencia quemada se llevan a la repisa del técnico, que da otros nuevos.

### Dos niveles

| Nivel | Qué hace el alumnado | Qué comprueba la simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Sigue siete pasos con un cuaderno. Resistencias A (100 Ω), B (220 Ω) y C (470 Ω) | El técnico corrige el cuaderno y anota en el informe los fallos de montaje (cables cambiados con la fuente encendida, fusible fundido, resistencia quemada) |
| Libre (con guion) | Sigue el guion del alumnado con su resistencia numerada (del 1 al 30); hoja sin corregir, gráfica y CSV. Reto final: la bombilla de 6 V | Nada. Corrige el profesorado con la clave de esta guía |

Los siete pasos son: leer el código de colores; montar en serie con la fuente apagada (fuente, amperímetro en mA y COM, y resistencia); conectar el voltímetro en paralelo; revisar selectores y bornas y encender; tomar cinco medidas de V e I sin pasar de 4 V; calcular V / I y hacer la gráfica; comparar con el código de colores y medir R con el óhmetro, con la fuente apagada.

En Bachillerato se añade la incertidumbre de cada polímetro (V: 0,5 % + 2 dígitos; I: 1,2 % + 2 dígitos) y la de R.

### Errores con consecuencias

| Error | Qué pasa |
| --- | --- |
| Amperímetro en paralelo con la resistencia | Cortocircuito por el amperímetro: se funde el fusible de mA |
| Voltímetro en serie | Casi no pasa corriente: el amperímetro marca 0 |
| Cable en la borna equivocada o selector en otra función | El polímetro no mide lo que se espera |
| Escala demasiado baja | Fuera de escala: se empieza por la alta y se baja |
| Pasar de 4 V con resistencias pequeñas | La resistencia de 1/4 W se calienta y se quema; con la de 100 Ω, a partir de unos 5 V |
| Cambiar cables con la fuente encendida | Queda anotado en el informe |
| Medir con el óhmetro dentro del circuito o con la fuente encendida | La medida no vale |
| I en mA al calcular R | R sale mil veces menor |

### Repartir la práctica ya preparada

| Parámetro | Efecto | Ejemplo |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Abre el nivel libre o el guiado | simulaciencia.es/simulaciones/practica-ohm/?nivel=libre |
| `resistencia=N` | Resistencia: A, B o C en el guiado; de 1 a 30 en el libre | …/practica-ohm/?nivel=libre&resistencia=7 |
| `curso=eso` o `bach` | Bachillerato: incertidumbre de los polímetros y de R | …/practica-ohm/?nivel=guiada&curso=bach |

## Clave de las resistencias

Para corregir el nivel libre. Todas son de 1/4 W. «Valor real» es el que de verdad tiene la pieza y el que sale al medir (con la pendiente o con el óhmetro); todas están dentro de su tolerancia. Se da también la intensidad con 4,0 V y la tensión máxima antes de pasar de 1/4 W (V = √(P · R)).

| Resistencia | Bandas | Valor nominal | Valor real (Ω) | I con 4,0 V (mA) | V máxima (V) | ¿Dentro de la tolerancia? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | marrón, gris, marrón, oro | 180 ± 5 % | 176,3 | 22,7 | 6,6 | sí |
| 2 | naranja, blanco, marrón, oro | 390 ± 5 % | 402,1 | 9,9 | 10,0 | sí |
| 3 | marrón, negro, rojo, oro | 1000 ± 5 % | 978,0 | 4,1 | 15,6 | sí |
| 4 | marrón, rojo, marrón, oro | 120 ± 5 % | 122,9 | 32,5 | 5,5 | sí |
| 5 | azul, gris, marrón, oro | 680 ± 5 % | 661,5 | 6,0 | 12,9 | sí |
| 6 | amarillo, violeta, marrón, oro | 470 ± 5 % | 484,6 | 8,3 | 11,0 | sí |
| 7 | rojo, violeta, marrón, oro | 270 ± 5 % | 263,8 | 15,2 | 8,1 | sí |
| 8 | marrón, verde, marrón, oro | 150 ± 5 % | 147,6 | 27,1 | 6,1 | sí |
| 9 | verde, azul, marrón, oro | 560 ± 5 % | 571,2 | 7,0 | 11,9 | sí |
| 10 | gris, rojo, marrón, oro | 820 ± 5 % | 796,4 | 5,0 | 14,1 | sí |
| 11 | marrón, negro, marrón, oro | 100 ± 5 % | 102,7 | 38,9 | 5,1 | sí |
| 12 | naranja, naranja, marrón, plata | 330 ± 10 % | 351,4 | 11,4 | 9,4 | sí |
| 13 | rojo, rojo, marrón, oro | 220 ± 5 % | 214,9 | 18,6 | 7,3 | sí |
| 14 | marrón, negro, rojo, oro | 1000 ± 5 % | 1031,0 | 3,9 | 16,1 | sí |
| 15 | marrón, negro, marrón, oro | 100 ± 5 % | 97,2 | 41,2 | 4,9 | sí |
| 16 | rojo, rojo, marrón, oro | 220 ± 5 % | 226,4 | 17,7 | 7,5 | sí |
| 17 | naranja, naranja, marrón, oro | 330 ± 5 % | 338,4 | 11,8 | 9,2 | sí |
| 18 | amarillo, violeta, marrón, oro | 470 ± 5 % | 458,3 | 8,7 | 10,7 | sí |
| 19 | azul, gris, marrón, oro | 680 ± 5 % | 702,8 | 5,7 | 13,3 | sí |
| 20 | marrón, rojo, marrón, oro | 120 ± 5 % | 117,4 | 34,1 | 5,4 | sí |
| 21 | naranja, blanco, marrón, oro | 390 ± 5 % | 381,7 | 10,5 | 9,8 | sí |
| 22 | marrón, verde, marrón, oro | 150 ± 5 % | 153,9 | 26,0 | 6,2 | sí |
| 23 | verde, azul, marrón, oro | 560 ± 5 % | 543,6 | 7,4 | 11,7 | sí |
| 24 | rojo, violeta, marrón, oro | 270 ± 5 % | 278,5 | 14,4 | 8,3 | sí |
| 25 | gris, rojo, marrón, plata | 820 ± 10 % | 762,0 | 5,2 | 13,8 | sí |
| 26 | marrón, gris, marrón, oro | 180 ± 5 % | 184,8 | 21,6 | 6,8 | sí |
| 27 | marrón, negro, rojo, oro | 1000 ± 5 % | 1012,0 | 4,0 | 15,9 | sí |
| 28 | azul, gris, marrón, oro | 680 ± 5 % | 668,9 | 6,0 | 12,9 | sí |
| 29 | naranja, blanco, marrón, oro | 390 ± 5 % | 395,2 | 10,1 | 9,9 | sí |
| 30 | amarillo, violeta, marrón, oro | 470 ± 5 % | 476,1 | 8,4 | 10,9 | sí |

Resistencias del nivel guiado: A (marrón, negro, marrón, oro; 100 Ω ± 5 %; real 101,3 Ω), B (rojo, rojo, marrón, oro; 220 Ω; real 223,0 Ω) y C (amarillo, violeta, marrón, oro; 470 Ω; real 462,5 Ω).

**Reto de la bombilla (nivel libre).** La bombilla de linterna de 6 V y 100 mA no cumple la ley de Ohm: su filamento de wolframio aumenta su resistencia al calentarse. En frío mide unos 8 Ω con el óhmetro; con 1 V pasan unos 34 mA (R ≈ 29 Ω) y con 6 V, 100 mA (R = 60 Ω). La gráfica V–I se curva hacia arriba.

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 3.º ESO: la ley de Ohm

*14–15 años · 9th grade en EE. UU. · Year 10 en Reino Unido*

**Saberes básicos.** Bloque E, «La energía»: «Naturaleza eléctrica de la materia: electrización de los cuerpos y los circuitos eléctricos. […] La electricidad como movimiento de cargas eléctricas. Ley de Ohm. Circuitos eléctricos básicos».

**Propuesta (50 min), con `curso=eso`.** Pregunta inicial: «¿Cómo se conecta un amperímetro? ¿Y un voltímetro?». Nivel guiado por parejas con la resistencia A. Puesta en común: ¿por qué la pendiente de la recta es R? ¿Está la resistencia dentro de su tolerancia? En otra sesión, el nivel libre con una resistencia distinta para cada alumno y el reto de la bombilla.

### Bachillerato: medidas con su incertidumbre

*16–18 años · 11th y 12th grade en EE. UU. · Year 12 y 13 en Reino Unido*

Con `curso=bach`, cada lectura lleva la incertidumbre del polímetro (V: 0,5 % + 2 dígitos; I: 1,2 % + 2 dígitos), R se da con u(R) y se decide si el valor medido es compatible con el nominal y su tolerancia. Útil como repaso de circuitos y del tratamiento de datos.

## Evaluación

| Criterio | Qué se mira |
| --- | --- |
| Montaje | Amperímetro en serie (mA y COM), voltímetro en paralelo (VΩ y COM), cambios con la fuente apagada |
| Medidas | Cinco pares repartidos sin pasar de 4 V, con su unidad |
| Gráfica | V frente a I con I en amperios, recta por el origen y pendiente bien calculada |
| Resultado | R a menos de un 2 % del valor real de la clave y comparación con la tolerancia |
| Conclusión | Explica qué dice la ley de Ohm y por qué la bombilla no la cumple |

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «La corriente se gasta en la resistencia» | La intensidad es la misma antes y después | Amperímetro en cualquier punto de la serie |
| «El amperímetro se conecta como el voltímetro» | Amperímetro en serie y voltímetro en paralelo | Amperímetro en paralelo: se funde el fusible |
| «Todo conductor cumple la ley de Ohm» | Solo los óhmicos; la bombilla no | Reto de la bombilla |
| «Más tensión siempre es mejor» | Una resistencia tiene una potencia máxima | La de 1/4 W se calienta y se quema |
| «El valor del código es el exacto» | Es el nominal, con una tolerancia | Valor real medido frente al nominal |

## Simplificaciones que conviene conocer

1. **Circuito resuelto por análisis nodal** con las resistencias internas de cada aparato.
2. **Resistencias** de valor fijo que no cambia con la temperatura (hasta quemarse).
3. **Bombilla** con I = K · V<sup>0,6</sup>, un modelo sencillo del filamento.
4. **Incertidumbres** de los polímetros según sus especificaciones típicas.
