# Guía docente: simulación de modelos atómicos

## Ficha rápida

A simulación reproduce o experimento de Geiger e Marsden (1909) visto desde arriba: unha fonte lanza partículas α contra unha lámina de metal e compáranse as predicións de Thomson e Rutherford co que se observa nunha pantalla que chisca. En Galicia o seu uso principal é en 3.º de ESO, con aplicacións en 4.º de ESO e en 2.º de Bacharelato Física.

| Dato | Detalle |
| --- | --- |
| Ligazón | [jrgrijota.github.io/simulacion-modelos](https://jrgrijota.github.io/simulacion-modelos/) |
| Cursos | 3.º de ESO (uso principal), 4.º de ESO, 2.º de Bacharelato Física; repaso puntual en 2.º de Bacharelato Química |
| Materia | Física e Química |
| Duración orientativa | 15–20 minutos de explicación coa simulación proxectada |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Átomo formado por protóns, neutróns e electróns; as cargas do mesmo signo repélense; en Bacharelato, lei de Coulomb e enerxía potencial eléctrica |
| Accesibilidade | Catro temas na roda dentada («SimulaCiencia», «Escuro», «Claro» e «Alto contraste»), pantalla completa, teclado (↑ e ↓ moven a mira e Intro lanza) e mensaxes que len os lectores de pantalla |

## Como funciona a simulación

A pantalla é unha escena con tres partes: á esquerda, a cámara de baleiro vista desde arriba, coa fonte de α, a lámina de metal e a pantalla verde que chisca cada vez que chega unha α, e debaixo os mandos de lanzamento; no centro, o círculo do modelo, que é o que imaxinamos que pasa dentro da lámina; á dereita, o panel que explica o que pasa. Debaixo hai unha tira de papel coa gráfica «Ángulo de desviación · cantas α chegan a cada ángulo». Na cabeceira, o carril «Thomson» / «Rutherford» escolle o modelo; na fila de abaixo, «Lámina de» escolle o metal. A configuración inicial é Rutherford, «Ouro» (Z = 79), «Ver un átomo», «Chuvia» en marcha, «Rapidez das α» 10,0 e «Ritmo» 20 α/s.

| Mando | Que controla o docente | Que mostra |
| --- | --- | --- |
| Carril «Thomson» / «Rutherford» (cabeceira) | O modelo do átomo. Ao cambialo reiníciase o reconto | «Thomson»: unha esfera de carga positiva cos electróns encaixados, en aneis que xiran, e o rótulo «CARGA REPARTIDA». «Rutherford»: un núcleo diminuto cos electróns en capas arredor e o rótulo «NÚCLEO DIMINUTO» |
| «Lámina de» | «Ouro» (Z = 79), «Prata» (47), «Cobre» (29) e «Aluminio» (13). «Outro elemento» abre o control «Número atómico (Z)», de 1 a 118, que amosa o número e o nome, por exemplo «79 · Ouro». Ao cambiar de elemento reiníciase o reconto | O núcleo cambia de carga. Con Z maior, o átomo illado debúxase máis grande (de 80 a 195 unidades de raio) |
| «Ver a lámina» / «Ver un átomo» | A ampliación do círculo do modelo | «Ver un átomo»: un só átomo ampliado, cos seus electróns e as traxectorias das α. «Ver a lámina»: moitos átomos pequenos en 3 columnas, coas α pasando entre eles. Cambiar de vista reinicia o reconto |
| «Forma de lanzar»: «Unha a unha» | «Altura do disparo», de −1,00 a 1,00 (comeza en 0,00, a altura do centro), e o botón «▶ Lanzar α». Tamén se pode arrastrar a mira sobre o círculo do modelo, ou tocar o círculo para levala alí; un toque sobre a mira, sen arrastrar, lanza. Co lenzo seleccionado, ↑ e ↓ moven a mira (con Maiús, a saltos maiores) e Intro lanza | Cada disparo é unha α a esa altura. O panel di canto se desviou («Última α»). A altura é a distancia ao centro do átomo: −0,30 e 0,30 dan o mesmo resultado, unha por riba e outra por debaixo |
| «Forma de lanzar»: «Chuvia» | O botón «❚❚ Parar» / «▶ Lanzar» e o «Ritmo», de 1 a 60 α/s (comeza en 20) | Chuvia de α a alturas ao chou. En «Ver a lámina» chegan sobre moitos átomos; en «Ver un átomo», sobre un só átomo |
| «Rapidez das α» | De 4,0 a 16,0 en pasos de 0,5 (comeza en 10,0); vale para os dous modos | As α máis rápidas, con máis enerxía cinética (proporcional ao cadrado da rapidez), desvíanse menos |
| «↺ Reiniciar» | Borra as α, o reconto e a gráfica | A gráfica volve a cero |

Catro elementos sosteñen a explicación:

- **As traxectorias e os chiscos.** As α non se ven no aparello: só se ve o chisco que deixan ao chegar á pantalla verde (ata 40 á vez, cada un dura algo máis dun segundo e deixa unha marca tenue). No círculo do modelo vense as α en voo coa súa estela, e as 8 últimas traxectorias quedan debuxadas uns 9 segundos, cada vez máis febles. Vese que a α se curva antes de chegar ao núcleo, sen tocalo.
- **O panel da dereita.** Arriba, o rótulo do modelo e unha frase que explica o último que pasou. Debaixo, «O que fan as α», co total («n α») e tres filas con reconto e porcentaxe: «Pasan case rectas» (menos de 10°), «Desvíanse» (de 10° a 90°) e «Volven cara atrás» (máis de 90°). Ao final, «Última α» dá o ángulo da última partícula (cun decimal se é menor de 10°) e se «pasa case recta», «desvíase» ou «volve cara atrás».
- **A gráfica.** Ten 18 barras de 10° entre 0° e 180°: a primeira é azul clara, as de ata 90° son laranxas e as de máis de 90° son vermellas. A primeira barra córtase cando sae da escala («← primeira barra cortada») e a porcentaxe de arriba axústase soa (10, 20, 50 ou 100 %). Ao pasar o rato por unha barra (ou tocala) aparece, por exemplo, «0°–10° · 436 α · 87 %». O botón «⤢» («Ampliar») agrándaa sobre a escena e escribe a porcentaxe sobre cada barra; «✕» ou a tecla Esc devólvena ao seu sitio. Ao cambiar de modelo (con polo menos 20 α contadas), o que deu o outro modelo queda como un contorno gris descontinuo coa lenda «o que deu Thomson» ou «o que deu Rutherford», para comparar. Cambiar de elemento borra ese contorno.
- **O momento clave: «VOLVE!».** Cando unha α se desvía máis de 90°, aparece un selo vermello con «VOLVE!» e «desviada 169°, sen tocar o núcleo», ilumínase a barra vermella e o panel explica que a repulsión eléctrica a freou e a devolveu. Con «Unha a unha» sae en cada disparo que volve; con «Chuvia», na primeira α que volve e outra vez se se cambia a enerxía.

A simulación ten ademais un panel de axuda («?», «Que estamos a ver?») coas ideas clave e cinco retos opcionais («★ Retos»): «Acerta o núcleo» (con «Unha a unha», unha α que volva), «Case de volta» (unha α desviada máis de 170°), «Thomson a proba» (500 α con Thomson sen ningunha por riba de 5°), «Lixeiro e pesado» (o mesmo disparo que volve con ouro non volve con hidróxeno) e «A toda velocidade» (á mesma altura, con máis enerxía a α desvíase menos). Non hai álbum de selos. O que se consegue gárdase só nese navegador, pódese borrar con «↺ Borrar o conseguido», e os retos só se contan se alguén toca a escena: unha ligazón con axustes non os completa. A roda dentada («Axustes») ofrece «Pantalla completa», «Tema visual» («SimulaCiencia», «Escuro», que é o inicial, «Claro» e «Alto contraste»), as cores de «Traxectoria α», «Protóns», «Neutróns» e «Electróns» e o «Tamaño dos electróns» (de 1 a 10, inicial 2).

### Valores de referencia

Medidos na escena con «Rutherford», «Ver un átomo» e «Rapidez das α» 10,0, salvo que se indique outra cousa. Con «Unha a unha» o resultado é sempre o mesmo para a mesma altura. O control comeza en −0,004 (lese 0,00): con exactamente 0,00, o ouro devolvería a α a 180°.

| Situación | Desviación |
| --- | --- |
| Ouro, altura 0,00 / 0,05 / 0,10 / 0,20 / 0,30 / 0,50 / 0,80 | 169° / 76° / 41° / 19° / 12° / 5,5° / 2,2° |
| Altura 0,00, Z = 1 / 6 / 13 / 14 / 29 / 47 / 79 / 118 | 6° / 58° / 117° / 122° / 151° / 162° / 169° / 172° |
| Ouro, altura 0,05, «Rapidez das α» 4 / 8 / 10 / 16 | 148° / 98° / 76° / 36° |
| «Thomson», «Ver un átomo», calquera altura | Menos de 2° con ouro e enerxía 10; como moito 4,3° (Z = 118, enerxía 4) |

Con «Chuvia» en «Ver a lámina» e 500 α ou máis (varían un par de puntos dunha vez a outra):

| Modelo e situación | «Pasan case rectas» | «Desvíanse» | «Volven cara atrás» |
| --- | --- | --- | --- |
| «Thomson», calquera metal | 100 % | 0 % | 0 % |
| «Rutherford», ouro, enerxía 10 | 88 % | 9 % | 3–4 % |
| «Rutherford», ouro, enerxía 4 | 88 % | 0,4 % | 12 % |
| «Rutherford», ouro, enerxía 16 | 87 % | 11 % | 1,6 % |
| «Rutherford», Z = 14, enerxía 10 | 88 % | 9 % | 3 % |
| «Rutherford», Z = 1, enerxía 10 | 100 % | 0 % | 0 % |

Na lámina de «Rutherford» as α desviadas non se reparten por todas as barras: con ouro e enerxía 10 case todas caen na barra de 70°–80° (un 8–9 %) e o resto, por riba de 150°. Con Z = 14 a barra principal é a de 20°–40°. Con «Ver un átomo» e «Chuvia» a maioría tamén pasa recta (80 % con ouro), pero desvíanse máis (16 %).

## Uso en cada curso

En 3.º de ESO a simulación serve para presentar os modelos de Thomson e Rutherford e o experimento que os separa, e para ligar a estrutura atómica coa natureza eléctrica da materia. En 4.º de ESO encaixa na evolución histórica dos modelos e na análise de datos. En 2.º de Bacharelato Física serve para aplicar Coulomb, Gauss e a conservación da enerxía. En 1.º de Bacharelato non hai un contido onde encaixe. Os contidos e os criterios de avaliación citados son os do currículo de Galicia (Decreto 156/2022, DOG do 26 de setembro de 2022, para ESO; Decreto 157/2022, da mesma data, para Bacharelato), que organiza cada curso en bloques.

En Galicia os modelos atómicos e a natureza eléctrica da materia aparecen por primeira vez en 3.º de ESO; 2.º non trata a estrutura atómica. Por iso a presentación dos dous modelos e o traballo coa forza eléctrica van xuntos en 3.º, en dúas partes que poden facerse nunha ou en dúas sesións.

### 3.º de ESO: de Thomson a Rutherford, e a forza eléctrica

*14–15 anos · 9th grade nos EUA · Year 10 no Reino Unido*

**Contidos.** Bloque 2: «Estrutura atómica: desenvolvemento histórico dos modelos atómicos, existencia, formación e propiedades dos isótopos e ordenación dos elementos na táboa periódica». Bloque 3: «Natureza eléctrica da materia: electrización dos corpos». Bloque 1: «Metodoloxías da investigación científica: identificación e formulación de cuestións, elaboración de hipóteses e comprobación experimental destas» e «Diversas contornas e recursos de aprendizaxe científica como os laboratorios ou as contornas virtuais».

**Criterios de avaliación.** CA2.1 (identificar e comprender fenómenos relacionados coa composición e a estrutura dos sistemas materiais), CA2.6 (recoñecer, a través da análise histórica do desenvolvemento do modelo atómico, que a ciencia é un proceso en permanente construción) e CA3.1 (identificar e comprender fenómenos relacionados coa natureza eléctrica da materia).

O currículo galego non nomea os modelos de Thomson e Rutherford nin compara a forza eléctrica coa gravitatoria; entran no «desenvolvemento histórico dos modelos atómicos» e na «natureza eléctrica da materia».

**Obxectivos.** Describir os modelos de Thomson e Rutherford. Entender que un experimento pode descartar un modelo. Recoñecer que o átomo está case baleiro e ten un núcleo pequeno con carga positiva. Explicar a desviación das α como repulsión eléctrica a distancia e relacionala coa carga do núcleo e coa velocidade da partícula.

**Secuencia de explicación, primeira parte: de Thomson a Rutherford (15–20 min).**

1. Premer «Thomson» na cabeceira e «Unha a unha». Quedan «Ouro» (Z = 79) e «Ver un átomo». Describir o debuxo: unha esfera de carga positiva con electróns incrustados, o «pudin de pasas». Explicar que a fonte lanza partículas α, con carga positiva, e que non se ven: só se ve o chisco cando chegan á pantalla verde.
2. Preguntar que lle pasará a unha α lanzada contra este átomo. Cambiar a «Altura do disparo» e premer «▶ Lanzar α» varias veces: todas atravesan case rectas, con desviacións de 2° como moito («Última α»). O panel di «CARGA REPARTIDA».
3. Probar con «Prata», «Cobre» e «Aluminio», ou con «Outro elemento» e Z = 118: seguen pasando case rectas, sempre por debaixo de 5°.
4. Premer «Ver a lámina» e «Chuvia», subir o «Ritmo» a 60 e esperar unhas 500 α (n = 500 na gráfica). Con Thomson todas caen na primeira barra (0°–10°) e o panel marca 100 % en «Pasan case rectas».
5. Premer «Rutherford» sen tocar nada máis e esperar outras 500 α. Case 9 de cada 10 seguen na primeira barra, pero aparecen barras vermellas e o selo «VOLVE!»: unhas poucas α rebotan cara á fonte. O contorno gris descontinuo lembra o que deu Thomson.
6. Volver a «Ver un átomo» e «Unha a unha», con Rutherford e ouro. Lanzar con altura 0,00: a α volve cara atrás. Lanzar con altura 0,80: pasa case recta. Concluír que hai un núcleo diminuto e positivo e moito espazo baleiro.

**Secuencia de explicación, segunda parte: estrutura atómica e forza eléctrica (15–20 min).**

1. «Rutherford», «Ver un átomo» e «Unha a unha». Premer «Outro elemento» e poñer Z = 14 («14 · Silicio»). Sinalar protóns (vermellos), neutróns (grises) e electróns na lenda baixo o círculo. Lembrar que a α ten dous protóns e dous neutróns, como se ve no seu debuxo. Avisar de que o núcleo está debuxado enorme.
2. Lanzar unha α con altura 0,03. Facer notar que a traxectoria se curva antes de chegar ao núcleo: a forza eléctrica actúa a distancia, sen contacto (unha desviación duns 28°). Comparar coa gravidade, que só atrae.
3. Baixar Z a 1 («1 · Hidróxeno») e lanzar con altura 0,00: a desviación non pasa duns 6°. Con Z = 14 desvíase uns 122°; con «Ouro» (Z = 79), rebota (uns 169°). Máis protóns, máis carga, máis repulsión.
4. Con ouro, lanzar á mesma altura, 0,05, con «Rapidez das α» 4, 10 e 16. A desviación baixa duns 148° a uns 76° e a uns 36°.
5. Pasar a «Ver a lámina» con «Chuvia» e comparar Z = 1, Z = 14 e Z = 79 (cada cambio de elemento reinicia o reconto). Con Z = 1 todas caen na primeira barra. Con Z = 14 as desviadas agrúpanse cara aos 20°–40°; con Z = 79, cara aos 70°–80°, e aparecen as vermellas. Anotar na pizarra a porcentaxe da primeira barra e a barra principal das desviadas.

### 4.º de ESO: evolución dos modelos atómicos

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Contidos.** Bloque 2: «Modelos atómicos: desenvolvemento histórico dos principais modelos atómicos clásicos e cuánticos e descrición das partículas subatómicas, establecendo a súa relación cos avances da física e da química». Bloque 1: «Traballo experimental e proxectos de investigación: estratexias na resolución de problemas e o tratamento do erro…» e «Valoración da cultura científica e do papel de científicos e científicas nos principais fitos históricos e actuais da física e da química para o avance e a mellora da sociedade». Bloque 3: «A enerxía: formulación e comprobación de hipóteses sobre as distintas formas de enerxía…».

**Criterios de avaliación.** CA2.1 (comprender e explicar con rigor fenómenos relacionados coa composición e a estrutura dos sistemas materiais), CA2.5 (recoñecer, a través da análise histórica do desenvolvemento do modelo atómico, que a ciencia é un proceso en permanente construción) e CA1.2 (predicir respostas que se poidan comprobar de forma experimental ou dedutiva).

**Obxectivos.** Explicar o experimento de Geiger e Marsden como proba dunha hipótese. Interpretar unha distribución de ángulos. Xustificar por que o modelo nuclear substitúe ao de Thomson e que problemas deixa abertos para Bohr.

**Secuencia de explicación (15–20 min).**

1. «Thomson», «Ver a lámina», ouro, «Chuvia» e «Ritmo» 60. Formular a hipótese: se Thomson ten razón, todas as α pasarán case rectas.
2. Esperar unhas 500 α (n = 500, arriba á dereita da gráfica). Todas caen na barra de 0°–10° e o panel marca 100 % en «Pasan case rectas». Esa é a predición do modelo. Con «⤢» amplíase a gráfica e lese a porcentaxe de cada barra.
3. Premer «Rutherford». Pasar o rato polas barras: a primeira ten arredor do 88 % e as vermellas suman arredor do 4 %. Contar que Geiger e Marsden viron rebotes que Thomson non podía explicar, aínda que moitos menos: 1 de cada 8000 (a propia gráfica avisa de que aquí volven máis).
4. Premer «Ver un átomo» e «Unha a unha». Explicar que a desviación depende de canto se achegue a α ao núcleo: con ouro, 169° con altura 0,00, 41° con 0,10 e 2° con 0,80. Así deduciuse que o núcleo é diminuto.
5. Con altura 0,05, mover «Rapidez das α» de 4 a 16: a desviación pasa duns 148° a uns 36°. O control fixa a velocidade; a enerxía cinética crece con v², así que con 16 é 16 veces maior que con 4 e a α desvíase moito menos.
6. Sinalar que a simulación debuxa os electróns en capas (2, 8, 18, 32, 18 e 1 no ouro). Iso non estaba no modelo de Rutherford: é a achega posterior de Bohr e Sommerfeld.

### 2.º de Bacharelato (Física): campo e potencial eléctricos

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Contidos.** Bloque 3, «Campo electromagnético»: «Campo eléctrico. […] – Intensidade do campo eléctrico en distribucións de cargas discretas. – Cálculo e interpretación do fluxo de campo eléctrico; teorema de Gauss e aplicacións: intensidade do campo eléctrico en distribucións de carga continuas. – Enerxía potencial e potencial eléctrico en distribucións de cargas estáticas…». Bloque 5: «Física nuclear e de partículas. – Núcleos atómicos e estabilidade de isótopos. Radioactividade natural e outros procesos nucleares…».

**Criterios de avaliación.** CA3.2 (resolver problemas de electromagnetismo clásico de xeito experimental e analítico) e CA3.3 (analizar e comprender a evolución dos sistemas de partículas cargadas cos modelos, leis e teorías do electromagnetismo clásico).

**Obxectivos.** Aplicar o teorema de Gauss á esfera de Thomson e a lei de Coulomb ao núcleo. Calcular a distancia de máxima aproximación coa conservación da enerxía. Relacionar o ángulo de desviación e o parámetro de impacto.

**Secuencia de explicación (15–20 min).**

1. «Thomson», «Ver un átomo», ouro. Aplicar Gauss á esfera cargada: dentro, o campo crece con r; fóra, cae con 1/r². O campo máximo está na superficie e é débil. As α apenas se desvían (menos de 2°).
2. Premer «Rutherford» co mesmo Z. Toda a carga está nun raio moito menor, e preto do núcleo o campo é enorme. Lanzar con altura 0,00: a α rebota e sae o selo «VOLVE!».
3. Choque frontal: con ½ m v² = k q Q / r_mín, cuadriplicar a enerxía reduce r_mín á cuarta parte. Para cuadriplicala hai que dobrar a velocidade: «Rapidez das α» 8 e logo 16. Con altura 0,02 a estela pasa a unhas 20 unidades do núcleo con 8 e a unhas 9 con 16 (a unidade é a do debuxo, onde o átomo de ouro mide 177). A redución é algo menor que 1/4 porque na simulación a forza anúlase máis alá de 1,2 raios atómicos.
4. Con enerxía 10, lanzar α cada vez máis preto do núcleo, dobrando a altura cada vez: 0,20, 0,10 e 0,05. Saen uns 19°, 41° e 76°. A cotanxente de θ/2 (5,9, 2,7 e 1,3) redúcese aproximadamente á metade cada vez que se reduce á metade o parámetro de impacto, como predí Rutherford.
5. Comentar que a fonte α é un emisor radioactivo (a axuda di «unha fonte de radio») e que a α é un núcleo de helio. Se a α chegase a tocar o núcleo actuaría a forza nuclear, que a simulación non inclúe.

### 2.º de Bacharelato (Química): repaso puntual

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

Non hai un contido específico de Thomson e Rutherford. A simulación pode abrir o bloque 2 ao tratar «Espectros atómicos. – Relevancia, no contexto do desenvolvemento histórico do modelo do átomo, dos espectros atómicos como fundamento experimental da súa revisión». Abonda con «Ver a lámina» e «Rutherford» para lembrar o modelo nuclear. Despois exponse o que non explica: a estabilidade do átomo e os espectros.

## Concepcións alternativas que axuda a corrixir

A simulación ataca sobre todo a idea de átomo macizo e a de que as partículas só se desvían ao chocar. Cada fila indica a idea previa frecuente e como desmontala coa simulación.

| Idea do alumnado | Idea correcta | Como amosalo |
| --- | --- | --- |
| «O átomo é unha bolitiña maciza, chea de materia» | O átomo é case todo espazo baleiro, cun núcleo moi pequeno | «Rutherford», «Ver a lámina», ouro, «Chuvia»: case 9 de cada 10 α atravesan a lámina sen desviarse máis de 10° («Pasan case rectas») |
| «A partícula α rebota porque choca co núcleo, como unha bola de billar» | A repulsión eléctrica actúa a distancia e curva a traxectoria antes de chegar | «Rutherford», «Ver un átomo», ouro, «Unha a unha»: lanzar con altura 0,05 e ver que a estela se curva lonxe do núcleo. O panel di: «Non tocou o núcleo» |
| «As α desvíanse ao chocar cos electróns» | Os electróns teñen moi pouca masa e case non desvían a α | «Thomson», «Ver un átomo», «Outro elemento» con Z = 118: a α atravesa todos os aneis de electróns e segue case recta (menos de 5°) |
| «Se se cambia de modelo é porque o anterior era unha parvada» | Un modelo substitúese cando un experimento contradí a súa predición | «Thomson», «Ver a lámina»: todo na primeira barra. Premer «Rutherford»: aparecen barras vermellas que Thomson non explica, e o contorno descontinuo garda o que deu Thomson |
| «O núcleo ocupa boa parte do átomo» | O núcleo é diminuto: por iso os rebotes son raros | «Rutherford», «Ver un átomo», ouro: só rebotan as α lanzadas case á altura do núcleo; con altura 0,50 a desviación é duns 5° e con 0,80, duns 2° |
| «Todas as partículas α desvíanse igual, tanto ten o átomo ou a súa velocidade» | A desviación crece coa carga do núcleo e baixa coa enerxía da α | «Rutherford», «Ver un átomo», altura 0,00: Z = 1 (uns 6°) e ouro (rebota). Despois, con ouro e altura 0,05, «Rapidez das α» 4 e 16 |
| «A partícula α é como un electrón» | A α é un núcleo de helio, con dous protóns e dous neutróns e carga positiva | Sinalar unha α en voo: debúxase con dous puntos vermellos (protóns) e dous grises (neutróns). Comparala cos electróns azuis do átomo |

## Simplificacións que convén coñecer

A simulación prioriza o contraste cualitativo entre os dous modelos e para iso esaxera tamaños e frecuencias. Convén coñecer estas licenzas para non reforzar ideas incorrectas sen querer.

1. **O núcleo está moi agrandado.** No debuxo o núcleo mide unhas 15 veces menos que o átomo de ouro; na realidade, unhas 100 000 veces menos. O propio círculo do modelo avisa: «Núcleo debuxado enorme: a escala sería invisible». Convén dicilo sempre que se fale de tamaños.
2. **Os rebotes están esaxerados.** Na lámina de Rutherford con ouro e enerxía 10, unhas 3 ou 4 de cada 100 α desvíanse máis de 90°. Geiger e Marsden contaron unha de cada 8000; con esa proporción non se vería ningún rebote en clase. A gráfica avisa: «Aquí volven máis α que na realidade (alí, 1 de cada 8000) para que se vexan».
3. **A lámina só ten 3 átomos de espesor.** O rótulo fala de «máis de mil átomos de grosor», pero o cálculo usa 3 columnas de átomos, e cada α só sente o átomo máis próximo. Ademais, na lámina de Rutherford a forza só actúa se a α pasa a algo máis dunha unidade do núcleo, e por iso as desviadas non seguen a curva real de Rutherford (1/sin⁴(θ/2)): amorean nunha barra (70°–80° con ouro) e nas vermellas.
4. **Cada modelo usa unha constante de forza distinta.** Rutherford usa unha constante 5 veces maior que Thomson (40 000 fronte a 8000). Thomson ten ademais un tope á forza total, que depende da velocidade da α e asegura desviacións menores de 5°. En Bacharelato convén dicir que a comparación é cualitativa.
5. **O tope de Thomson é artificial.** As desviacións son «sempre menos de 5°» con calquera Z e enerxía (como moito 4,3°, con Z = 118 e enerxía 4) porque a forza está limitada de propósito. No modelo de Thomson real as desviacións por átomo eran aínda menores, dunha fracción de grao.
6. **A pantalla ten un oco.** Xunto á fonte a pantalla verde queda aberta, uns 16° por arriba e por debaixo. Unha α desviada máis duns 164° non deixa chisco nin marca, aínda que si se conta no panel e na gráfica. No experimento real non se medía en todas as direccións á vez: movíase o microscopio co que se contaban os chiscos.
7. **O núcleo é «brando» e non hai forza nuclear.** A forza suavízase preto do centro e anúlase máis alá de 1,2 raios atómicos, e a enerxía mídese en unidades da simulación, non en MeV. Unha α lanzada exactamente ao centro dun átomo con Z baixo e moita enerxía atravésao sen desviarse (con Z = 1 e altura 0,00 exacta, 0°).
8. **O núcleo e as capas non son exactos.** O núcleo debúxase con como máximo 34 nucleóns, mesturados ao chou entre vermellos e grises, así que non se poden contar Z protóns e Z neutróns (o ouro real ten 118 neutróns). Os electróns repártense en capas segundo a orde real de enchedura (2, 8, 18, 32, 18 e 1 no ouro), que é unha idea de Bohr e da mecánica cuántica, non de Rutherford. Desde 4.º de ESO convén sinalar o anacronismo.
9. **Os electróns case nunca chocan.** A masa da α é 7350 veces a do electrón, preto do valor real duns 7300. Pero o seu raio de choque é minúsculo e os choques practicamente non ocorren. No modelo de Rutherford os electróns non exercen forza sobre a α.
10. **A rapidez das α vai sen unidades.** O control vai de 4 a 16 e fixa a rapidez de lanzamento; a enerxía cinética é proporcional ao seu cadrado. Unha α real de 5 MeV vai a uns 15 000 km/s, pero iso non se amosa.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/modelos/) segue o esquema predí, observa e explica. Cada actividade leva unha ligazón á simulación xa preparada, así que funciona na aula de informática, con tabletas ou como tarefa na casa. Descárgase en Word e LibreOffice para adaptala. O alumnado le os ángulos en «Última α» e as porcentaxes no panel da dereita, e fixa a altura do disparo con «Altura do disparo». Se sobra tempo, os cinco retos de «★ Retos» son un bo peche.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 3.º de ESO | Antes de comezar, actividades 1 a 5, Aplica o aprendido, Revisa as túas ideas e Autoavaliación | Unha ou dúas sesións, segundo se fagan as dúas partes da explicación xuntas ou por separado |
| 4.º de ESO | Antes de comezar, actividades 1 a 6, Aplica o aprendido, Revisa as túas ideas e Autoavaliación | Unha sesión de 50–55 minutos |
| 2.º de Bacharelato Física | Actividades 3 e 5 e Para ampliar | 30 minutos |

A táboa de «Antes de comezar» recolle cinco das ideas previas da táboa de concepcións alternativas. Convén non corrixila ao principio: o alumnado volve a ela en «Revisa as túas ideas».

### Solucións

Os ángulos dependen da altura que se use; os de abaixo son con 0,00, 0,05 e 0,80 na actividade 3, con 0,00 na 4 e con 0,05 na 5. Se o alumnado se achega a esas alturas, os resultados serán parecidos.

| Apartado | Solución |
| --- | --- |
| Antes de comezar | Todas falsas. a) O átomo é case todo baleiro (actividades 2 e 3). b) A repulsión eléctrica actúa a distancia e curva a traxectoria antes de chegar (actividade 3). c) O núcleo é diminuto (actividade 3). d) Un modelo cámbiase cando un experimento contradí a súa predición (actividade 2). e) A desviación depende da carga do núcleo e da velocidade (actividades 4 e 5) |
| Actividade 1 | Todas atravesan o átomo, con desviacións de menos de 2° (1,4° como moito); ningunha volve. A carga positiva está repartida nunha esfera grande e o seu efecto é feble en todas partes |
| Actividade 2 | Thomson: 100 % en «Pasan case rectas» (primeira barra) e 0 % en «Volven cara atrás». Rutherford: arredor do 88 % en «Pasan case rectas», arredor do 9 % en «Desvíanse» e entre o 3 % e o 4 % en «Volven cara atrás» (barras vermellas). Thomson non pode explicar ningún rebote; fai falta unha carga positiva moi concentrada (no experimento real rebotaba 1 de cada 8000) |
| Actividade 3 | Con altura 0,00 volve cara atrás (uns 169°); con 0,05 cúrvase moito (uns 76°); con 0,80 pasa case recta (uns 2°). Non toca o núcleo: desvíaa a repulsión eléctrica entre cargas positivas, que actúa a distancia. Case todas pasan rectas porque o átomo é case todo baleiro e o núcleo é diminuto |
| Actividade 4 | Z = 1: desvíase pouco (uns 6°). Z = 14: desvíase moito (uns 122°). Z = 79: rebota (uns 169°). Máis protóns, máis carga positiva e máis repulsión |
| Actividade 5 | Enerxía 4: moita (uns 148°). 10: media (uns 76°). 16: pouca (uns 36°). Con máis enerxía cinética, a α vai máis deprisa, a repulsión ten menos tempo e menos efecto para curvala |
| Actividade 6 | Núcleo: protóns (vermellos) e neutróns (grises), moi xuntos; o silicio ten 14 protóns e, o máis habitual, 14 neutróns, pero o debuxo non deixa contalos. Cortiza: 14 electróns en tres capas de 2, 8 e 4. Bohr (1913): os electróns só poden estar en certas órbitas ou niveis de enerxía; así o átomo é estable e explícanse os espectros |
| Aplica o aprendido | 1) Thomson: esfera positiva con electróns incrustados. Rutherford: núcleo positivo diminuto no centro e electróns arredor. 2) Uns 1000 m (1 km) de raio: como unha bóla no centro dun círculo de 2 km de diámetro. 3) O modelo de Thomson explicaba o que se sabía entón; substituíuse cando un experimento novo o contradixo, que é como avanza a ciencia. 4) Serían atraídas polo núcleo: tamén se desviarían preto del, pero curvándose cara a el |
| Para ampliar | 1) r<sub>mín</sub> redúcese á cuarta parte; para cuadriplicar a enerxía hai que dobrar a velocidade (de 8 a 16 no control). Na simulación a estela pasa claramente máis preto do núcleo con 16 que con 8. 2) r<sub>mín</sub> = 9 · 10⁹ · (2 · 1,6 · 10⁻¹⁹) · (79 · 1,6 · 10⁻¹⁹) / (5 · 10⁶ · 1,6 · 10⁻¹⁹ J) ≈ 4,5 · 10⁻¹⁴ m |
