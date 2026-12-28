# Guía docente: simulación de caída libre e tiro parabólico

## Ficha rápida

A simulación de caída libre e tiro parabólico lanza un obxecto preto do chan, na Terra, na Lúa, en Marte ou en Xúpiter, e deixa unha estela de puntos a intervalos iguais de tempo. Amosa os vectores velocidade e aceleración, dúas cintas métricas coas marcas da altura e da distancia e, sempre á vista, as gráficas de posición–tempo e de velocidade–tempo. Amosa que a caída libre, o tiro vertical, o tiro horizontal e o tiro oblicuo son o mesmo movemento, coa aceleración da gravidade sempre cara abaixo, e que só cambian a altura e a velocidade coas que comezan. Un interruptor quita ou pon o aire para ver por que unha pluma e unha bóla de aceiro caen distinto na aula e á vez na Lúa. En Galicia o seu uso principal é en 4.º de ESO e en 1.º de Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [jrgrijota.github.io/simulacion-caida-libre](https://jrgrijota.github.io/simulacion-caida-libre/?lang=gl) |
| Cursos | 4.º de ESO e 1.º de Bacharelato |
| Materia | Física e Química |
| Duración orientativa | 15–20 minutos de explicación coa simulación proxectada; o modo «Calcula e comproba» dá para outra sesión de problemas |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada. En pantallas estreitas todo se apila nunha columna (escena, controis, panel de estado e gráficas); para explicar é mellor unha pantalla grande |
| Coñecementos previos | Para 4.º de ESO, o movemento rectilíneo uniforme e a idea de aceleración. Para 1.º de Bacharelato, o MRUA, a descomposición dun vector en compoñentes e as razóns trigonométricas |
| Accesibilidade | Catro temas visuais na roda dentada «Axustes» (SimulaCiencia, Escuro, Claro e Alto contraste), pantalla completa e «Ritmo» ×1, ×0,5 e ×0,25 para velo a cámara lenta. «Instante» cos botóns − e + para avanzar paso a paso. Os lanzamentos, a chegada ao chan e o punto máis alto anúncianse con lector de pantalla. Teclas: espazo para lanzar ou pausar e R para reiniciar |

## Como funciona a simulación

A pantalla é unha escena con tres zonas. Á esquerda, o mundo de debuxo (un edificio, o chan e dúas cintas métricas) cos controis do lanzamento debaixo. Á dereita, arriba, o panel de estado, que di que está pasando e dá os datos do instante; debaixo, as dúas gráficas, sempre visibles. Na cabeceira están o título, o carril de modo e os botóns «?» (Que teñen en común?), «Ecuacións», «Retos» e a roda dentada «Axustes». Debaixo da cabeceira, unha fila de contexto reúne «Lugar», «Obxecto», o interruptor «Con aire», o valor de g e os botóns «Lanzar» e «Reiniciar». A escala do debuxo axústase soa para que caiba toda a traxectoria.

A simulación distingue a velocidade da rapidez. A velocidade v (e vₓ, vᵧ no modo Parabólico) leva signo: cara arriba é positiva e, ao caer, vᵧ e a saen negativas. A rapidez |v| é o seu valor sen signo. O control do modo Vertical chámase «Velocidade inicial» e o do modo Parabólico, «Rapidez inicial», porque alí a dirección dáa o ángulo.

| Modo | Controis e valores iniciais | Que se ve |
| --- | --- | --- |
| Vertical | «Altura inicial h₀» de 0 a 100 m (inicial 45 m). «Velocidade inicial v₀» de 30 m/s cara abaixo a 30 m/s cara arriba, de 0,5 en 0,5 m/s; no centro, 0 m/s («soltar»; inicial). Exemplos: «Caída libre» (45 m, 0 m/s), «Lanzar cara arriba» (0 m, 20 m/s) e «Lanzar cara abaixo» (30 m, 10 m/s). Interruptor «Comparar con outro obxecto», co selector «Segundo obxecto» (inicial, a pluma) | Caída libre e tiro vertical. A estela queda nunha soa vertical. O panel dá t, y, v e a. Con «Comparar», o segundo obxecto cae á dereita, desde a mesma altura, e o panel di canto tarda en chegar cada un |
| Parabólico | «Altura inicial h₀» de 0 a 50 m (inicial 20 m), «Rapidez inicial v₀» de 0 a 30 m/s (inicial 15 m/s) e «Ángulo α» de −30° (cara abaixo) a 90° (vertical) (inicial 30°). Exemplos: «Tiro horizontal» (20 m, 10 m/s, 0°), «Desde o chan» (0 m, 20 m/s, 45°) e «Desde unha azotea» (20 m, 15 m/s, 30°). Interruptor «Soltar outra bóla á vez» | Tiro horizontal e oblicuo. Ademais da cinta vertical hai unha cinta horizontal no chan. O panel dá t, x, y, vₓ, vᵧ e a rapidez (módulo de v). Con «Soltar outra bóla á vez» (só se a altura é maior ca 0), unha bóla cae desde o punto de lanzamento no mesmo instante, e unhas liñas de puntos unen as dúas á mesma altura |
| Calcula e comproba | Catro problemas con datos ao chou: «Ata o balcón» e «Canto tarda?» (4.º de ESO) e «Á diana» e «Dous ángulos» (Bacharelato). Sempre na Terra e sen aire. Escríbese a resposta, prémese «Comprobar» e a simulación lanza con ese valor. «Outro problema» dá datos novos | A escena mostra o enunciado no panel de estado. Ata que se comproba a resposta, as gráficas din «Aparecerá ao comprobar a túa resposta.» |

Fila de contexto:

- **«Lugar».** «Terra» (g = 9,8 m/s²), «Lúa» (1,6 m/s²), «Marte» (3,7 m/s²) ou «Xúpiter» (24,8 m/s²).
- **«Obxecto».** Pelota de tenis (inicial, 58 g), bóla de aceiro (1 kg), balón de baloncesto (620 g), pelota de pingpong (2,7 g), bóla de papel (5 g) ou pluma (0,1 g). Sen aire, o obxecto non cambia nada; con aire, cada un frease de forma distinta.
- **«Con aire».** Só na Terra; nos outros lugares o interruptor aparece apagado e non se pode activar, porque o aire só se ten en conta na Terra. Co interruptor activado, o panel avisa de que o movemento xa non é caída libre ou de que a traxectoria xa non é unha parábola, e no modo Parabólico debúxase en gris descontinuo a traxectoria do mesmo lanzamento sen aire.

Roda dentada «Axustes»:

- **«Ritmo».** ×1 (inicial), ×0,5 e ×0,25: o mesmo lanzamento a cámara lenta.
- **«Estela: un punto cada».** 0,1 s, 0,2 s (inicial) ou 0,5 s.
- **«Vista».** «Vectores velocidade e aceleración» (activado): a velocidade, tanxente á traxectoria, e a aceleración, sempre cara abaixo; as dúas frechas están a escalas distintas. «Compoñentes vₓ e vᵧ» (só en Parabólico, activado). «Conservar as traxectorias anteriores» (só en Parabólico): deixa ata cinco traxectorias en gris co seu ángulo e a súa rapidez inicial, para comparar alcances. «Pausar no punto máis alto»: a animación detense arriba para comentar os vectores. «Ocultar os resultados (para predicir)»: ao chegar ao chan, o cronómetro, as posicións, as velocidades e o selo substitúense por «?» ata que se quita a marca; as gráficas só amosan o que xa se percorreu. «Pantalla completa».
- **«Tema visual».** SimulaCiencia, Escuro (inicial), Claro e Alto contraste.

Elementos que sosteñen a explicación:

- **O mundo de debuxo.** Unha cinta métrica vertical mide a altura e, no modo Parabólico, outra horizontal mide a distancia. Cada punto da estela deixa nelas unha marca e vese «y = …» e «x = …» do obxecto. As marcas da cinta horizontal están igual de separadas (MRU) e as da vertical, cada vez máis separadas ao caer (MRUA). No punto máis alto aparece un anel con «altura máxima … · v = 0» (no tiro oblicuo, «vᵧ = 0»). Un cronómetro conta o tempo. Unha franxa arriba di o lugar, g, se hai aire, a estela e que os obxectos se debuxan máis grandes ca á escala.
- **O panel de estado.** Unha etiqueta di que pasa («LISTO», «SOBE», «CAE», «BAIXA», «PUNTO MÁIS ALTO», «CAEN», «AO CHAN!», «Á VEZ!») xunto ao tipo de movemento («caída libre», «tiro vertical cara arriba», «tiro horizontal», «tiro oblicuo»…) e, debaixo, unha explicación dunha ou dúas frases. Ao chegar ao chan, un selo en forma de cartel marca «AO CHAN!» (co tempo de voo e, en Parabólico, o alcance) ou «Á VEZ!» cando dous obxectos chegan xuntos.
- **As gráficas.** «Altura fronte ao tempo» e «Velocidade fronte ao tempo» no modo Vertical; «Posición fronte ao tempo» (x e y) e «Velocidade fronte ao tempo» (vₓ e vᵧ) no modo Parabólico; con «Comparar», unha curva por obxecto. O botón ⤢ de cada gráfica amplíaa sobre a escena, cunha cuadrícula máis fina e a lectura do valor en cada instante; volve con ✕ ou coa tecla Esc. A liña vertical marca o instante actual e pódese arrastrar sobre calquera gráfica.
- **«Instante».** Está sobre as gráficas: o tempo actual cos botóns − e +, que retroceden ou avanzan un punto da estela.
- **«Ecuacións».** Abre un panel coas ecuacións do lanzamento e os valores substituídos, por exemplo, en «Desde unha azotea»: x = 12,99·t; y = 20 + 7,5·t − 4,9·t²; vᵧ = 7,5 − 9,8·t, e a ecuación da traxectoria y = 20 + 0,58·x − 0,029·x².
- **«Que teñen en común?» («?»).** Resume o movemento (MRU en horizontal e MRUA en vertical) e cinco ideas: sen aire todos os obxectos caen igual, a aceleración é sempre g cara abaixo, no punto máis alto só se anula a velocidade vertical, os dous movementos son independentes e o aire rompe a parábola.
- **«Retos».** Un panel con cinco retos que se gardan só nese navegador: soltar a pluma e a bóla de aceiro á vez na Lúa como no Apolo 15, atopar o ángulo de maior alcance, lograr o mesmo alcance con dous ángulos distintos, lanzar en horizontal e soltar outra bóla á vez, e acertar os catro problemas de «Calcula e comproba». O botón «↺ Borrar o conseguido» baléirao.

Sen aire, a simulación usa as ecuacións exactas, así que os seus números coinciden cos dun problema resolto no caderno con g = 9,8 m/s².

## Uso en cada curso

En 4.º de ESO a simulación traballa a caída libre e o tiro vertical como MRUA, a predición de movementos a partir das súas ecuacións e gráficas e a idea de que todos os corpos caen igual en ausencia de aire. En 1.º de Bacharelato traballa a composición de movementos: o tiro horizontal e o tiro oblicuo como suma dun MRU e un MRUA independentes. En 2.º de ESO pódese usar de forma cualitativa (actividades 1 e 2 da ficha) para o contido «Análise de movementos sinxelos a partir dos conceptos da cinemática». Os contidos e os criterios de avaliación citados son os do currículo de Galicia (Decreto 156/2022, DOG do 26 de setembro de 2022, para ESO; Decreto 157/2022, da mesma data, para Bacharelato), que organiza cada curso en bloques.

### 4.º de ESO: caída libre e tiro vertical

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Contidos.** Bloque 4: «Predición e comprobación, utilizando a experimentación e o razoamento lóxico-matemático, utilizando ecuacións e gráficas da variación das principais magnitudes que describen o movemento dun corpo, relacionándoo con situacións cotiás e coa mellora da calidade de vida» e «Lei da gravitación universal: atracción entre os corpos que compoñen o universo. Concepto de peso».

**Criterios de avaliación.** CA4.1 (comprender fenómenos cotiáns relacionados co movemento e explicalos con rigor a partir das leis científicas), CA4.2 (resolver problemas sobre o movemento expresando os resultados con corrección e precisión), CA4.3 (identificar e describir fenómenos de movemento a partir de situacións observadas ou de información gráfica ou numérica) e CA4.4 (validar hipóteses sobre o movemento con procedementos experimentais ou dedutivos).

**Obxectivos.** Recoñecer a caída libre e o tiro vertical como movementos rectilíneos uniformemente acelerados con a = g cara abaixo. Explicar que, sen aire, todos os corpos caen coa mesma aceleración, sexa cal sexa a súa masa. Calcular o tempo de caída, a altura máxima e a rapidez ao chegar ao chan. Interpretar as gráficas posición-tempo e velocidade-tempo dun lanzamento vertical.

**Secuencia de explicación (15–20 min).**

1. Modo «Vertical», exemplo «Caída libre» (45 m, 0 m/s), estela cada 0,2 s. Preguntar antes: cae sempre coa mesma rapidez? Premer «Lanzar». Os puntos da estela e as marcas da cinta están cada vez máis separados: en cada 0,2 s percorre máis distancia ca no anterior. O panel di «CAE» e, ao chegar, «AO CHAN!»: 3,03 s, cunha rapidez de 29,7 m/s (v = −29,7 m/s: o signo menos indica que baixa).
2. Escoller a bóla de aceiro como «Obxecto», marcar «Comparar con outro obxecto» (o segundo é a pluma) e «Con aire». A bóla chega en 3,05 s; a pluma, en 56,31 s. Preguntar: por que? Quitar o aire: «Á VEZ!», xuntas en 3,03 s. O que as separaba era o aire, non a masa. Cambiar o lugar a «Lúa», que non ten aire: caen xuntas en 7,50 s, como a pluma e o martelo do Apolo 15. É o primeiro reto do panel «Retos».
3. Volver á «Terra» sen aire e abrir «Ecuacións». Comprobar no encerado que 45 = 4,9 · t² dá t = 3,03 s e que v = −9,8 · 3,03 = −29,7 m/s.
4. Exemplo «Lanzar cara arriba» (0 m, 20 m/s), con «Pausar no punto máis alto» na roda dentada «Axustes». Antes de lanzar, preguntar canto valen a velocidade e a aceleración arriba de todo. Na pausa, a etiqueta di «PUNTO MÁIS ALTO», un anel marca «altura máxima 20,4 m · v = 0», a frecha da velocidade desapareceu (v = 0) e a da aceleración segue igual, cara abaixo. Pasaron 2,04 s.
5. Premer «Seguir». A baixada é simétrica da subida: tarda outros 2,04 s e chega ao chan, aos 4,08 s, cunha rapidez de 20,0 m/s, a mesma coa que saíu. Mentres sobe, a velocidade apunta cara arriba e a aceleración cara abaixo: por iso frea.
6. Mirar as gráficas, sempre á vista. «Altura fronte ao tempo» é unha parábola co máximo aos 2,04 s; «Velocidade fronte ao tempo» é unha recta de pendente −9,8 m/s² que pasa de +20 a −20 m/s e corta o eixe no mesmo instante. Con ⤢ amplíase unha delas, e arrastrando a liña do instante lese o valor de v en calquera momento. A pendente é a mesma subindo e baixando: a aceleración non cambia.
7. Modo «Calcula e comproba», «Ata o balcón» e «Canto tarda?». O alumnado calcula no caderno, escribe o resultado e preme «Comprobar». Vale a resposta cun erro de ata o 3 % ou arredondada a dúas cifras significativas.

### 1.º de Bacharelato: composición de movementos

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Contidos.** Bloque 5: «Variables cinemáticas en función do tempo nos distintos movementos que pode ter un obxecto, con ou sen aceleración: resolución de situacións reais relacionadas coa física e coa contorna cotiá» e «Expresión da traxectoria dun movemento composto en función das magnitudes que o describen».

**Criterios de avaliación.** CA5.1 (aplicar os conceptos da cinemática clásica na análise de movementos cotiáns), CA5.2 (resolver problemas sobre movementos a partir de situacións cotiás, expresando adecuadamente os resultados) e CA5.3 (utilizar de maneira rigorosa as unidades das magnitudes cinemáticas).

**Obxectivos.** Descompoñer a velocidade inicial nas súas compoñentes. Describir o tiro horizontal e o oblicuo como a composición dun MRU en horizontal e un MRUA en vertical, independentes entre si. Escribir as ecuacións x(t) e y(t) e obter delas o tempo de voo, a altura máxima e o alcance. Xustificar por que dous ángulos complementarios dan o mesmo alcance desde o chan e por que o aire reduce o alcance e o ángulo óptimo.

**Secuencia de explicación (15–20 min).**

1. Modo «Parabólico», exemplo «Tiro horizontal» (20 m, 10 m/s, 0°). Mirar as dúas cintas métricas: as marcas da cinta do chan quedan igual de separadas (MRU, 10 m/s, é dicir, 2 m cada 0,2 s) e as da cinta vertical, cada vez máis separadas (MRUA), igual que nunha caída libre.
2. Marcar «Soltar outra bóla á vez». Preguntar antes cal chegará primeiro. Chegan xuntas, en 2,02 s («Á VEZ!»), porque o tempo de caída só depende da altura; as liñas de puntos unen as dúas bólas á mesma altura en cada instante. A bóla lanzada cae a 20,2 m do pé do edificio.
3. Cos vectores e as compoñentes: vₓ non cambia en todo o voo; vᵧ medra cara abaixo 9,8 m/s cada segundo. Ao chegar, vₓ = 10,0 m/s e vᵧ = −19,8 m/s (cara abaixo), e a rapidez é |v| = √(10² + 19,8²) = 22,2 m/s.
4. Exemplo «Desde o chan» (0 m, 20 m/s, 45°), con «Pausar no punto máis alto». Na cima a velocidade non é cero: queda vₓ = 14,1 m/s, horizontal. Só no tiro vertical se para do todo. Altura máxima 10,2 m, alcance 40,8 m, tempo de voo 2,89 s.
5. Marcar «Conservar as traxectorias anteriores» e lanzar a 30°, 45° e 60° con 20 m/s. 30° e 60° caen no mesmo punto, 35,3 m: son ángulos complementarios e sen(2α) é igual para os dous. 45° chega máis lonxe. Comprobalo con x = v₀² · sen(2α) / g. É o reto «Ángulos xemelgos» do panel «Retos».
6. Marcar «Con aire» coa pelota de tenis. O alcance a 45° baixa de 40,8 m a 25,7 m, a traxectoria vólvese asimétrica (baixa máis empinada do que subiu) e a liña descontinua lembra a parábola sen aire. Con aire, o ángulo que chega máis lonxe baixa a uns 40°.
7. Exemplo «Desde unha azotea» (20 m, 15 m/s, 30°) con «Ocultar os resultados (para predicir)». Expor o problema: tempo de voo, altura máxima e alcance. Resolvelo, quitar a marca e comprobar: 2,93 s, 22,9 m e 38,0 m. Para rematar, os problemas «Á diana» e «Dous ángulos» de «Calcula e comproba».

## Concepcións alternativas que axuda a corrixir

A simulación ataca sobre todo a idea de que os corpos pesados caen antes e a confusión entre velocidade e aceleración no punto máis alto. Cada fila indica a idea previa frecuente e como desmontala coa simulación.

| Idea do alumnado | Idea correcta | Como amosalo |
| --- | --- | --- |
| «Os obxectos pesados caen máis rápido» | Sen aire, todos caen coa mesma aceleración g; o que os separa é o rozamento co aire | Comparar pluma e bóla de aceiro desde 45 m: con aire, 56 s fronte a 3 s; sen aire, xuntas en 3,03 s («Á VEZ!»). Na Lúa, xuntas en 7,50 s |
| «No punto máis alto a aceleración é cero, porque o obxecto está parado» | A aceleración é g cara abaixo en todo o voo, tamén arriba; o que se anula é a velocidade vertical | «Pausar no punto máis alto» cos vectores: a frecha da aceleración non cambia, e na gráfica «Velocidade fronte ao tempo» a recta ten a mesma pendente antes e despois |
| «Mentres sobe, a forza do lanzamento empúrrao cara arriba» | Ao soltalo, a única forza (sen aire) é o peso; sobe porque leva velocidade, e frea porque a aceleración vai en contra | Vectores en «Lanzar cara arriba»: velocidade cara arriba cada vez máis curta e aceleración sempre cara abaixo |
| «No tiro parabólico, no punto máis alto a velocidade é cero» | Só se anula vᵧ; vₓ segue igual | «Desde o chan» con pausa na cima: queda a frecha horizontal e o panel marca vₓ = 14,1 m/s e «A velocidade non é cero» |
| «Unha bala disparada en horizontal tarda máis en caer ca unha que se solta» | Os dous movementos son independentes: o tempo de caída só depende da altura | «Soltar outra bóla á vez»: as dúas chegan xuntas, e as liñas de puntos unen as dúas á mesma altura en cada instante |
| «O obxecto vai recto e logo cae de golpe» | A traxectoria é unha parábola desde o primeiro instante, porque g actúa desde o principio | Estela cada 0,1 s no tiro horizontal e marcas das cintas: a cinta vertical comeza a marcar caída desde o lanzamento |
| «Con 45° chégase sempre máis lonxe» | Só desde o chan e sen aire; con altura inicial ou con aire, o ángulo óptimo é menor | «Conservar as traxectorias anteriores»: con aire, 40° chega algo máis lonxe ca 45°; desde a azotea, 30° supera a 45° |
| «A velocidade e a rapidez son o mesmo» | A velocidade ten dirección e signo; a rapidez é o seu valor sen signo | Nunha caída, v sae negativa (−29,7 m/s) e o panel di «cunha rapidez de 29,7 m/s»; en Parabólico, o panel dá a rapidez como o módulo de v |

## Simplificacións que convén coñecer

A simulación prioriza que os números coincidan cos dun problema de clase e que se vexa con claridade a composición de movementos. Convén coñecer estas licenzas para non reforzar ideas incorrectas sen querer.

1. **g constante e Terra plana.** Tómase g = 9,8 m/s² en toda a traxectoria e o chan é plano. Para alturas duns centos de metros a diferenza coa realidade é inapreciable.
2. **O obxecto é un punto e debúxase grande.** Non xira nin rebota: detense ao tocar o chan. Non hai efecto Magnus (o que curva unha pelota con efecto). Os obxectos debúxanse máis grandes ca á escala, como avisa a franxa da escena, para que se vexan.
3. **Un modelo de aire sinxelo.** Con aire, o rozamento é proporcional ao cadrado da velocidade e cada obxecto queda definido pola súa velocidade límite: aceiro 105 m/s, balón 20 m/s, tenis 22 m/s, pingpong 9 m/s, papel 5 m/s e pluma 0,8 m/s. Son valores orientativos; unha pluma real ademais plana e balancéase, e o panel avísao. Con aire, a simulación calcula o movemento paso a paso e as ecuacións do panel «Ecuacións» son as do mesmo lanzamento sen aire.
4. **Só hai aire na Terra.** A Lúa non ten atmosfera, pero Marte si ten unha moi tenue, que a simulación non ten en conta. Xúpiter non ten superficie sólida: a escena imaxina unha plataforma e quita o aire para comparar só o valor de g.
5. **Frechas a escalas distintas.** A velocidade e a aceleración non se miden nas mesmas unidades, así que a súa lonxitude relativa non significa nada. O importante é a dirección e como cambia cada unha.
6. **As marcas das cintas son unha construción.** Separan os dous movementos que forman o tiro, pero non existen na realidade.
7. **Tolerancia en «Calcula e comproba».** En «Ata o balcón» e «Canto tarda?» dáse por boa a resposta cun erro de ata o 3 %. En «Á diana» e «Dous ángulos», caer a menos de 0,5 m do centro da diana (que mide 1 m de diámetro). En todos vale tamén a resposta arredondada a dúas cifras significativas.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/caida-libre/) segue o esquema predí, observa e explica. Cada actividade leva unha ligazón á simulación xa preparada, así que funciona na aula de informática, con tabletas ou como tarefa na casa. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º de ESO | Antes de comezar, actividades 1 e 2 (sen os cálculos), Revisa as túas ideas | Media sesión |
| 4.º de ESO | Actividades 1 a 4, Aplica o aprendido (1 a 3) e os retos «Ata o balcón» e «Canto tarda?» | Unha sesión de 50–55 minutos, ou dúas se se fan na clase os problemas |
| 1.º de Bacharelato | Actividade 1 como repaso, actividades 5 a 7, Aplica o aprendido (4 e 5) e Para ampliar | Unha ou dúas sesións |

A táboa de «Antes de comezar» recolle cinco ideas previas sobre a caída dos corpos. Convén non corrixila ao principio: o alumnado volve a ela en «Revisa as túas ideas». Con aire, a pluma tarda case un minuto en caer desde 45 m: cando xa se viu que a bóla chega moito antes, pódese facer clic na gráfica, ao final do eixe do tempo, para saltar ao final, ou premer «Reiniciar».

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: sen aire caen xuntas (actividade 1). b) Falsa: a aceleración é g cara abaixo tamén no punto máis alto (actividade 3). c) Verdadeira: sobe e baixa coa mesma rapidez ao mesmo nivel (actividade 3). d) Falsa: chegan á vez (actividade 5). e) Falsa: na cima só se anula a velocidade vertical (actividade 6) |
| Actividade 1 | Con aire: a bóla de aceiro tarda 3,05 s e a pluma 56,31 s (case un minuto). Sen aire: as dúas, 3,03 s. Na Lúa: 7,50 s as dúas. O que fai caer distinta a pluma é o aire, non a súa masa: sen aire, todos os obxectos caen coa mesma aceleración |
| Actividade 2 | Os puntos da estela están cada vez máis separados: en cada intervalo percorre máis distancia, así que a rapidez aumenta. Velocidades: 0, −9,8, −19,6 e −29,4 m/s aos 0, 1, 2 e 3 s (o signo menos indica que baixa). t = 3,03 s e rapidez 29,7 m/s. 45 = ½ · 9,8 · t², t = √(90 / 9,8) = 3,03 s; rapidez = 9,8 · 3,03 = 29,7 m/s. A rapidez aumenta 9,8 m/s cada segundo: iso é g |
| Actividade 3 | Altura máxima 20,4 m en 2,04 s; volve ao chan en 4,08 s cunha rapidez de 20,0 m/s. No punto máis alto v = 0 e a aceleración segue sendo 9,8 m/s² cara abaixo. Mentres sobe, a velocidade vai cara arriba e a aceleración cara abaixo, por iso frea. h = v₀² / (2g) = 400 / 19,6 = 20,4 m; t = v₀ / g = 2,04 s |
| Actividade 4 | «Altura fronte ao tempo» é unha parábola (curva) co máximo aos 2,04 s. «Velocidade fronte ao tempo» é unha recta que baixa: pasa de +20 a −20 m/s e corta o eixe aos 2,04 s. A pendente é −9,8 m/s², a aceleración, e é a mesma ao subir e ao baixar |
| Actividade 5 | Chegan á vez, en 2,02 s. As marcas da cinta horizontal están igual de separadas (MRU) e as da cinta vertical, cada vez máis separadas (MRUA). A bóla lanzada cae a 20,2 m. O movemento horizontal non afecta ao vertical: o tempo de caída só depende da altura |
| Actividade 6 | Na cima, vᵧ = 0 e vₓ = 14,1 m/s: a velocidade non é cero, é horizontal. vₓ é igual en todo o voo. A aceleración segue sendo g cara abaixo. Altura máxima 10,2 m, tempo de voo 2,89 s e alcance 40,8 m |
| Actividade 7 | Sen aire: 15°, 30° e 45° dan 20,4 m, 35,3 m e 40,8 m; 60° e 75°, 35,3 m e 20,4 m. Os ángulos complementarios dan o mesmo alcance porque sen(2α) = sen(180° − 2α). O máximo, a 45°. Con aire e a pelota de tenis: 35°, 25,4 m; 40°, 25,9 m; 45°, 25,7 m. Os alcances baixan moito e o mellor ángulo é menor, uns 40° |
| Aplica o aprendido | 1) t = √(2 · 80 / 9,8) = 4,04 s; rapidez 9,8 · 4,04 = 39,6 m/s (v = −39,6 m/s). 2) h = 15² / 19,6 = 11,5 m; t de subida = 15 / 9,8 = 1,53 s; voo 3,06 s. 3) Na Lúa, t = √(2 · 45 / 1,6) = 7,5 s, fronte a 3,03 s na Terra: g é unhas seis veces menor. 4) t = √(2 · 1,25 / 9,8) = 0,505 s; v₀ = 6 / 0,505 = 11,9 m/s. 5) vₓ = 25 · 0,80 = 20 m/s; vᵧ = 25 · 0,60 = 15 m/s; h = 15² / 19,6 = 11,5 m; t = 2 · 15 / 9,8 = 3,06 s; x = 20 · 3,06 = 61,2 m (a simulación, co ángulo exacto de 37°, dá 61,3 m) |
| Para ampliar | 1) x = 15 · cos 30° · t = 13,0 · t; y = 20 + 7,5 · t − 4,9 · t². 2) y = 0 → 4,9 t² − 7,5 t − 20 = 0, t = 2,93 s; x = 38,0 m; altura máxima 20 + 7,5² / 19,6 = 22,9 m. 3) Ao chegar, vₓ = 13,0 m/s e vᵧ = 7,5 − 9,8 · 2,93 = −21,2 m/s; rapidez 24,8 m/s, a mesma que dá a conservación da enerxía: √(15² + 2 · 9,8 · 20) = 24,8 m/s. 4) Desde 20 m, a 45° o alcance é 35,8 m, menos ca a 30°: con altura inicial o ángulo óptimo é menor de 45° |
