# Guia docent: simulació de forces i lleis de Newton

## Fitxa ràpida

La simulació de forces i lleis de Newton té dues escenes. A «Empènyer i frenar», una persona empeny una caixa de fusta en un pavelló; l’alumnat tria el terra (sense fregament, gel, fusta o ciment), la massa de la caixa i la força amb què empeny, i un cercle mostra, a escala i amb el seu valor, cada força que actua sobre la caixa, la velocitat i la resultant. A «Acció i reacció», dos patinadors sobre gel s’empenyen, o un empeny una tanca fixa, i es veu que les dues forces són iguals i oposades però actuen sobre cossos diferents. Sempre són a la vista les gràfiques de forces i de velocitat en funció del temps. A la Comunitat Valenciana s’usa sobretot a 2n i 3r d’ESO, on es treballen les forces com a interacció i les lleis de Newton, i a 4t d’ESO (optativa de Física i Química) per a pes, normal i fregament; a Batxillerat servix de repàs de la dinàmica.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-fuerzas](https://jrgrijota.github.io/simulacion-fuerzas/) |
| Cursos | 2n i 3r d’ESO i 4t d’ESO; repàs a Física i Química de 1r de Batxillerat |
| Matèria | Física i Química |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada; la fitxa d’activitats dona per a una o dues sessions |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. En pantalles estretes tot s’apila en una columna; per explicar és millor una pantalla gran |
| Coneixements previs | El concepte de força i la seua unitat (el newton), la idea de velocitat i d’acceleració com a canvi de la velocitat, i la diferència entre massa i pes |
| Accessibilitat | Quatre temes al botó de l’engranatge «Ajustos» (SimulaCiencia, Fosc, Clar i Alt contrast) i pantalla completa. «Pausa», un botó de pas endavant i «Ritme» ×1, ×½ i ×¼ per veure-ho a càmera lenta. Tots els controls es poden fer servir amb el teclat (← → canvien la força de 10 en 10 N, S deixa anar la caixa, E fa que els patinadors s’empenyin, l’espai pausa i R reinicia) i els canvis importants s’anuncien amb lector de pantalla. El botó de l’enllaç copia una adreça que obre la simulació tal com està ara, per posar-la a la fitxa o a l’aula virtual |

## Com funciona la simulació

La pantalla és una escena. A l’esquerra, el pavelló amb una cinta mètrica al terra i, a sota, els controls. Un cercle amb quadrícula, «Forces sobre la caixa» (o «sobre cada patinador»), amplia el que actua sobre el cos. A la dreta, a dalt, el tauler d’estat diu què passa amb una etiqueta i una frase, i dona la resultant ΣF i l’acceleració a = ΣF / m; a sota, les gràfiques «Forces en funció del temps» i «Velocitat en funció del temps». A la capçalera hi ha el títol, el carril de mode, l’enllaç per a classe, el «?» (Com llegir l’escena), «Reptes» i l’engranatge «Ajustos». Una fila de context reunix el terra (o el cas), «Pausa», el pas endavant, el ritme i «Reiniciar».

Els colors es mantenen a tota l’escena: **rosa** per a la força que fas tu, **taronja** per al fregament, **salmó** per al pes, **lila** per a la normal, **verd** per a la velocitat (que no és una força) i una fletxa **buida** per a la resultant. Les fletxes són a escala (la barra «50 N» del cercle en dona la referència) i l’eix x va cap a la dreta.

| Mode | Controls i valors inicials | Què es veu |
| --- | --- | --- |
| Empènyer i frenar | «Terra»: Sense fregament, Gel, Fusta (inicial) o Ciment. «La teua força sobre la caixa»: de −300 N a 300 N, d’1 en 1 N, comença a 0 N. «Deixar anar» posa la teua força a 0 N. «Massa de la caixa»: de 10 a 100 kg (inicial 40 kg). Interruptors «Pes i normal» (apagat) i «Estela» (encès) | La persona empeny amb la força triada i la caixa es mou (o no). Al cercle: la teua força, el fregament, la velocitat i la resultant; amb «Pes i normal», també estes dues forces. L’estela deixa una silueta de la caixa cada 0,5 s i les marques de fregament aparixen quan derrapa |
| Acció i reacció | «Cas»: «Entre dos patinadors» (inicial) o «Contra la tanca». «Massa d’A» i «Massa de B» (de 20 a 120 kg; inicial 40 i 80 kg; amb la tanca només A), «Força de l’empenta» (de 50 a 400 N, inicial 200 N). Botó «Empeneu-vos!» o «Empeny la tanca!»; interruptors «Pes i normal» i «Estela» | Els patinadors són quiets sobre gel. En prémer, A empeny amb les mans durant 0,5 s. El cercle mostra cada força sobre qui la rep, amb el color de qui la fa; les gràfiques donen la força sobre A i sobre B (o la tanca) i la velocitat de cadascun. En acabar, un segell diu «IGUALS!» i la força de cadascun |

Els terres tenen estos coeficients de fregament, aproximats (fusta sobre cada material): sense fregament, μ = 0; gel, μe = 0,05 i μd = 0,03; fusta, μe = 0,40 i μd = 0,30; ciment, μe = 0,60 i μd = 0,50. Ací μe és el coeficient estàtic (caixa aturada) i μd el dinàmic (caixa lliscant). El fregament estàtic iguala la teua força fins a un màxim μe · N, i en lliscar val μd · N, amb N = m · g i g = 9,8 m/s².

Elements que sostenen l’explicació:

- **L’etiqueta d’estat.** «EN REPÒS», «QUIETA» (la caixa no es mou encara que empenys), «ACCELERA», «VELOCITAT CONSTANT», «FRENA» i «ATURADA», amb una frase que explica les forces amb els nombres. A «Acció i reacció», «A PUNT», «EMPENTA» i «ES SEPAREN» o «S’ALLUNYA». Dos segells marquen moments clau: «CONTINUA SOLA!» (sense fregament i sense empènyer) i «IGUALS!».
- **La fletxa buida de la resultant.** Diu cap a on canvia la velocitat, no cap a on va la caixa. Quan la caixa frena, apunta al revés que la velocitat.
- **Les gràfiques.** «Forces en funció del temps» (la teua força, el fregament i la suma ΣF) i «Velocitat en funció del temps». El botó ⤢ de cadascuna l’amplia sobre l’escena i Esc o ✕ la torna. Les franges de color de fons marquen els trams «empenys», «frena» i «continua sola».
- **«Pausa», pas endavant i «Ritme».** Permeten aturar en un instant, avançar un pas i repetir a meitat o a una quarta part de velocitat.
- **«Com llegir l’escena» («?»).** Explica el cercle i set idees clau, i té tres preguntes «Pensa i comprova» desplegables.
- **«Reptes».** Cinc reptes que es guarden només en este navegador: «Velocitat de creuer» (sobre fusta, 3 s a velocitat constant mentre empenys), «Aparca a la línia» (deixar la caixa aturada entre 7,9 m i 8,1 m), «Arrencada difícil» (moure 50 kg sobre ciment), «Frenada neta» (sobre el gel, frenar empenyent al revés sense que torni cap enrere) i «El triple de ràpid» (que A surti al triple de velocitat que B). El botó «↺ Esborrar el que s’ha aconseguit» el buida.
- **Enllaç per a classe.** El botó 🔗 copia una adreça que obre la simulació amb el mode, el terra, la massa, la força, el ritme i els interruptors tal com estan ara.

## Ús a cada curs

A 2n i 3r d’ESO la simulació serveix per treballar les lleis de Newton i la resultant de forces; a 4t d’ESO, per al pes, la normal, el fregament i la relació entre força, massa i acceleració.

Els sabers i els criteris d’avaluació citats són els del currículum de la Comunitat Valenciana: Decret 107/2022, de 5 d’agost, del Consell (DOGV núm. 9403, d’11 d’agost de 2022), per a l’ESO, i Decret 108/2022, de 5 d’agost (DOGV núm. 9404, de 12 d’agost de 2022), per al batxillerat, que per a Física i Química aplica el currículum del Reial decret 243/2022, de 5 d’abril (annex II); en este cas les cites de Batxillerat són una traducció pròpia del text castellà. A l’ESO, Física i Química es cursa a 2n i 3r i és optativa a 4t. Al batxillerat, Física i Química és una sola matèria a 1r i a 2n es desdobla en Física i Química. Les lleis de Newton i el fregament no apareixen amb nom propi en les cites d’este currículum que es referixen a les forces com a interacció; convé revisar-ne la correspondència exacta amb el text oficial.

### 2n i 3r d’ESO: lleis de Newton i resultant

*13–15 anys · 8th–9th grade als EUA · Year 9–10 al Regne Unit*

**Sabers.** Bloc 4, Moviment i interaccions: «Les forces com a interacció. Exemples de la vida diària», «Mesura de forces».

**Criteris d’avaluació.** Competències específiques CE11 (identificar les interaccions com a causa de les transformacions que tenen lloc en l’entorn físic) i CE5 (analitzar fenòmens naturals i predir-ne el comportament amb models de la física i la química).

**Objectius.** Calcular la resultant de dues forces de la mateixa direcció. Relacionar resultant nul·la amb repòs o velocitat constant (primera llei) i resultant no nul·la amb canvi de velocitat. Aplicar a = ΣF / m (segona llei). Reconèixer que les forces d’acció i reacció són iguals i oposades i actuen sobre cossos diferents (tercera llei).

**Seqüència d’explicació (15–20 min).**

1. Mode «Empènyer i frenar», terra «Sense fregament», 40 kg. Preguntar què passarà si empenys amb 100 N i deixes anar. Pujar «La teua força» a 100 N: la caixa accelera, ΣF = 100 N i a = 100 / 40 = 2,50 m/s². Prémer «Deixar anar»: la teua força és 0, la resultant és 0 i el segell diu «CONTINUA SOLA!». Sense forces no s’atura: primera llei.
2. Canviar a «Fusta» i deixar anar amb la caixa en marxa. Aparix el fregament (0,30 · 392 = 118 N, cap enrere) i la caixa frena: a = −118 / 40 = −2,94 m/s². La resultant, la fletxa buida, apunta al revés que la velocitat. Sobre el gel, el fregament és només de 12 N i frena molt a poc a poc.
3. Sobre fusta, empènyer amb 200 N. El tauler diu «Guanya la teua força per 82 N»: ΣF = 200 − 118 = 82 N i a = 2,06 m/s². Ajustar la força a 118 N: la resultant es fa zero i la caixa continua a velocitat constant. És el repte «Velocitat de creuer».
4. Encendre «Pes i normal». El pes és 392 N cap avall i la normal, 392 N cap amunt: s’anul·len perquè la caixa no puja ni baixa. Pujar la massa a 80 kg: 784 N les dues i també puja el fregament (235 N).
5. Mode «Acció i reacció», «Entre dos patinadors», 40 i 80 kg, 200 N. Preguntar qui sortirà més de pressa. Prémer «Empeneu-vos!»: A surt a −2,50 m/s i B a +1,25 m/s. A, amb la meitat de massa, surt al doble de ràpid: a = F / m. El segell «IGUALS!» diu 200 N i 200 N, en sentits oposats.
6. Preguntar: si les dues forces són iguals i oposades, per què no s’anul·len? Mirar el cercle: cada fletxa és sobre un patinador diferent. Per anul·lar-se haurien d’actuar sobre el mateix cos.
7. «Contra la tanca»: A empeny la tanca, la tanca empeny A amb la mateixa força i A surt cap enrere a −2,50 m/s. La tanca no es mou perquè està subjecta al terra, no perquè no rebi força.

### 4t d’ESO: pes, normal i fregament

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** Moviment i interaccions: les forces com a interacció (pes, normal, fregament) i la relació entre la força neta i el canvi de velocitat. Les cites exactes d’este curs s’han de contrastar amb el Decret 107/2022.

**Criteris d’avaluació.** Competències específiques CE11 (identificar les interaccions com a causa de les transformacions que tenen lloc en l’entorn físic) i CE5 (analitzar fenòmens naturals i predir-ne el comportament amb models de la física i la química).

**Objectius.** Distingir el fregament estàtic (fins a μe · N) del dinàmic (μd · N). Calcular el pes i la normal d’un cos recolzat i saber que no formen una parella d’acció i reacció. Predir, amb ΣF i a = ΣF / m, si una caixa es mou i com.

**Seqüència d’explicació (15–20 min).**

1. Fusta, 40 kg, «Pes i normal» encès. Preguntar: quina força cal per moure la caixa? Pujar la força a poc a poc. Amb 100 N l’etiqueta diu «QUIETA»: el fregament estàtic iguala la teua força (100 N) i la resultant és 0. La caixa no es mou fins que se supera el màxim: μe · N = 0,40 · 392 = 157 N. A partir de 157 N es mou i el fregament baixa a 118 N.
2. Preguntar per què costa més començar a moure que mantenir el moviment: μe és més gran que μd. Veure-ho a la gràfica de forces, on el fregament té un tram de pujada i després baixa.
3. Canviar al ciment i repetir amb 50 kg (repte «Arrencada difícil»): N = 490 N, el fregament màxim és 294 N i, un cop lliscant, 245 N. Amb 300 N, ΣF = 55 N i a = 1,1 m/s². Comparar amb el gel, on amb 20 N la caixa ja es mou.
4. Aclarir amb el cercle que pes i normal actuen les dues sobre la caixa i valen el mateix perquè no es mou en vertical. No són acció i reacció: la parella del pes és la força amb què la caixa atrau la Terra, i la de la normal, la força amb què la caixa empeny el terra.
5. Segona llei: sense fregament i amb 200 N, canviar la massa de 20 a 40 i a 80 kg. Les acceleracions són 10, 5 i 2,5 m/s²: a doble massa, la meitat d’acceleració.
6. Repte «Frenada neta»: sobre el gel, amb la caixa en marxa, empènyer al revés. La teua força i el fregament frenen alhora; cal deixar anar a temps perquè no torni cap enrere.
7. Preguntar com empeny una persona sense patins: el terra empeny els seus peus cap endavant (fregament estàtic). A «Contra la tanca» es veu la diferència: sobre patins, sense este agafament, qui empeny surt cap enrere.

### Física i Química de 1r de Batxillerat: repàs puntual

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

A Estàtica i dinàmica hi ha «Descripció i argumentació de la relació entre la mecànica vectorial aplicada sobre una partícula o un sòlid rígid amb el seu estat de repòs o moviment…». La simulació servix per repassar amb una imatge l’equilibri en vertical i la dinàmica en horitzontal. Una activitat útil és mesurar el coeficient de fregament estàtic: amb la caixa sobre fusta es puja la força d’1 en 1 N fins que la caixa es mou (entre 156 i 157 N amb 40 kg) i es calcula μe = Fmàx / (m · g) = 157 / 392 = 0,40. També es pot demanar que es calculin amb les equacions el temps i la distància de frenada i que es comprovin amb la cinta mètrica i les gràfiques.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que cal una força per mantenir el moviment i la que acció i reacció s’anul·len. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Perquè alguna cosa es mogui a velocitat constant cal continuar empenyent-la» | Sense forces, un cos continua amb velocitat constant; si frena, és pel fregament | Terra «Sense fregament»: deixar anar la caixa en marxa i veure «CONTINUA SOLA!»; comparar amb el gel i la fusta |
| «Com més velocitat, més força hi ha sobre el cos» | La resultant determina com canvia la velocitat, no el seu valor | Amb la caixa a velocitat constant sobre fusta (118 N), la resultant és zero encara que v = 5 m/s |
| «La resultant apunta cap a on es mou» | Apunta cap a on canvia la velocitat; quan frena, al revés | Deixar anar la caixa sobre fusta: la fletxa buida apunta cap enrere mentre la caixa avança |
| «Si empenyo i no es mou, no hi ha força» | Hi ha força, però el fregament estàtic la iguala | Fusta, 100 N: «QUIETA», fregament 100 N i resultant 0 |
| «El fregament sempre val el mateix» | L’estàtic creix amb la teua força fins a un màxim; el dinàmic és menor | La gràfica del fregament en pujar la força de 0 a 200 N sobre fusta |
| «El pes i la normal són acció i reacció» | Actuen sobre el mateix cos; la parella del pes és l’atracció de la caixa a la Terra | «Pes i normal»: les dues fletxes surten de la caixa; les parelles d’acció i reacció són a l’altre mode, sobre cossos diferents |
| «Acció i reacció s’anul·len» | Són iguals i oposades, però actuen sobre cossos diferents | «Entre dos patinadors»: cada fletxa sobre un patinador diferent; tots dos surten en sentits oposats |
| «Qui empeny més fort (o el més gran) rep més força» | Les dues forces són sempre iguals; el que canvia és l’acceleració, a = F / m | Amb 40 i 80 kg, les forces són 200 N i 200 N, però les velocitats, −2,50 i +1,25 m/s |

## Simplificacions que convé conèixer

1. **Una sola dimensió.** Només s’estudia el moviment horitzontal; en vertical el pes i la normal s’equilibren sempre (la caixa ni vola ni s’enfonsa ni bolca).
2. **Fregament de Coulomb.** El fregament estàtic pot arribar a μe · N i el dinàmic val μd · N, sense dependre de la velocitat ni de l’àrea de contacte. Els coeficients són valors aproximats per a fusta sobre cada material.
3. **La persona no és un cos físic.** La força que empeny la caixa és la que marca el control; no se simula com l’exercix ni es dibuixa la força del terra sobre els peus, que s’explica a «Pensa i comprova».
4. **Empenta de 0,5 s.** A «Acció i reacció» la força és constant durant 0,5 s i després és zero; a la vida real una empenta no és tan neta.
5. **El gel i els patins.** El fregament dels patins es pren gairebé nul i la tanca està subjecta al terra, de manera que no es mou.
6. **Sense aire.** No es té en compte la resistència de l’aire.
7. **Registre limitat.** La gràfica arriba fins a 120 s; després cal prémer «Reiniciar».
8. **g = 9,8 m/s².** Els valors numèrics coincidixen amb els d’un problema resolt a la llibreta amb este valor.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/fuerzas/) seguix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 2n i 3r d’ESO | Activitats 1, 2, 5 i 6, i Aplica el que has après (3 i 4) | Una sessió de 50–55 minuts |
| 4t d’ESO | Activitats 1 a 6, Aplica el que has après (1 a 4) i els reptes | Una o dues sessions |
| Física i Química de 1r de Batxillerat | Activitat 2, Aplica el que has après i Per ampliar | Una sessió |

La taula d’«Abans de començar» recull cinc idees prèvies. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees».

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: al terra ideal continua amb la mateixa velocitat (activitat 1). b) Falsa: es mou quan la teua força supera el fregament estàtic màxim (activitat 2). c) Falsa: el pes i la normal actuen sobre la mateixa caixa (activitat 3). d) Falsa: les dues forces són iguals (activitat 5). e) Falsa: no s’anul·len perquè actuen sobre cossos diferents (activitat 5) |
| Activitat 1 | Sense fregament: no s’atura, continua a velocitat constant i no actua cap força horitzontal. Gel: frena molt a poc a poc. Fusta: s’atura en pocs segons. Ciment: s’atura abans. El fregament, que apunta al revés que la velocitat, és el que frena la caixa |
| Activitat 2 | Amb 100 N i 150 N la caixa no es mou i el fregament iguala la teua força (100 N i 150 N, resultant 0). Amb 200 N es mou: fregament 118 N, ΣF = 82 N, a = 2,06 m/s². El màxim estàtic és μe · N = 0,40 · 392 = 157 N |
| Activitat 3 | Amb 118 N la resultant és zero i la caixa va a velocitat constant. El pes i la normal valen 392 N cadascuna i s’anul·len. Amb 80 kg valen 784 N |
| Activitat 4 | Sense fregament, amb 200 N: 20 kg → a = 10 m/s²; 40 kg → 5 m/s²; 80 kg → 2,5 m/s². L’acceleració és inversament proporcional a la massa: a = F / m |
| Activitat 5 | Amb 40 i 80 kg: forces de 200 N i 200 N; A surt a −2,50 m/s i B a +1,25 m/s. Amb 40 i 40 kg: −2,50 i +2,50 m/s. Les forces són sempre iguals; canvia l’acceleració, a = F / m, per açò surt més de pressa el de menys massa |
| Activitat 6 | La tanca empeny A amb 200 N; A surt a −2,50 m/s. La tanca no es mou perquè està subjecta al terra. Qui empeny la tanca rep una força igual i oposada |
| Aplica el que has après | 1) N = 490 N; fregament dinàmic 245 N; amb 300 N, ΣF = 55 N i a = 55 / 50 = 1,1 m/s². 2) a = −0,03 · 9,8 = −0,29 m/s²; per parar des de 4 m/s triga 4 / 0,29 = 13,6 s i recorre 4² / (2 · 0,29) = 27 m. 3) vA = −150 / 60 · 0,5 = −1,25 m/s i vB = +150 / 40 · 0,5 = +1,88 m/s. 4) v = 200 / 50 · 0,5 = 2 m/s cap enrere |
| Per ampliar | 1) La caixa es mou entre 156 i 157 N: μe = 157 / 392 = 0,40. 2) Amb μd = 0,30 i 200 N: a = (200 − 117,6) / 40 = 2,06 m/s²; als 3 s, v = 6,2 m/s i x = 9,3 m. 3) Amb 300 N, a = 4,56 m/s². Amb 118 N, a = 0: la força justa per vèncer el fregament dinàmic manté la velocitat |
