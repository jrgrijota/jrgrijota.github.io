# Guía docente: simulación de magnetismo

## Ficha rápida

La simulación de magnetismo pasa en una mesa de física vista desde arriba, con una idea común: el campo magnético no se ve, pero lo delatan las limaduras de hierro, las brújulas y las cargas que se mueven. Tiene cuatro modos. **Imanes**: un imán sobre una cartulina con limaduras y brújulas, que se arrastra, se gira y se parte; dos imanes que se atraen o se repelen, un imán escondido, la herradura y la Tierra. **La corriente imanta**: el experimento de Ørsted, con un hilo con corriente rodeado de brújulas que compiten con el campo de la Tierra; dos hilos, una espira y una bobina. **Cargas en movimiento**: el tubo de haz filiforme, el espectrómetro de masas y el selector de velocidades. **Inducción**: un imán que entra y sale de una bobina con galvanómetro, dos bobinas sobre un núcleo de hierro y un generador con bombilla. Su uso principal es 3.º ESO (Imanes y La corriente imanta, sin fórmulas) y Física de 2.º de Bachillerato (todo).

| Dato | Detalle |
| --- | --- |
| Enlace | [simulaciencia.es/simulaciones/magnetismo](https://simulaciencia.es/simulaciones/magnetismo/) |
| Cursos | 3.º ESO y Física de 2.º Bachillerato |
| Materia | Física y Química, Física |
| Duración orientativa | 15–20 minutos por modo con la simulación proyectada; la ficha de actividades da para una o dos sesiones |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Para 3.º ESO, ninguno. Para 2.º Bachillerato, producto vectorial, movimiento circular y corriente eléctrica |
| Accesibilidad | Cuatro temas visuales en el engranaje (SimulaCiencia, Oscuro, Claro y Alto contraste), pantalla completa y «Sin fórmulas (para 3.º de ESO)». N en rojo y S en azul, siempre con su letra |

Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/)

## Cómo funciona la simulación

Colores: N en rojo y S en azul (no son cargas + y −), líneas de campo en morado, corriente en ámbar y fuerzas en amarillo. Las **limaduras** muy juntas indican campo fuerte; marcan la dirección, pero no el sentido: eso lo dice la punta roja de las **brújulas** (su polo N).

### Imanes

- Situaciones: **Uno**, **Dos que se atraen**, **Dos que se repelen** y **Escondido** (un imán bajo la cartulina que hay que encontrar).
- Formas: barra, herradura, imán de nevera y la Tierra (con su modelo: el campo lo crean corrientes en el hierro líquido del núcleo; junto al norte geográfico hay un polo S magnético).
- **✂ Partir el imán**: cada trozo sale con su N y su S.
- Limaduras, brújulas y líneas de campo (cerradas: salen del N, entran por el S y siguen por dentro de S a N).
- Una bandeja de objetos para ver qué atrae un imán y una lupa con el modelo de **dominios**.

### La corriente imanta

El experimento de Ørsted. ⊙ es corriente que sube hacia ti y ⊗, que baja hacia la mesa (sentido convencional). Conductor: un hilo, dos hilos (con sus fuerzas), una espira o una bobina de 12 espiras. **Intensidad de corriente** de 0 a 20 A (abierto, pila 1 A, fuente 6 A, alta 20 A). El campo de la Tierra (26 µT) compite con el del hilo y se puede apagar. Las limaduras solo se ordenan con corriente alta y **«✊ Dar golpecitos»**. Un recuadro «visto de lado» muestra la regla de la mano derecha. Gráfica B–distancia.

### Cargas en movimiento

- **Tubo de haz:** electrones acelerados (200 V) en un campo de 1 mT describen una circunferencia de 4,8 cm de radio. Un electrón quieto no nota fuerza.
- **Espectrómetro de masas:** neón natural (²⁰Ne⁺ y ²²Ne⁺) y un ion negativo (¹⁹F⁻) que se curva al revés.
- **Selector de velocidades:** solo pasan sin desviarse los iones con v = E / B, con histograma.

La fuerza magnética (amarilla) es siempre perpendicular a la velocidad (verde): curva la trayectoria pero no cambia la rapidez.

### Inducción

- **Imán y bobina:** un imán entra y sale de una bobina de 200 espiras con galvanómetro de cero central (mA). Velocidad del imán de 0 a 0,80 m/s. «Polos de la bobina» enseña la ley de Lenz. «Mueve la bobina» para ver que solo importa el movimiento relativo.
- **Dos bobinas** sobre un núcleo de hierro, con pila (solo hay corriente al cerrar y abrir el interruptor) o alterna lenta; espiras de la segunda bobina de 50 a 400.
- **Generador** con bombilla: a 1,0 vueltas por segundo luce poco; a 2,5, bien; a 3,2, se funde. «Cuanto más luce, más cuesta girar». Gráficas de la fem y del flujo.

### Retos

1. Hay un imán escondido bajo la cartulina. Lleva la brújula grande justo encima de su N.
2. Con dos imanes que se repelen, encuentra el punto donde la brújula no sabe adónde apuntar.
3. Coloca la brújula grande donde el hilo y la Tierra empatan: la aguja marca 45°.
4. Haz que el haz de electrones dé vueltas de 3,0 cm de radio.
5. Ajusta B para que el neón-22 caiga en la ranura del detector.
6. Saca el imán de la bobina con «Polos de la bobina» encendido. ¿Qué polo pone la bobina?
7. Gira el generador lo justo para que la bombilla luzca bien durante 3 segundos, sin fundirse.

### Repartir la simulación ya preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=` | `imanes`, `corriente`, `cargas` o `induccion` |
| `formulas=0` | Sin fórmulas, para 3.º ESO |
| Imanes | `situacion=uno\|atraen\|repelen\|escondido`, `forma=barra\|herradura\|nevera\|tierra`, `giro`, `partido`, `limaduras`, `brujulas`, `lineas` |
| Corriente | `conductor=hilo\|dos\|espira\|bobina`, `corriente=0…20`, `invertida`, `tierra=0`, `limaduras`, `lineas` |
| Cargas | `experimento=tubo\|espectro\|selector`, `B`, `U`, `ion=natural\|ne20\|ne22\|f19`, `invertido`, `canon=0`, `flechas=0` |
| Inducción | `experimento=iman\|dos\|gen`, `v`, `mueve=bobina`, `espiras`, `alimentacion=alterna`, `vueltas`, `bombilla=0`, `lineas`, `polos` |
| `retos=1` | Abre el panel de retos |

## Uso en cada curso

Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid.

### 3.º ESO: imanes y electroimanes

*14–15 años · 9th grade en EE. UU. · Year 10 en Reino Unido*

**Saberes básicos.** Bloque D, «La interacción»: «Fenómenos gravitatorios, eléctricos y magnéticos: experimentos sencillos que evidencian la relación con las fuerzas de la naturaleza».

**Propuesta (50 min), con `formulas=0`.**

1. **Pregunta inicial (5 min).** «Si parto un imán por la mitad, ¿tendré un trozo N y otro S?».
2. **Imanes (20 min).** Limaduras y brújulas; dos imanes; partir el imán; qué objetos atrae; la Tierra como imán.
3. **El imán escondido (5 min).** Reto 1, por parejas.
4. **La corriente imanta (15 min).** Ørsted: al cerrar el circuito, la brújula se mueve. Invertir la corriente. La bobina como electroimán.
5. **Inducción, cualitativa (5 min).** Meter y sacar el imán de la bobina: así funciona una dinamo.

### Física de 2.º Bachillerato: campo electromagnético

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque B, «Campo electromagnético»: «Movimientos de cargas en campos eléctricos y/o magnéticos uniformes», «Campos magnéticos generados por hilos con corriente eléctrica en distintas configuraciones geométricas: rectilíneos, espiras, solenoides […]. Fuerza de Lorentz. […] Interacción entre conductores rectilíneos y paralelos», «Líneas de campo […] imanes e hilos con corriente», «Flujo de campo magnético. Generación de la fuerza electromotriz inducida: funcionamiento de motores, generadores y transformadores […]. Ley de Faraday-Henry. Ley de Lenz. Generación de corriente alterna».

**Propuesta (dos o tres sesiones).** Campo de un hilo (B = μ₀ · I / (2π · r)) y la distancia a la que empata con la Tierra; fuerza entre dos hilos. Fuerza de Lorentz con el tubo de haz (r = m · v / (q · B)), el espectrómetro y el selector. Faraday y Lenz con la bobina, el transformador con las dos bobinas y el generador.

## Concepciones alternativas que ayuda a corregir

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «Si parto un imán, separo el N del S» | Cada trozo tiene su N y su S; no hay polos sueltos | ✂ Partir el imán y la lupa con dominios |
| «El polo norte geográfico es un N magnético» | Es un polo S magnético: atrae la punta roja | La Tierra y su modelo |
| «Un imán atrae cualquier metal» | Solo el hierro, el níquel, el cobalto y sus aleaciones | La bandeja de objetos |
| «Un imán atrae los papelitos, como un globo frotado» | Eso es atracción eléctrica | «Piensa y comprueba» |
| «Las líneas de campo empiezan en el N y acaban en el S» | Son cerradas: por dentro van de S a N | Líneas de campo con trazo discontinuo dentro |
| «N y S son cargas + y −» | Son polos magnéticos; no hay cargas magnéticas | Colores con su letra y la ayuda |
| «Una carga quieta en un campo magnético nota fuerza» | Solo si se mueve | El electrón quieto del tubo de haz |
| «La fuerza magnética acelera las cargas» | Es perpendicular a la velocidad: cambia la dirección, no la rapidez | Tubo de haz con flechas v y F |
| «Un imán quieto dentro de una bobina da corriente» | Solo hay corriente si el flujo cambia | Imán parado: el galvanómetro marca cero |
| «Con pila, el transformador funciona» | Solo al cerrar y abrir el interruptor | Dos bobinas con pila frente a alterna |

## Simplificaciones que conviene conocer

1. **Vista cenital.** Todo se ve desde arriba; el cable del laboratorio que sube un metro se dibuja más corto.
2. **Limaduras con umbral.** Solo se ordenan con campos grandes (más de unos 260 µT, o 55 µT con golpecitos), como en la realidad; con 6 A apenas se ven círculos.
3. **Campo de la Tierra** de 26 µT horizontales.
4. **La espira** se calcula de forma exacta; la bobina, como suma de espiras.
5. **Generador y bombilla** con valores orientativos (bombilla de 3,5 V que se funde por encima de 4,4 V eficaces).
6. **Sentido del galvanómetro.** Depende de cómo se conecten los cables; lo importante es que al sacar el imán va al revés que al meterlo.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/magnetismo/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada. Se descarga en Word y LibreOffice para adaptarla.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 3.º ESO | Actividades 1 a 3 y Aplica lo aprendido (1 y 2) | Una sesión de 50 minutos |
| 2.º Bachillerato | Actividades 3 a 5, Aplica lo aprendido (3 y 4) y Para ampliar | Una o dos sesiones |

### Soluciones

| Apartado | Solución |
| --- | --- |
| Antes de empezar | a) Falsa: cada trozo tiene N y S (actividad 1). b) Falsa: es un S magnético (actividad 1). c) Falsa: solo hierro, níquel, cobalto y sus aleaciones (actividad 1). d) Verdadera (actividad 2). e) Falsa: solo si el imán se mueve (actividad 5) |
| Actividad 1 | Limaduras más juntas cerca de los polos. Al partir el imán, cada trozo tiene su N y su S. Atraen: clavo, clip, tornillo de acero, níquel; no: aluminio, cobre, plástico, papel. El norte geográfico es un S magnético: atrae la punta roja (N) de la brújula |
| Actividad 2 | Con el circuito abierto las brújulas apuntan al norte; al cerrar, las cercanas al hilo giran y se colocan en círculos alrededor del hilo. Al invertir la corriente giran media vuelta. Las lejanas siguen casi al norte, porque gana la Tierra. Una corriente crea un campo magnético |
| Actividad 3 | Con 6 A, B = 2 · 10⁻⁷ · 6 / r; empata con 26 µT a r = 4,6 cm; allí la aguja marca 45°. A 2 cm, 60 µT; a 10 cm, 12 µT. B ∝ 1 / r |
| Actividad 4 | 200 V y 1 mT: r = 4,8 cm. Al subir B, el radio disminuye; al subir U, aumenta. Para r = 3,0 cm con 200 V, B ≈ 1,6 mT. La fuerza es perpendicular a la velocidad: la rapidez no cambia. El electrón quieto no nota fuerza |
| Actividad 5 | Al meter el imán la aguja va a un lado; al sacarlo, al otro; parado, cero. Más rápido, más corriente. La bobina pone un polo que se opone al movimiento: N al acercar el N (repele) y S al alejarlo (atrae). Ley de Lenz |
| Aplica lo aprendido | 1) Dos N enfrentados: se repelen; N y S: se atraen. 2) Con el circuito abierto no hay corriente y no hay campo del hilo. 3) B = 2 · 10⁻⁷ · 10 / 0,05 = 4,0 · 10⁻⁵ T = 40 µT. 4) v = E / B = 2,0 · 10⁴ / 0,10 = 2,0 · 10⁵ m/s |
| Para ampliar | 1) v = √(2 · e · U / m) = √(2 · 1,6 · 10⁻¹⁹ · 200 / 9,11 · 10⁻³¹) = 8,4 · 10⁶ m/s; r = m · v / (e · B) = 4,8 cm. 2) r ∝ m: el ²²Ne⁺ describe un radio 22 / 20 = 1,1 veces mayor. 3) Con 400 espiras en la segunda bobina, la tensión de salida es el doble: V₂ / V₁ = N₂ / N₁ |
