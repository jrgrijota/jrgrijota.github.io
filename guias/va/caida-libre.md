# Guia docent: simulació de caiguda lliure i tir parabòlic

## Fitxa ràpida

La simulació de caiguda lliure i tir parabòlic llança un objecte a prop del terra, a la Terra, la Lluna, Mart o Júpiter, i deixa una estela de punts a intervals iguals de temps. Mostra els vectors velocitat i acceleració, dues cintes mètriques amb les marques de l’altura i de la distància i, sempre a la vista, les gràfiques de posició–temps i de velocitat–temps. Mostra que la caiguda lliure, el tir vertical, el tir horitzontal i el tir oblic són el mateix moviment, amb l’acceleració de la gravetat sempre cap avall, i que només canvien l’altura i la velocitat amb què comencen. Un interruptor treu o posa l’aire per veure per què una ploma i una bola d’acer cauen diferent a l’aula i alhora a la Lluna. A Catalunya el seu ús principal és a 4t d’ESO i a Física de 1r de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-caida-libre](https://jrgrijota.github.io/simulacion-caida-libre/?lang=va) |
| Cursos | 4t d’ESO i Física de 1r de Batxillerat |
| Matèria | Física i Química; Física al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada; el mode «Calcula i comprova» dona per a una altra sessió de problemes |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. En pantalles estretes tot s’apila en una columna (escena, controls, tauler d’estat i gràfiques); per explicar és millor una pantalla gran |
| Coneixements previs | Per a 4t d’ESO, el moviment rectilini uniforme i la idea d’acceleració. Per a 1r de Batxillerat, el MRUA, la descomposició d’un vector en components i les raons trigonomètriques |
| Accessibilitat | Quatre temes visuals a l’engranatge «Ajustos» (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa i «Ritme» ×1, ×0,5 i ×0,25 per veure-ho a càmera lenta. «Instant» amb els botons − i + per avançar pas a pas. Els llançaments, l’arribada a terra i el punt més alt s’anuncien amb lector de pantalla. Tecles: espai per llançar o pausar i R per reiniciar |

## Com funciona la simulació

La pantalla és una escena amb tres zones. A l’esquerra, el món de dibuix (un edifici, el terra i dues cintes mètriques) amb els controls del llançament a sota. A la dreta, a dalt, el tauler d’estat, que diu què està passant i dona les dades de l’instant; a sota, les dues gràfiques, sempre visibles. A la capçalera hi ha el títol, el carril de mode i els botons «?» (Què tenen en comú?), «Equacions», «Reptes» i l’engranatge «Ajustos». Sota la capçalera, una fila de context reunix «Lloc», «Objecte», l’interruptor «Amb aire», el valor de g i els botons «Llançar» i «Reiniciar». L’escala del dibuix s’ajusta sola perquè hi càpiga tota la trajectòria.

La simulació distingix la velocitat de la rapidesa. La velocitat v (i vₓ, vᵧ al mode Parabòlic) porta signe: cap amunt és positiva i, en caure, vᵧ i a surten negatives. La rapidesa |v| és el seu valor sense signe. El control del mode Vertical es diu «Velocitat inicial» i el del mode Parabòlic, «Rapidesa inicial», perquè allà la direcció la dona l’angle.

| Mode | Controls i valors inicials | Què es veu |
| --- | --- | --- |
| Vertical | «Altura inicial h₀» de 0 a 100 m (inicial 45 m). «Velocitat inicial v₀» de 30 m/s cap avall a 30 m/s cap amunt, de 0,5 en 0,5 m/s; al centre, 0 m/s («deixar anar»; inicial). Exemples: «Caiguda lliure» (45 m, 0 m/s), «Llançar cap amunt» (0 m, 20 m/s) i «Llançar cap avall» (30 m, 10 m/s). Interruptor «Comparar amb un altre objecte», amb el selector «Segon objecte» (inicial, la ploma) | Caiguda lliure i tir vertical. L’estela queda en una sola vertical. El tauler dona t, y, v i a. Amb «Comparar», el segon objecte cau a la dreta, des de la mateixa altura, i el tauler diu quant triga a arribar cadascun |
| Parabòlic | «Altura inicial h₀» de 0 a 50 m (inicial 20 m), «Rapidesa inicial v₀» de 0 a 30 m/s (inicial 15 m/s) i «Angle α» de −30° (cap avall) a 90° (vertical) (inicial 30°). Exemples: «Tir horitzontal» (20 m, 10 m/s, 0°), «Des del terra» (0 m, 20 m/s, 45°) i «Des d’un terrat» (20 m, 15 m/s, 30°). Interruptor «Deixar anar una altra bola alhora» | Tir horitzontal i oblic. A més de la cinta vertical hi ha una cinta horitzontal al terra. El tauler dona t, x, y, vₓ, vᵧ i la rapidesa (mòdul de v). Amb «Deixar anar una altra bola alhora» (només si l’altura és més gran que 0), una bola cau des del punt de llançament en el mateix instant, i unes línies de punts uneixen les dues a la mateixa altura |
| Calcula i comprova | Quatre problemes amb dades a l’atzar: «Fins al balcó» i «Quant triga?» (4t d’ESO) i «A la diana» i «Dos angles» (batxillerat). Sempre a la Terra i sense aire. S’escriu la resposta, es prem «Comprovar» i la simulació llança amb este valor. «Un altre problema» dona dades noves | L’escena mostra l’enunciat al tauler d’estat. Fins que no es comprova la resposta, les gràfiques diuen «Apareixerà en comprovar la teua resposta.» |

Fila de context:

- **«Lloc».** «Terra» (g = 9,8 m/s²), «Lluna» (1,6 m/s²), «Mart» (3,7 m/s²) o «Júpiter» (24,8 m/s²).
- **«Objecte».** Pilota de tennis (inicial, 58 g), bola d’acer (1 kg), pilota de bàsquet (620 g), pilota de ping-pong (2,7 g), bola de paper (5 g) o ploma (0,1 g). Sense aire, l’objecte no canvia res; amb aire, cadascun es frena de manera diferent.
- **«Amb aire».** Només a la Terra; als altres llocs l’interruptor aparix apagat i no es pot activar, perquè l’aire només es té en compte a la Terra. Amb l’interruptor activat, el tauler avisa que el moviment ja no és caiguda lliure o que la trajectòria ja no és una paràbola, i al mode Parabòlic es dibuixa en gris discontinu la trajectòria del mateix llançament sense aire.

Engranatge «Ajustos»:

- **«Ritme».** ×1 (inicial), ×0,5 i ×0,25: el mateix llançament a càmera lenta.
- **«Estela: un punt cada».** 0,1 s, 0,2 s (inicial) o 0,5 s.
- **«Vista».** «Vectors velocitat i acceleració» (activat): la velocitat, tangent a la trajectòria, i l’acceleració, sempre cap avall; les dues fletxes són a escales diferents. «Components vₓ i vᵧ» (només a Parabòlic, activat). «Conservar les trajectòries anteriors» (només a Parabòlic): deixa fins a cinc trajectòries en gris amb el seu angle i la seua rapidesa inicial, per comparar abasts. «Pausar al punt més alt»: l’animació s’atura a dalt per comentar els vectors. «Amagar els resultats (per predir-los)»: en arribar a terra, el cronòmetre, les posicions, les velocitats i el segell se substituïxen per «?» fins que es treu la marca; les gràfiques només mostren el que ja s’ha recorregut. «Pantalla completa».
- **«Tema visual».** SimulaCiencia, Fosc (inicial), Clar i Alt contrast.

Elements que sostenen l’explicació:

- **El món de dibuix.** Una cinta mètrica vertical mesura l’altura i, al mode Parabòlic, una d’horitzontal mesura la distància. Cada punt de l’estela hi deixa una marca i es veu «y = …» i «x = …» de l’objecte. Les marques de la cinta horitzontal estan igual de separades (MRU) i les de la vertical, cada vegada més separades en caure (MRUA). Al punt més alt aparix un anell amb «altura màxima … · v = 0» (al tir oblic, «vᵧ = 0»). Un cronòmetre compta el temps. Una franja a dalt diu el lloc, g, si hi ha aire, l’estela i que els objectes es dibuixen més grans que a escala.
- **El tauler d’estat.** Una etiqueta diu què passa («A PUNT», «PUJA», «CAU», «BAIXA», «PUNT MÉS ALT», «CAUEN», «A TERRA!», «ALHORA!») al costat del tipus de moviment («caiguda lliure», «tir vertical cap amunt», «tir horitzontal», «tir oblic»…) i, a sota, una explicació d’una o dues frases. En arribar a terra, un segell en forma de cartell marca «A TERRA!» (amb el temps de vol i, a Parabòlic, l’abast) o «ALHORA!» quan dos objectes arriben junts.
- **Les gràfiques.** «Altura en funció del temps» i «Velocitat en funció del temps» al mode Vertical; «Posició en funció del temps» (x i y) i «Velocitat en funció del temps» (vₓ i vᵧ) al mode Parabòlic; amb «Comparar», una corba per objecte. El botó ⤢ de cada gràfica l’amplia sobre l’escena, amb una quadrícula més fina i la lectura del valor a cada instant; es torna amb ✕ o amb la tecla Esc. La línia vertical marca l’instant actual i es pot arrossegar sobre qualsevol gràfica.
- **«Instant».** És sobre les gràfiques: el temps actual amb els botons − i +, que retrocedixen o avancen un punt de l’estela.
- **«Equacions».** Obre un tauler amb les equacions del llançament i els valors substituïts, per exemple, a «Des d’un terrat»: x = 12,99·t; y = 20 + 7,5·t − 4,9·t²; vᵧ = 7,5 − 9,8·t, i l’equació de la trajectòria y = 20 + 0,58·x − 0,029·x².
- **«Què tenen en comú?» («?»).** Resumix el moviment (MRU en horitzontal i MRUA en vertical) i cinc idees: sense aire tots els objectes cauen igual, l’acceleració és sempre g cap avall, al punt més alt només s’anul·la la velocitat vertical, els dos moviments són independents i l’aire trenca la paràbola.
- **«Reptes».** Un tauler amb cinc reptes que es desen només en aquell navegador: deixar anar la ploma i la bola d’acer alhora a la Lluna com a l’Apol·lo 15, trobar l’angle de més abast, aconseguir el mateix abast amb dos angles diferents, llançar en horitzontal i deixar anar una altra bola alhora, i encertar els quatre problemes de «Calcula i comprova». El botó «↺ Esborrar el que s’ha aconseguit» el buida.

Sense aire, la simulació fa servir les equacions exactes, de manera que els seus nombres coincidixen amb els d’un problema resolt a la llibreta amb g = 9,8 m/s².

## Ús a cada curs

A 4t d’ESO la simulació treballa la caiguda lliure i el tir vertical com a MRUA, la predicció de moviments a partir de les seues equacions i gràfiques i la idea que tots els cossos cauen igual quan no hi ha aire. A Física de 1r de Batxillerat treballa la composició de moviments: el tir horitzontal i el tir oblic com a suma d’un MRU i un MRUA independents. Al bloc de 1r a 3r d’ESO es pot fer servir de manera qualitativa (activitats 1 i 2 de la fitxa) per al saber «Predicció de les característiques fonamentals del moviment dels objectes a partir dels conceptes de la cinemàtica».

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

### 4t d’ESO: caiguda lliure i tir vertical

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La interacció: «Predicció i comprovació, utilitzant l’experimentació i el raonament logicomatemàtic, de les magnituds, equacions i gràfiques principals que descriuen el moviment d’un cos, per relacionar-lo amb situacions quotidianes i la millora de la qualitat de vida» i «Identificació i representació de les principals forces de l’entorn quotidià, com ara el pes, la normal, el fregament, la tensió o l’empenta, i el seu ús en l’explicació de fenòmens físics en diferents contextos».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians argumentant-lo amb models, lleis i teories), 2.2 (dissenyar procediments de recerca que impliquin la deducció, el treball experimental i el raonament logicomatemàtic), 3.1 (generar i usar dades de formats diversos, com taules i gràfiques, per interpretar i comunicar informació d’un procés físic) i 3.2 (utilitzar adequadament els sistemes d’unitats i les eines matemàtiques).

**Objectius.** Reconèixer la caiguda lliure i el tir vertical com a moviments rectilinis uniformement accelerats amb a = g cap avall. Explicar que, sense aire, tots els cossos cauen amb la mateixa acceleració, siga quina siga la seua massa. Calcular el temps de caiguda, l’altura màxima i la rapidesa en arribar a terra. Interpretar les gràfiques posició-temps i velocitat-temps d’un llançament vertical.

**Seqüència d’explicació (15–20 min).**

1. Mode «Vertical», exemple «Caiguda lliure» (45 m, 0 m/s), estela cada 0,2 s. Preguntar abans: cau sempre amb la mateixa rapidesa? Prémer «Llançar». Els punts de l’estela i les marques de la cinta són cada vegada més separats: en cada 0,2 s recorre més distància que en l’anterior. El tauler diu «CAU» i, en arribar, «A TERRA!»: 3,03 s, amb una rapidesa de 29,7 m/s (v = −29,7 m/s: el signe menys indica que baixa).
2. Triar la bola d’acer com a «Objecte», marcar «Comparar amb un altre objecte» (el segon és la ploma) i «Amb aire». La bola arriba en 3,05 s; la ploma, en 56,31 s. Preguntar: per què? Treure l’aire: «ALHORA!», juntes en 3,03 s. El que les separava era l’aire, no la massa. Canviar el lloc a «Lluna», que no té aire: cauen juntes en 7,50 s, com la ploma i el martell de l’Apol·lo 15. És el primer repte del tauler «Reptes».
3. Tornar a la «Terra» sense aire i obrir «Equacions». Comprovar a la pissarra que 45 = 4,9 · t² dona t = 3,03 s i que v = −9,8 · 3,03 = −29,7 m/s.
4. Exemple «Llançar cap amunt» (0 m, 20 m/s), amb «Pausar al punt més alt» a l’engranatge «Ajustos». Abans de llançar, preguntar què valen la velocitat i l’acceleració a dalt de tot. A la pausa, l’etiqueta diu «PUNT MÉS ALT», un anell marca «altura màxima 20,4 m · v = 0», la fletxa de la velocitat ha desaparegut (v = 0) i la de l’acceleració continua igual, cap avall. Han passat 2,04 s.
5. Prémer «Continua». La baixada és simètrica de la pujada: triga 2,04 s més i arriba a terra, als 4,08 s, amb una rapidesa de 20,0 m/s, la mateixa amb què va sortir. Mentre puja, la velocitat apunta cap amunt i l’acceleració cap avall: per això frena.
6. Mirar les gràfiques, sempre a la vista. «Altura en funció del temps» és una paràbola amb el màxim als 2,04 s; «Velocitat en funció del temps» és una recta de pendent −9,8 m/s² que passa de +20 a −20 m/s i talla l’eix en el mateix instant. Amb ⤢ s’amplia una d’elles, i arrossegant la línia de l’instant es llegix el valor de v en qualsevol moment. El pendent és el mateix pujant i baixant: l’acceleració no canvia.
7. Mode «Calcula i comprova», «Fins al balcó» i «Quant triga?». L’alumnat calcula a la llibreta, escriu el resultat i prem «Comprovar». Val la resposta amb un error de fins al 3 % o arrodonida a dues xifres significatives.

### Física de 1r de Batxillerat: composició de moviments

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers.** Cinemàtica: «Anàlisi, càlcul i representació gràfica de l’evolució temporal de les variables cinemàtiques en funció del temps en els diferents moviments que pot tenir un objecte, amb forces externes o sense: resolució de situacions reals relacionades amb la física i l’entorn quotidià» i «Descripció i argumentació de la relació de la trajectòria d’un moviment compost amb les magnituds que el descriuen».

**Criteris d’avaluació.** 1.2 (resoldre problemes plantejats a partir de situacions quotidianes aplicant les lleis i les teories científiques), 2.1 (formular i verificar hipòtesis mitjançant el treball experimental, la indagació i el raonament logicomatemàtic), 2.3 (integrar els models, les teories i les lleis de la física en la validació de les hipòtesis) i 3.2 (extreure, interpretar i expressar informació de formats diversos relativa a un procés concret).

**Objectius.** Descompondre la velocitat inicial en els seus components. Descriure el tir horitzontal i l’oblic com la composició d’un MRU en horitzontal i un MRUA en vertical, independents entre si. Escriure les equacions x(t) i y(t) i obtenir-ne el temps de vol, l’altura màxima i l’abast. Justificar per què dos angles complementaris donen el mateix abast des del terra i per què l’aire reduïx l’abast i l’angle òptim.

**Seqüència d’explicació (15–20 min).**

1. Mode «Parabòlic», exemple «Tir horitzontal» (20 m, 10 m/s, 0°). Mirar les dues cintes mètriques: les marques de la cinta del terra queden igual de separades (MRU, 10 m/s, és a dir, 2 m cada 0,2 s) i les de la cinta vertical, cada vegada més separades (MRUA), igual que en una caiguda lliure.
2. Marcar «Deixar anar una altra bola alhora». Preguntar abans quina arribarà primer. Arriben juntes, en 2,02 s («ALHORA!»), perquè el temps de caiguda només depèn de l’altura; les línies de punts uneixen les dues boles a la mateixa altura a cada instant. La bola llançada cau a 20,2 m del peu de l’edifici.
3. Amb els vectors i els components: vₓ no canvia en tot el vol; vᵧ creix cap avall 9,8 m/s cada segon. En arribar, vₓ = 10,0 m/s i vᵧ = −19,8 m/s (cap avall), i la rapidesa és |v| = √(10² + 19,8²) = 22,2 m/s.
4. Exemple «Des del terra» (0 m, 20 m/s, 45°), amb «Pausar al punt més alt». A la cima la velocitat no és zero: queda vₓ = 14,1 m/s, horitzontal. Només al tir vertical s’atura del tot. Altura màxima 10,2 m, abast 40,8 m, temps de vol 2,89 s.
5. Marcar «Conservar les trajectòries anteriors» i llançar a 30°, 45° i 60° amb 20 m/s. 30° i 60° cauen al mateix punt, 35,3 m: són angles complementaris i sin(2α) és igual per als dos. 45° arriba més lluny. Comprovar-ho amb x = v₀² · sin(2α) / g. És el repte «Angles bessons» del tauler «Reptes».
6. Marcar «Amb aire» amb la pilota de tennis. L’abast a 45° baixa de 40,8 m a 25,7 m, la trajectòria es torna asimètrica (baixa més costeruda del que va pujar) i la línia discontínua recorda la paràbola sense aire. Amb aire, l’angle que arriba més lluny baixa a uns 40°.
7. Exemple «Des d’un terrat» (20 m, 15 m/s, 30°) amb «Amagar els resultats (per predir-los)». Plantejar el problema: temps de vol, altura màxima i abast. Resoldre’l, treure la marca i comprovar: 2,93 s, 22,9 m i 38,0 m. Per acabar, els problemes «A la diana» i «Dos angles» de «Calcula i comprova».

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que els cossos pesants cauen abans i la confusió entre velocitat i acceleració al punt més alt. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Els objectes pesants cauen més de pressa» | Sense aire, tots cauen amb la mateixa acceleració g; el que els separa és el fregament amb l’aire | Comparar ploma i bola d’acer des de 45 m: amb aire, 56 s davant de 3 s; sense aire, juntes en 3,03 s («ALHORA!»). A la Lluna, juntes en 7,50 s |
| «Al punt més alt l’acceleració és zero, perquè l’objecte està aturat» | L’acceleració és g cap avall en tot el vol, també a dalt; el que s’anul·la és la velocitat vertical | «Pausar al punt més alt» amb els vectors: la fletxa de l’acceleració no canvia, i a la gràfica «Velocitat en funció del temps» la recta té el mateix pendent abans i després |
| «Mentre puja, la força del llançament l’empeny cap amunt» | En deixar-lo anar, l’única força (sense aire) és el pes; puja perquè porta velocitat, i frena perquè l’acceleració va en contra | Vectors a «Llançar cap amunt»: velocitat cap amunt cada vegada més curta i acceleració sempre cap avall |
| «Al tir parabòlic, al punt més alt la velocitat és zero» | Només s’anul·la vᵧ; vₓ continua igual | «Des del terra» amb pausa a la cima: queda la fletxa horitzontal i el tauler marca vₓ = 14,1 m/s i «La velocitat no és zero» |
| «Una bala disparada en horitzontal triga més a caure que una que es deixa anar» | Els dos moviments són independents: el temps de caiguda només depèn de l’altura | «Deixar anar una altra bola alhora»: les dues arriben juntes, i les línies de punts les uneixen a la mateixa altura a cada instant |
| «L’objecte va recte i després cau de cop» | La trajectòria és una paràbola des del primer instant, perquè g actua des del principi | Estela cada 0,1 s al tir horitzontal i marques de les cintes: la cinta vertical comença a marcar caiguda des del llançament |
| «Amb 45° s’arriba sempre més lluny» | Només des del terra i sense aire; amb altura inicial o amb aire, l’angle òptim és menor | «Conservar les trajectòries anteriors»: amb aire, 40° arriba una mica més lluny que 45°; des del terrat, 30° supera 45° |
| «La velocitat i la rapidesa són el mateix» | La velocitat té direcció i signe; la rapidesa és el seu valor sense signe | En una caiguda, v surt negativa (−29,7 m/s) i el tauler diu «amb una rapidesa de 29,7 m/s»; a Parabòlic, el tauler dona la rapidesa com el mòdul de v |

## Simplificacions que convé conèixer

La simulació prioritza que els nombres coincideixin amb els d’un problema de classe i que es veja amb claredat la composició de moviments. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **g constant i Terra plana.** Es pren g = 9,8 m/s² en tota la trajectòria i el terra és pla. Per a altures d’unes centenes de metres la diferència amb la realitat és inapreciable.
2. **L’objecte és un punt i es dibuixa gran.** No gira ni rebota: s’atura en tocar el terra. No hi ha efecte Magnus (el que corba una pilota amb efecte). Els objectes es dibuixen més grans que a escala, com avisa la franja de l’escena, perquè es vegen.
3. **Un model d’aire senzill.** Amb aire, el fregament és proporcional al quadrat de la velocitat i cada objecte queda definit per la seua velocitat límit: acer 105 m/s, pilota de bàsquet 20 m/s, tennis 22 m/s, ping-pong 9 m/s, paper 5 m/s i ploma 0,8 m/s. Són valors orientatius; una ploma real a més planeja i es balanceja, i el tauler ho avisa. Amb aire, la simulació calcula el moviment pas a pas i les equacions del tauler «Equacions» són les del mateix llançament sense aire.
4. **Només hi ha aire a la Terra.** La Lluna no té atmosfera, però Mart sí que en té una de molt tènue, que la simulació no té en compte. Júpiter no té superfície sòlida: l’escena imagina una plataforma i treu l’aire per comparar només el valor de g.
5. **Fletxes a escales diferents.** La velocitat i l’acceleració no es mesuren en les mateixes unitats, així que la seua longitud relativa no significa res. El que importa és la direcció i com canvia cadascuna.
6. **Les marques de les cintes són una construcció.** Separen els dos moviments que formen el tir, però no existixen a la realitat.
7. **Tolerància a «Calcula i comprova».** A «Fins al balcó» i «Quant triga?» es dona per bona la resposta amb un error de fins al 3 %. A «A la diana» i «Dos angles», caure a menys de 0,5 m del centre de la diana (que fa 1 m de diàmetre). En tots val també la resposta arrodonida a dues xifres significatives.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/caida-libre/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Abans de començar, activitats 1 i 2 (sense els càlculs), Revisa les teues idees | Mitja sessió |
| 4t d’ESO | Activitats 1 a 4, Aplica el que has après (1 a 3) i els reptes «Fins al balcó» i «Quant triga?» | Una sessió de 50–55 minuts, o dues si es fan a classe els problemes |
| Física de 1r de Batxillerat | Activitat 1 com a repàs, activitats 5 a 7, Aplica el que has après (4 i 5) i Per ampliar | Una o dues sessions |

La taula d’«Abans de començar» recull cinc idees prèvies sobre la caiguda dels cossos. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». Amb aire, la ploma triga gairebé un minut a caure des de 45 m: quan ja s’ha vist que la bola arriba molt abans, es pot fer clic a la gràfica, al final de l’eix del temps, per saltar al final, o prémer «Reiniciar».

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: sense aire cauen juntes (activitat 1). b) Falsa: l’acceleració és g cap avall també al punt més alt (activitat 3). c) Vertadera: puja i baixa amb la mateixa rapidesa al mateix nivell (activitat 3). d) Falsa: arriben alhora (activitat 5). e) Falsa: a la cima només s’anul·la la velocitat vertical (activitat 6) |
| Activitat 1 | Amb aire: la bola d’acer triga 3,05 s i la ploma 56,31 s (gairebé un minut). Sense aire: les dues, 3,03 s. A la Lluna: 7,50 s les dues. El que fa caure diferent la ploma és l’aire, no la seua massa: sense aire, tots els objectes cauen amb la mateixa acceleració |
| Activitat 2 | Els punts de l’estela són cada vegada més separats: en cada interval recorre més distància, així que la rapidesa augmenta. Velocitats: 0, −9,8, −19,6 i −29,4 m/s als 0, 1, 2 i 3 s (el signe menys indica que baixa). t = 3,03 s i rapidesa 29,7 m/s. 45 = ½ · 9,8 · t², t = √(90 / 9,8) = 3,03 s; rapidesa = 9,8 · 3,03 = 29,7 m/s. La rapidesa augmenta 9,8 m/s cada segon: això és g |
| Activitat 3 | Altura màxima 20,4 m en 2,04 s; torna a terra en 4,08 s amb una rapidesa de 20,0 m/s. Al punt més alt v = 0 i l’acceleració continua sent 9,8 m/s² cap avall. Mentre puja, la velocitat va cap amunt i l’acceleració cap avall, per això frena. h = v₀² / (2g) = 400 / 19,6 = 20,4 m; t = v₀ / g = 2,04 s |
| Activitat 4 | «Altura en funció del temps» és una paràbola (corba) amb el màxim als 2,04 s. «Velocitat en funció del temps» és una recta que baixa: passa de +20 a −20 m/s i talla l’eix als 2,04 s. El pendent és −9,8 m/s², l’acceleració, i és el mateix en pujar i en baixar |
| Activitat 5 | Arriben alhora, en 2,02 s. Les marques de la cinta horitzontal són igual de separades (MRU) i les de la cinta vertical, cada vegada més separades (MRUA). La bola llançada cau a 20,2 m. El moviment horitzontal no afecta el vertical: el temps de caiguda només depèn de l’altura |
| Activitat 6 | A la cima, vᵧ = 0 i vₓ = 14,1 m/s: la velocitat no és zero, és horitzontal. vₓ és igual en tot el vol. L’acceleració continua sent g cap avall. Altura màxima 10,2 m, temps de vol 2,89 s i abast 40,8 m |
| Activitat 7 | Sense aire: 15°, 30° i 45° donen 20,4 m, 35,3 m i 40,8 m; 60° i 75°, 35,3 m i 20,4 m. Els angles complementaris donen el mateix abast perquè sin(2α) = sin(180° − 2α). El màxim, a 45°. Amb aire i la pilota de tennis: 35°, 25,4 m; 40°, 25,9 m; 45°, 25,7 m. Els abasts baixen molt i el millor angle és menor, uns 40° |
| Aplica el que has après | 1) t = √(2 · 80 / 9,8) = 4,04 s; rapidesa 9,8 · 4,04 = 39,6 m/s (v = −39,6 m/s). 2) h = 15² / 19,6 = 11,5 m; t de pujada = 15 / 9,8 = 1,53 s; vol 3,06 s. 3) A la Lluna, t = √(2 · 45 / 1,6) = 7,5 s, davant de 3,03 s a la Terra: g és unes sis vegades menor. 4) t = √(2 · 1,25 / 9,8) = 0,505 s; v₀ = 6 / 0,505 = 11,9 m/s. 5) vₓ = 25 · 0,80 = 20 m/s; vᵧ = 25 · 0,60 = 15 m/s; h = 15² / 19,6 = 11,5 m; t = 2 · 15 / 9,8 = 3,06 s; x = 20 · 3,06 = 61,2 m (la simulació, amb l’angle exacte de 37°, dona 61,3 m) |
| Per ampliar | 1) x = 15 · cos 30° · t = 13,0 · t; y = 20 + 7,5 · t − 4,9 · t². 2) y = 0 → 4,9 t² − 7,5 t − 20 = 0, t = 2,93 s; x = 38,0 m; altura màxima 20 + 7,5² / 19,6 = 22,9 m. 3) En arribar, vₓ = 13,0 m/s i vᵧ = 7,5 − 9,8 · 2,93 = −21,2 m/s; rapidesa 24,8 m/s, la mateixa que dona la conservació de l’energia: √(15² + 2 · 9,8 · 20) = 24,8 m/s. 4) Des de 20 m, a 45° l’abast és 35,8 m, menys que a 30°: amb altura inicial l’angle òptim és menor de 45° |
