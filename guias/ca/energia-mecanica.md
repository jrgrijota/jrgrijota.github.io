# Guia docent: simulació d’energia mecànica

## Fitxa ràpida

La simulació d’energia mecànica deixa anar una vagoneta en una muntanya russa o un pèndol i mostra a cada instant l’energia cinètica, la potencial, la mecànica i la calor dissipada, amb fregament opcional. A Catalunya el seu ús principal és a 4t d’ESO i a Física de 1r de Batxillerat, amb aplicació al bloc de 1r a 3r d’ESO per a les transformacions de l’energia i ús puntual a Física de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-energia-mecanica](https://jrgrijota.github.io/simulacion-energia-mecanica/) |
| Cursos | 4t d’ESO i Física de 1r de Batxillerat (ús principal), 1r a 3r d’ESO; ús puntual a Física de 2n de Batxillerat |
| Matèria | Física i Química; Física al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. En pantalles estretes els controls passen a dalt i el llenç a sota; per explicar és millor una pantalla gran |
| Coneixements previs | Velocitat, massa i pes (P = m · g). Per al fregament, la força de fregament i el treball d’una força |
| Accessibilitat | Tema fosc, clar, d’alt contrast i de la marca (botó de l’engranatge). Pausa (barra espaiadora), avanç pas a pas i ritme ×2, ×1, ×½ i ×¼ (càmera lenta). Es maneja amb el teclat i els canvis importants es llegeixen en veu alta amb un lector de pantalla |

## Com funciona la simulació

L’escena té dos modes, «Muntanya russa» i «Pèndol», que es trien a la capçalera, al costat dels desplegables «Via» (només a la muntanya russa) i «Lloc». A l’esquerra hi ha l’escena, amb un cronòmetre i un velocímetre digitals; a la dreta, el tauler d’energia, amb tres barres (Cinètica en verd, Potencial en blau i Tèrmica en taronja), una barra «Total» amb el compte escrit a sota i dues gràfiques que s’amplien amb ⤢: «Energia en funció del temps» i «Energia en funció de la posició». Una etiqueta (BAIXANT, PUJANT, VELOCITAT MÀXIMA, NO ARRIBA!…) i una frase expliquen cada moment. A l’escena i a les gràfiques les energies es rotulen Ec, Ep i Em. A la capçalera hi ha també pausa, avanç pas a pas, el ritme (×2, ×1, ×½ i ×¼), reiniciar, «Enllaç per a classe» (copia un enllaç amb l’escena tal com és), «?» (com llegir l’escena), «Reptes» i els ajustos.

| Mode | Què controla el docent | Què mostra |
| --- | --- | --- |
| Muntanya russa | «Via»: «Clàssica», «Turó alt» (27 m) i «Vall en U». «Altura de sortida» (5–30 m, en passos de 0,5), «Velocitat inicial» (0–15 m/s; si amb més sortiria pel final de la via, es limita i un avís ho explica) i «Massa de la vagoneta» (100–1000 kg). Valors inicials: clàssica, 25,0 m, 0,0 m/s i 500 kg. Interruptors: «Fregament» amb μ de 0,01 a 0,20 (comença en 0,05), «Vector velocitat» (amb els components horitzontal i vertical) i «Cursa: una altra de 1000 kg». La vagoneta es pot arrossegar a qualsevol punt de la via | Una muntanya russa en un parc al capvespre, amb una cinta mètrica d’altures i una via de 60 m. La clàssica baixa de 32 m a una vall a 0 m i té turons de 18 m i 12 m i valls de 4 m i 1 m; la del turó puja a 27 m entre dues valls a 0 m; la vall en U és una paràbola. Amb «Cursa», una segona vagoneta de 1000 kg (de 100 kg si la teva pesa més de 550) baixa per una via bessona. La vagoneta va subjecta al rail i mai no se separa. Segells: EMPAT!, NO ARRIBA! i MATEIXA ALTURA! |
| Pèndol | «Longitud del fil» (0,5–5,0 m), «Angle inicial» (5–90°) i «Massa de la bola» (0,1–5,0 kg). Valors inicials: 2,0 m, 45° i 1,0 kg. «Resistència de l’aire» amb b de 0,01 a 0,50 kg/s (comença en 0,10), «Vector velocitat» i «Clau». La bola es pot arrossegar per deixar-la anar des d’un altre angle | Un pèndol de laboratori amb transportador, regle, cronòmetre i velocímetre digitals. Amb el clau, col·locat a la meitat del fil (l’angle es limita a 60°), el fil s’enganxa i la bola descriu un arc menor; una marca assenyala fins on arribaria sense clau |
| «Lloc» (als dos modes) | Terra (g = 9,8), Lluna (1,62), Mart (3,71) i Júpiter (24,79 m/s²) | Canvia també el fons: parc, Lluna, Mart i Júpiter. Júpiter no té terra: la muntanya russa (o el laboratori) és en una plataforma entre els núvols |

Cinc elements sostenen l’explicació:

- **Les barres d’energia.** Cinètica (Ec, verda), Potencial (Ep, blava) i Tèrmica (taronja) amb el seu valor al costat. La barra «Total» apila Ep, Ec i, amb fregament, el tros taronja, i sempre mesura el mateix. A sota, el compte escrit: «Em = Ec + Ep = …» o, amb fregament, «Em … + tèrmica … = total».
- **«Altura que pot assolir».** Una línia discontínua marca l’altura a la qual arribaria el cos si tota la seva energia mecànica fos potencial. Sense fregament coincideix amb l’altura de sortida i no es mou; amb fregament baixa a poc a poc, i una altra línia tènue, «en sortir», recorda l’altura inicial.
- **La línia h = 0.** És el nivell de referència de l’energia potencial. S’arrossega (o es mou amb ↑ ↓): canvien els valors d’Ep i d’Em, però no quant canvien. Per sota de la línia, Ep és negativa.
- **Les gràfiques.** «Energia en funció del temps» i «Energia en funció de la posició» fan servir els mateixos colors, amb Em en traç gruixut. Sense fregament, Ec i Ep es creuen i pugen i baixen en mirall, i Em és una recta horitzontal. Amb fregament apareix la corba de l’energia tèrmica i Em davalla. Ampliades amb ⤢ es llegeixen des del fons de l’aula.
- **El vector velocitat.** L’interruptor «Vector velocitat» dibuixa una fletxa tangent a la trajectòria amb el valor de v i els components vx i vy.

Set «Reptes» (★) proposen preguntes obertes (una cursa entre dues masses, un «no arriba» amb fregament, moure la línia h = 0, el clau…) i l’alumnat pot comprovar quins ha aconseguit; es desen només al seu navegador.

## Ús a cada curs

A 4t d’ESO la simulació serveix per presentar l’energia cinètica, la potencial i la conservació de l’energia mecànica, i per introduir el treball de fregament. A Física de 1r de Batxillerat treballa els sistemes conservatius i no conservatius, el teorema del treball i l’energia i la degradació de l’energia. Al bloc de 1r a 3r d’ESO serveix per descriure de manera qualitativa les transformacions de l’energia. A Física de 2n de Batxillerat el seu ús és puntual, per a l’energia del pèndol com a oscil·lador.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decideix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

### 4t d’ESO: energia cinètica, potencial i la seva conservació

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** L’energia: «Formulació i comprovació d’hipòtesis sobre les diferents formes d’energia i les seves aplicacions a partir de les seves propietats i del principi de conservació, per a la resolució de problemes relacionats amb l’energia mecànica en situacions quotidianes i de rellevància social» i «Reconeixement dels diferents processos de transferència d’energia en què estan implicats forces o diferències de temperatura, com a base de la resolució de problemes quotidians». La interacció: «Identificació i representació de les principals forces de l’entorn quotidià, com ara el pes, la normal, el fregament…». Les destreses científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians argumentant-lo amb models, lleis i teories), 2.3 (portar a terme l’experimentació i interpretar-ne els resultats amb eines matemàtiques) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

El currículum català no anomena per separat l’energia cinètica i la potencial ni la potència; entren en la «resolució de problemes relacionats amb l’energia mecànica».

**Objectius.** Calcular l’energia cinètica i la potencial gravitatòria. Explicar que, sense fregament, l’energia mecànica es conserva encara que Ec i Ep canviïn. Calcular velocitats a partir de diferències d’altura. Reconèixer que el fregament transforma energia mecànica en calor.

**Seqüència d’explicació (15–20 min).**

1. Muntanya russa amb els valors inicials: prémer ↺ i ⏸ (o la barra espaiadora). La vagoneta, de 500 kg, és a 25,0 m. Calcular a la pissarra Ep = m · g · h = 500 × 9,8 × 25 = 122 500 J i comprovar que la barra «Total» marca 122,5 kJ. Com que surt del repòs, Ec = 0 i tota l’energia és potencial.
2. Demanar una predicció de la velocitat a la primera vall (h = 0) i prémer ▶. Amb tot convertit en cinètica, ½ · m · v² = 122 500 J i v = √(2 · 9,8 · 25) = 22,1 m/s. Amb ×¼ és fàcil fer pausa a la vall (l’etiqueta diu VELOCITAT MÀXIMA) i llegir-ho al velocímetre.
3. Fer pausa al cim del turó de 18 m. Ep = 500 × 9,8 × 18 = 88 200 J, així que Ec = 122 500 − 88 200 = 34 300 J i v = 11,7 m/s. Les barres Cinètica i Potencial canvien, però el Total continua en 122,5 kJ.
4. Deixar córrer la simulació. La vagoneta puja pel pendent de l’extrem dret i torna just fins a 25,0 m, la línia «altura que pot assolir». A la gràfica, Em és una recta i Ec i Ep es creuen.
5. Activar «Cursa»: l’altra vagoneta, de 1000 kg, té el doble d’energia (245,0 kJ), però les dues arriben juntes a la vall (EMPAT!, 22,1 m/s): la massa se simplifica a ½ · m · v² = m · g · h.
6. Desactivar «Cursa» i activar «Fregament» amb μ = 0,05. A cada viatge la vagoneta queda més baixa (22,4 m, 20,0 m, 17,5 m…), la línia «altura que pot assolir» baixa i creix la barra taronja (tèrmica). Tancar amb el balanç: Em,inicial = Em,final + |Wfreg|, mentre el «Total» no canvia. L’energia no desapareix: es transforma en calor.

### Física de 1r de Batxillerat: sistemes conservatius i no conservatius

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers.** Energia: «Càlcul de l’energia potencial i l’energia cinètica d’un sistema senzill: aplicació a la conservació de l’energia mecànica en sistemes conservatius i no conservatius i a l’estudi de les causes que produeixen el moviment dels objectes al món real» i «Conceptes de treball i potència: elaboració d’hipòtesis sobre el consum energètic de sistemes mecànics o elèctrics de l’entorn quotidià i el seu rendiment». Cinemàtica: «Anàlisi, càlcul i representació gràfica de l’evolució temporal de les variables cinemàtiques en funció del temps en els diferents moviments que pot tenir un objecte, amb forces externes o sense…».

**Criteris d’avaluació.** 1.2 (resoldre problemes plantejats a partir de situacions quotidianes aplicant les lleis i les teories científiques), 2.3 (integrar els models, les teories i les lleis de la física en la validació de les hipòtesis) i 3.1 (utilitzar de manera rigorosa el Sistema Internacional d’Unitats).

El currículum no anomena el teorema del treball i l’energia, la força de fregament com a força no conservativa ni el segon principi de la termodinàmica; són la manera habitual de tractar els «sistemes conservatius i no conservatius».

**Objectius.** Aplicar el principi de conservació de l’energia mecànica amb forces no conservatives i sense. Calcular el treball de fregament. Predir si un cos supera un obstacle a partir de la seva energia. Interpretar la degradació de l’energia en una gràfica energia–temps.

**Seqüència d’explicació (15–20 min).**

1. Via «Turó alt» amb sortida a 25,0 m i sense fregament. Preguntar si la vagoneta passarà el turó. No: la línia «altura que pot assolir» queda per sota del cim i la vagoneta fa mitja volta a 25,0 m, abans d’arribar a dalt.
2. Calcular la velocitat inicial mínima per passar: ½ · v₀² ≥ g · (27 − 25), per tant v₀ ≥ 6,26 m/s. Comprovar-ho: amb 6,0 m/s la vagoneta fa mitja volta a 26,8 m; amb 6,5 m/s passa i arriba a 27,2 m a l’altre costat. La massa no hi intervé.
3. Tornar a «Clàssica», sortida a 25,0 m, i activar el fregament amb μ = 0,05. Fer pausa en arribar a la primera vall: la barra tèrmica marca ≈ 2,37 kJ. Amb N = m · g · cos θ, el treball de fregament és μ · m · g · cos θ · Δs = μ · m · g · Δx, amb Δx el recorregut en horitzontal. Des de la sortida (x ≈ 4,3 m) fins a la vall (x = 14 m): 0,05 × 500 × 9,8 × 9,7 ≈ 2370 J.
4. Fer servir la gràfica: Em baixa més de pressa on la vagoneta va més ràpid, perquè recorre més via cada segon, i la corba tèrmica puja exactament el que baixa Em. Llegir al compte «Em … + tèrmica … = total» com es reparteix l’energia a cada moment. Relacionar-ho amb el teorema del treball i l’energia: Wfreg = ΔEm.
5. Deixar que la vagoneta s’aturi (una mica més de 2 min a ×1, la meitat a ×2). Acaba a la vall d’1 m amb Ep = 4,9 kJ: només el 4 % de l’energia continua sent mecànica i el 96 % s’ha convertit en calor. Tot i que l’energia total es conserva, la calor no es pot tornar a convertir del tot en energia mecànica: és la degradació de l’energia.
6. Passar al pèndol amb fregament, b = 0,10 kg/s. L’amplitud i Em baixen cada vegada menys a cada oscil·lació: després de 5 s en queda el 62 % i després de 10 s, el 37 %. Pujar la massa a 2,0 kg: ara en queda el 79 % i el 61 %. Amb resistència de l’aire la pèrdua relativa depèn de b/m; amb el fregament de la via, en canvi, no depèn de la massa.
7. Pèndol sense fregament i amb «Clau» (el fil s’enganxa a la meitat de la seva longitud). Preguntar fins on pujarà la bola per l’altre costat: una marca assenyala on arribaria sense clau. Puja fins a la mateixa altura tot i que l’arc sigui menor: l’altura la fixa l’energia, no el camí.

### 1r a 3r d’ESO: transformacions de l’energia

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** L’energia: «Formulació de qüestions i hipòtesis sobre l’energia, les manifestacions i les propietats per a l’elaboració d’explicacions amb relació als processos de canvi» i «Disseny i comprovació experimental d’hipòtesis relacionades amb l’ús domèstic i industrial de l’energia en les diferents formes i les seves transferències i transformacions». Habilitats científiques bàsiques: «Interpretació i producció d’informació científica en diferents formats i amb diferents mitjans…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians relacionant-lo amb models, lleis i teories) i 3.1 (generar i usar dades de formats diversos per interpretar i comunicar informació sobre un procés físic).

**Objectius.** Reconèixer l’energia de moviment i l’energia deguda a l’altura. Descriure com es transforma l’una en l’altra. Entendre que l’energia no es perd, sinó que es transforma en altres formes menys útils.

**Seqüència d’explicació (15–20 min).**

1. Pèndol amb els valors inicials. Sense parlar de fórmules, assenyalar les barres: a dalt tota l’energia és blava (potencial) i a baix és verda (cinètica). La barra «Total», la suma, no canvia.
2. Fer pausa al punt més baix i en un extrem. Llegir al tauler com es reparteix l’energia entre Cinètica i Potencial (l’etiqueta diu VELOCITAT MÀXIMA o ES GIRA).
3. Muntanya russa amb els valors inicials. Preguntar on va més ràpida la vagoneta: a les valls, on l’altura és menor. Comprovar-ho amb «Vector velocitat».
4. Activar el fregament. La vagoneta no torna a l’altura de sortida i creix la barra taronja (tèrmica): part de l’energia s’ha convertit en calor a les rodes i a la via. L’energia es transforma, no es destrueix.
5. Triar «Lluna» amb 25,0 m de sortida. El total baixa a 20,3 kJ i la vagoneta va molt més a poc a poc (9,0 m/s a la vall). Relacionar-ho amb el pes.
6. Demanar a l’alumnat que copiï una taula amb altura, velocitat, Ec i Ep en quatre punts de la via (fent pausa a cadascun) i que comprovi que Ec + Ep dona sempre el mateix.

### Física de 2n de Batxillerat: ús puntual

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

A Vibracions i ones hi ha l’«Estudi del moviment oscil·latori: obtenció i descripció de l’evolució temporal de les variables cinemàtiques d’un cos oscil·lant i conservació d’energia en aquests sistemes». El pèndol amb angles petits (5–10°) és un oscil·lador gairebé harmònic. A la gràfica, Ec i Ep oscil·len amb la meitat del període del pèndol i sempre sumen el mateix. Amb resistència de l’aire es veu un oscil·lador esmorteït: l’energia decau de manera exponencial, Em ∝ e^(−b·t/m). La simulació fa servir g · h i no −GMm/r, així que no serveix per a l’energia al camp gravitatori a gran escala; per a això és millor la simulació d’òrbites.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que l’energia «es gasta» o desapareix i la idea que els cossos més pesants baixen més de pressa per una rampa. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «L’energia es gasta i desapareix» | L’energia es transforma: amb fregament la mecànica passa a calor, i Em + tèrmica és sempre l’energia inicial | Muntanya russa amb fregament: la barra taronja creix tant com baixa Em i la barra «Total» no canvia |
| «Una vagoneta més pesada baixa més de pressa» | Sense fregament, la velocitat només depèn del desnivell: v = √(2 · g · Δh) | «Cursa» amb 500 kg i 1000 kg: arriben alhora, amb 22,1 m/s a la vall (EMPAT!) |
| «Amb més velocitat a la vall, pot pujar més amunt que d’on ha sortit» | Sense fregament ni velocitat inicial, mai no supera l’altura de sortida | Via «Turó alt» amb sortida a 25,0 m: fa mitja volta a 25,0 m |
| «Al punt més alt no hi ha energia» | A dalt l’energia és potencial; només és nul·la la cinètica | Pèndol en pausa en un extrem: Ec = 0 i Ep = Em = 5,74 J |
| «L’energia potencial és una propietat absoluta del cos» | Depèn del nivell de referència que es triï; el que importa són les diferències | Arrossegar la línia h = 0: canvien Ep i Em (Ep pot sortir negativa), però no quant canvien ni la velocitat |
| «Si no hi ha fregament, el pèndol acabarà aturant-se igual» | Sense forces no conservatives oscil·la per sempre amb la mateixa amplitud | Pèndol sense fregament a ×2 durant un minut: la línia «altura que pot assolir» i l’amplitud no canvien |
| «El fregament només actua quan el cos va a poc a poc» | El treball de fregament depèn del recorregut; actua durant tot el moviment | Muntanya russa amb μ = 0,05: la corba tèrmica de la gràfica puja durant tot el trajecte |

## Simplificacions que convé conèixer

La simulació prioritza que es vegi el balanç d’energia i, per això, simplifica la via, el fregament i el pèndol. Convé conèixer aquestes llicències per no reforçar idees incorrectes sense voler.

1. **La vagoneta és un punt sobre el raïl.** Es dibuixa més gran que a escala, sense rodes que girin a la física, i va subjecta a la via, com a les muntanyes russes reals: mai no se separa, per ràpid que vagi per un cim. No hi ha bucles.
2. **Normal sense part centrípeta.** El fregament fa servir N = m · g · cos θ, com als problemes de classe. A les corbes reals la normal és més gran a les valls i més petita als cims; aquí s’ignora. Per això el treball de fregament és exactament μ · m · g pel recorregut horitzontal.
3. **Un únic coeficient μ.** El mateix coeficient val per al fregament estàtic i el dinàmic. La vagoneta s’atura quan la seva velocitat arriba a zero en un punt on el pendent compleix tan θ ≤ μ, encara que no sigui al fons d’una vall.
4. **Fregaments diferents a cada mode.** A la muntanya russa la força és constant, μ · N. Al pèndol és una resistència de l’aire proporcional a la velocitat, b · v, sense fregament al punt de suspensió. Per això al pèndol la pèrdua relativa depèn de b/m i a la muntanya russa no depèn de la massa.
5. **La calor no escalfa res.** La barra tèrmica només compta l’energia dissipada. No es calcula a quina temperatura arriben la via, les rodes o l’aire, ni es perd energia per so o vibracions.
6. **Pèndol ideal.** El fil és inextensible i sense massa, i la bola és puntual. L’angle inicial va de 5 a 90° (60° amb el clau): un fil no aguanta angles més grans. El període de les oscil·lacions petites és T ≈ 2π√(L/g); a 45° el període real és d’uns 2,95 s en lloc de 2,84 s.
7. **L’escala del pèndol canvia amb L.** El fil dibuixat creix amb la longitud, però menys que ella perquè càpiga a la pantalla. Les altures d’un mateix pèndol són a escala; les de dues longituds diferents no es poden comparar a la pantalla.
8. **Nivell de referència a triar.** L’energia potencial es mesura per defecte des del punt més baix de la via o de la trajectòria, però la línia h = 0 es pot arrossegar. Canvia el valor d’Ep i d’Em, no les diferències d’energia; per això la velocitat no canvia.
9. **Energia calculada per balanç.** El programa calcula la velocitat a partir d’Ec = Em − Ep, de manera que les barres sempre sumen exactament el total. Sense topalls als extrems: si la velocitat inicial és tan gran que la vagoneta sortiria pel final de la via, es limita i un avís ho explica. Amb el clau l’angle es limita a 60°.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/energia-mecanica/) segueix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Abans de començar, activitats 1 (sense les columnes d’energia), 4, 5 i 6, Revisa les teves idees i Autoavaluació | Una sessió de 50–55 minuts |
| 4t d’ESO | Fitxa completa excepte Per ampliar | Dues sessions, o una si els problemes es fan com a tasca |
| Física de 1r de Batxillerat | Activitats 3 i 5, Per ampliar i problema 4 d’Aplica el que has après | Una sessió |

La taula d’«Abans de començar» recull cinc idees prèvies sobre l’energia. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teves idees». Fer pausa just en un punt costa: amb ×¼ és més fàcil, i les solucions admeten unes dècimes de diferència.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Sense fregament la velocitat només depèn del desnivell (activitat 2). b) Sense fregament ni velocitat inicial mai no supera l’altura de sortida (activitat 3). c) A dalt l’energia és potencial; només és nul·la la cinètica (activitat 4). d) Sense fregament oscil·la sempre amb la mateixa amplitud (activitat 4). e) Es transforma en calor; Ec + Ep + Q és sempre l’energia inicial (activitat 5) |
| Activitat 1 | Sortida: 25 m, 0 m/s, Ec = 0, Ep = 122,5 kJ. Primera vall: 0 m, 22,1 m/s, Ec = 122,5 kJ, Ep = 0. Turó de 18 m: 11,7 m/s, Ec = 34,3 kJ, Ep = 88,2 kJ. Vall de 4 m: 20,3 m/s, Ec = 102,9 kJ, Ep = 19,6 kJ. Em = 122,5 kJ sempre. En baixar, l’Ep es transforma en Ec, i en pujar al revés. Sense fregament l’energia mecànica es conserva |
| Activitat 2 | 100 kg: 24,5 kJ i 22,1 m/s. 1000 kg: 245,0 kJ i 22,1 m/s. La massa apareix a totes dues energies: m · g · h = ½ · m · v², així que se simplifica i v = √(2 · g · h) |
| Activitat 3 | 0 m/s: no passa, fa mitja volta a 25,0 m. 6,0 m/s: no passa, arriba a 26,8 m. 6,5 m/s: passa, arriba a 27,2 m (per sobre del cim). Sense velocitat inicial, la seva energia només dona per pujar a 25 m. La velocitat inicial afegeix energia cinètica: Em = m · g · h + ½ · m · v₀² |
| Activitat 4 | Extrem: h ≈ 0,59 m, v = 0, Ec = 0, Ep = Em ≈ 5,74 J. Punt més baix: h = 0, v ≈ 3,39 m/s, Ec = Em ≈ 5,74 J, Ep = 0. Després d’un minut l’amplitud i la línia «altura que pot assolir» no han canviat. Al punt més alt hi ha energia potencial; només és nul·la la cinètica. A la gràfica, Ec i Ep pugen i baixen en mirall i Em és una recta horitzontal Amb el clau, la bola puja per l’altre costat fins a la mateixa altura (≈ 0,59 m): l’altura la marca l’energia, no el camí. |
| Activitat 5 | Torna cada cop més baixa: uns 22,4 m, 20,0 m i 17,5 m. Em baixa a prop de 110 kJ, 98 kJ i 86 kJ, i l’energia tèrmica puja a uns 13 kJ, 25 kJ i 37 kJ. L’energia mecànica no desapareix: el fregament la transforma en calor a les rodes i a la via. Em + tèrmica sumen sempre 122,5 kJ, el valor de «Total»: conservació de l’energia. La calor es reparteix per l’entorn i no es pot tornar a convertir del tot en energia mecànica: l’energia es degrada |
| Activitat 6 | Terra: 122,5 kJ i 22,1 m/s. Lluna: 20,3 kJ i 9,0 m/s. Mart: 46,4 kJ i 13,6 m/s. Júpiter: 309,9 kJ i 35,2 m/s. Ep = m · g · h depèn de g: amb menys gravetat el pes és menor i hi ha menys energia per convertir en moviment |
| Aplica el que has après | 1) Ep = 400 · 9,8 · 20 = 78 400 J. 2) v = √(2 · 9,8 · 20) ≈ 19,8 m/s a la vall; al turó de 15 m, v = √(2 · 9,8 · 5) ≈ 9,9 m/s. 3) v = √(2 · 9,8 · 0,30) ≈ 2,4 m/s. 4) Wfreg = −15 kJ; aquests 15 kJ s’han convertit en calor |
| Per ampliar | 1) ½ · v₀² ≥ g · (27 − 25), v₀ ≥ √(2 · 9,8 · 2) ≈ 6,26 m/s, entre 6,0 i 6,5. 2) Wfreg = 0,05 · 500 · 9,8 · 9,7 ≈ 2,4 kJ, igual que l’energia tèrmica ≈ 2,37 kJ a la vall. 3) Després de 10 s en queda un 37 % amb 1 kg i un 61 % amb 2 kg. La resistència de l’aire, b · v, no depèn de la massa, però l’energia sí: la pèrdua relativa depèn de b/m 4) Amb h = 0 a 5 m: a la sortida Ep = 98 kJ = Em; a la primera vall Ep = −24,5 kJ i Ec = 122,5 kJ, i Em continua en 98 kJ. La velocitat (22,1 m/s) no canvia: només importen les diferències d’energia |
