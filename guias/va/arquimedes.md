# Guia docent: simulació del principi d’Arquimedes

## Fitxa ràpida

La simulació del principi d’Arquimedes deixa caure un bloc (o Arquimedes mateix) en un dipòsit de vidre i calcula a cada instant el seu pes, l’empenta i la força neta. Al costat del dipòsit dibuixa les forces a escala i el líquid que desplaça el bloc. A Catalunya el seu ús principal és a 4t d’ESO, on el currículum situa l’empenta i les forces en líquids i gasos, amb aplicació al bloc de 1r a 3r d’ESO per a l’estudi de les forces i de la seua resultant.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-arquimedes](https://jrgrijota.github.io/simulacion-arquimedes/) |
| Cursos | 4t d’ESO (ús principal), 1r a 3r d’ESO; ús puntual a Física de 1r de Batxillerat |
| Matèria | Física i Química; Física al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Densitat (ρ = m / V), pes (P = m · g), força com a magnitud amb direcció i sentit |
| Accessibilitat | Quatre temes a «⚙» (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa, teclat (S per deixar caure de nou, F per a les forces, fletxes amunt i avall per subjectar el bloc) i missatges que llegixen els lectors de pantalla |

## Com funciona la simulació

La pantalla és una escena amb tres parts: a l’esquerra, el dipòsit de vidre amb el bloc i, a sota, els comandaments; al centre, el paper amb les forces a escala; a la dreta, el tauler d’estat amb els càlculs. A sota hi ha una tira amb la regla de densitats. A la capçalera, el carril tria entre «Valors lliures», el mode inicial, i «Materials reals». Al costat hi ha «Deixa-la caure de nou», l’interruptor «Forces», el botó «?», «★ Reptes» i «⚙».

| Mode | Què controla el docent | Què mostra |
| --- | --- | --- |
| Valors lliures | «Massa del bloc» (10–200 kg, inicial 50 kg), «Volum del bloc» (50–150 L, inicial 100 L) i «Densitat del líquid» (0,50–13,60 kg/L, en passos de 0,01, inicial 1,00 kg/L) | Un cub massís que cau al líquid. La seua densitat surt de m / V i va de 0,07 a 4,00 kg/L. Amb els valors inicials el bloc sura |
| Materials reals | Fila de blocs: «Suro» (0,24 kg/L), «Fusta» (0,60), «Gel» (0,917), «Plàstic» (0,95), «Alumini» (2,70), «Ferro» (7,87), «Plom» (11,34), «Or» (19,30) i «Arquimedes» (0,98). «Líquid del dipòsit»: «Gasolina» (0,740), «Etanol» (0,789), «Oli» (0,920), «Aigua dolça» (1,000), «Aigua de mar» (1,025), «Glicerina» (1,261) i «Mercuri» (13,534 kg/L) | El mateix, amb l’aspecte de cada material i de cada líquid. Els blocs fan sempre 100 L i la massa surt de m = ρ · V. Comença amb fusta en aigua dolça. En canviar de material el bloc es deixa caure de nou; en canviar de líquid, es mou des d’on és |
| «Arquimedes» (a Materials reals) | «↑ Treu-lo de l'aigua» o «↓ Fica'l a l'aigua», i «↺ Omple fins a la vora» | Una figura de 70 L i 0,98 kg/L (68,6 kg) que salta a un dipòsit ple fins a la vora. L’aigua que vessa és el volum del seu cos que queda sota l’aigua. Ací «Deixa-la caure de nou» se substituïx per estos botons |
| Interruptor «Forces» (en tots dos modes) | Encès en obrir; també amb la tecla F | Encès: el paper, les fletxes i els newtons. Apagat: el dipòsit creix, desaparixen el paper i els newtons i el tauler parla de densitats i de litres desplaçats. Està pensat per a 1r a 3r d’ESO i per començar sense càlculs |

Cinc elements sostenen l’explicació:

- **El tauler d’estat.** Un rètol diu què passa («CAU», «ES Submergix», «Emergix», «SURA», «S'ENFONSA», «AL FONS», «NI SURA NI S'ENFONSA», «EL SUBJECTES»; amb Arquimedes, també «FORA» i «A L'AIGUA!») al costat del percentatge submergit i una explicació en llenguatge planer. A sota, «Pes», «Empenta» (amb el seu càlcul, per exemple E = Vsub · ρlíq · g = 50,0 · 1,000 · 9,8), «Normal (fons)» o «Mà» quan existixen i «Força neta» amb el seu comentari («P − E = 0 → quiet»). Quan el bloc queda quiet aparix un segell al dipòsit: «SURA!», «S'ENFONSA!» o «NI SURA NI S'ENFONSA!».
- **El paper.** Amb la pestanya «Forces» es veuen, a escala, les fletxes de pes (vermella), empenta (blava) i normal (violeta) «sobre el bloc» i, al costat, «el líquid desplaçat»: un bloc de líquid amb els seus litres i el seu pes («50 L de líquid pesen 490 N»). A sota, «Empenta = pes del líquid desplaçat» i la força neta. Amb la pestanya «D'on surt l'empenta?» es veuen les forces del líquid sobre les cares del bloc: «dalt», «baix» i «costats: s'anul·len».
- **La regla de densitats.** Una escala de 0 a 20 kg/L, comprimida a partir de 2 (rètol «escala comprimida»), amb els vuit materials, la densitat del bloc en una bombolla i la del líquid en una marca. El que queda a l’esquerra del líquid sura (verd) i el que queda a la dreta s’enfonsa (taronja).
- **El nivell del líquid.** El dipòsit mesura 12 · 6,5 · 11 dm. Una línia contínua «amb bloc» i una altra discontínua «sense bloc» mostren quant puja el nivell en entrar el bloc: és el volum desplaçat repartit sobre la base.
- **La mà.** Es pot agafar el bloc amb el ratolí, el dit o les fletxes del teclat (amb el focus al bloc; l’Espai el deixa anar). Mentre se subjecta, el tauler diu «EL SUBJECTES» i afegix «Mà (cap amunt)» o «Mà (cap avall)» amb la força que cal. El botó «?» obre «Què diu el principi d'Arquimedes?», amb les tres fórmules (empenta, pes i «Sura quiet») i cinc idees clau.

La caiguda va a càmera lenta perquè es veja. Amb «Deixa-la caure de nou» (o la tecla S) el bloc torna a caure des de dalt.

### Reptes i àlbum

El botó «★ Reptes» obre cinc reptes: fer que un bloc sure amb més de la meitat fora del líquid; aconseguir un bloc que ni sure ni s’enfonse; fer surar un bloc de ferro; trobar un líquid en què el gel s’enfonse; i submergir un bloc que s’enfonsa per veure si l’empenta canvia amb la profunditat. A sota hi ha l’àlbum «Àlbum: alguna cosa que sure en…», amb set segells, un per líquid, que es guanyen en veure surar quiet un bloc en este líquid. Hi ha a més un segell secret, «Eureka!», que l’alumnat descobrix en provar el bloc «Arquimedes» (si no vols desvelar-ho, no ho esmentis). El que s’ha aconseguit es guarda només en este navegador, sense galetes, i «↺ Esborrar el que s'ha aconseguit» ho buida.

### Arquimedes i el vessament

Amb «Materials reals» i «Arquimedes», el dipòsit comença ple fins a la vora i la figura salta a l’aigua. Sura amb el 98 % del cos submergit (E = P = 672 N), i vessen uns 69–70 L d’aigua dolça, el volum del seu cos sota l’aigua (68,6 L). Amb «↑ Treu-lo de l'aigua», el tauler diu quants litres falten per omplir el dipòsit; «↺ Omple fins a la vora» el torna a omplir. En aigua de mar vessen uns 69 L i se submergix el 96 %. En gasolina, que és menys densa que ell, s’enfonsa i vessen els seus 70 L sencers.

## Ús a cada curs

A 4t d’ESO la simulació servix per presentar el principi d’Arquimedes i calcular l’empenta; al bloc de 1r a 3r d’ESO, per treballar l’empenta com una força més i la resultant de forces oposades.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

A Catalunya l’empenta i la pressió en fluids aparixen amb nom propi a 4t; el bloc de 1r a 3r tracta els efectes de les forces i les lleis de Newton, sense fluids. Per això la seqüència sobre l’empenta com a força va al bloc de 1r a 3r. No encaixa a 2n de Batxillerat.

### 4t d’ESO: principi d’Arquimedes i flotació

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La interacció: «Valoració dels efectes de les forces aplicades en líquids i gasos, i especialment del concepte de pressió, i els seus efectes en diferents situacions», «Identificació i representació de les principals forces de l’entorn quotidià, com ara el pes, la normal, el fregament, la tensió o l’empenta, i el seu ús en l’explicació de fenòmens físics en diferents contextos» i «Ús de la representació vectorial en gràfics i operacions numèriques amb forces…». Les destreses científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians argumentant-lo amb models, lleis i teories), 2.3 (portar a terme l’experimentació i interpretar-ne els resultats amb eines matemàtiques) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

El currículum català no anomena el principi d’Arquimedes ni el de Pascal; formen part dels «efectes de les forces aplicades en líquids i gasos».

**Objectius.** Enunciar el principi d’Arquimedes. Calcular l’empenta amb E = ρlíquid · g · Vsubmergit. Predir si un cos sura comparant la seua densitat amb la del líquid. Explicar quina fracció queda submergida quan sura. Entendre d’on surt l’empenta.

**Seqüència d’explicació (15–20 min).**

1. Valors lliures amb els valors inicials: 50 kg, 100 L i 1,00 kg/L. Preguntar per què el bloc s’atura a mitja altura. Llegir «50 % submergit» i els 50 L de líquid desplaçats. Estos 50 L d’aigua tenen 50 kg i pesen 490 N, igual que l’empenta. Enunciar el principi amb el botó «?».
2. Mirar el paper: «Pes» i «Empenta» valen 490 N, les fletxes són iguals i la força neta és «P − E = 0 → quiet». Surar és equilibri de forces, no absència de pes.
3. Demanar una predicció i pujar «Massa del bloc» a 80 kg. El bloc baixa fins a desplaçar 80 L i E = P = 784 N. A la regla, la bombolla del bloc (0,80) queda sota el líquid (1,000): Vsub / V = ρbloc / ρlíq = 0,80 / 1,00 = 80 %.
4. Pujar la massa a 150 kg (ρ = 1,50 kg/L). El bloc s’enfonsa. Amb tot el volum a dins, l’empenta arriba al màxim: 100 · 1,00 · 9,8 = 980 N, menor que P = 1470 N. En arribar al fons aparix «Normal (fons)»: N = 1470 − 980 = 490 N. El rètol passa a «AL FONS» i la força neta és «P − E − N = 0 → quiet al fons».
5. Obrir la pestanya «D'on surt l'empenta?». Amb el bloc al fons, el líquid empeny cap avall a la cara de dalt amb uns 346 N i cap amunt a la de baix amb uns 1326 N. La diferència és l’empenta: 1326 − 346 = 980 N. Els costats s’anul·len. Més endins, les dues forces creixen igual i la diferència no canvia.
6. Sense tocar la massa, portar «Densitat del líquid» a 2,00 kg/L. El bloc puja i sura amb 75 L desplaçats: 75 · 2,00 · 9,8 = 1470 N. L’empenta depèn del líquid, no del bloc.
7. Passar a «Materials reals». El ferro s’enfonsa en aigua dolça i sura en mercuri amb uns 58 L desplaçats (7,87 / 13,534). Tancar amb el gel: 92 L submergits en aigua dolça i 89 L en aigua de mar (el tauler arrodonix els litres a unitats a partir de 10 L). Relacionar-ho amb els icebergs i la línia de flotació dels vaixells.

### 1r a 3r d’ESO: l’empenta com a força i la resultant

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** Interacció: «Diferenciació dels efectes de les forces, com a agents del canvi tant a l’estat de moviment o de repòs d’un cos, així com productores de deformacions…», «Descripció dels efectes de les forces a partir d’observacions de fenòmens quotidians o de situacions simulades en el laboratori» i «Aplicació de les lleis de Newton per entendre com es comporten els sistemes materials davant l’acció de les forces…». Habilitats científiques bàsiques: «Ús del llenguatge científic, incloent-hi l’ús adequat de representacions, sistemes d’unitats i eines matemàtiques…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians relacionant-lo amb models, lleis i teories) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

A esta edat convé mantenir el càlcul senzill (P = m · g i restes de dues forces) i deixar el principi d’Arquimedes com a idea qualitativa: el líquid empeny cap amunt.

**Objectius.** Reconèixer l’empenta com una força que fa el líquid. Sumar dues forces de la mateixa direcció i sentit contrari. Relacionar resultant nul·la amb repòs i resultant no nul·la amb canvi de velocitat. Expressar la densitat en kg/L i en kg/m³.

**Seqüència d’explicació (15–20 min).**

1. Valors lliures amb els valors inicials i «Forces» encès. Presentar les dues forces: pes cap avall i empenta cap amunt. Amb el bloc quiet, «Pes» i «Empenta» valen 490 N i la força neta és 0 N.
2. Calcular el pes a la pissarra: P = m · g = 50 · 9,8 = 490 N. Comprovar-ho al tauler («P = m · g = 50,0 · 9,8»).
3. Pujar la massa a 150 kg. Mentre baixa, el tauler diu «S'ENFONSA» i la força neta és «P − E: cap avall → se submergix més». Amb el bloc ja cobert, Fn = 1470 − 980 = 490 N cap avall. Hi ha resultant i per això canvia la velocitat.
4. Amb el bloc quiet al fons, assenyalar la tercera força: el fons empeny cap amunt amb «Normal (fons)» N = 490 N i la resultant torna a ser 0 (P − E − N = 0). Agafar el bloc amb el ratolí o el dit i pujar-lo una mica sense treure’l de l’aigua: el tauler mostra «Mà (cap amunt)» 490 N, just el que falta, perquè E = 980 N i P = 1470 N.
5. Baixar la massa a 30 kg. En deixar anar el bloc, el tauler indica «E − P: cap amunt → puja» i una força neta cap amunt de fins a 980 − 294 = 686 N. Mentre puja, el rètol diu «Emergix»: el volum submergit disminuïx i l’empenta baixa fins a igualar el pes.
6. El bloc queda surant amb 30 L desplaçats i E = P = 294 N. Resultant nul·la de nou: primera llei de Newton.
7. Amb «Forces» apagat, el tauler mostra «Densitat del bloc» (0,30 kg/L). Canvi d’unitats: 30 kg / 100 L = 0,30 kg/L = 300 kg/m³. Recordar que 1 kg/L = 1 g/cm³ = 1000 kg/m³. Per introduir la densitat és millor la simulació de densitat.

### Física de 1r de Batxillerat: repàs puntual

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

A Estàtica i dinàmica hi ha «Predicció, a partir de la composició vectorial, del comportament estàtic o dinàmic d’una partícula o un sòlid rígid» i «Descripció i argumentació de la relació entre la mecànica vectorial aplicada sobre una partícula o un sòlid rígid amb el seu estat de repòs o moviment…». La simulació servix per repassar l’equilibri de translació d’un cos que sura i per treballar el pes i la normal. Amb 150 kg i 100 L el bloc reposa al fons i el tauler dona «Normal (fons)»: N = P − E = 1470 − 980 = 490 N. Es pot demanar a l’alumnat que la calcule amb «Forces» apagat i la comprove després en encendre’l.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que surar depèn del pes o de la mida de l’objecte. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «El que pesa molt s’enfonsa i el que és lleuger sura» | Surar depèn de la densitat del cos comparada amb la del líquid | Valors lliures amb 140 kg i 150 L: P = 1372 N, ρ = 0,93 kg/L i sura. Després 60 kg i 50 L: P = 588 N, ρ = 1,20 kg/L i s’enfonsa |
| «Els objectes grans suren i els petits s’enfonsen» | Amb la mateixa mida uns suren i altres no | Materials reals en aigua dolça: tots els blocs fan 100 L. La fusta sura i l’alumini s’enfonsa |
| «Si un objecte s’enfonsa, l’aigua no l’empeny» | Tot cos submergit rep empenta, sure o no | Materials reals, ferro en aigua dolça: el bloc s’enfonsa amb «Empenta» 980 N davant de «Pes» 7713 N |
| «Com més endins, més empenta» | L’empenta depèn del volum submergit, no de la profunditat | Valors lliures amb 150 kg i 100 L: mentre el bloc baixa totalment submergit, «Empenta» es manté en 980 N. Amb el bloc subjectat a altures diferents, també |
| «Un cos més pesant rep més empenta» | Amb el mateix volum submergit i el mateix líquid, l’empenta és la mateixa | Materials reals en aigua dolça: alumini, plom i or reben tots tres 980 N |
| «Si sura, l’empenta és més gran que el pes» | En un cos que sura en repòs, E = P | Valors inicials: «Pes» i «Empenta» valen 490 N i la força neta és «P − E = 0 → quiet» |
| «Un objecte sura o s’enfonsa per si mateix, siga quin siga el líquid» | Depèn de la densitat del líquid | Materials reals: el plàstic sura en aigua dolça (0,95 < 1,000) i s’enfonsa en oli (0,95 > 0,920). El ferro sura en mercuri |
| «El gel sempre sura» | Sura en aigua perquè és menys dens que ella, no perquè siga gel | Materials reals: el gel (0,917) s’enfonsa en gasolina (0,740) i en etanol (0,789) |

## Simplificacions que convé conèixer

La simulació prioritza la comparació entre pes i empenta i, per això, simplifica el moviment, el dipòsit i algunes forces. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **La normal només aparix al fons.** El fons és l’única superfície de suport (i la taula, quan Arquimedes surt de l’aigua): no hi ha parets laterals ni tapa que empenyen. Amb el bloc al fons la normal és N = P − E i la força neta, 0.
2. **«NI SURA NI S'ENFONSA» exigix densitats iguals.** Només aparix si la del bloc i la del líquid coincidixen (amb una tolerància de 0,001 kg/L). És un cas límit: el bloc es queda quiet allà on és. Qualsevol diferència apreciable el fa pujar o baixar.
3. **El nivell puja de debò, en 3D.** El nivell del líquid puja segons el volum desplaçat repartit sobre la base del dipòsit (12 · 6,5 dm). Els blocs són cubs massissos i el seu costat creix amb l’arrel cúbica del volum: amb 100 L fan uns 4,6 dm.
4. **Les pressions són una explicació, no una mesura.** A «D'on surt l'empenta?» les forces de dalt i de baix es calculen amb la profunditat de cada cara i l’empenta surt de la seua diferència. Al tauler, l’empenta es calcula directament com E = ρlíquid · g · Vsub. Els dos camins donen el mateix valor. Els costats s’anul·len per simetria i no es calculen.
5. **Unitats pràctiques, no SI.** Les densitats van en kg/L i els volums en L; així L · kg/L · 9,8 dona newtons directament. S’utilitza g = 9,8 N/kg. Els litres s’arrodonixen a unitats a partir de 10 L (91,7 L es llegix 92 L) i les xifres de cinc dígits porten un espai (11 113 N). Convé passar a kg/m³ i m³ quan es treballin els canvis d’unitats.
6. **Intervals limitats.** Amb els lliscadors la densitat del bloc només va de 0,07 a 4,00 kg/L i la del líquid va de 0,01 en 0,01: no es pot posar 1,025, sinó 1,02 o 1,03. Per a densitats més grans cal fer servir Materials reals, on el volum és sempre 100 L i la massa arriba a 1930 kg amb l’or.
7. **Moviment només qualitatiu.** La caiguda va a càmera lenta i el líquid frena el bloc amb un fregament inventat. El bloc oscil·la una mica i s’atura de manera orientativa. No servix per mesurar temps ni acceleracions. Fins que s’atura, els valors d’«Empenta» i de «Força neta» canvien: convé esperar el segell.
8. **Bloc ideal.** El bloc és sempre un cub que no gira ni bolca. No es tracta l’estabilitat dels vaixells ni la forma del buc. Les ones i les bombolles que pugen quan el bloc s’enfonsa són només decoratives.
9. **Arquimedes és un cos de joguina.** Es dibuixa com una caixa de flotació de 70 L amb 0,98 kg/L. El que vessa (uns 69–70 L) és una mica més que el volum que acaba sota l’aigua (68,6 L) perquè el cos oscil·la en entrar. Amb altres líquids es comporta com qualsevol bloc.
10. **Densitats fixes.** Cada material i cada líquid té un valor únic, sense efecte de la temperatura.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/arquimedes/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 4t d’ESO | Abans de començar, activitats 1 a 6, Aplica el que has après, Revisa les teues idees i Autoavaluació | Una sessió de 50–55 minuts, o dues si es fan a classe els problemes |
| 1r a 3r d’ESO | Activitats 1, 2 i 3, centrades en el pes, l’empenta, la normal, la mà i la resultant | Una sessió |
| Física de 1r de Batxillerat | Activitat 2 i Per ampliar, com a repàs de l’equilibri de translació | 20–25 minuts |

La taula d’«Abans de començar» recull cinc de les idees prèvies de la taula de concepcions alternatives. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». Amb el bloc ja quiet, els valors coincidixen amb els de les solucions; si encara es mou, diferixen uns quants newtons.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Depèn de la densitat, no del pes (activitats 2 i 5). b) Tot cos submergit rep empenta (activitats 3 i 5). c) L’empenta depèn del volum submergit, no de la profunditat (activitat 3). d) Si sura en repòs, E = P (activitat 1). e) Depèn del líquid (activitats 4 i 6) |
| Activitat 1 | P = 490 N, E = 490 N, 50 L desplaçats, «SURA». Està quiet perquè la força neta és nul·la. 50 L d’aigua tenen 50 kg i pesen 490 N, igual que l’empenta. Principi d’Arquimedes: tot cos submergit en un fluid rep una empenta vertical cap amunt igual al pes del fluid que desallotja |
| Activitat 2 | 50 kg: 0,50 kg/L, 50 L, 490 N, sura. 80 kg: 0,80 kg/L, 80 L, 784 N, sura. 100 kg: 1,00 kg/L, 100 L, 980 N, «NI SURA NI S'ENFONSA». 150 kg: 1,50 kg/L, 100 L, 980 N, s’enfonsa («AL FONS»). La fracció submergida és ρbloc / ρlíquid. Amb 150 kg el bloc ja és sencer a dins i l’empenta màxima és 980 N; al fons aparix «Normal (fons)», N = 1470 − 980 = 490 N |
| Activitat 3 | Empenta mentre baixa cobert: 980 N. Al fons: 980 N. Cara de dalt: uns 346 N cap avall. Cara de baix: uns 1326 N cap amunt. 1326 − 346 = 980 N. Amb el bloc subjectat i cobert, a qualsevol altura: «Empenta» 980 N i «Mà (cap amunt)» 490 N (1470 − 980). L’empenta depèn del volum submergit i del líquid, no de la profunditat: en baixar, les dues forces de pressió creixen igual i la seua diferència no canvia |
| Activitat 4 | 1,00 kg/L: s’enfonsa, 100 L, 980 N. 1,50 kg/L: «NI SURA NI S'ENFONSA», 100 L, 1470 N. 2,00 kg/L: sura, 75 L, 1470 N. 3,00 kg/L: sura, 50 L, 1470 N. Com més dens és el líquid, més pesa cada litre desplaçat i en basta menys volum per igualar el pes |
| Activitat 5 | Suro 0,24 kg/L, P = E = 235 N, sura. Fusta 0,60, P = E = 588 N, sura. Alumini 2,70, P = 2646 N, E = 980 N, s’enfonsa. Plom 11,34, P = 11 113 N, E = 980 N. Or 19,30, P = 18 914 N, E = 980 N. Suren els menys densos que l’aigua. Els tres metalls desplacen els mateixos 100 L d’aigua, així que reben la mateixa empenta |
| Activitat 6 | Gel: sura amb 92 L en aigua dolça i 89 L en aigua de mar (sobresurt més al mar), i s’enfonsa en gasolina. Plàstic: sura en aigua dolça amb 95 L i s’enfonsa en oli. Ferro: s’enfonsa en aigua dolça i sura en mercuri amb uns 58 L. Surar depèn de la densitat del cos comparada amb la del líquid |
| Aplica el que has après | 1) E = 40 L · 1,00 kg/L · 9,8 N/kg = 392 N. 2) V<sub>sub</sub> = 10 · 0,24 / 1,00 = 2,4 L; en surt el 76 %. 3) P = 29,4 N; E = 1,2 · 1,00 · 9,8 = 11,76 N; s’enfonsa; P − E = 17,64 N. 4) V = 2 000 000 kg / 1,025 kg/L ≈ 1 951 000 L ≈ 1951 m³ |
| Per ampliar | 1) N = P − E = 1470 − 980 = 490 N. 2) Amb 1,03 kg/L s’enfonsa si m > 120 L · 1,03 kg/L = 123,6 kg, és a dir, a partir de 124 kg (amb 1,025 kg/L, a partir de 123 kg) |
