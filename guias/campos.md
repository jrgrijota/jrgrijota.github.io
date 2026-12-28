# Guía docente: simulación de campos (gravedad y electricidad)

## Ficha rápida

La simulación de campos enseña el campo gravitatorio y el eléctrico con el mismo lenguaje, porque son la misma idea con dos fuentes distintas: el campo va en verde menta, la fuerza en amarillo, las equipotenciales en naranja, la carga + en rojo y la − en azul, siempre con su signo. Todo se ve de frente, sobre un plano. Tiene tres modos. **El mapa del campo**: cargas o masas que se arrastran desde una bandeja, líneas de campo calculadas de verdad, rejilla de vectores, equipotenciales y un punto de medida que dibuja la aportación de cada fuente y su suma. **Potencial y energía**: un mapa de color del potencial, la Tierra y la Luna a su distancia real, el punto donde g = 0 y el trabajo de ir de A a B por dos caminos. **Lanzar en el campo**: un tubo de rayos catódicos con placas, en el que se lanzan electrones, protones o partículas α. Está pensada para Física de 2.º de Bachillerato.

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/campos](https://simulaciencia.es/simulaciones/campos/) |
| Cursos | Física de 2.º Bachillerato |
| Materia | Física |
| Duración orientativa | 15–20 minutos por modo con la simulación proyectada; la ficha de actividades da para dos sesiones |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Ley de la gravitación universal, ley de Coulomb, suma de vectores, energía potencial y cinemática del tiro horizontal |
| Accesibilidad | Cuatro temas visuales en el engranaje (SimulaCiencia, Oscuro, Claro y Alto contraste), pantalla completa, cámara lenta y paso a paso. Las cargas llevan siempre su signo, no solo su color |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Arriba se elige el campo, **Eléctrico** o **Gravitatorio**, y los tres modos sirven para los dos.

### El mapa del campo

- **Cargas o masas** que se arrastran y se sacan de la bandeja (hasta cuatro). Configuraciones de partida: en eléctrico, **Una carga** (+4 nC), **Opuestas** (+4 / −2), **Iguales** (+2 / +2) y **Tres cargas**; en gravitatorio, la Tierra sola, la Tierra y la Luna, dos masas iguales y tres masas. No hay masas negativas en la bandeja, porque no se conoce ninguna.
- **Líneas de campo** calculadas de verdad. Su número es un convenio proporcional a la carga: 4 por cada nC (16 salen de +4 nC) y 20 por cada masa terrestre.
- **Rejilla de vectores**, encendida al abrir, para que no parezca que solo hay campo sobre las líneas. **Equipotenciales** opcionales.
- **Punto de medida** con mango: no es una carga y no cambia el campo. Dibuja el campo de cada fuente y su suma, también en el papel de la derecha como suma de vectores. Si una flecha es demasiado larga, se corta con dos rayitas y su valor sigue siendo el correcto.
- **Soltar carga de prueba**: una carga soltada en reposo no sigue su línea de campo cuando la línea se curva.
- En gravitatorio abre con la Tierra sola y el punto de medida en la Estación Espacial Internacional (EEI): 8,7 N/kg, el 89 % que en el suelo.
- Unidades: en eléctrico, cargas en nC y distancias en cm, con las cuentas en SI; en gravitatorio, masas en masas terrestres y la cuadrícula de 5000 km.

### Potencial y energía

- **Mapa de potencial**: más oscuro cuanto más bajo, con la misma escala de color en los dos campos. V = 0 está muy lejos de todo, así que el potencial gravitatorio es siempre negativo: un pozo.
- **Equipotenciales** rotuladas (en MJ/kg en gravitatorio) y **gráfica** del corte del mapa por la recta punteada.
- En gravitatorio, la **Tierra y la Luna** a su distancia real (dibujadas 3 veces más grandes). Una nave se lleva a la superficie, a la EEI (6771 km), a la órbita geoestacionaria (42 164 km) o al **punto neutro** (346 000 km), donde g = 0 pero V = −1,28 MJ/kg. Se marca también L1 (unos 326 000 km) para no confundirlo con el punto neutro.
- **Comparar caminos**: lleva 1 kg (o +1 nC) de A a B por dos caminos distintos. De la superficie al punto neutro, el trabajo que haces tú es +61,3 MJ por los dos caminos y el de la gravedad, −61,3 MJ.

### Lanzar en el campo

- Tubo de rayos catódicos con **placas de 10 cm separadas 4 cm** (la de arriba es la +) y la pantalla 10 cm más allá. Trayectoria a escala.
- **Partícula**: electrón, protón o partícula α. **Tensión** entre las placas de 0 a 400 V y **velocidad** de entrada.
- Con 200 V, un electrón a 2,0 · 10⁷ m/s se desvía 1,1 cm hacia arriba dentro de las placas y 3,3 cm en la pantalla. Con 400 V choca con la placa +.
- Vectores E y F, gráfica vᵧ–t y el recuadro **«Lo mismo con g»**, que compara la parábola con un tiro horizontal.

### Retos

1. En gravitatorio, mide el campo en la Estación Espacial Internacional, a 400 km de altura. ¿Es cero?
2. Con dos cargas, encuentra un punto donde el campo eléctrico se anule.
3. Suelta una carga de prueba y comprueba que no sigue su línea de campo.
4. Lleva la nave al punto entre la Tierra y la Luna donde g = 0. ¿Cuánto vale allí el potencial?
5. Compara el trabajo de ir de A a B por dos caminos distintos.
6. Haz que la partícula choque con una de las placas.
7. Lanza un protón hasta la pantalla. ¿Hacia dónde se desvía?

### Repartir la simulación ya preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=` | `mapa`, `potencial` o `lanzar` |
| `campo=` | `e` (eléctrico) o `g` (gravitatorio) |
| `fuentes=` | En eléctrico, `una`, `opuestas`, `iguales` o `tres`; en gravitatorio, `tierra`, `luna`, `dos` o `tres` |
| `cargas=4,-2` / `masas=1,0.0123` | Cargas en nC o masas en masas terrestres |
| `lineas=0`, `rejilla=0`, `equi=1` | Líneas de campo, rejilla de vectores y equipotenciales |
| `mapa=0`, `r=6771` | En potencial: sin mapa de color; nave a r km del centro de la Tierra |
| `particula=` | `electron`, `proton` o `alfa` |
| `v=0…400`, `vel=` | Tensión entre las placas (V) y velocidad de entrada |
| `g=0` | Sin el recuadro «Lo mismo con g» |
| `ritmo=0.25`, `pausa=1` | Cámara lenta y empezar en pausa |
| `retos=1` | Abre el panel de retos |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### Física de 2.º Bachillerato: campo gravitatorio y campo eléctrico

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque A, «Campo gravitatorio»: «Intensidad del campo gravitatorio creado por una o varias masas», «Determinación, a través del cálculo vectorial, del campo gravitatorio producido por un sistema de masas», «Líneas de campo gravitatorio», «Carácter conservativo del campo gravitatorio. Trabajo en el campo gravitatorio. Velocidad de escape», «Potencial gravitatorio creado por una o varias masas. Superficies equipotenciales». Bloque B, «Campo electromagnético»: «Movimientos de cargas en campos eléctricos y/o magnéticos uniformes», «Intensidad del campo eléctrico en distribuciones de cargas discretas y continuas. Ley de Coulomb», «Carácter conservativo del campo eléctrico. Trabajo en el campo eléctrico», «Potencial eléctrico creado por una o varias cargas. Diferencia de potencial y movimiento de cargas. Superficies equipotenciales», «Líneas de campo eléctrico […] producido por distribuciones de carga sencillas».

**Objetivos.**

- Calcular el campo de una o varias cargas o masas por superposición y comprobarlo con el punto de medida.
- Distinguir campo y potencial: un punto con campo nulo no tiene por qué tener potencial nulo.
- Relacionar líneas de campo y equipotenciales (siempre perpendiculares) y saber que el número de líneas es un convenio proporcional a la carga.
- Aplicar el carácter conservativo: el trabajo de A a B no depende del camino.
- Describir el movimiento de una carga entre placas como un tiro horizontal con otra aceleración.

**Propuesta (dos sesiones).**

1. **Pregunta inicial (5 min).** «Si suelto una carga en reposo, ¿se mueve por la línea de campo?».
2. **El mapa del campo, eléctrico (20 min).** Una carga: el campo baja con el cuadrado de la distancia. Opuestas: cuántas líneas se escapan. Iguales: el punto medio con E = 0 y V ≠ 0. Soltar carga de prueba.
3. **El mapa del campo, gravitatorio (10 min).** La Tierra sola y la EEI: hay gravedad, los astronautas flotan porque están en caída libre.
4. **Potencial y energía (25 min).** El pozo de potencial, el punto neutro Tierra-Luna, comparar caminos y la velocidad de escape.
5. **Lanzar en el campo (25 min).** El electrón entre placas, el protón (que hay que lanzar mucho más despacio), el choque con la placa y el recuadro «Lo mismo con g».
6. **Cierre (5 min).** Tabla de analogías entre los dos campos: masa y carga, G y k, solo atracción frente a atracción y repulsión.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Una carga soltada sigue la línea de campo» | La línea da la dirección de la fuerza; la carga, por inercia, se sale de ella en cuanto se curva | Soltar carga de prueba entre dos cargas |
| «Solo hay campo donde hay líneas» | El campo está en todo el espacio; las líneas son una forma de dibujarlo | Rejilla de vectores encendida al abrir |
| «El número de líneas es una propiedad física» | Es un convenio proporcional a la carga (ley de Gauss) | 16 líneas salen de +4 nC y 8 llegan a −2 nC |
| «Si el campo es cero, el potencial también» | El campo depende de cómo cambia el potencial, no de su valor | Punto medio de dos cargas iguales; punto neutro Tierra-Luna (V = −1,28 MJ/kg) |
| «En la estación espacial no hay gravedad» | Hay 8,7 N/kg; los astronautas flotan porque están en caída libre | Punto de medida en la EEI |
| «El punto neutro Tierra-Luna es L1» | El punto neutro está a 346 000 km; L1, a unos 326 000 km, porque allí cuenta también la órbita | Las dos marcas en Potencial y energía |
| «El trabajo depende del camino» | En un campo conservativo solo depende de los puntos inicial y final | Comparar caminos: 61,3 MJ por los dos |
| «El punto de medida es una carga más» | Mide el campo sin cambiarlo | Se dibuja con mango, distinto de una carga |
| «El potencial gravitatorio negativo es un error» | Es negativo porque se toma V = 0 muy lejos | Mapa de potencial con «0 V (referencia)» |
| «Un protón se desvía igual que un electrón» | Va hacia el lado contrario y, con la misma velocidad, mucho menos, porque tiene 1836 veces más masa | Lanzar un protón |

## Simplificaciones que conviene conocer

1. **Plano.** Las cargas y las masas son puntuales y todo se dibuja en un plano; las líneas y las equipotenciales son los cortes de las superficies reales.
2. **Número de líneas.** Convenio de 4 por nC y 20 por masa terrestre; la Luna lleva 2 aunque le tocaría menos de una.
3. **Tierra y Luna, 3 veces más grandes.** Las distancias van a escala, pero los astros se dibujan 3 veces más grandes; cerca de la Tierra el plano se estira para que quepan la superficie y la EEI.
4. **Placas ideales.** Campo uniforme entre las placas y nulo fuera; se ignora el efecto de los bordes. La partícula entra por el centro.
5. **Sin gravedad en el tubo.** El peso del electrón es despreciable frente a la fuerza eléctrica.
6. **Carga soltada.** Se para al salir del plano visible.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/campos/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º Bachillerato | Actividades 1 a 3 (campo eléctrico) y Aplica lo aprendido (1 y 3) | Una sesión de 50 minutos |
| 2.º Bachillerato | Actividades 4 a 6 (gravitatorio y lanzar), Aplica lo aprendido (2, 4 y 5) y Para ampliar | Una sesión de 50 minutos |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: se sale de la línea cuando se curva (actividad 3). b) Falsa: hay campo en todo el espacio (actividad 1). c) Falsa: 8,7 N/kg (actividad 4). d) Falsa: entre dos cargas iguales E = 0 y V ≠ 0 (actividad 2). e) Verdadera: en cada punto el campo tiene una sola dirección |
| Actividad 1 | Con +4 nC: a 1 cm, 3,6 · 10⁵ N/C; a 2 cm, 9,0 · 10⁴ N/C; a 4 cm, 2,2 · 10⁴ N/C. E · r² es constante: el campo baja con el cuadrado de la distancia. Salen 16 líneas. Con +4 y −2, llegan 8 líneas a la −2 y otras 8 se escapan: de lejos se ve como una carga de +2 nC |
| Actividad 2 | Con +2 y +2 nC separadas 6,8 cm, el campo se anula en el punto medio: los dos campos son iguales y opuestos. El potencial no: V = 2 · 8,99 · 10⁹ · 2 · 10⁻⁹ / 0,034 ≈ 1,1 · 10³ V. Las líneas cortan a las equipotenciales en ángulo recto |
| Actividad 3 | Con una carga sola, la carga de prueba sigue la línea (es recta). Entre dos cargas se sale de la línea: la fuerza tiene la dirección de la línea, pero la velocidad no, por inercia |
| Actividad 4 | Superficie, 9,8 N/kg; EEI, 8,7 N/kg (89 %); geoestacionaria, 0,22 N/kg. g · r² constante. En la EEI hay gravedad: flotan porque caen sin parar junto con la estación |
| Actividad 5 | Punto neutro a 346 000 km de la Tierra: g = 0 y V = −1,28 MJ/kg. Superficie: V = −62,6 MJ/kg. Trabajo que haces tú de la superficie al punto neutro: +61,3 MJ por los dos caminos (el de la gravedad, −61,3 MJ). El campo es conservativo |
| Actividad 6 | Electrón con 200 V y 2,0 · 10⁷ m/s: 1,1 cm hacia arriba (placa +) dentro y 3,3 cm en la pantalla. Con 400 V se desviaría 2,2 cm y choca con la placa +. El protón (4 · 10⁵ m/s, 200 V) se desvía hacia abajo, 1,5 cm dentro y 4,5 cm en la pantalla. Es un tiro horizontal: x = v · t, y = ½ · a · t² con a = q · E / m |
| Aplica lo aprendido | 1) F = 8,99 · 10⁹ · 2 · 10⁻⁶ · 3 · 10⁻⁶ / 0,30² = 0,60 N, de atracción. 2) A una altura igual al radio terrestre, r = 2 · R: g = 9,8 / 4 = 2,45 N/kg. 3) W = q · ΔV = 2 · 10⁻⁹ · (400 − 100) = 6,0 · 10⁻⁷ J (lo haces tú; el del campo, −6,0 · 10⁻⁷ J). 4) E = 200 / 0,04 = 5,0 · 10³ N/C; F = 1,6 · 10⁻¹⁹ · 5,0 · 10³ = 8,0 · 10⁻¹⁶ N; a = F / m = 8,8 · 10¹⁴ m/s². 5) v = √(2 · 62,6 · 10⁶) = 1,12 · 10⁴ m/s ≈ 11,2 km/s |
| Para ampliar | 1) Con 400 V, a = 1,76 · 10¹⁵ m/s²; llega a la placa (2 cm) en t = √(2 · 0,02 / a) = 4,8 · 10⁻⁹ s, a x = 2,0 · 10⁷ · 4,8 · 10⁻⁹ = 9,5 cm: choca justo antes del final. 2) Con +4 y −2 nC separadas 8 cm, el campo se anula fuera, por el lado de la −2: 4 / x² = 2 / (x − 8)² da x = 27,3 cm desde la +4, fuera de la escena. 3) De +4 salen 16 líneas y a −2 llegan 8: el flujo es proporcional a la carga encerrada (ley de Gauss) |
