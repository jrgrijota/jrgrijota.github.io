# Guía docente: la tabla de SimulaCiencia

## Ficha rápida

La tabla de SimulaCiencia es una tabla periódica interactiva pensada para proyectarla en clase: se toca un grupo, un periodo o una casilla y la tabla apaga lo demás y explica, en grande y con dibujos, por qué es así. Tiene cinco vistas: **Familias** (con los bloques s, p, d y f y la escalera de metales y no metales), **Estado** a cualquier temperatura, **Descubrimiento** año a año con los huecos de Mendeléyev, **En la vida diaria** (usos, el móvil por dentro y el riesgo de suministro) y **Otras tablas** (la tabla larga, los isótopos, el origen de los elementos y seis tablas históricas). No sustituye a las simulaciones de configuración electrónica o de propiedades periódicas: es la puerta de entrada. Su uso principal es 2.º y 3.º ESO, y acompaña hasta Bachillerato.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/tabla-periodica](https://simulaciencia.es/simulaciones/tabla-periodica/) |
| Cursos | 2.º y 3.º ESO (uso principal); 4.º ESO y 1.º Bachillerato |
| Materia | Física y Química |
| Duración orientativa | Unos minutos cada vez que se necesite en clase; la ficha de actividades da para una sesión |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada. En el móvil la tabla se parte en dos mitades |
| Conocimientos previos | Ninguno para 2.º ESO: protones, neutrones y electrones se introducen al tocar el número atómico |
| Accesibilidad | Cuatro temas visuales en el engranaje (SimulaCiencia, Oscuro, Claro y Alto contraste) y pantalla completa. Casillas grandes, pensadas para leerse desde el fondo del aula. Las explicaciones se cierran con ✕ o Esc. Los giros al cambiar de vista respetan «reducir movimiento» |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Los números de arriba son los **grupos** y los de la izquierda, los **periodos**. Al tocar uno, la tabla apaga el resto y lo explica:

- **Un grupo**: qué tienen en común sus elementos. La tarjeta es honesta: lleva un sello que dice si se parecen mucho (grupos 1, 2, 17 y 18), algo o poco, un titular con sus propiedades y lo que se repite siempre: «N electrones en la última capa → la misma fórmula», con la fila de fórmulas de sus óxidos o hidruros. Los grupos 3 a 12 se explican juntos, como bloque d.
- **Un periodo**: por qué se colocan así. En los periodos 1 a 3 aparece el átomo de cada elemento debajo de su casilla, con sus capas; en los demás, una tarjeta. El periodo es el nivel más alto ocupado.
- **Una casilla**: la ficha del elemento, en la que se toca cada dato. El número atómico («tiene N protones en el núcleo; si tuviera otro número, sería otro elemento»), el símbolo, la masa atómica, los electrones por capa y la configuración (de Moeller, con aviso cuando el átomo real es una excepción), su estado, quién lo descubrió y su uso.

### Las cinco vistas

| Vista | Qué enseña |
| --- | --- |
| Familias | Colores por familias. «Bloques s, p, d, f» colorea por el orbital que se está llenando, con los colores de Configuración electrónica. La línea en escalera separa metales y no metales. Disposición de la IUPAC: lutecio y laurencio en el grupo 3. Del 104 en adelante, borde discontinuo: propiedades previstas, no medidas |
| Estado | Sólido, líquido o gas a la temperatura del termómetro (de −273 a 6000 °C) y a 1 atm, con partículas que se mueven más rápido al calentar. Atajos a 25, 37, 100 y 1538 °C. Escala comprimida. El helio no se solidifica a 1 atm; el carbono y el arsénico subliman; el astato, el francio y los del 100 en adelante nunca se han podido medir |
| Descubrimiento | Se mueve el año y aparecen los elementos según se descubrieron o aislaron. En 1869, los huecos que dejó Mendeléyev (escandio, galio, germanio y tecnecio). Cada casilla lleva la bandera del país de hoy donde se descubrió; en España, el wolframio (hermanos Elhuyar, 1783) y el platino (Antonio de Ulloa, 1748) |
| En la vida diaria | Un uso cotidiano de cada elemento («Usos»), qué hay dentro de un móvil («Móvil») y el riesgo de suministro de 1 a 10 («Riesgo», del Servicio Geológico Británico, recogido por la Real Sociedad de Química) |
| Otras tablas | En miniatura, y se amplían con ⤢: la tabla larga de 32 columnas, la de los isótopos (unos 3100 núcleos con su semivida), el origen de los elementos (Big Bang, estrellas, supernovas, colisiones de estrellas de neutrones…) y seis tablas históricas: tríadas de Döbereiner, tornillo de Chancourtois, octavas de Newlands, Mendeléyev 1869, Meyer y Moseley |

El botón ? abre «Cómo usar la tabla» y «Piensa y comprueba», con cuatro preguntas: si está ordenada por masa, si el hidrógeno es un metal alcalino, si todos los metales son sólidos y si un isótopo es otro elemento.

### Retos

1. Abre la explicación de un grupo y la de un periodo.
2. Encuentra una temperatura a la que el bromo ya es gas y el mercurio sigue líquido.
3. Viaja a 1869 y toca los huecos que dejó Mendeléyev.

Se guardan en el navegador, sin enviar nada.

### Repartir la simulación ya preparada

El botón 🔗 copia una dirección con lo que hay en pantalla. También se puede escribir a mano:

| Parámetro | Efecto | Ejemplo |
| --- | --- | --- |
| `vista=` | `familias`, `estado`, `descubrimiento`, `diaria` u `otras` | …/tabla-periodica/?vista=estado |
| `grupo=`, `periodo=` | Abre la explicación de un grupo (1–18) o de un periodo (1–7) | `grupo=17` |
| `z=` o `elemento=` | Abre la ficha de un elemento, por número, símbolo o nombre | `elemento=w` |
| `dato=` | En la ficha, el dato que se explica: `z`, `masa`, `simbolo`, `niveles`, `estado`, `desc` o `uso` | `z=6&dato=masa` |
| `t=` | Temperatura en °C en la vista Estado | `vista=estado&t=37` |
| `anio=` | Año en la vista Descubrimiento | `vista=descubrimiento&anio=1869` |
| `modo=` | En la vida diaria: `usos`, `movil` o `riesgo` | `vista=diaria&modo=movil` |
| `bloques=1`, `metales=0` | Colores por bloques; quitar la escalera de metales | |
| `tabla=` | Abre ampliada otra tabla: `larga`, `isotopos`, `origen`, `triadas`, `tornillo`, `octavas`, `m1869`, `meyer` o `moseley` | `tabla=moseley` |
| `retos=1` | Abre el panel de retos | |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid para Física y Química.

### 2.º ESO: qué es la tabla y cómo se lee

*13–14 años · 8th grade en EE. UU. · Year 9 en Reino Unido*

**Saberes básicos.** Bloque B, «La materia»: «Introducción a la tabla periódica de los elementos químicos. Números atómicos. Átomos y moléculas: sustancias simples y compuestas de uso frecuente».

**Propuesta (30 min).** Tocar el número atómico de un elemento: el número de protones es su DNI. Recorrer la escalera de metales y no metales. Tocar el grupo 1 y el 18: se parecen mucho. En Estado, subir el termómetro hasta 37 °C: el galio y el cesio se funden. En la vida diaria, abrir el móvil por dentro.

### 3.º ESO: isótopos, masa atómica y propiedades

*14–15 años · 9th grade en EE. UU. · Year 10 en Reino Unido*

**Saberes básicos.** Bloque B: «Estructura atómica de la materia. Isótopos. Tabla periódica y propiedades de los elementos. Átomos e iones. Masa atómica y masa molecular».

**Propuesta (50 min).** La ficha del elemento: masa atómica y por qué no es un número entero (media de los isótopos), con la tabla de los isótopos. Los grupos 1, 2 y 17 con sus fórmulas repetidas: los mismos electrones en la última capa. Descubrimiento: 1869 y los huecos de Mendeléyev. La tabla de Moseley y el par telurio–yodo para ver que se ordena por número atómico, no por masa.

### 4.º ESO: configuración y posición

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

Tocar un periodo para ver que es el nivel más alto ocupado, y «Bloques s, p, d, f» para relacionar la posición con el último subnivel que se llena. Seguir con la simulación de Configuración electrónica.

### 1.º Bachillerato: historia de la tabla

*16–17 años · 11th grade en EE. UU. · Year 12 en Reino Unido*

**Saberes básicos.** Bloque A: «Primeros intentos de clasificación de los elementos químicos: las triadas de Döbereiner y las octavas de Newlands, entre otros. Clasificaciones periódicas de Mendeleiev y Meyer. La tabla periódica actual».

**Propuesta.** Recorrer las seis tablas históricas de Otras tablas, en orden, y discutir qué aportó cada una y qué falló. Comparar Mendeléyev 1869 con la vista Descubrimiento en 1869.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «La tabla está ordenada por masa» | Por número atómico | El telurio (127,6) va antes que el yodo (126,9) y el cobalto antes que el níquel. Tabla de Moseley |
| «Todos los elementos de un grupo se parecen mucho» | Mucho solo en los grupos 1, 2, 17 y 18; poco en el 14 y en los de transición. Lo que se repite siempre es la fórmula de sus compuestos | El sello de cada tarjeta de grupo y su fila de fórmulas |
| «El hidrógeno es un metal alcalino» | Está en el grupo 1 por su electrón (1s¹), pero es un gas no metálico | Tocar el «1» de arriba |
| «Todos los metales son sólidos» | El mercurio es líquido a 25 °C; a 37 °C, también el galio y el cesio | Estado a 37 °C |
| «Un isótopo es otro elemento» | Es el mismo elemento con otro número de neutrones | Tabla de los isótopos: cada fila es un elemento |
| «La masa atómica es el número de protones más neutrones» | Es la media de las masas de sus isótopos, pesada por su abundancia | La ficha del cloro: 35,45 |
| «Los electrones giran en órbitas» | Están repartidos en nubes; las coronas son zonas de probabilidad | Los átomos de la tarjeta del periodo |
| «Los elementos se inventaron todos a la vez» | Se fueron descubriendo durante siglos, y la tabla tenía huecos | Descubrimiento, moviendo el año |

## Simplificaciones que conviene conocer

1. **Estado a 1 atm.** Los puntos de fusión y ebullición son a presión normal. La escala de temperatura está comprimida.
2. **Partículas en Estado.** Las partículas son una ilustración del modelo cinético con choques elásticos, no las del elemento concreto.
3. **Configuración de Moeller.** La ficha da la configuración por el diagrama de Moeller y avisa cuando el átomo real es una excepción.
4. **Origen de los elementos aproximado**, según Jennifer Johnson (2019).
5. **Propiedades de grupo simplificadas.** Los titulares de cada grupo son orientativos; los grupos 3 a 12 se explican juntos.
6. **Fechas de descubrimiento.** Se toma el año en que se descubrió o aisló el elemento, o en que se identificó su compuesto cuando fue antes. Algunas fechas se discuten (el vanadio lo halló antes del Río en México en 1801, pero se retractó).

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/tabla-periodica/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º ESO | Actividades 1 a 4 y Aplica lo aprendido (1 a 3) | Una sesión de 50 minutos |
| 3.º ESO | Actividades 1 a 6, retos y Aplica lo aprendido | Una sesión de 50 minutos |
| 1.º Bachillerato | Para ampliar | 20 minutos |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: por número atómico (actividad 6). b) Falsa: el mercurio es líquido (actividad 3). c) Falsa: se parecen mucho en unos grupos y poco en otros (actividad 2). d) Verdadera: es el número de protones (actividad 1). e) Falsa: es el mismo elemento con otros neutrones (actividad 5) |
| Actividad 1 | El número atómico es el número de protones del núcleo. Carbono: 6 protones; oxígeno: 8; hierro: 26. Si cambiara, sería otro elemento. En un átomo neutro hay los mismos electrones que protones |
| Actividad 2 | Grupo 1 (metales alcalinos, salvo el hidrógeno): 1 electrón en la última capa, fórmulas como Li₂O, Na₂O, K₂O; se parecen mucho. Grupo 17 (halógenos): 7 electrones en la última capa, HF, HCl, HBr, HI; se parecen mucho. Grupo 14: 4 electrones, CO₂, SiO₂…; se parecen poco (el carbono es no metal y el estaño y el plomo, metales) |
| Actividad 3 | A 25 °C: líquidos, el bromo y el mercurio; gases, H, He, N, O, F, Ne, Cl, Ar, Kr, Xe, Rn. A 37 °C se funden además el galio y el cesio. A 100 °C el bromo ya es gas (hierve a 59 °C) y el mercurio sigue líquido (hierve a 357 °C) |
| Actividad 4 | Usos variables según el elemento elegido. Dentro del móvil hay más de 40 elementos (indio de la pantalla, litio y cobalto de la batería, neodimio de los imanes…). El riesgo de suministro alto indica pocos países productores o mucha demanda |
| Actividad 5 | El carbono tiene isótopos con 6, 7 y 8 neutrones (carbono-12, 13 y 14); el 14 es radiactivo. Son el mismo elemento porque tienen 6 protones. La masa atómica (12,011) es la media de los isótopos según su abundancia |
| Actividad 6 | En 1869 faltaban, entre otros, el escandio, el galio y el germanio, que Mendeléyev predijo (eka-boro, eka-aluminio, eka-silicio); se descubrieron en 1879, 1875 y 1886. El telurio (127,6) va antes que el yodo (126,9) aunque pesa más: la tabla se ordena por número atómico (52 y 53), como mostró Moseley |
| Aplica lo aprendido | 1) 11 protones, periodo 3, grupo 1: sodio. 2) Metal: Na, Fe, Hg; no metal: S, Cl, O; el Hg es metal y líquido. 3) Tienen los mismos electrones en la última capa. 4) El argón (39,95) pesa más que el potasio (39,10), pero va antes porque tiene menos protones: 18 frente a 19 |
| Para ampliar | Döbereiner agrupó elementos de tres en tres (la masa del central es la media); Newlands vio que las propiedades se repetían cada ocho, pero falló con los elementos pesados; Mendeléyev dejó huecos y predijo propiedades; Meyer lo vio a la vez con los volúmenes atómicos; Moseley ordenó por número atómico con los rayos X |
