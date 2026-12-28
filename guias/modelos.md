# Guía docente: simulación de modelos atómicos

## Ficha rápida

La simulación reproduce el experimento de Geiger y Marsden (1909) visto desde arriba: una fuente lanza partículas α contra una lámina de metal y se comparan las predicciones de Thomson y Rutherford con lo que se observa en una pantalla que destella. Su uso principal es 2.º ESO, con aplicaciones en 3.º y 4.º ESO y en 2.º Bachillerato Física.

| Dato | Detalle |
| --- | --- |
| Enlace | [jrgrijota.github.io/simulacion-modelos](https://jrgrijota.github.io/simulacion-modelos/) |
| Cursos | 2.º ESO (uso principal), 3.º ESO, 4.º ESO, 2.º Bachillerato Física; repaso puntual en 2.º Bachillerato Química |
| Materia | Física y Química |
| Duración orientativa | 15–20 minutos de explicación con la simulación proyectada |
| Material | Proyector o pizarra digital; funciona en navegador, también en móvil y tableta, sin instalar nada |
| Conocimientos previos | Átomo formado por protones, neutrones y electrones; cargas del mismo signo se repelen; en Bachillerato, ley de Coulomb y energía potencial eléctrica |
| Accesibilidad | Cuatro temas en el engranaje («SimulaCiencia», «Oscuro», «Claro» y «Alto contraste»), pantalla completa, teclado (↑ y ↓ mueven la mirilla e Intro lanza) y mensajes que leen los lectores de pantalla |
| Aula virtual | Insértala en tu aula virtual: [pasos para Moodle, Google Sites, Teams y más](https://simulaciencia.es/insertar-en-tu-aula/) |

## Cómo funciona la simulación

La pantalla es una escena con tres partes: a la izquierda, la cámara de vacío vista desde arriba, con la fuente de α, la lámina de metal y la pantalla verde que destella cada vez que llega una α, y debajo los mandos de lanzamiento; en el centro, el círculo del modelo, que es lo que imaginamos que ocurre dentro de la lámina; a la derecha, el panel que explica lo que pasa. Debajo hay una tira de papel con la gráfica «Ángulo de desviación · cuántas α llegan a cada ángulo». En la cabecera, el carril «Thomson» / «Rutherford» elige el modelo; en la fila de debajo, «Lámina de» elige el metal. La configuración inicial es Rutherford, «Oro» (Z = 79), «Ver un átomo», «Lluvia» en marcha, «Rapidez de las α» 10,0 y «Ritmo» 20 α/s.

| Mando | Qué controla el docente | Qué muestra |
| --- | --- | --- |
| Carril «Thomson» / «Rutherford» (cabecera) | El modelo del átomo. Al cambiarlo se reinicia el recuento | «Thomson»: una esfera de carga positiva con los electrones encajados, en anillos que giran, y el rótulo «CARGA REPARTIDA». «Rutherford»: un núcleo diminuto con los electrones en capas alrededor y el rótulo «NÚCLEO DIMINUTO» |
| «Lámina de» | «Oro» (Z = 79), «Plata» (47), «Cobre» (29) y «Aluminio» (13). «Otro elemento» abre el deslizador «Número atómico (Z)», de 1 a 118, que muestra número y nombre, por ejemplo «79 · Oro». Al cambiar de elemento se reinicia el recuento | El núcleo cambia de carga. Con Z mayor, el átomo aislado se dibuja más grande (de 80 a 195 unidades de radio) |
| «Ver la lámina» / «Ver un átomo» | La ampliación del círculo del modelo | «Ver un átomo»: un solo átomo ampliado, con sus electrones y las trayectorias de las α. «Ver la lámina»: muchos átomos pequeños en 3 columnas, con las α pasando entre ellos. Cambiar de vista reinicia el recuento |
| «Forma de lanzar»: «Una a una» | «Altura del disparo», de −1,00 a 1,00 (empieza en 0,00, la altura del centro), y el botón «▶ Lanzar α». También se puede arrastrar la mirilla sobre el círculo del modelo, o tocar el círculo para llevarla ahí; un toque sobre la mirilla, sin arrastrar, lanza. Con el lienzo seleccionado, ↑ y ↓ mueven la mirilla (con Mayús, a saltos mayores) e Intro lanza | Cada disparo es una α a esa altura. El panel dice cuánto se ha desviado («Última α»). La altura es la distancia al centro del átomo: −0,30 y 0,30 dan el mismo resultado, una por arriba y otra por abajo |
| «Forma de lanzar»: «Lluvia» | El botón «❚❚ Parar» / «▶ Lanzar» y el «Ritmo», de 1 a 60 α/s (empieza en 20) | Lluvia de α a alturas al azar. En «Ver la lámina» llegan sobre muchos átomos; en «Ver un átomo», sobre un solo átomo |
| «Rapidez de las α» | De 4,0 a 16,0 en pasos de 0,5 (empieza en 10,0); vale para los dos modos | α más rápidas, con más energía cinética (proporcional al cuadrado de la rapidez), se desvían menos |
| «↺ Reiniciar» | Borra las α, el recuento y la gráfica | La gráfica vuelve a cero |

Cuatro elementos sostienen la explicación:

- **Las trayectorias y los destellos.** Las α no se ven en el aparato: solo se ve el destello que dejan al llegar a la pantalla verde (hasta 40 a la vez, cada uno dura poco más de un segundo y deja una marca tenue). En el círculo del modelo se ven las α en vuelo con su estela, y las 8 últimas trayectorias se quedan dibujadas unos 9 segundos, cada vez más débiles. Se ve que la α se curva antes de llegar al núcleo, sin tocarlo.
- **El panel de la derecha.** Arriba, el rótulo del modelo y una frase que explica lo último que ha pasado. Debajo, «Lo que hacen las α», con el total («n α») y tres filas con recuento y porcentaje: «Pasan casi rectas» (menos de 10°), «Se desvían» (de 10° a 90°) y «Vuelven hacia atrás» (más de 90°). Al final, «Última α» da el ángulo de la última partícula (con un decimal si es menor de 10°) y si «pasa casi recta», «se desvía» o «vuelve hacia atrás».
- **La gráfica.** Tiene 18 barras de 10° entre 0° y 180°: la primera es azul clara, las de hasta 90° son naranjas y las de más de 90° son rojas. La primera barra se corta cuando se sale de la escala («← primera barra cortada») y el porcentaje de arriba se ajusta solo (10, 20, 50 o 100 %). Al pasar el ratón por una barra (o tocarla) aparece, por ejemplo, «0°–10° · 436 α · 87 %». El botón «⤢» («Ampliar») la agranda sobre la escena y escribe el porcentaje sobre cada barra; «✕» o la tecla Esc la devuelven a su sitio. Al cambiar de modelo (con al menos 20 α contadas), lo que dio el otro modelo se queda como un contorno gris discontinuo con la leyenda «lo que dio Thomson» o «lo que dio Rutherford», para comparar. Cambiar de elemento borra ese contorno.
- **El momento clave: «¡VUELVE!».** Cuando una α se desvía más de 90°, aparece un sello rojo con «¡VUELVE!» y «desviada 169°, sin tocar el núcleo», se ilumina la barra roja y el panel explica que la repulsión eléctrica la ha frenado y devuelto. Con «Una a una» salta en cada disparo que vuelve; con «Lluvia», en la primera α que vuelve y otra vez si se cambia la energía.

La simulación tiene además un panel de ayuda («?», «¿Qué estamos viendo?») con las ideas clave y cinco retos opcionales («★ Retos»): «Acierta al núcleo» (con «Una a una», una α que vuelva), «Casi de vuelta» (una α desviada más de 170°), «Thomson a prueba» (500 α con Thomson sin ninguna por encima de 5°), «Ligero y pesado» (el mismo disparo que vuelve con oro no vuelve con hidrógeno) y «A toda velocidad» (a la misma altura, con más energía la α se desvía menos). No hay álbum de sellos. Lo conseguido se guarda solo en ese navegador, se puede borrar con «↺ Borrar lo conseguido», y los retos solo se cuentan si alguien toca la escena: un enlace con ajustes no los completa. El engranaje («Ajustes») ofrece «Pantalla completa», «Tema visual» («SimulaCiencia», «Oscuro», que es el inicial, «Claro» y «Alto contraste»), los colores de «Trayectoria α», «Protones», «Neutrones» y «Electrones» y el «Tamaño de los electrones» (de 1 a 10, inicial 2).

### Valores de referencia

Medidos en la escena con «Rutherford», «Ver un átomo» y «Rapidez de las α» 10,0, salvo que se indique otra cosa. Con «Una a una» el resultado es siempre el mismo para la misma altura. El deslizador empieza en −0,004 (se lee 0,00): con exactamente 0,00 el oro devolvería la α a 180°.

| Situación | Desviación |
| --- | --- |
| Oro, altura 0,00 / 0,05 / 0,10 / 0,20 / 0,30 / 0,50 / 0,80 | 169° / 76° / 41° / 19° / 12° / 5,5° / 2,2° |
| Altura 0,00, Z = 1 / 6 / 13 / 14 / 29 / 47 / 79 / 118 | 6° / 58° / 117° / 122° / 151° / 162° / 169° / 172° |
| Oro, altura 0,05, «Rapidez de las α» 4 / 8 / 10 / 16 | 148° / 98° / 76° / 36° |
| «Thomson», «Ver un átomo», cualquier altura | Menos de 2° con oro a energía 10; como mucho 4,3° (Z = 118, energía 4) |

Con «Lluvia» en «Ver la lámina» y 500 α o más (varían un par de puntos de una vez a otra):

| Modelo y situación | «Pasan casi rectas» | «Se desvían» | «Vuelven hacia atrás» |
| --- | --- | --- | --- |
| «Thomson», cualquier metal | 100 % | 0 % | 0 % |
| «Rutherford», oro, energía 10 | 88 % | 9 % | 3–4 % |
| «Rutherford», oro, energía 4 | 88 % | 0,4 % | 12 % |
| «Rutherford», oro, energía 16 | 87 % | 11 % | 1,6 % |
| «Rutherford», Z = 14, energía 10 | 88 % | 9 % | 3 % |
| «Rutherford», Z = 1, energía 10 | 100 % | 0 % | 0 % |

En la lámina de «Rutherford» las α desviadas no se reparten por todas las barras: con oro y energía 10 casi todas caen en la barra de 70°–80° (un 8–9 %) y el resto, por encima de 150°. Con Z = 14 la barra principal es la de 20°–40°. Con «Ver un átomo» y «Lluvia» la mayoría también pasa recta (80 % con oro), pero se desvían más (16 %).

## Uso en cada curso

En 2.º ESO la simulación sirve para presentar los modelos de Thomson y Rutherford y el experimento que los separa. En 3.º ESO apoya la estructura atómica y la fuerza eléctrica entre cargas. En 4.º ESO encaja en la evolución histórica de los modelos y en el análisis de datos. En 2.º Bachillerato Física sirve para aplicar Coulomb, Gauss y la conservación de la energía. En 1.º Bachillerato no hay un saber donde encaje. Los saberes citados son los del currículo LOMLOE de la Comunidad de Madrid para Física y Química.

### 2.º ESO: de Thomson a Rutherford

*13–14 años · 8th grade en EE. UU. · Year 9 en Reino Unido*

**Saberes básicos.** Bloque B: «Estructura atómica: presentación del desarrollo histórico de los modelos atómicos», «Los primeros modelos atómicos: modelo de Thomson y modelo de Rutherford» y «Números atómicos». Bloque A: «elaboración de hipótesis y comprobación experimental de las mismas» y «el laboratorio y los entornos virtuales».

**Objetivos.** Describir los modelos de Thomson y Rutherford. Entender que un experimento puede descartar un modelo. Reconocer que el átomo está casi vacío y tiene un núcleo pequeño con carga positiva.

**Secuencia de explicación (15–20 min).**

1. Pulsar «Thomson» en la cabecera y «Una a una». Se queda «Oro» (Z = 79) y «Ver un átomo». Describir el dibujo: una esfera de carga positiva con electrones encajados, el «budín de pasas». Explicar que la fuente lanza partículas α, con carga positiva, y que no se ven: solo se ve el destello cuando llegan a la pantalla verde.
2. Preguntar qué le pasará a una α lanzada contra este átomo. Cambiar la «Altura del disparo» y pulsar «▶ Lanzar α» varias veces: todas atraviesan casi rectas, con desviaciones de 2° como mucho («Última α»). El panel dice «CARGA REPARTIDA».
3. Probar con «Plata», «Cobre» y «Aluminio», o con «Otro elemento» y Z = 118: siguen pasando casi rectas, siempre por debajo de 5°.
4. Pulsar «Ver la lámina» y «Lluvia», subir el «Ritmo» a 60 y esperar a unas 500 α (n = 500 en la gráfica). Con Thomson todas caen en la primera barra (0°–10°) y el panel marca 100 % en «Pasan casi rectas».
5. Pulsar «Rutherford» sin tocar nada más y esperar otras 500 α. Casi 9 de cada 10 siguen en la primera barra, pero aparecen barras rojas y el sello «¡VUELVE!»: unas pocas α rebotan hacia la fuente. El contorno gris discontinuo recuerda lo que dio Thomson.
6. Volver a «Ver un átomo» y «Una a una», con Rutherford y oro. Lanzar con altura 0,00: la α vuelve atrás. Lanzar con altura 0,80: pasa casi recta. Concluir que hay un núcleo diminuto y positivo y mucho espacio vacío.

### 3.º ESO: estructura atómica y fuerza eléctrica

*14–15 años · 9th grade en EE. UU. · Year 10 en Reino Unido*

**Saberes básicos.** Bloque B: «Estructura atómica de la materia». Bloque E: «Naturaleza eléctrica de la materia» y «La fuerza eléctrica: analogías y diferencias con la fuerza gravitatoria». Bloque A: «Registro de datos y resultados empleando tablas, gráficos y expresiones matemáticas».

**Objetivos.** Situar protones y neutrones en el núcleo y electrones en la corteza. Explicar la desviación de las α como repulsión eléctrica a distancia. Relacionar la intensidad de la repulsión con la carga del núcleo y con la velocidad de la partícula.

**Secuencia de explicación (15–20 min).**

1. «Rutherford», «Ver un átomo» y «Una a una». Pulsar «Otro elemento» y poner Z = 14 («14 · Silicio»). Señalar protones (rojos), neutrones (grises) y electrones en la leyenda bajo el círculo. Recordar que la α tiene dos protones y dos neutrones, como se ve en su dibujo. Avisar de que el núcleo está dibujado enorme.
2. Lanzar una α con altura 0,03. Hacer notar que la trayectoria se curva antes de llegar al núcleo: la fuerza eléctrica actúa a distancia, sin contacto (desviación de unos 28°). Comparar con la gravedad, que solo atrae.
3. Bajar Z a 1 («1 · Hidrógeno») y lanzar con altura 0,00: la desviación no pasa de unos 6°. Con Z = 14 se desvía unos 122°; con «Oro» (Z = 79), rebota (unos 169°). Más protones, más carga, más repulsión.
4. Con oro, lanzar con la misma altura, 0,05, y «Rapidez de las α» 4, 10 y 16. La desviación baja de unos 148° a unos 76° y a unos 36°.
5. Pasar a «Ver la lámina» con «Lluvia» y comparar Z = 1, Z = 14 y Z = 79 (cada cambio de elemento reinicia el recuento). Con Z = 1 todas caen en la primera barra. Con Z = 14 las desviadas se agrupan hacia 20°–40°; con Z = 79, hacia 70°–80°, y aparecen las rojas. Anotar en la pizarra el porcentaje de la primera barra y la barra principal de las desviadas.

### 4.º ESO: evolución de los modelos atómicos

*15–16 años · 10th grade en EE. UU. · Year 11 en Reino Unido*

**Saberes básicos.** Bloque B: «Modelos atómicos: desarrollo histórico de los principales modelos atómicos clásicos y cuánticos y descripción de las partículas subatómicas» y «Evolución de los modelos atómicos hasta el modelo de Bohr-Sommerfeld». Bloque A: «La investigación científica. La medida y su error. Análisis de datos experimentales» y «Valoración de la cultura científica y del papel de científicos y científicas en los principales hitos históricos y actuales de la física y la química». Bloque E: «Energía cinética y energía potencial».

**Objetivos.** Explicar el experimento de Geiger y Marsden como prueba de una hipótesis. Interpretar una distribución de ángulos. Justificar por qué el modelo nuclear sustituye al de Thomson y qué problemas deja abiertos para Bohr.

**Secuencia de explicación (15–20 min).**

1. «Thomson», «Ver la lámina», oro, «Lluvia» y «Ritmo» 60. Plantear la hipótesis: si Thomson tiene razón, todas las α pasarán casi rectas.
2. Esperar a unas 500 α (n = 500, arriba a la derecha de la gráfica). Todas caen en la barra de 0°–10° y el panel marca 100 % en «Pasan casi rectas». Esa es la predicción del modelo. Con «⤢» se amplía la gráfica y se lee el porcentaje de cada barra.
3. Pulsar «Rutherford». Pasar el ratón por las barras: la primera tiene en torno al 88 % y las rojas suman en torno al 4 %. Contar que Geiger y Marsden vieron rebotes que Thomson no podía explicar, aunque muchos menos: 1 de cada 8000 (la propia gráfica avisa de que aquí vuelven más).
4. Pulsar «Ver un átomo» y «Una a una». Explicar que la desviación depende de lo cerca que pase la α del núcleo: con oro, 169° con altura 0,00, 41° con 0,10 y 2° con 0,80. Así se dedujo que el núcleo es diminuto.
5. Con altura 0,05, mover «Rapidez de las α» de 4 a 16: la desviación pasa de unos 148° a unos 36°. El mando fija la rapidez; la energía cinética crece con v², así que con 16 es 16 veces mayor que con 4 y la α se desvía mucho menos.
6. Señalar que la simulación dibuja los electrones en capas (2, 8, 18, 32, 18 y 1 en el oro). Eso no estaba en el modelo de Rutherford: es la aportación posterior de Bohr y Sommerfeld.

### 2.º Bachillerato Física: campo y potencial eléctricos

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

**Saberes básicos.** Bloque B: «Intensidad del campo eléctrico en distribuciones de cargas discretas y continuas. Ley de Coulomb», «Teorema de Gauss. Aplicaciones a esfera y lámina cargadas» y «Potencial eléctrico creado por una o varias cargas». Bloque D: «El núcleo atómico: fuerzas nucleares y energía de enlace» y «Tipos de radiaciones y desintegración radiactiva».

**Objetivos.** Aplicar el teorema de Gauss a la esfera de Thomson y la ley de Coulomb al núcleo. Calcular la distancia de máximo acercamiento con la conservación de la energía. Relacionar ángulo de desviación y parámetro de impacto.

**Secuencia de explicación (15–20 min).**

1. «Thomson», «Ver un átomo», oro. Aplicar Gauss a la esfera cargada: dentro, el campo crece con r; fuera, cae con 1/r². El campo máximo está en la superficie y es débil. Las α apenas se desvían (menos de 2°).
2. Pulsar «Rutherford» con el mismo Z. Toda la carga está en un radio mucho menor, y cerca del núcleo el campo es enorme. Lanzar con altura 0,00: la α rebota y sale el sello «¡VUELVE!».
3. Choque frontal: con ½ m v² = k q Q / r_mín, cuadruplicar la energía reduce r_mín a la cuarta parte. Para cuadruplicarla hay que doblar la rapidez: «Rapidez de las α» 8 y luego 16. Con altura 0,02 la estela pasa a unas 20 unidades del núcleo con 8 y a unas 9 con 16 (la unidad es la del dibujo, donde el átomo de oro mide 177). La reducción es algo menor que 1/4 porque en la simulación la fuerza se anula más allá de 1,2 radios atómicos.
4. Con energía 10, lanzar α cada vez más cerca del núcleo, duplicando la altura cada vez: 0,20, 0,10 y 0,05. Salen unos 19°, 41° y 76°. La cotangente de θ/2 (5,9, 2,7 y 1,3) se reduce a la mitad cada vez que se reduce a la mitad el parámetro de impacto, como predice Rutherford.
5. Comentar que la fuente α es un emisor radiactivo (la ayuda dice «una fuente de radio») y que la α es un núcleo de helio. Si la α llegara a tocar el núcleo actuaría la fuerza nuclear, que la simulación no incluye.

### 2.º Bachillerato Química: repaso puntual

*17–18 años · 12th grade en EE. UU. · Year 13 en Reino Unido*

No hay un saber específico de Thomson y Rutherford. La simulación puede abrir el bloque A al tratar «Los espectros atómicos como responsables de la necesidad de la revisión del modelo atómico. Relevancia de este fenómeno en el contexto del desarrollo histórico del modelo atómico». Basta con «Ver la lámina» y «Rutherford» para recordar el modelo nuclear. Después se plantea qué no explica: la estabilidad del átomo y los espectros.

## Concepciones alternativas que ayuda a corregir

La simulación ataca sobre todo la idea de átomo macizo y la de que las partículas solo se desvían al chocar. Cada fila indica la idea previa frecuente y cómo desmontarla con la simulación.

| Idea del alumnado | Idea correcta | Cómo mostrarlo |
| --- | --- | --- |
| «El átomo es una bolita maciza, llena de materia» | El átomo es casi todo espacio vacío, con un núcleo muy pequeño | «Rutherford», «Ver la lámina», oro, «Lluvia»: casi 9 de cada 10 α atraviesan la lámina sin desviarse más de 10° («Pasan casi rectas») |
| «La partícula α rebota porque choca con el núcleo, como una bola de billar» | La repulsión eléctrica actúa a distancia y curva la trayectoria antes de llegar | «Rutherford», «Ver un átomo», oro, «Una a una»: lanzar con altura 0,05 y ver que la estela se curva lejos del núcleo. El panel lo dice: «No ha tocado el núcleo» |
| «Las α se desvían al chocar con los electrones» | Los electrones tienen muy poca masa y casi no desvían a la α | «Thomson», «Ver un átomo», «Otro elemento» con Z = 118: la α atraviesa todos los anillos de electrones y sigue casi recta (menos de 5°) |
| «Si se cambia de modelo es porque el anterior era una tontería» | Un modelo se sustituye cuando un experimento contradice su predicción | «Thomson», «Ver la lámina»: todo en la primera barra. Pulsar «Rutherford»: aparecen barras rojas que Thomson no explica, y el contorno discontinuo guarda lo que dio Thomson |
| «El núcleo ocupa buena parte del átomo» | El núcleo es diminuto: por eso los rebotes son raros | «Rutherford», «Ver un átomo», oro: solo rebotan las α lanzadas casi a la altura del núcleo; con altura 0,50 la desviación es de unos 5° y con 0,80, de unos 2° |
| «Todas las partículas α se desvían igual, da igual el átomo o su velocidad» | La desviación crece con la carga del núcleo y baja con la energía de la α | «Rutherford», «Ver un átomo», altura 0,00: Z = 1 (unos 6°) y oro (rebota). Luego, con oro y altura 0,05, «Rapidez de las α» 4 y 16 |
| «La partícula α es como un electrón» | La α es un núcleo de helio, con dos protones y dos neutrones y carga positiva | Señalar una α en vuelo: se dibuja con dos puntos rojos (protones) y dos grises (neutrones). Comparar con los electrones azules del átomo |

## Simplificaciones que conviene conocer

La simulación prioriza el contraste cualitativo entre los dos modelos y para ello exagera tamaños y frecuencias. Conviene conocer estas licencias para no reforzar ideas incorrectas sin querer.

1. **El núcleo está muy agrandado.** En el dibujo el núcleo mide unas 15 veces menos que el átomo de oro; en la realidad, unas 100 000 veces. El propio círculo del modelo lo avisa: «Núcleo dibujado enorme: a escala sería invisible». Conviene decirlo siempre que se hable de tamaños.
2. **Los rebotes están exagerados.** En la lámina de Rutherford con oro y energía 10, unas 3 o 4 de cada 100 α se desvían más de 90°. Geiger y Marsden contaron una de cada 8000; con esa proporción no se vería ningún rebote en clase. La gráfica lo avisa: «Aquí vuelven más α que en la realidad (allí, 1 de cada 8000) para que se vean».
3. **La lámina tiene solo 3 átomos de espesor.** El rótulo habla de «más de mil átomos de grosor», pero el cálculo usa 3 columnas de átomos, y cada α solo siente al átomo más cercano. Además, en la lámina de Rutherford la fuerza solo actúa si la α pasa a poco más de una unidad del núcleo, y por eso las desviadas no siguen la curva real de Rutherford (1/sin⁴(θ/2)): se amontonan en una barra (70°–80° con oro) y en las rojas.
4. **Cada modelo usa una constante de fuerza distinta.** Rutherford usa una constante 5 veces mayor que Thomson (40 000 frente a 8000). Thomson tiene además un tope a la fuerza total, que depende de la velocidad de la α y asegura desviaciones menores de 5°. En Bachillerato conviene decir que la comparación es cualitativa.
5. **El tope de Thomson es artificial.** Las desviaciones son «siempre menos de 5°» con cualquier Z y energía (como mucho 4,3°, con Z = 118 y energía 4) porque la fuerza está limitada a propósito. En el modelo de Thomson real las desviaciones por átomo eran aún menores, de una fracción de grado.
6. **La pantalla tiene un hueco.** Junto a la fuente la pantalla verde queda abierta, unos 16° por arriba y por abajo. Una α desviada más de unos 164° no deja destello ni marca, aunque sí se cuenta en el panel y en la gráfica. En el experimento real no se medía en todas las direcciones a la vez: se movía el microscopio con el que se contaban los destellos.
7. **El núcleo es «blando» y no hay fuerza nuclear.** La fuerza se suaviza cerca del centro y se anula más allá de 1,2 radios atómicos, y la energía se mide en unidades de la simulación, no en MeV. Una α lanzada exactamente al centro de un átomo con Z bajo y mucha energía lo atraviesa sin desviarse (con Z = 1 y altura 0,00 exacta, 0°).
8. **El núcleo y las capas no son exactos.** El núcleo se dibuja con como máximo 34 nucleones, mezclados al azar entre rojos y grises, así que no se pueden contar Z protones y Z neutrones (el oro real tiene 118 neutrones). Los electrones se reparten en capas según el orden real de llenado (2, 8, 18, 32, 18 y 1 en el oro), que es una idea de Bohr y de la mecánica cuántica, no de Rutherford. Desde 4.º ESO conviene señalar el anacronismo.
9. **Los electrones casi nunca chocan.** La masa de la α es 7350 veces la del electrón, cerca del valor real de unas 7300. Pero su radio de choque es minúsculo y los choques prácticamente no ocurren. En el modelo de Rutherford los electrones no ejercen fuerza sobre la α.
10. **La rapidez de las α va sin unidades.** El mando va de 4 a 16 y fija la rapidez de lanzamiento; la energía cinética es proporcional a su cuadrado. Una α real de 5 MeV es unas 15 000 km/s, pero eso no se muestra.

## Ficha de actividades del alumnado

La [ficha de actividades](https://simulaciencia.es/fichas/modelos/) sigue el esquema predice, observa y explica. Cada actividad enlaza a la simulación ya preparada, así que funciona en el aula de informática, con tabletas o como tarea en casa. Se descarga en Word y LibreOffice para adaptarla. El alumnado lee los ángulos en «Última α» y los porcentajes en el panel de la derecha, y fija la altura del disparo con «Altura del disparo». Si sobra tiempo, los cinco retos de «★ Retos» son un buen cierre.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º ESO | Antes de empezar, actividades 1 a 3, preguntas 1 a 3 de Aplica lo aprendido, Revisa tus ideas y Autoevaluación | Una sesión |
| 3.º ESO | Actividades 3 a 6 y Aplica lo aprendido | Una sesión |
| 4.º ESO | Antes de empezar, actividades 1 a 6, Aplica lo aprendido, Revisa tus ideas y Autoevaluación | Una sesión de 50–55 minutos |
| 2.º Bachillerato Física | Actividades 3 y 5 y Para ampliar | 30 minutos |

La tabla de «Antes de empezar» recoge cinco de las ideas previas de la tabla de concepciones alternativas. Conviene no corregirla al principio: el alumnado vuelve a ella en «Revisa tus ideas».

### Soluciones

Los ángulos dependen de la altura que se use; los de abajo son con 0,00, 0,05 y 0,80 en la actividad 3, con 0,00 en la 4 y con 0,05 en la 5. Si el alumnado se acerca a esas alturas, los resultados serán parecidos.

| Apartado | Solución |
| --- | --- |
| Antes de empezar | Todas falsas. a) El átomo es casi todo vacío (actividades 2 y 3). b) La repulsión eléctrica actúa a distancia y curva la trayectoria antes de llegar (actividad 3). c) El núcleo es diminuto (actividad 3). d) Un modelo se cambia cuando un experimento contradice su predicción (actividad 2). e) La desviación depende de la carga del núcleo y de la velocidad (actividades 4 y 5) |
| Actividad 1 | Todas atraviesan el átomo, con desviaciones de menos de 2° (como mucho 1,4°); ninguna vuelve. La carga positiva está repartida en una esfera grande y su efecto es débil en todas partes |
| Actividad 2 | Thomson: 100 % en «Pasan casi rectas» (primera barra) y 0 % en «Vuelven hacia atrás». Rutherford: en torno al 88 % en «Pasan casi rectas», en torno al 9 % en «Se desvían» y entre el 3 % y el 4 % en «Vuelven hacia atrás» (barras rojas). Thomson no puede explicar ningún rebote; hace falta una carga positiva muy concentrada (en el experimento real rebotaba 1 de cada 8000) |
| Actividad 3 | Con altura 0,00 vuelve hacia atrás (unos 169°); con 0,05 se curva mucho (unos 76°); con 0,80 pasa casi recta (unos 2°). No toca el núcleo: la desvía la repulsión eléctrica entre cargas positivas, que actúa a distancia. Casi todas pasan rectas porque el átomo es casi todo vacío y el núcleo es diminuto |
| Actividad 4 | Z = 1: se desvía poco (unos 6°). Z = 14: se desvía mucho (unos 122°). Z = 79: rebota (unos 169°). Más protones, más carga positiva y más repulsión |
| Actividad 5 | Energía 4: mucha (unos 148°). 10: media (unos 76°). 16: poca (unos 36°). Con más energía cinética, la α pasa más deprisa, la repulsión tiene menos tiempo y menos efecto para curvarla |
| Actividad 6 | Núcleo: protones (rojos) y neutrones (grises), muy juntos; el silicio tiene 14 protones y, el más habitual, 14 neutrones, pero el dibujo no deja contarlos. Corteza: 14 electrones en tres capas de 2, 8 y 4. Bohr (1913): los electrones solo pueden estar en ciertas órbitas o niveles de energía; así el átomo es estable y se explican los espectros |
| Aplica lo aprendido | 1) Thomson: esfera positiva con electrones incrustados. Rutherford: núcleo positivo diminuto en el centro y electrones alrededor. 2) Unos 1000 m (1 km) de radio: como una canica en el centro de un círculo de 2 km de ancho. 3) El modelo de Thomson explicaba lo que se sabía entonces; se sustituyó cuando un experimento nuevo lo contradijo, que es como avanza la ciencia. 4) Serían atraídas por el núcleo: también se desviarían cerca de él, pero curvándose hacia él |
| Para ampliar | 1) r<sub>mín</sub> se reduce a la cuarta parte; para cuadruplicar la energía hay que doblar la rapidez (de 8 a 16 en el mando). En la simulación la estela pasa claramente más cerca del núcleo con 16 que con 8. 2) r<sub>mín</sub> = 9 · 10⁹ · (2 · 1,6 · 10⁻¹⁹) · (79 · 1,6 · 10⁻¹⁹) / (5 · 10⁶ · 1,6 · 10⁻¹⁹ J) ≈ 4,5 · 10⁻¹⁴ m |
