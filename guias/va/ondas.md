# Guia docent: simulació d’ones

## Fitxa ràpida

La simulació d’ones és una escena en què un vibrador fa vibrar una corda amb una cinta lligada o una molla d’acer, i l’ona avança cap a la dreta sobre una regla de 4 m amb un cronòmetre. Distingix les ones transversals de les longitudinals, mesura al mateix dibuix l’amplitud i la longitud d’ona, i relaciona període, freqüència i velocitat de propagació. La cinta P (o l’espira P) permet veure que l’ona transporta energia, però no matèria. A Catalunya s’usa al bloc de 1r a 3r d’ESO, amb la transferència d’energia en forma de llum i so; amb el botó «Batxillerat» servix també per al moviment ondulatori de Física de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-ondas](https://jrgrijota.github.io/simulacion-ondas/) |
| Cursos | 1r a 3r d’ESO i 2n de Batxillerat (Física) |
| Matèria | Física i Química (1r a 3r d’ESO) i Física (2n de Batxillerat) |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. En pantalles estretes l’escena queda a dalt i a sota, en una sola columna, els controls, el tauler d’estat i l’energia (o les gràfiques); per explicar és millor una pantalla gran |
| Coneixements previs | Per a l’ESO, la velocitat com a espai entre temps i la idea que l’energia es transferix. Per a 2n de Batxillerat, el moviment harmònic simple i la funció sinus |
| Accessibilitat | Quatre temes a «Configuració» (SimulaCiencia, Fosc, Clar i Alt contrast), «Ritme» «normal», «meitat» i «quarta part», pantalla completa i tecla R per reiniciar. Els canvis de mode i el que diu el tauler d’estat els llegixen els lectors de pantalla |

## Com funciona la simulació

La pantalla és una escena amb quatre zones. A dalt, la capçalera: el carril de mode («Transversal · corda», «Longitudinal · molla» i «Compara»), el carril de nivell («ESO» i «Batxillerat»), el botó «?» amb l’ajuda «Què és una ona?», «★ Reptes» i l’engranatge «Configuració». A sota, la fila del focus: «Focus» amb «Ona contínua» i «Un pols», el botó «Emet un pols», una frase guia, «Pausa» i «Reinicia». Després, l’escena amb la regla i el cronòmetre i, a baix, tres columnes: els controls, el tauler d’estat i «Energia, sí; matèria, no» (ESO) o les dues gràfiques (Batxillerat).

| Mode | Què es veu |
| --- | --- |
| Transversal · corda | Una corda llarga i tensa, amb una cinta vermella lligada (la cinta P). A l’esquerra, el vibrador puja i baixa l’extrem; la corda es dibuixa a escala real sobre una regla de 0 a 4 m. Cada punt puja i baixa mentre l’ona avança cap a la dreta |
| Longitudinal · molla | Una molla llarga i tova, dibuixada amb les espires, i una espira marcada en vermell (l’espira P). El vibrador l’empeny i l’estira. Les espires van i vénen en la direcció de propagació i formen zones més juntes («compressió», vel blau) i més separades («rarefacció», vel taronja) |
| Compara | Les dues alhora, amb el mateix focus i el mateix medi: la corda a dalt i la molla a baix, amb una sola P (la cinta i l’espira són a la mateixa distància del vibrador) |

| Control | Rang i valor inicial | Què fa |
| --- | --- | --- |
| «Focus»: «Ona contínua» / «Un pols» | Inicial: «Ona contínua» | Amb «Un pols» s’activa «Emet un pols». En triar «Un pols», o en prémer «Reinicia», ja surt un pols. Un pols és un cicle complet: una cresta i una vall (a la molla, una compressió i una rarefacció) |
| «Amplitud A» | 0,05 a 0,30 m; inicial 0,20 m | La fixa el vibrador. Quan es canvia, el canvi surt del focus i avança: durant uns segons conviuen l’ona antiga i la nova |
| «Freqüència f» | 0,25 a 2,00 Hz; inicial 1,00 Hz | Igual que l’amplitud. Canvia λ, no la velocitat |
| «Velocitat v» | 0,5 a 3,0 m/s; inicial 1,50 m/s. Extrems «corda fluixa» i «molt tensa» (a la molla, «molla tova» i «molla dura») | La fixa el medi. Canviar-la és canviar de corda o de molla: el rètol del tauler diu «UNA ALTRA CORDA» o «UNA ALTRA MOLLA» i l’ona torna a començar des del vibrador |
| Punt P | De 0 a 4 m, a salts de 0,1 m; inicial 0,5 m | S’arrossega la cinta P (o l’espira P) per l’escena. També amb el teclat: el control «Posició del punt P» rep el focus amb la tecla Tab i es mou amb les fletxes |
| «Distància de P a Q · Δx» (només Batxillerat) | 0 a 3 m, a salts de 0,05 m; inicial 0,75 m | Separa el segon punt Q de P. Els botons «λ / 4», «λ / 2» i «λ» posen Δx en esta fracció de la longitud d’ona. Q també s’arrossega per l’escena |
| «Pausa» / «Continua» i «Reinicia» | — | «Reinicia» deixa el medi en repòs i torna a llançar l’ona des del focus: es veu avançar el front (línia discontínua amb el rètol «front») fins al final de la regla. La tecla R fa el mateix |
| «Configuració» (engranatge) | «Ritme»: «normal» (inicial), «meitat» o «quarta part». «Mostra λ, A, crestes i valls» activat | «Ritme» fa que l’escena avanci més a poc a poc; el cronòmetre marca sempre el temps de l’ona i no el real (amb «quarta part», 1 s del cronòmetre són 4 s reals). La casella amaga o mostra les cotes i els rètols. També: «Pantalla completa» i «Tema visual» |

Elements de l’escena i del tauler que sostenen l’explicació:

- **Les cotes.** La longitud d’ona es mesura entre dues crestes consecutives (o dues compressions) i es retola amb el seu valor, per exemple «λ = 1,50 m». Una fletxa vermella marca l’amplitud A des de la línia d’equilibri fins a una cresta. Si la longitud d’ona és més gran que uns 2 m, de vegades no hi caben dues crestes a la regla i la cota no es veu; el valor continua al tauler.
- **La cinta P (o l’espira P).** Va en vermell, amb una ratlla discontínua que marca el seu recorregut (de −A a +A). Sempre torna al seu lloc. Quan un pols acaba de passar per P aparix el segell «ENERGIA SÍ, MATÈRIA NO».
- **El tauler d’estat.** Un rètol de color («L’ONA AVANÇA», «L’ONA ARRIBA A P», «TOTA LA CORDA VIBRA», «UN POLS», «EL POLS AVANÇA», «EL POLS JA HA PASSAT PER P», «MATEIX FOCUS, MATEIX MEDI», «MÉS ENERGIA», «λ S’ESCURÇA», «UNA ALTRA CORDA»…) diu què està passant i a sota ho explica en dues o tres frases. Reacciona a l’últim control que es toca.
- **ESO: a baix del tauler.** A, λ, T, f i v amb les seues unitats i, a sota, el càlcul v = λ · f amb els valors del moment («1,50 m · 1,00 Hz = 1,50 m/s»). Amb un pols, en lloc del càlcul posa «el pols fa 1,50 m i dura 1,00 s».
- **ESO: «Energia, sí; matèria, no».** «L’ona ha avançat» (o «El pols ha avançat») davant de «La cinta P s’ha mogut cap a la dreta» (que sempre marca 0 m), i «Energia que transporta l’ona» (E ∝ A² · f²) en una barra lineal amb les marques E₀, 4 E₀ i 9 E₀. E₀ és l’energia amb A = 0,20 m i f = 1,00 Hz, i 9 E₀ el màxim (A = 0,30 m i f = 2,00 Hz).
- **Batxillerat: tauler.** «Equació (SI)» amb nombres (per exemple, «y(x, t) = 0,20 · sin(6,28 · t − 4,19 · x)»; a la molla, ξ en lloc de y), la pulsació ω i el nombre d’ona k, i «Desfasament P–Q: Δφ = k · Δx = 4,19 · 0,75 = 3,14 rad = π». El rètol de color diu si P i Q són «EN FASE», «EN OPOSICIÓ DE FASE» o «Q VA AMB RETARD», i quant triga l’ona a anar de P a Q.
- **Batxillerat: les gràfiques.** «Elongació – posició (foto a t = … s)», una foto de tota l’ona amb P, Q i la cota λ, i «Elongació – temps», els últims 8 s de P i Q amb la cota T i un requadre que dona l’elongació i la velocitat de vibració de P en aquell instant amb el seu màxim («màx. A · ω = 1,26»). El botó ⤢ de cada gràfica l’amplia sobre l’escena; ✕ o la tecla Esc la tornen al seu lloc. Al mode «Longitudinal · molla» es diuen «Desplaçament – posició…» i «Desplaçament – temps» i dibuixen ξ; a «Compara», «Posició: foto a t = … s» i «Respecte del temps».
- **L’ajuda «?».** El tauler «Què és una ona?» reunix quatre idees clau («Energia, sí; matèria, no.», transversal i longitudinal, «El focus fixa A i f; el medi fixa v.» i el so), les fórmules del nivell (T = 1 / f, v = λ · f, E ∝ A² · f²; al nivell de batxillerat, l’equació, ω, k, la velocitat de vibració i Δφ = k · Δx) i exemples d’ones transversals i longitudinals.
- **Els reptes.** «★ Reptes» obre cinc reptes opcionals: «Aconseguix una ona de λ = 0,50 m.», «Quadruplica l’energia sense tocar la freqüència.», «Fes que l’ona arribe al final de la regla en menys de 2 s.» (cal tocar «Velocitat v»), «Envia un pols i deixa que passe per P.» (amb el botó «Emet un pols») i «(Batxillerat) Posa P i Q en oposició de fase a la molla.». El que s’aconseguix es desa només en este navegador. No hi ha àlbum de segells.

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació treballa les ones com a transport d’energia, els dos tipus d’ona i les magnituds que les descriuen. A Física de 2n de Batxillerat treballa les gràfiques d’oscil·lació en funció de la posició i del temps, l’equació d’ona, la diferència entre velocitat de propagació i de vibració i el desfasament.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

A Catalunya les ones només aparixen a l’ESO al bloc de 1r a 3r, dins de l’energia. Els sabers de 4t d’ESO i de Física de 1r de Batxillerat no les tracten; a 4t la simulació només servix de repàs si el centre no les ha treballat abans.

### 1r a 3r d’ESO: les ones transporten energia

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** L’energia: «Experimentació amb materials d’ús quotidià de fenòmens de transferència d’energia en forma de llum i so» i «Formulació de qüestions i hipòtesis sobre l’energia, les manifestacions i les propietats per a l’elaboració d’explicacions amb relació als processos de canvi». Habilitats científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…» i «Ús del llenguatge científic, incloent-hi l’ús adequat de representacions, sistemes d’unitats i eines matemàtiques…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians relacionant-lo amb models, lleis i teories), 2.3 (portar a terme dissenys experimentals i interpretar-ne els resultats amb eines matemàtiques i tecnològiques) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

El currículum català no anomena l’amplitud, la longitud d’ona ni els tipus d’ona; entren en estudiar la «transferència d’energia en forma de llum i so». Si el grup encara no fa servir fórmules amb soltesa, els passos 3 a 5 es poden fer de manera qualitativa: més freqüència, ona més curta.

**Objectius.** Explicar que una ona és una pertorbació que transporta energia sense transportar matèria. Distingir ones transversals i longitudinals i posar-ne exemples. Identificar en un dibuix l’amplitud, la longitud d’ona, les crestes i les valls. Relacionar període, freqüència, longitud d’ona i velocitat amb T = 1 / f i v = λ · f.

**Seqüència d’explicació (15–20 min).**

1. Mode «Transversal · corda», «Focus»: «Un pols». En triar-lo ja surt un pols; «Emet un pols» en llança un altre. Arrossegar la cinta P al centre de la corda (marca 2 de la regla) i preguntar abans: la cinta viatjarà amb el pols? El pols passa i la cinta puja, baixa i torna al seu lloc; aparix el segell «ENERGIA SÍ, MATÈRIA NO». El que viatja és la pertorbació i, amb ella, l’energia. A «Energia, sí; matèria, no», «El pols ha avançat» arriba a més de 4 m i «La cinta P s’ha mogut cap a la dreta» continua a 0 m.
2. Passar a «Ona contínua» i prémer «Reinicia». El front avança a 1,50 m/s i triga uns 2,7 s a recórrer els 4 m (ho marca el cronòmetre). El rètol del tauler passa per «L’ONA ARRIBA A P» i «TOTA LA CORDA VIBRA»; «L’ona ha avançat» arriba a 4,00 m i la cinta, a 0 m.
3. Llegir les cotes: amplitud 0,20 m i longitud d’ona 1,50 m, entre dues crestes. Per al període, triar «quarta part» a «Ritme» i mirar el cronòmetre: la cinta P triga 1,00 s (de l’ona; 4 s reals) a fer una oscil·lació completa. Amb f = 1,00 Hz, una oscil·lació per segon.
4. Pujar «Freqüència f» a 2,00 Hz. El canvi surt del focus: l’ona nova, més atapeïda, avança i empeny l’antiga. El rètol diu «λ S’ESCURÇA» i la cota passa a λ = 0,75 m: amb el doble de freqüència, la meitat de longitud d’ona. Comprovar-ho al tauler: 0,75 m · 2,00 Hz = 1,50 m/s. La velocitat no ha canviat perquè el medi és el mateix.
5. Tornar a 1,00 Hz i pujar «Velocitat v» a 3,0 m/s. El rètol diu «UNA ALTRA CORDA» i l’ona torna a començar: λ = 3,00 m. Explicar que la velocitat depèn del medi (una corda més tensa, el so a l’aire o a l’aigua) i la freqüència, del focus.
6. Energia: amb A = 0,10 m la barra marca «0,25 E₀»; amb A = 0,20 m, «1,00 E₀». Amb el doble d’amplitud, quatre vegades més energia. Relacionar-ho amb un terratrèmol o amb el volum d’un altaveu. Amb f = 2,00 Hz i A = 0,20 m, «4,00 E₀».
7. Mode «Longitudinal · molla» i després «Compara». Les espires de la molla vibren en la mateixa direcció en què avança l’ona. Les crestes i les valls de la corda es corresponen amb compressions i rarefaccions de la molla, i la longitud d’ona es mesura igual, entre dues compressions. Obrir «?» i repassar els exemples: la llum és transversal; el so, longitudinal. Per tancar, proposar els reptes de la llista.

### Física de 2n de Batxillerat: moviment ondulatori

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Vibracions i ones: «Estudi del moviment oscil·latori: obtenció i descripció de l’evolució temporal de les variables cinemàtiques d’un cos oscil·lant i conservació d’energia en estos sistemes» i «Moviment ondulatori: anàlisi i obtenció de les gràfiques d’oscil·lació en funció de la posició i del temps, de l’equació d’ona que el descriu i de la relació amb el moviment harmònic simple. Estudi dels diferents tipus de moviments ondulatoris a la natura».

**Criteris d’avaluació.** 1.2 (resoldre problemes plantejats a partir de situacions quotidianes de manera experimental i analítica), 2.1 (analitzar i comprendre l’evolució dels sistemes naturals amb models, lleis i teories de la física), 3.2 (utilitzar amb rigor les unitats del SI i elaborar i interpretar gràfiques que relacionin variables físiques) i 5.2 (reproduir en laboratoris, reals o virtuals, processos físics modificant les variables que els condicionen).

El currículum català no anomena la velocitat de vibració ni el desfasament; entren en l’«equació d’ona» i en la seua «relació amb el moviment harmònic simple».

**Objectius.** Escriure l’equació d’una ona harmònica a partir d’A, f i v. Interpretar la gràfica y(x) com una foto de l’ona i la gràfica y(t) com el moviment harmònic simple d’un punt. Distingir la velocitat de propagació de la velocitat de vibració. Calcular el desfasament entre dos punts i reconèixer quan vibren en fase o en oposició.

**Seqüència d’explicació (15–20 min).**

1. Prémer «Batxillerat» amb els valors inicials (A = 0,20 m, f = 1,00 Hz, v = 1,50 m/s). Calcular a la pissarra ω = 2π f = 6,28 rad/s, λ = v / f = 1,50 m i k = 2π / λ = 4,19 rad/m, i comprovar-ho a «Equació (SI)»: y(x, t) = 0,20 · sin(6,28 · t − 4,19 · x).
2. Comparar les dues gràfiques. A «Elongació – posició» la distància entre dues crestes és λ; a «Elongació – temps» la distància entre dos màxims de P és T. Amb ⤢ s’amplia cadascuna. Cada punt del medi fa un moviment harmònic simple; l’ona és este moviment repetit amb retard.
3. Velocitat de vibració: A ω = 1,26 m/s, diferent de v = 1,50 m/s. Pausar i mirar el requadre d’«Elongació – temps»: quan P passa per la posició d’equilibri la seua velocitat de vibració és màxima («màx. A · ω = 1,26»); en una cresta és zero. Pujar l’amplitud a 0,30 m: v no canvia, la velocitat màxima de vibració passa a 1,88 m/s.
4. Desfasament. Amb Δx = 0,75 m (λ / 2), «Desfasament P–Q» dona 3,14 rad = π, el rètol diu «EN OPOSICIÓ DE FASE» i a les dues gràfiques P i Q van sempre al contrari. Prémer «λ»: Δφ = 6,28 rad = 2π, «EN FASE», i les corbes se superposen. Amb «λ / 4», Q va un quart de període (0,25 s) per darrere de P i Δφ = 1,57 rad (el control mostra Δx = 0,38 m, que és 0,375 m arrodonit).
5. Problema: a quina distància mínima són dos punts en oposició si f = 2,00 Hz i v = 3,0 m/s? λ = 1,50 m i Δx = 0,75 m. Posar estos valors (en canviar v l’ona torna a començar) i comprovar-ho amb el botó «λ / 2».
6. Mode «Longitudinal · molla»: la gràfica passa a dir-se «Desplaçament – posició» i representa ξ, el desplaçament al llarg de la direcció de propagació. Les compressions són on la corba ξ(x) passa per zero baixant. La mateixa equació descriu els dos tipus d’ona; el que canvia és la direcció de la vibració. El repte «(Batxillerat) Posa P i Q en oposició de fase a la molla.» es resol amb «λ / 2». Enllaçar amb el saber de fenòmens ondulatoris: el so és una ona longitudinal i les seues qualitats (intensitat, to) depenen de l’amplitud i de la freqüència.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que la matèria viatja amb l’ona i la confusió entre la velocitat de l’ona i la de les partícules. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Les partícules viatgen amb l’ona» | Cada partícula oscil·la al voltant de la seua posició; viatgen la pertorbació i l’energia | Arrossegar P al centre i emetre un pols: la cinta puja, baixa i torna al seu lloc. La fila «La cinta P s’ha mogut cap a la dreta» marca sempre 0 m |
| «Si moc el focus més ràpid, l’ona va més ràpid» | La velocitat depèn del medi; la freqüència canvia la longitud d’ona | Passar d’1 a 2 Hz: v continua a 1,50 m/s i λ baixa d’1,50 a 0,75 m |
| «Una ona més alta va més ràpid o és més llarga» | L’amplitud no canvia v ni λ; canvia l’energia | Pujar A de 0,10 a 0,30 m: λ i v iguals, l’energia passa de 0,25 E₀ a 2,25 E₀ |
| «La velocitat de l’ona i la de les partícules són la mateixa» | Són diferents: v = λ · f; la vibració té velocitat màxima A ω | Batxillerat: 1,50 m/s davant d’1,26 m/s, i la segona canvia amb A i la primera no |
| «En una ona longitudinal no hi ha longitud d’ona ni amplitud» | Té les mateixes magnituds: λ entre dues compressions i A en la direcció de propagació | Mode «Compara»: la mateixa cota λ a la corda i a la molla |
| «La gràfica y(x) és el camí que seguix una partícula» | y(x) és una foto de tot el medi; el moviment d’un punt és y(t) | Comparar les dues gràfiques de batxillerat i mirar com es mou P a l’escena |
| «Un canvi al focus canvia tota l’ona alhora» | El canvi triga a arribar a cada punt, perquè viatja a la velocitat v | Canviar la freqüència amb l’ona en marxa: durant uns segons conviuen la λ antiga i la nova |
| «Una ona més ràpida és una ona amb més freqüència» | La freqüència la fixa el focus i la velocitat, el medi | Pujar «Velocitat v» amb f fixa: λ creix i f no canvia |

## Simplificacions que convé conèixer

La simulació prioritza que es vegen amb claredat les magnituds de l’ona. Per això tracta el medi com a ideal i tria escales que es puguen seguir amb la vista. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **Sense esmorteïment ni reflexions.** L’ona no perd energia en avançar i la corda («la corda continua →») continua més enllà de la regla sense tornar-la: no hi ha ones reflectides ni estacionàries. En una corda real l’ona s’atenua i rebota a l’extrem.
2. **Escales de laboratori lent.** Les freqüències (0,25–2 Hz) i les velocitats (0,5–3 m/s) s’han triat per seguir l’ona amb la vista. Són raonables per a una corda o una molla llargues, però el so a l’aire va a uns 340 m/s i les seues freqüències audibles van de 20 a 20 000 Hz.
3. **Desplaçaments de la molla reduïts.** A la molla, quan A · k és gran, els desplaçaments es dibuixen a escala reduïda perquè les espires no es creuen, i l’escena ho indica («Desplaçaments dibuixats al 72 % perquè les espires no es creuen»; amb A = 0,30 m i f = 1,00 Hz, al 48 %). Les cotes de λ continuen sent exactes. La corda sí que es dibuixa a escala real: A es mesura amb la mateixa regla que λ.
4. **L’energia és relativa.** La barra usa E ∝ A² · f² i no dona joules, perquè l’energia real depèn també de la massa del medi i de la velocitat. Està en escala lineal: amb el doble d’amplitud, el quàdruple de barra; el màxim és 9 E₀ (A = 0,30 m i f = 2,00 Hz).
5. **Canviar la velocitat és canviar de medi.** L’escena no estira l’ona que ja viatjava: canvia de corda (o de molla) i l’ona torna a començar des del vibrador. En la realitat, una ona que passa a un altre medi canvia de velocitat i de longitud d’ona només a partir de la frontera, i la freqüència es conserva.
6. **Un pols és un cicle complet.** Té sempre la forma d’un sol cicle de sinus, una cresta i una vall (una compressió i una rarefacció), amb longitud λ = v / f i durada T = 1 / f. Un pols real pot tenir qualsevol forma.
7. **L’equació només descriu l’ona contínua.** Mentre conviuen una ona antiga i una de nova, el tauler avisa fins on val («Equació (SI): val fins a x = … m, on ha arribat l’últim canvi»); amb un pols, només val mentre passa.
8. **La molla i la corda compartixen la mateixa ona.** Es dibuixa el mateix moviment amb l’elongació y(x, t) a la corda i el desplaçament ξ(x, t) a la molla. L’ombrejat de compressions i rarefaccions surt d’esta mateixa ona (la deformació de la molla és proporcional a la velocitat de vibració dividida per v); no es calcula cap pressió.
9. **No tracta la naturalesa de la llum.** Les ones electromagnètiques aparixen només com a exemple d’ona transversal. La naturalesa de la llum i l’espectre electromagnètic són sabers de Vibracions i ones de Física de 2n de Batxillerat, i la dualitat ona-corpuscle, de Física relativista, quàntica, nuclear i de partícules; es treballen amb la simulació d’espectres atòmics.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/ondas/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, així que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la. Les activitats 4 i 5 proposen un repte opcional de l’escena.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Fitxa completa excepte Per ampliar | Una sessió de 50–55 minuts, o dues si es fan a classe els problemes |
| 2n de Batxillerat Física | Activitats 3 i 5 com a repàs i Per ampliar | Una sessió |

La taula d’«Abans de començar» recull cinc idees prèvies sobre les ones. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». En canviar la freqüència, l’ona nova triga uns segons a omplir la corda: convé esperar que arribe al final abans de llegir λ al dibuix. Amb λ = 3,00 m (0,50 Hz, o 3,0 m/s amb 1,00 Hz) la cota de vegades no cap a la regla: el valor es llegix al tauler.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Cada tros de corda oscil·la i torna al seu lloc (activitat 1). b) La velocitat depèn del medi; si mous el focus més ràpid, baixa la longitud d’ona (activitat 3). c) L’amplitud no canvia la velocitat; canvia l’energia (activitat 5). d) Té λ entre dues compressions i amplitud al llarg de la direcció de propagació (activitat 6). e) L’aigua puja i baixa; el que arriba a la platja és l’energia (activitat 1 i problema 4) |
| Activitat 1 | La cinta P puja, baixa i torna al seu lloc; «La cinta P s’ha mogut cap a la dreta» marca 0 m. El pols arriba fins al final de la corda («El pols ha avançat» passa de 4 m) i surt el segell «ENERGIA SÍ, MATÈRIA NO». Viatja la pertorbació i, amb ella, l’energia. Una ona és una pertorbació que es propaga per un medi i transporta energia sense transportar matèria |
| Activitat 2 | A = 0,20 m (de la línia d’equilibri a una cresta); λ = 1,50 m (entre dues crestes); T = 1,00 s (una oscil·lació de P; amb «quarta part» es veu en 4 s reals); f = 1,00 Hz; v = 1,50 m/s (el front triga uns 2,7 s a recórrer els 4 m). T = 1 / 1,00 = 1,00 s i v = 1,50 · 1,00 = 1,50 m/s. 1 Hz és una oscil·lació cada segon |
| Activitat 3 | 0,50 Hz: T = 2,00 s, λ = 3,00 m. 1,00 Hz: T = 1,00 s, λ = 1,50 m. 2,00 Hz: T = 0,50 s, λ = 0,75 m. v = 1,50 m/s i λ · f = 1,50 m/s als tres casos. La velocitat no canvia; com més freqüència, menys longitud d’ona. El canvi surt del focus i avança a la velocitat de l’ona, així que durant uns segons conviuen l’ona antiga i la nova |
| Activitat 4 | λ = 1,00 m amb 1,0 m/s, 1,50 m amb 1,5 m/s i 3,00 m amb 3,0 m/s. La freqüència (i el període) la fixa el focus; la velocitat, el medi; la longitud d’ona depèn de tots dos. Exemples: el so en passar de l’aire a l’aigua va més ràpid; la llum en passar de l’aire al vidre va més a poc a poc; una onada que arriba a aigües poc profundes. Repte: λ = v / f = 0,50 m, per exemple amb f = 2,00 Hz i v = 1,0 m/s, o amb f = 1,00 Hz i v = 0,5 m/s |
| Activitat 5 | v = 1,50 m/s en tots els casos. λ = 1,50 m amb 1,00 Hz i 0,75 m amb 2,00 Hz. Energia: 0,25 E₀ amb 0,10 m, 1,00 E₀ amb 0,20 m, 2,25 E₀ amb 0,30 m i 4,00 E₀ amb 2,00 Hz. L’amplitud no canvia v ni λ: canvia l’energia, que és proporcional a A² · f². Si es duplica l’amplitud, l’energia es multiplica per quatre: un altaveu més fort mou més l’aire; un terratrèmol de més amplitud destruïx molt més. Repte: l’amplitud ha de passar de 0,10 a 0,20 m (el doble) amb f = 1,00 Hz |
| Activitat 6 | Corda: les partícules vibren amunt i avall, perpendiculars a l’avanç de l’ona. Molla: vibren endavant i endarrere, en la mateixa direcció en què avança l’ona. Les crestes es corresponen amb compressions (partícules juntes) i les valls amb rarefaccions (separades). λ = 1,50 m a totes dues. So: longitudinal. Llum: transversal. Corda de saltar: transversal. Molla que s’estira i es comprimix: longitudinal |
| Aplica el que has après | 1) T = 1 / 5 = 0,20 s; v = 0,40 · 5 = 2,0 m/s. 2) λ = 340 / 440 ≈ 0,77 m. 3) f = 10 / 20 s = 0,5 Hz; T = 2 s; v = 3 · 0,5 = 1,5 m/s. 4) L’ona és una pertorbació que transporta energia, no aigua: el vaixell, com cada partícula d’aigua, puja i baixa al voltant de la seua posició |
| Per ampliar | 1) ω = 2π · 1 = 6,28 rad/s; λ = 1,50 m; k = 2π / 1,50 = 4,19 rad/m; y(x, t) = 0,20 · sin(6,28 · t − 4,19 · x) (SI). 2) A · ω = 0,20 · 6,28 = 1,26 m/s, diferent de v = 1,50 m/s. Amb A = 0,30 m, A · ω = 1,88 m/s i v no canvia. 3) «λ / 2»: Δφ = π rad = 3,14 rad, en oposició de fase, corbes oposades. «λ»: Δφ = 2π rad = 6,28 rad (equival a 0), en fase, corbes superposades |
