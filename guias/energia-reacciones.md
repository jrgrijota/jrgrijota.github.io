# Guía docente: simulación de la energía de las reacciones

## Ficha rápida

La simulación de la energía de las reacciones convierte la termoquímica en niveles y caminos dibujados a escala: subir absorbe energía (naranja) y bajar la desprende (azul). Tiene cuatro modos. En **Entalpía y enlaces** se rompen y se forman los enlaces uno a uno y la escalera de entalpía se dibuja a escala hasta cerrar el balance en ΔH. En **Ley de Hess** se invierten y se multiplican reacciones dato hasta sumar la reacción objetivo. En **Born-Haber** se recorre el ciclo de formación de una sal paso a paso para hallar la energía reticular. En **Gibbs** un mando de temperatura muestra las flechas ΔH, −T · ΔS y ΔG y el punto en que cambia la espontaneidad. Su uso principal es 1.º de Bachillerato (entalpía y Hess) y Química de 2.º de Bachillerato (Born-Haber y Gibbs).

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/energia-reacciones](https://simulaciencia.es/simulaciones/energia-reacciones/) |
| Cursos | 1.º Bachillerato (Entalpía y enlaces, Ley de Hess) y Química de 2.º Bachillerato (todos) |
| Materia | Física y Química, Química |
| Duración orientativa | 15–20 minutos por modo con la simulación proyectada; la ficha de actividades da para una o dos sesiones |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Ajuste de reacciones, enlace covalente, energía de ionización y afinidad electrónica (para Born-Haber) |
| Accesibilidad | Botones grandes, pasos de uno en uno y diagramas con números escritos, sin tener que medir a ojo. «La cuenta» y «Piensa y comprueba» se pueden ocultar para dejar más sitio al diagrama |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

En todos los modos, a la derecha, **La cuenta** escribe la suma con sus números y **Piensa y comprueba** hace preguntas de opción múltiple con su explicación. Todas las energías se escriben como ΔH del proceso tal como está escrito.

### Entalpía y enlaces

Seis reacciones: H₂ + Cl₂, combustión del metano, formación de agua, N₂ + O₂, síntesis del amoniaco e hidrogenación del eteno. Se pulsa para romper cada enlace de los reactivos (la escalera sube, naranja) y para formar cada enlace de los productos (baja, azul). Al cerrar el balance aparece ΔH, un termómetro del entorno (que se calienta en las exotérmicas) y la comparación con el dato experimental, con una nota que explica por qué no coincide del todo. Con el agua líquida («Condensar»), se ve cuánto más se desprende.

Energías de enlace (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432, O=O 498, N≡N 945, N=O 631, C–H 413, O–H 463, C=O 799, N–H 391, C–C 348, C=C 614.

### Ley de Hess

Una reacción objetivo y dos o tres reacciones dato. Cada dato se puede **invertir** (cambia el signo de ΔH) y **multiplicar** hasta que, sumadas, dan la reacción objetivo; las especies que sobran se tachan. Problemas: C → CO, formar metano, grafito → diamante, quemar metano con entalpías de formación y la termita. El diagrama dibuja los dos caminos y que ΔH no depende del camino.

### Born-Haber

El ciclo paso a paso para NaCl, KCl, LiF, MgO y CaCl₂: sublimación del metal, disociación del no metal, energías de ionización, afinidades electrónicas y energía reticular, frente a la entalpía de formación. La incógnita puede ser la energía reticular o la afinidad electrónica.

### Gibbs

Cinco procesos: fusión del hielo, descomponer caliza, síntesis de amoniaco, combustión del propano y formación de ozono. Un mando de temperatura en kelvin y tres flechas: ΔH, −T · ΔS y su suma ΔG. La gráfica ΔG frente a T marca la temperatura a la que cambia la espontaneidad, con ejemplos reales (congelador, horno de cal, reactor industrial, llama).

### Repartir la simulación ya preparada

El botón de enlace copia una dirección que abre la simulación tal como está. Parámetros:

| Parámetro | Valores |
| --- | --- |
| `modo` | `entalpia`, `hess`, `born`, `gibbs` |
| Entalpía | `r` (`hcl`, `metano`, `agua`, `no`, `nh3`, `eteno`), `paso`, `cond=1`, `comp=1` |
| Hess | `p` (`co`, `ch4`, `diamante`, `fmetano`, `termita`), `c` (coeficientes; negativo = invertida), `o` (orden de uso) |
| Born-Haber | `sal` (`NaCl`, `KCl`, `LiF`, `MgO`, `CaCl2`), `inc=AE`, `paso` |
| Gibbs | `p` (`hielo`, `caliza`, `nh3`, `propano`, `ozono`), `T` (en K) |
| Comunes | `cuenta=0`, `preguntas=0` |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 1.º Bachillerato: entalpía y ley de Hess

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque B, «Reacciones químicas»: energía de las reacciones químicas, reacciones exotérmicas y endotérmicas y ley de Hess.

**Propuesta (50 min).**

1. **Pregunta inicial (5 min).** «Romper un enlace, ¿absorbe o desprende energía?». Muchos dicen que desprende.
2. **H₂ + Cl₂ (10 min).** Romper y formar, paso a paso. ΔH = 679 − 864 = −185 kJ, casi el experimental.
3. **Combustión del metano (10 min).** Con el agua gas y luego líquida. Por qué la cuenta con energías medias no da el valor exacto.
4. **Ley de Hess (20 min).** C → CO y formar metano, por parejas: invertir, multiplicar y sumar.
5. **Cierre (5 min).** ΔH solo depende del principio y del final.

### Química de 2.º Bachillerato: Born-Haber y espontaneidad

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque A, apartado 4: «Energía implicada en la formación de […] cristales» (ciclo de Born-Haber). Bloque B: termoquímica, entalpía, entropía y energía de Gibbs, y espontaneidad de las reacciones.

**Propuesta (dos sesiones).** Born-Haber con NaCl y MgO: por qué la red del MgO es casi cinco veces más estable (cargas 2+ y 2−, iones pequeños), y por qué compensa pagar la segunda ionización del magnesio y la segunda afinidad del oxígeno, que son positivas. Gibbs: el hielo y la caliza (endotérmicas, espontáneas a temperatura alta), el amoniaco (exotérmica, espontánea a temperatura baja) y el ozono (nunca espontánea).

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Romper enlaces desprende energía» | Romper siempre absorbe; formar desprende | La escalera sube (naranja) al romper |
| «La energía se guarda en los enlaces y se libera al romperlos» | Se desprende al formar enlaces más fuertes que los que se rompen | El balance de la combustión del metano |
| «La cuenta con energías de enlace da el valor exacto» | Usa valores medios; el dato experimental es otro | La comparación con el experimental y su nota |
| «Si invierto una reacción, ΔH no cambia» | Cambia de signo | Invertir en Ley de Hess |
| «Por un camino más largo se desprende más» | ΔH solo depende del estado inicial y final | Los dos caminos del diagrama de Hess |
| «ΔH negativa significa que es espontánea» | Lo decide ΔG = ΔH − T · ΔS | El hielo se funde a 25 °C aunque ΔH > 0 |
| «Espontánea es rápida» | Espontánea no dice nada de la velocidad | El propano: ΔG < 0 siempre, pero hace falta una chispa |
| «Todas las afinidades electrónicas desprenden energía» | La segunda afinidad del oxígeno absorbe 744 kJ/mol | Born-Haber del MgO |
| «Se puede restar ΔH en kJ y ΔS en J/K» | Hay que pasar a las mismas unidades | Pregunta de «Piensa y comprueba» en Gibbs |

## Simplificaciones que conviene conocer

1. **Datos redondeados** del CRC Handbook (97.ª ed.), a 25 °C y condiciones estándar.
2. **Energías de enlace medias**, salvo las de las moléculas diatómicas, que salen de las entalpías de formación de los átomos gaseosos.
3. **ΔH y ΔS constantes** con la temperatura en el modo Gibbs. Por eso la caliza cambia a 846 °C y no a los 900 °C de un horno real (que además trabaja con la presión del CO₂).
4. **Termómetro del entorno** orientativo: 0,1 mol de reacción calentando 1 kg de agua.
5. **Born-Haber por mol de sal**, con valores redondeados; en CaCl₂ la afinidad es la de los dos cloros.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/energia-reacciones/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 1.º Bachillerato | Actividades 1 a 3 y Aplica lo aprendido (1 a 3) | Una sesión de 50 minutos |
| 2.º Bachillerato | Actividades 3 a 5, Aplica lo aprendido (4 y 5) y Para ampliar | Una sesión de 50 minutos |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: romper absorbe (actividad 1). b) Falsa: cambia de signo (actividad 3). c) Falsa: no depende del camino (actividad 3). d) Falsa: el hielo se funde a 25 °C con ΔH > 0 (actividad 5). e) Falsa: se desprende al formar enlaces (actividad 1) |
| Actividad 1 | Romper H–H y Cl–Cl: +436 + 243 = +679 kJ. Formar 2 H–Cl: −2 · 432 = −864 kJ. ΔH = −185 kJ, exotérmica; experimental −184,6 kJ. Formar desprende más de lo que costó romper |
| Actividad 2 | Romper: 4 · 413 + 2 · 498 = 2648 kJ. Formar: 2 · 799 + 4 · 463 = 3450 kJ. ΔH = −802 kJ (experimental −802,5). Con agua líquida se desprenden además 88 kJ: −890,5 kJ. La cuenta usa energías medias y no es exacta en general |
| Actividad 3 | C(grafito) + O₂ → CO₂, −393,5 kJ, tal cual. CO + ½ O₂ → CO₂ invertida: CO₂ → CO + ½ O₂, +283,0 kJ. Suma: C + ½ O₂ → CO, ΔH = −110,5 kJ. No se puede medir directamente porque siempre se forma algo de CO₂ |
| Actividad 4 | NaCl: −411 = 108 + 121 + 496 − 349 + U; U = −787 kJ/mol. MgO: −602 = 147 + 249 + 738 + 1451 − 141 + 744 + U; U = −3790 kJ/mol. La red del MgO es casi cinco veces más estable: cargas dobles e iones pequeños. Esa energía compensa la segunda ionización y la segunda afinidad |
| Actividad 5 | Hielo: ΔH = +6,01 kJ, ΔS = +22,0 J/K; cambia a T = 6,01 / 0,0220 = 273 K (0 °C). Caliza: 179 / 0,160 = 1119 K (846 °C). Amoniaco: ΔH = −91,8 kJ, ΔS = −198 J/K; espontánea por debajo de 464 K. Ozono: ΔH > 0 y ΔS < 0, nunca espontánea |
| Aplica lo aprendido | 1) Romper 945 + 3 · 436 = 2253 kJ; formar 6 · 391 = 2346 kJ; ΔH = −93 kJ (experimental −91,8). 2) Romper 2 · 436 + 498 = 1370 kJ; formar 4 · 463 = 1852 kJ; ΔH = −482 kJ. 3) ΔH = −393,5 − (−395,4) = +1,9 kJ: grafito → diamante es endotérmica. 4) ΔG = 179 − 298 · 0,160 = +131 kJ: a 25 °C no se descompone. 5) T = 6,01 / 0,022 = 273 K |
| Para ampliar | 1) ΔH = −1675,7 − (−824,2) = −851,5 kJ. 2) ΔG(1300 K) = 179 − 1300 · 0,160 = −29 kJ: espontánea en el horno. 3) Es espontánea, pero la energía de activación es alta: hace falta una chispa |
