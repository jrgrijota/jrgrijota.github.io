# Guía docente: simulación do plano inclinado

## Ficha rápida

A simulación do plano inclinado pon a trigonometría no centro: unha rampla de laboratorio de 1 m cun bloque, e o peso partido nas súas dúas compoñentes, Px = P · sen α ao longo da rampla e Py = P · cos α contra ela. Ao arrastrar o extremo alto da rampla, as forzas (a escala) e a gráfica das compoñentes fronte ao ángulo cambian en directo, e dous triángulos semellantes, o da rampla e o do peso, explican por que vai un seno e non un coseno. Ten tres modos: **Descompoñer o peso**, **Cando esvara?** (o ángulo límite, tan α = μe, tamén cunha superficie misteriosa) e **Subir e baixar** (lanzar o bloque ou tirar del cun dinamómetro, coa gráfica velocidade-tempo). O seu uso principal é 1.º de Bacharelato, con aplicación en 4.º de ESO.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/plano-inclinado](https://simulaciencia.es/gl/simulacions/plano-inclinado/) |
| Cursos | 1.º de Bacharelato (uso principal) e 4.º de ESO |
| Materia | Física e Química |
| Duración orientativa | 15–20 minutos por modo coa simulación proxectada; a ficha de actividades dá para unha sesión |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Peso, normal e rozamento; seno, coseno e tanxente; segunda lei de Newton |
| Accesibilidade | Catro temas visuais na engrenaxe (SimulaCiencia, Escuro, Claro e Alto contraste) e pantalla completa. Pausa, avance paso a paso e ritmo para velo a cámara lenta. Teclas: ← → o ángulo e ↑ ↓ a masa |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

Unha rampla de 1 m cun bloque. O **extremo alto** (círculo cian) arrástrase para inclinala; queda pegada a 30°, 45° e 60°, e o ángulo tamén se pode escribir. As forzas debúxanse a escala (a escala está xunto ao título): peso P (salmón), normal N (lila) e rozamento Fr (laranxa). As **compoñentes do peso** van descontinuas: non son forzas novas, senón o mesmo peso partido en dous. P, N e as compoñentes saen do centro do bloque, para que se vexa que N e Py son iguais e opostas; o rozamento, na cara de contacto.

- **Superficie**: sen rozamento (lisa), madeira (μe = 0,40, μd = 0,30), goma (μe = 0,80, μd = 0,60) ou misteriosa (cambia cada vez que se abre a páxina).
- **Masa do bloque** de 0,5 a 10 kg.
- **Eixes**: ningún, inclinados ou horizontais.
- **Dous triángulos semellantes**: o da rampla (altura h, base b, longo L) e o do peso (Px, Py, P), cos lados correspondentes da mesma cor. **«Ver por que é α»** xira o ángulo da rampla 90° para ver que o ángulo entre P e Py tamén é α.

### Os tres modos

| Modo | Que se fai |
| --- | --- |
| Descompoñer o peso | Inclinar e ver Px, Py, N e o rozamento, coa gráfica das compoñentes fronte ao ángulo. Casos límite: a 0°, Px = 0 e N = P; a 90°, Px = P, N = 0 e o bloque cae libre |
| Cando esvara? | Inclinar amodo. Mentres o bloque está quieto, o rozamento estático vale o que faga falta, ata μe · N (o panel dá o valor real e o máximo entre parénteses). Ao pasar do ángulo límite, tan α = μe, o bloque treme e baixa ao premer «▶ Soltar o bloque»; o rozamento cae a μd · N e sae «de golpe». A masa non conta |
| Subir e baixar | Lanzar o bloque rampla arriba cunha velocidade inicial (0 a 6 m/s) ou tirar del cun dinamómetro paralelo á rampla (0 a 60 N). Gráfica v-t coa aceleración de subida e a de baixada; o eixe x é positivo rampla arriba |

### Retos

1. Comproba os dous casos límite: a que ángulo Px vale 0 e a cal vale todo o peso.
2. Atopa o ángulo ao que a normal vale a metade do peso.
3. Mira por que o ángulo do triángulo do peso tamén é α.
4. Mide o ángulo límite da madeira inclinando a rampla amodo.
5. Mide o μe da superficie misteriosa.
6. Lanza o bloque de goma rampla arriba a 30°: volve baixar?
7. Sobe o bloque de madeira a velocidade constante co dinamómetro.
8. Lanza o bloque para que se pare xusto ao final da rampla, a menos de 3 cm.

### Repartir a simulación xa preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=` | `descomponer`, `desliza` ou `subir` |
| `a=` | Ángulo en graos |
| `sup=` | `lisa`, `madera`, `goma` ou `misteriosa` |
| `m=` | Masa en kg (0,5 a 10) |
| `v=`, `f=` | Velocidade inicial en m/s e forza do dinamómetro en N |
| `ejes=` | `ninguno`, `inclinados` ou `horizontales` |
| `descomponer=1` | Debuxa as compoñentes do peso |
| `ritmo=0.5`, `pausa=1`, `retos=1` | Cámara lenta, comezar en pausa, abrir os retos |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 4.º de ESO: forzas e a súa descomposición

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Saberes básicos.** Bloque D: «Carácter vectorial das forzas: uso da álxebra vectorial básica para a realización gráfica e numérica de operacións con forzas […]» e «Principais forzas do contorno cotián: recoñecemento do peso, a normal, o rozamento, a tensión ou o empuxe».

Só **Descompoñer o peso** e os casos límite, sen rozamento e logo con madeira. Por que un camión sobe amodo unha costa e por que é máis doado empurrar unha carga por unha rampla ca levantala. Uns 25 minutos.

### 1.º de Bacharelato: dinámica no plano inclinado

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Saberes básicos.** Bloque E, «Estática e dinámica»: leis de Newton, forzas de rozamento e a súa aplicación a planos inclinados.

**Proposta (50 min).**

1. **Pregunta inicial (5 min).** «Na compoñente ao longo da rampla, vai seno ou coseno?».
2. **Descompoñer o peso (15 min).** Os dous triángulos semellantes e «Ver por que é α». Casos límite.
3. **Cando esvara? (15 min).** Ángulo límite da madeira (21,8°); un bloque de 5 kg e outro de 1 kg esvaran á vez; μe da superficie misteriosa por parellas.
4. **Subir e baixar (15 min).** Aceleración de subida e de baixada con rozamento; volve baixar? Forza para subir a velocidade constante.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Ao inclinar a rampla, o peso diminúe» | O peso non cambia; cambia como se reparte | A frecha P non cambia ao inclinar |
| «As compoñentes son forzas que se suman ao peso» | Son o mesmo peso partido en dous | As frechas descontinuas e a axuda |
| «Px sempre vai con coseno» | Depende de que ángulo se mida; con α o da rampla, Px = P · sen α | Casos límite e «Ver por que é α» |
| «A normal sempre vale m · g» | Na rampla, N = P · cos α | A 60°, N é a metade do peso |
| «A normal é a reacción do peso» | As dúas actúan sobre o bloque; a reacción do peso é a forza coa que o bloque atrae a Terra | A axuda |
| «O rozamento estático sempre vale μe · N» | Vale o que faga falta, ata ese máximo | O panel co valor real e o máximo entre parénteses |
| «Un bloque máis pesado esvara antes» | Esvara ao mesmo ángulo: tan α = μe, a masa vaise | Cambiar a masa en «Cando esvara?» |
| «Se lanzo o bloque cara arriba, sempre volve baixar» | Só se tan α > μe | Reto 6 coa goma a 30° |

## Simplificacións que convén coñecer

1. **Bloque que non xira.** Para o seu movemento dá igual onde se debuxen as forzas.
2. **Coeficientes orientativos.** Dependen do acabado das superficies. g = 9,8 m/s².
3. **Rozamento de Coulomb.** O dinámico é constante e non depende da velocidade. Ao pasar o ángulo límite, o bloque só baixa ao premer «Soltar o bloque», para poder ler os valores.
4. **Rampla de 1 m.** Os lanzamentos limítanse á lonxitude da rampla.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/plano-inclinado/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º de ESO | Actividades 1 e 2 e Aplica o aprendido (1) | Media sesión |
| 1.º de Bacharelato | Actividades 1 a 5, retos e Aplica o aprendido | Unha sesión de 50 minutos |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: o peso non cambia (actividade 1). b) Falsa: N = P · cos α (actividade 2). c) Falsa: esvaran á vez (actividade 3). d) Falsa: vale o que faga falta, ata μe · N (actividade 3). e) Falsa: só se tan α > μe (actividade 4) |
| Actividade 1 | Con 2 kg, P = 19,6 N sempre. A 0°: Px = 0, Py = 19,6 N. A 30°: Px = 9,8 N, Py = 17,0 N. A 60°: Px = 17,0 N, Py = 9,8 N. A 90°: Px = 19,6 N, Py = 0. Px medra coma o seno e Py baixa coma o coseno. sen α = h / L = Px / P |
| Actividade 2 | A 60° a normal vale a metade do peso: N = P · cos 60° = 0,5 · P. N e Py son iguais e opostas, por iso o bloque non se afunde nin se separa da rampla |
| Actividade 3 | Madeira: arrinca a 21,8°, tan 21,8° = 0,40 = μe. Con 1 kg e con 5 kg, ao mesmo ángulo: Px e o rozamento máximo medran igual coa masa. Antes de esvarar o rozamento vale Px, non μe · N. A superficie misteriosa: μe = tan do ángulo medido |
| Actividade 4 | Goma a 30°: sobe, párase e queda alí, porque tan 30° = 0,58 < 0,80 (con 2 kg, Px = 9,8 N fronte a un rozamento máximo de 13,6 N). Madeira a 30° con 2,5 m/s: sobe con a = −9,8 · (0,5 + 0,30 · 0,866) = −7,4 m/s², percorre 0,42 m e volve baixar con a = 9,8 · (0,5 − 0,30 · 0,866) = 2,4 m/s², porque tan 30° > 0,40 |
| Actividade 5 | Madeira, 30°, 2 kg: F = P · sen α + μd · P · cos α = 9,8 + 5,1 = 14,9 N. Con esa forza a resultante é cero e o bloque sobe a velocidade constante |
| Aplica o aprendido | 1) P = 98 N; Px = 98 · sen 20° = 33,5 N; N = 98 · cos 20° = 92,1 N. 2) μe = tan 35° = 0,70. 3) a = 9,8 · (sen 40° − 0,2 · cos 40°) = 9,8 · (0,643 − 0,153) = 4,8 m/s². 4) Sen rozamento, a = −g · sen 30° = −4,9 m/s²; d = 3² / (2 · 4,9) = 0,92 m |
