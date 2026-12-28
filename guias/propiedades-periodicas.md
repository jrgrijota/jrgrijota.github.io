# Guía docente: simulación de propiedades periódicas

## Ficha rápida

La simulación de propiedades periódicas no solo enseña cómo varían el radio atómico, el radio iónico, la energía de ionización, la afinidad electrónica y la electronegatividad, sino por qué. Dibuja dos átomos cortados por la mitad y a la misma escala, con sus niveles de electrones, y debajo hace la cuenta de la carga nuclear efectiva con las reglas de Slater: cuántos protones hay y cuántos tapa cada grupo de electrones. Así se ve que a lo largo de un periodo gana la carga y al bajar en un grupo gana el nivel. Las energías son siempre las medidas (NIST y X-Ray Data Booklet), y se pueden arrancar electrones interiores o uno detrás de otro para encontrar el gran salto. Su uso principal es Química de 2.º de Bachillerato, con aplicación en 1.º de Bachillerato.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/propiedades-periodicas](https://simulaciencia.es/simulaciones/propiedades-periodicas/) |
| Cursos | Química de 2.º Bachillerato (uso principal) y Física y Química de 1.º Bachillerato |
| Materia | Física y Química, Química |
| Duración orientativa | 20–25 minutos de explicación con la simulación proyectada por propiedad; la ficha de actividades da para una o dos sesiones |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada. Para explicar, mejor una pantalla grande |
| Conocimientos previos | Configuración electrónica con el diagrama de Moeller, niveles y subniveles, posición en la tabla periódica |
| Accesibilidad | Cuatro temas visuales en el engranaje (SimulaCiencia, Oscuro, Claro y Alto contraste) y pantalla completa. Los cambios de elemento y los electrones arrancados se anuncian con lector de pantalla. La tabla se recorre con el teclado |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Arriba se eligen las cinco propiedades: **Radio atómico**, **Radio iónico**, **Ionización**, **Afinidad** y **Electronegatividad**. Todas comparten la misma pantalla:

- **Los átomos.** A la izquierda, dos átomos (A y B) cortados por la mitad y a la misma escala. Las coronas son los niveles con electrones, con los colores del visor de Configuración electrónica (1 rojo, 2 naranja, 3 verde, 4 azul, 5 violeta, 6 rosa). Los puntos son los electrones externos, pero no son órbitas: el electrón está repartido en una nube. Las capas internas se dibujan como una esfera.
- **La cuenta de la carga.** Debajo de cada átomo, una barra con sus protones y, en cascada, los tres grupos de Slater: los electrones de niveles más internos tapan 1 cada uno (gris), los del nivel n − 1 tapan 0,85 (amarillo) y los de su mismo nivel solo 0,35 (rayado; 0,30 en el 1s). A la derecha va la resta escrita, por ejemplo «11 − 2 · 1 − 8 · 0,85 = 2,2». Lo que queda sin tapar es la carga nuclear efectiva, Z<sub>ef</sub> = Z − S.
- **La tarjeta central** cambia con el modo: contornos superpuestos de los dos radios, la serie isoelectrónica, la escalera de energías, el anión o la escala de Pauling.
- **El panel** de la derecha da los valores de A y B y explica la diferencia en cuatro líneas.
- **La tabla periódica** coloreada por la propiedad sirve para elegir el elemento (del H al Rn, sin el bloque f), y la **gráfica** frente a Z muestra los dientes de sierra de cada periodo. Las excepciones llevan un punto.

**Comparar con** elige el átomo B: el siguiente del periodo (→), el siguiente del grupo (↓) o ninguno. «▶ Recorrer el grupo» o el periodo los va cambiando solo.

### Los cinco modos

| Modo | Qué se ve | Datos |
| --- | --- | --- |
| Radio atómico | Los dos átomos a escala, la Z<sub>ef</sub> del electrón externo y el radio | Calculado (Clementi y Raimondi, 1967) |
| Radio iónico | El átomo y su ion, o una serie isoelectrónica (por ejemplo N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ y Al³⁺, todos con 10 electrones). «Recorrer la serie» | Shannon (1976), coordinación 6; el átomo con su radio covalente (Cordero, 2008) |
| Ionización | La escalera de energías de cada nivel. Se toca un nivel para arrancar un electrón interior (sello «¡N VECES MÁS!») o «Seguir arrancando» para las energías sucesivas (sello «¡SALTO!» al empezar un nivel interior) | NIST; interiores del X-Ray Data Booklet, medidas en el sólido |
| Afinidad | «Añadir un electrón»: dónde entra y cuánta energía se libera, con ΔH al lado y su signo. Si el anión no es estable (gases nobles, Be, Mg, N, Zn…), lo marca | Valores medidos |
| Electronegatividad | El par de un enlace y la escala de Pauling. La ayuda cita Mulliken y Allred-Rochow | Pauling, sin unidades |

El modelo de Slater **explica la tendencia**, pero no se usa para calcular energías: las energías que aparecen son siempre medidas. La escalera de energías no está a escala, porque las de los niveles interiores son enormes; los números sí son los medidos.

### Retos

1. Recorre un grupo en Radio atómico y explica por qué crece aunque haya más protones.
2. Arranca un electrón interior y compara su energía con la del más externo.
3. Encuentra el gran salto en las energías de ionización sucesivas.
4. Encuentra una excepción en la energía de ionización de un periodo.
5. Intenta dar un electrón a un gas noble.
6. Recorre una serie isoelectrónica y explica por qué los iones no miden lo mismo.

### Repartir la simulación ya preparada

El botón 🔗 copia una dirección con lo que hay en pantalla. También se puede escribir a mano:

| Parámetro | Efecto | Ejemplo |
| --- | --- | --- |
| `modo=` | `radio`, `ionico`, `ionizacion`, `afinidad` o `electronegatividad` | …/propiedades-periodicas/?modo=ionizacion |
| `z=` o `elemento=` | Elemento, por número atómico, símbolo o nombre | `z=11`, `elemento=cl` |
| `comparar=` | `periodo`, `grupo` o `ninguno`; en Radio iónico, `atomo` o `iso` | `comparar=grupo` |
| `electron=` | En Ionización, el subnivel del electrón que se arranca | `electron=2p` |
| `retos=1` | Abre el panel de retos | |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 1.º Bachillerato: radio, ionización y afinidad

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque A, «Enlace químico y estructura de la materia»: «La configuración electrónica y el sistema periódico. Propiedades periódicas de los elementos químicos: radio atómico, energía de ionización y afinidad electrónica».

**Objetivos.** Explicar la variación del radio y de la energía de ionización con dos ideas: el nivel del electrón y la carga que lo atrae. Saber que los electrones del mismo nivel casi no se tapan entre sí.

**Propuesta (50 min).**

1. **Pregunta inicial (5 min).** «El cloro tiene 17 electrones y el sodio 11. ¿Cuál es más grande?». Casi todo el mundo dice el cloro.
2. **Radio atómico a lo largo del periodo 3 (15 min).** Del sodio al cloro con «→ periodo»: la cuenta muestra que Z<sub>ef</sub> sube de 2,2 a 6,1 y el nivel 3 se encoge.
3. **Bajar en el grupo 1 (10 min).** «↓ grupo» y «Recorrer el grupo»: Z<sub>ef</sub> se queda en 2,2, pero el electrón está en un nivel más.
4. **Ionización (15 min).** La primera energía a lo largo del periodo 2 y las excepciones B y O. Arrancar un electrón 2p del sodio: cuesta unas 6 veces más que el 3s.
5. **Cierre (5 min).** Las dos ideas en la pizarra: más protones con el mismo nivel, más atracción; un nivel más, más lejos.

### Química de 2.º Bachillerato: las cinco propiedades

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque A, «Enlace químico y estructura de la materia», apartado 3: «Propiedades periódicas: radio atómico, radio iónico, energía de ionización, afinidad electrónica, electronegatividad. Aplicación a la predicción de los valores de las propiedades de los elementos de la tabla a partir de su posición en la misma».

**Propuesta (dos sesiones).** Primera: radio atómico, radio iónico (átomo → ion y series isoelectrónicas) y energías de ionización sucesivas, con el gran salto como prueba de los niveles. Segunda: afinidad (por qué el flúor libera menos que el cloro y los gases nobles no captan electrones) y electronegatividad, enlazando con el tipo de enlace. Los problemas de PAU que piden «justifica el orden» se resuelven con la cuenta de Slater.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Más electrones, átomo más grande» | En un periodo, los electrones van al mismo nivel y apenas se tapan; los protones de más tiran más y el átomo se encoge | Sodio frente a cloro: 190 pm frente a 79 pm |
| «Más protones, siempre átomo más pequeño» | Al bajar en un grupo, los protones de más quedan tapados por un nivel completo; manda el nivel nuevo | Potasio frente a sodio: Z<sub>ef</sub> = 2,2 en los dos, y el K es mayor |
| «Todos los electrones tapan lo mismo» | Los internos tapan casi 1; los del mismo nivel, solo 0,35 | La cascada de Slater con sus colores |
| «Los electrones giran en órbitas» | El electrón está repartido en una nube; las coronas son zonas de probabilidad | «Cómo leer la escena» |
| «La energía de ionización crece siempre a lo largo del periodo» | Hay excepciones: B menor que Be, O menor que N | El punto en la gráfica y el reto 4 |
| «Los iones del mismo número de electrones miden lo mismo» | Con más protones, la misma nube se aprieta más | Serie isoelectrónica: de N³⁻ (146 pm) a Al³⁺ (53,5 pm) |
| «El flúor es el que más energía libera al captar un electrón» | El cloro libera más (348,6 frente a 328,2 kJ/mol): en el flúor, tan pequeño, el electrón nuevo se repele con los demás | Modo Afinidad, F frente a Cl |
| «Los gases nobles tienen la afinidad más alta porque son estables» | No captan electrones: el anión no es estable | Reto 5 con el argón |

## Simplificaciones que conviene conocer

1. **Slater explica, no calcula.** Las reglas de Slater dan una idea de la carga efectiva, pero no distinguen un electrón p de uno s del mismo nivel ni la repulsión entre dos electrones en el mismo orbital. Por eso no explican las excepciones B/Be y O/N, y la escena lo dice.
2. **Radios de distinto origen.** El radio atómico es calculado (Clementi); en Radio iónico se usan radios de cristal (Shannon) y el átomo se dibuja con su radio covalente, para no mezclar orígenes. En las energías sucesivas, el ion se dibuja con un radio estimado («≈»).
3. **Electrones interiores medidos en el sólido.** Las energías del X-Ray Data Booklet son aproximadas para comparar con la del átomo libre.
4. **Escala comprimida** en la escalera de energías.
5. **Sin bloque f.** Lantánidos y actínidos no se pueden elegir; del H al Rn.
6. **Afinidad con signo.** Se da como energía liberada (positiva si se libera), con ΔH al lado con su signo, que es el convenio de muchos libros de Bachillerato.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/propiedades-periodicas/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 1.º Bachillerato | Actividades 1 a 4 y Aplica lo aprendido (1 y 2) | Una sesión de 50 minutos |
| 2.º Bachillerato | Todas, con Aplica lo aprendido y Para ampliar | Dos sesiones |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: el cloro es más pequeño (actividad 1). b) Falsa: el potasio es mayor (actividad 2). c) Falsa: B < Be y O < N (actividad 4). d) Falsa: con más protones, el ion es más pequeño (actividad 5). e) Falsa: los gases nobles no captan electrones (actividad 6) |
| Actividad 1 | Na: 11 − 2 · 1 − 8 · 0,85 = 2,2; radio 190 pm. Cl: 17 − 2 · 1 − 8 · 0,85 − 6 · 0,35 = 6,1; radio 79 pm. Los electrones nuevos van al mismo nivel y tapan solo 0,35; cada protón nuevo atrae más de lo que tapa el electrón nuevo, así que Z<sub>ef</sub> sube y el nivel 3 se encoge |
| Actividad 2 | Li 167 pm, Na 190 pm, K 243 pm. Z<sub>ef</sub> = 1,3 en el Li y 2,2 en el Na y el K: casi igual. Lo que cambia es el nivel del electrón externo (2, 3 y 4), cada vez más lejos |
| Actividad 3 | Na: 3s 495,8 kJ/mol; un 2p cuesta unas 6 veces más (Z<sub>ef</sub> = 6,85 frente a 2,2 y un nivel más cerca). Mg sucesivas: 737,7; 1450,7; 7732,7 kJ/mol. El gran salto, unas 5,3 veces, llega en la tercera, porque sale de un nivel interior: el magnesio tiene 2 electrones de valencia y forma Mg²⁺ |
| Actividad 4 | Li 520,2; Be 899,5; B 800,6; C 1086,5; N 1402,3; O 1313,9; F 1681,0; Ne 2080,7 kJ/mol. Crece por la Z<sub>ef</sub>. Excepciones: el B (su electrón 2p está algo más alto en energía que el 2s) y el O (el cuarto electrón 2p entra en un orbital ya ocupado y se repele). Slater no las explica |
| Actividad 5 | N³⁻ 146, O²⁻ 140, F⁻ 133, Na⁺ 102, Mg²⁺ 72, Al³⁺ 53,5 pm. Todos tienen 10 electrones; el número de protones sube de 7 a 13 y aprieta la nube. Na 190 pm (covalente 166) → Na⁺ 102: pierde el nivel 3 entero |
| Actividad 6 | F 328,2; Cl 348,6 kJ/mol liberados. El flúor es tan pequeño que el electrón nuevo se repele con los otros siete del nivel 2. Argón: el anión no es estable, el electrón tendría que ir al nivel 4, muy tapado |
| Actividad 7 | Crece hacia arriba y a la derecha: F 3,98 (la mayor), Cs 0,79. Diferencia Na–Cl: 3,16 − 0,93 = 2,23, enlace iónico; C–H: 2,55 − 2,20 = 0,35, covalente casi apolar |
| Aplica lo aprendido | 1) Mg > Si > S: mismo nivel, Z<sub>ef</sub> creciente. 2) Rb > K > Na: un nivel más en cada uno. 3) O²⁻ > F⁻ > Na⁺ > Mg²⁺: isoelectrónicos, más protones. 4) El salto entre la 3.ª y la 4.ª indica 3 electrones de valencia: grupo 13 (es el aluminio). 5) La EI del K es menor que la del Na: el electrón está en el nivel 4, más lejos, con la misma Z<sub>ef</sub> |
| Para ampliar | 1) Mulliken: (EI + AE) / 2; Allred-Rochow: proporcional a Z<sub>ef</sub> / r². Las tres dan la misma tendencia. 2) Na 3s: Z<sub>ef</sub> = 2,2; Na 2p: 11 − 2 · 0,85 − 7 · 0,35 = 6,85. 3) El salto es más claro en las energías sucesivas que en las primeras energías de ionización: es la prueba experimental de los niveles |
