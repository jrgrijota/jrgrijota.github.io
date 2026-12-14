# Guia docent: simulació de velocitat de reacció

## Fitxa ràpida

La simulació és una escena de la reacció A + B → C: un matràs amb termòmetre i cronòmetre i, al costat, un model ampliat amb les molècules que xoquen. Permet variar la temperatura, la concentració, els catalitzadors i la forma de les molècules, i té un mode propi per veure un sol xoc. A Catalunya el seu ús principal és a 4t d’ESO i a Química de 2n de Batxillerat, amb aplicacions al bloc de 1r a 3r d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-velocidad-reaccion](https://jrgrijota.github.io/simulacion-velocidad-reaccion/) |
| Cursos | 4t d’ESO i Química de 2n de Batxillerat (ús principal), 1r a 3r d’ESO; ús puntual a Química de 1r de Batxillerat |
| Matèria | Física i Química (ESO); Química (batxillerat) |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Model de partícules, reactius i productes, temperatura com a mesura de l’agitació de les partícules |
| Accessibilitat | Quatre temes a «Ajustos» (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa i missatges que llegixen els lectors de pantalla |
| Aula virtual | Inserix-la a la teua aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/insertar-en-tu-aula/) |

## Com funciona la simulació

El carril «Mode» de la capçalera tria entre «Reacció», «Comparació» i «Xoc». Sempre es veu l’equació A + B → C, amb A en blau, B en taronja i C en verd. Els catalitzadors (K) són violeta. Cada A i cada B té un extrem clar, el seu lloc reactiu. Al costat del botó «Ajustos» hi ha un botó «?» amb l’ajuda «Com funciona?» i un botó «★ Reptes».

| Mode | Què controla el docent | Què mostra |
| --- | --- | --- |
| Reacció | «Temperatura», d’1 («Molt baixa») a 10 («Màxima»), amb valor inicial «Normal (4)». «Catalitzadors», de 0 a 6 (inicial 0). «Molècules A» i «Molècules B», de 4 a 30 (inicial 16 cadascuna). El carril «Esfèriques», «Simples» (inicial) i «Complexes». Botons «▶ Comença» (després «❚❚ Pausa» i «▶ Reprén») i «↺ Reinicia» | Un matràs amb termòmetre, termòstat i cronòmetre; el «Model: així imaginem les molècules»; un tauler d’estat amb el rètol («SENSE CATALITZADOR», «1 CATALITZADOR», «REACCIÓ COMPLETA»…), els «Xocs entre A i B», el recompte de reactiu A, reactiu B, producte C i catalitzador, i «n de N reaccions · p %». A sota, la gràfica «Reactiu transformat (%)» |
| Comparació | El carril «Variable que es compara»: «Catalitzador» (inicial; 0 davant de 4, rang 0–6), «Temperatura» (2 davant de 8, rang 1–10), «Concentració» (8 A + 8 B davant de 24 A + 24 B, rang 4–30) i «Forma» («Esfèrica» davant de «Complexa»). Cada costat té el seu control sota el matràs; els altres tres controls queden a «Igual en els dos» | Dos matrassos amb els seus models, un davant de l’altre (a l’esquerra amb l’etiqueta «◀» i a la dreta amb «▶»), una barra de reaccions per costat i les dues corbes superposades a la gràfica |
| Xoc | «Energia del xoc», d’1 («Suau») a 10 («Fort»), inicial 5. El carril de forma. Arrossegar cada molècula amb el ratolí o amb el dit per fer-la girar. Botons «▶ Llança» i «↺ Torna a col·locar» | Dues molècules grans que es llancen l’una contra l’altra. El tauler explica el resultat («XOC EFICAÇ!», «LI FALTA ENERGIA», «MAL ORIENTADES» o «NO REACCIONEN») i valora les dues condicions: «Energia suficient» i «Llocs reactius de cara». «Els teus xocs» guarda els tres últims llançaments |

Cada reacció comença aturada: cal prémer «▶ Comença». «↺ Reinicia» la torna a deixar aturada. Moure «Molècules A», «Molècules B» o la forma construïx una reacció nova; moure «Temperatura» o «Catalitzadors» durant la reacció canvia el gas sobre la marxa. Sense catalitzador, les últimes parelles triguen molt a trobar-se (amb els valors inicials, entre 1 i 14 minuts a completar la reacció), així que no cal esperar el final: als 10 s ja es veu la diferència entre dos casos.

Quatre elements sostenen l’explicació:

- **El lloc reactiu i la forma.** Les molècules «Esfèriques» reaccionen per qualsevol costat; les «Simples», per qualsevol dels dos extrems clars; les «Complexes» tenen un sol lloc reactiu, amagat entre altres àtoms, i són les més difícils d’orientar. El carril de forma és a «Reacció» i a «Xoc»; a «Comparació» la forma es compara amb la variable «Forma».
- **Els «Xocs entre A i B».** Una barra repartix els xocs des de «▶ Comença» en «eficaços», «poca energia» i «mal orientats», i a sota, si no hi ha catalitzadors, aparix «n xocs: només el p % són eficaços» (amb catalitzadors diu «Reaccions al catalitzador: n»). Amb els valors inicials, als 10 s hi ha uns 100 xocs i només prop del 12 % és eficaç: aproximadament 3 de cada 10 fallen per poca energia i 6 de cada 10, per mala orientació. Si es canvia la temperatura, el recompte torna a començar.
- **La gràfica «Reactiu transformat (%)».** Mostra quin percentatge del reactiu limitant ha reaccionat a cada instant. Puja de pressa al principi i s’aplana en acabar-se els reactius. Una pastilla verda, «ara: v reaccions/s», dona la velocitat mitjana dels últims 3 s. El botó «⤢» («Amplia») l’agranda sobre l’escena; es tanca amb «✕» o amb la tecla Esc. A «Comparació» superposa les dues corbes, marca «la meitat» (50 %) i, quan una hi arriba, aparix el segell «MÉS DE PRESSA!» amb el temps en què hi ha arribat i una frase que explica per què. Si ha guanyat el costat que s’esperava que perdés, avisa «Esta vegada ha guanyat l’atzar: prem Reinicia i repetix-ho.». La comparació s’atura sola quan acaben les dues reaccions.
- **El catalitzador.** Cada K subjecta una A i una B a les seues dues cavitats i les fa reaccionar amb una energia d’activació més baixa. El tauler compta les «Reaccions al catalitzador» i, en acabar, diu «El catalitzador surt intacte.».

El tauler «Com funciona?» resumix estes idees. El color del matràs depèn de la quantitat de C que hi ha (A i B són gasos invisibles i C és un gas de color), no de la temperatura. El cronòmetre marca segons reals.

### Reptes i àlbum de segells

El botó «★ Reptes» obre cinc reptes i un «Àlbum de segells» amb sis segells. Es desen només al navegador de cada alumne i «↺ Esborra l’aconseguit» els esborra. Si a l’adreça de la simulació s’afegix retos=1, el tauler s’obre ja desplegat.

| Repte | Què cal fer |
| --- | --- |
| «Completa una reacció en menys de 10 s» | A Reacció, amb catalitzadors. Amb 6 catalitzadors i els altres valors inicials surt 9 de cada 10 vegades; amb 4, una mica més de la meitat |
| «Aconseguix este temps amb la temperatura a «Baixa» o menys, fent servir catalitzadors» | Temperatura 2 o 1 i 6 catalitzadors: surt unes 7 de cada 10 vegades a temperatura 2 |
| «Acaba una reacció en què sobre reactiu (A i B diferents) i esbrina quin era el limitant» | Per exemple 16 A, 10 B i 4 catalitzadors |
| «A Comparació, esbrina amb cadascuna de les quatre variables quina fa reaccionar més de pressa» | Quatre estrelles, una per variable; compta quan els dos costats són diferents i aparix el segell |
| «A Xoc, aconseguix els tres resultats: eficaç, poca energia i mal orientades» | Tres estrelles, una per resultat |

Els segells són «Xoc eficaç», «Poca energia», «Mal orientades» (els tres del mode Xoc), «Reacció completa», «Amb catalitzador» i «Sobra reactiu».

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació servix per interpretar les reaccions a escala submicroscòpica i per veure de forma qualitativa l’efecte de la temperatura i de la concentració. A 4t d’ESO és el suport de la teoria de col·lisions i dels factors que influïxen en la velocitat. A Química de 2n de Batxillerat lliga la teoria de col·lisions amb l’energia d’activació, la velocitat mitjana i instantània i els catalitzadors.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

Les xifres són orientatives: la simulació és aleatòria i cada vegada surten valors diferents. S’han mesurat amb moltes repeticions i es donen els valors típics. Amb poques molècules, una sola cursa pot sortir al revés; convé repetir-la dues o tres vegades.

### 4t d’ESO: teoria de col·lisions i factors

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** El canvi: «Relació de les variables termodinàmiques i cinètiques bàsiques a les reaccions químiques, aplicant models com la teoria de col·lisions, per explicar la reordenació dels àtoms i realitzar prediccions aplicades als processos quotidians més importants». Les destreses científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians argumentant-lo amb models, lleis i teories) i 3.1 (generar i usar dades de formats diversos per interpretar i comunicar informació sobre un procés químic).

El currículum català de 4t no anomena els catalitzadors ni la concentració; entren en fer «prediccions» amb la teoria de col·lisions.

**Objectius.** Enunciar les dues condicions d’un xoc eficaç: prou energia i orientació adequada. Explicar l’efecte de la temperatura, de la concentració, de la forma de les molècules i del catalitzador amb estes condicions. Interpretar la velocitat de reacció com a reaccions per unitat de temps.

**Seqüència d’explicació (15–20 min).**

1. Mode «Xoc» amb «Simples» i «Energia del xoc» 5. Les molècules comencen girades a l’atzar, mai de cara: llançar-les així dona «MAL ORIENTADES». Girar-les arrossegant-les fins que els extrems clars es miren i llançar: «XOC EFICAÇ!» i aparix C.
2. Prémer «↺ Torna a col·locar» (conserva el gir) i posar A de costat, amb els extrems clars cap amunt i cap avall. Llançar: «MAL ORIENTADES», amb «Llocs reactius de cara» marcat amb una creu. Definir la condició d’orientació.
3. Tornar a orientar-les de cara i baixar «Energia del xoc» a 3. Llançar: «LI FALTA ENERGIA», i la barra d’«Energia suficient» no arriba a la marca Eₐ. Pujar a 4 i llançar: eficaç. Definir la condició d’energia: Eₐ equival a un nivell entre 3 i 4 (≈ 4). «Els teus xocs» guarda els tres últims resultats.
4. Provar «Esfèriques» (és igual com estiguen girades: sempre reaccionen si hi ha energia) i «Complexes» (un sol lloc reactiu: cal encertar de cara). Relacionar la forma amb l’orientació.
5. Passar a «Reacció». Prémer «▶ Comença» i moure «Temperatura» de «Baixa» (2) a «Intensa» (8) a mitja reacció: la barra de xocs es repartix diferent. A temperatura 2 uns 6 de cada 10 xocs fallen per poca energia; a temperatura 8, només 1 de cada 8.
6. Mode «Comparació» amb «Catalitzador» (és la variable inicial: 0 davant de 4). El matràs amb 4 catalitzadors sol completar la reacció en uns 9 s (entre 5 i 25 s); en este moment l’altre sol anar pel 70 % (entre el 45 % i el 95 %). Tornar a «Reacció» amb 4 catalitzadors: el recompte «catalitzador» continua a 4 i el tauler diu «El catalitzador surt intacte.».
7. Llegir la gràfica «Reactiu transformat (%)»: el pendent és la velocitat, gran al principi i gairebé nul al final, quan falten reactius.

### 1r a 3r d’ESO: reaccions, temperatura i concentració

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** El canvi: «Interpretació de les reaccions químiques a escala macroscòpica i submicroscòpica per explicar les relacions de la química amb el medi ambient, la tecnologia i la societat» i «Anàlisi dels factors que afecten les reaccions químiques per predir-ne l’evolució de forma qualitativa…». Habilitats científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.1 (analitzar fenòmens i processos interpretant informació en diferents formats, com models i gràfics) i 2.1 (plantejar preguntes sobre fenòmens quotidians i formular hipòtesis que es puguen contrastar).

El currículum català de 1r a 3r no anomena la temperatura i la concentració com a factors; entren en l’«anàlisi dels factors que afecten les reaccions químiques». Si el centre treballa primer la reacció química com a reorganització d’àtoms, n’hi ha prou amb el pas 1 i amb el mode «Xoc»: es gira cada molècula arrossegant-la fins que els extrems clars es miren de cara i, amb «Energia del xoc» 5, «▶ Llança» dona «XOC EFICAÇ!» i aparix C, format pels àtoms d’A i de B.

**Objectius.** Interpretar una reacció com a xocs entre partícules que reorganitzen els seus àtoms. Predir de forma qualitativa l’efecte de la temperatura i de la concentració. Relacionar la temperatura amb la rapidesa de les partícules.

**Seqüència d’explicació (15–20 min).**

1. Mode «Reacció» amb els valors inicials: «Normal (4)», 16 A, 16 B i 0 catalitzadors. Assenyalar A, B i el lloc reactiu al model. Preguntar si reaccionen cada vegada que xoquen i prémer «▶ Comença».
2. Als 10 s hi ha uns 100 xocs i unes 11 reaccions (entre 8 i 14), i la barra de «Xocs entre A i B» deixa veure que només prop d’1 de cada 8 xocs és eficaç. Concloure que no tot xoc produïx reacció.
3. Prémer «❚❚ Pausa» i assenyalar una molècula C al model: té els àtoms d’A i de B. Es reorganitzen; no aparixen ni desaparixen.
4. Passar a «Comparació» i triar «Temperatura»: queda «Baixa» (2) davant d’«Intensa» (8). Demanar una predicció i prémer «▶ Comença». Als 10 s sol haver-hi unes 8 reaccions a l’esquerra i unes 13 a la dreta, i el segell «MÉS DE PRESSA!» dona «la meitat» en uns 8 s davant d’uns 1,5 s.
5. Triar «Concentració»: 8 A + 8 B davant de 24 A + 24 B en matrassos iguals. Als 10 s sol haver-hi unes 5 reaccions davant d’unes 19, i la meitat arriba en uns 5 s davant d’uns 2 s. Més partícules en el mateix espai xoquen més sovint.
6. Tancar amb dues regles: amb més temperatura i amb més concentració, reacció més ràpida. Exemple quotidià: la nevera conserva els aliments perquè frena les seues reaccions.

### Química de 2n de Batxillerat: cinètica química

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Reaccions químiques › Cinètica química: «Elaboració d’explicacions i prediccions basades en la teoria de les col·lisions com a model a escala submicroscòpica de les reaccions químiques. Conceptes de velocitat de reacció i energia d’activació en contextos propers o d’actualitat», «Elaboració d’explicacions i prediccions basades en la influència de les condicions de reacció sobre la seua velocitat…» i «Aplicació de la llei diferencial de la velocitat d’una reacció química i càlcul dels ordres de reacció a partir de dades experimentals de velocitat de reacció».

**Criteris d’avaluació.** 1.2 (descriure els principals processos químics a partir dels coneixements de la química), 5.5 (representar i visualitzar els conceptes de química que presentin més dificultats amb eines digitals i recursos variats) i 6.3 (solucionar problemes característics de la química amb les eines de les matemàtiques i la tecnologia).

El currículum català no anomena l’equació d’Arrhenius ni els catalitzadors; entren en la «influència de les condicions de reacció sobre la seua velocitat».

**Objectius.** Distingir velocitat mitjana i instantània sobre una gràfica concentració-temps i calcular-les amb secants i tangents. Interpretar els factors de l’equació d’Arrhenius, k = A · e^(−Eₐ/RT), amb la teoria de col·lisions. Relacionar la velocitat amb la concentració de reactius. Explicar l’acció d’un catalitzador com un mecanisme alternatiu amb menor energia d’activació.

**Seqüència d’explicació (15–20 min).**

1. Mode «Reacció» amb 30 A, 30 B, 4 catalitzadors i temperatura «Normal (4)». Prémer «▶ Comença» i esperar «REACCIÓ COMPLETA» (uns 11 s, entre 8 i 16 s). Prémer «⤢» per ampliar la gràfica. La gràfica dona el percentatge de reactiu transformat, x, i la concentració d’A és proporcional a 100 % − x: és la gràfica concentració-temps vista del revés.
2. Velocitat mitjana: la secant entre dos instants. Entre 0 i 2 s, x passa de 0 a un 60 % (entre el 53 % i el 70 %): uns 30 %/s, és a dir, unes 9 molècules d’A per segon. Entre 4 i 8 s passa d’un 80 % a un 93 %: uns 3 %/s. La velocitat mitjana depèn de l’interval que es triï.
3. Velocitat instantània: la tangent a la corba en un punt. Amb una regla sobre la pantalla (o en una captura impresa), el pendent a t = 1 s ronda els 25 %/s, a t = 3 s ronda els 10 %/s i a t = 6 s ronda els 3 %/s. El pendent baixa perquè els reactius es gasten: v = −d[A]/dt disminuïx. La pastilla «ara: v reaccions/s» no coincidix amb la tangent perquè fa la mitjana dels últims 3 s (als 3 s marca unes 7 reaccions/s, que són uns 24 %/s: la mitjana de 0 a 3 s).
4. Mode «Comparació» amb «Temperatura» («Baixa» davant d’«Intensa»): la meitat arriba en uns 8 s davant d’uns 1,5 s, unes 5 vegades abans. Relacionar-ho amb Arrhenius: al model, la fracció de parells de molècules amb rapidesa relativa més gran que Eₐ val e^(−2,1/T), amb T el nivell d’1 a 10 (35 % al nivell 2, 59 % al nivell 4 i 77 % al nivell 8). L’escena no dibuixa esta fracció; l’augment de velocitat també inclou que les molècules xoquen més sovint.
5. «Concentració» (8 davant de 24): triplicar la concentració d’A i de B reduïx unes 3 vegades el temps d’arribar a la meitat (uns 5,2 s davant d’uns 1,8 s). Per a una reacció de segon ordre amb [A]₀ = [B]₀, el temps de semireacció és 1 / (k · [A]₀): resultat compatible amb v = k · [A] · [B].
6. Mode «Xoc»: amb «Simples» i «Energia del xoc» 10, girar A de costat i llançar. «MAL ORIENTADES» encara que «Energia suficient» sorte bé. Presentar el factor estèric, inclòs en el factor preexponencial A. La barra «Energia suficient» mostra Eₐ ≈ 4.
7. «Comparació» amb «Catalitzador»: el catalitzador oferix un altre camí amb menor energia d’activació i en surt intacte. L’escena no dibuixa el diagrama d’energia: dibuixar-lo a la pissarra, amb el perfil amb catalitzador i sense, i assenyalar que l’Eₐ de la via catalitzada és la meitat (2,9 davant de 5,8). Matisar que un catalitzador real no sol reduir-la a la meitat. Citar la síntesi de Haber-Bosch.

### Química de 1r de Batxillerat: repàs puntual

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

No hi ha cap saber de cinètica. La simulació pot donar suport a l’«Aplicació de l’estequiometria de les reaccions químiques…», en concret al reactiu limitant. En mode «Reacció» amb 16 A, 10 B i 4 catalitzadors, la reacció s’atura en uns 5 s (entre 3 i 9 s) amb 10 molècules de C. Queden 6 A sense reaccionar, el tauler diu «Sobra A: el limitant era B.» i el percentatge marca 100 %, perquè es calcula respecte del reactiu limitant.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que n’hi ha prou que les partícules xoquen perquè reaccionin. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Sempre que dos reactius xoquen, reaccionen» | Només reacciona una petita fracció dels xocs | «Reacció» amb els valors inicials: als 10 s, uns 100 xocs entre A i B i només prop del 12 % és eficaç (barra de «Xocs entre A i B») |
| «Si el xoc és molt fort, sempre hi ha reacció» | També cal l’orientació adequada | «Xoc», «Energia del xoc» 10 i A de costat: «MAL ORIENTADES» amb «Energia suficient» correcta |
| «La temperatura accelera la reacció només perquè hi ha més xocs» | L’efecte principal és que més xocs superen l’energia d’activació | «Reacció» amb «Comença» i canvi de temperatura: la part de xocs de «poca energia» passa d’uns 6 de cada 10 (temperatura 2) a 1 de cada 8 (temperatura 8) |
| «En reaccionar, els àtoms desaparixen o n’aparixen de nous» | Els àtoms es reorganitzen | Una molècula C del model té els àtoms d’A i de B |
| «El catalitzador es gasta o passa a formar part del producte» | El catalitzador es recupera intacte i torna a actuar | «Reacció» amb 4 catalitzadors: el recompte continua a 4, C només té àtoms d’A i de B i el tauler diu «El catalitzador surt intacte.» |
| «Amb catalitzador s’obté més producte» | El catalitzador només accelera; el producte el limita el reactiu limitant | «Reacció» amb 16 A, 10 B i 4 catalitzadors: C s’atura a 10 en uns 5 s; sense catalitzador trigaria molt més, però el límit seria el mateix |
| «La forma de la molècula no importa; només compta xocar» | Cal xocar amb el lloc reactiu de cara, i com més amagat és, menys xocs servixen | «Comparació» amb «Forma» (esfèriques davant de complexes): als 10 s van pel 70 % i pel 20 % |
| «La velocitat de reacció és constant fins que s’acaba» | La velocitat disminuïx a mesura que es consumixen els reactius | La gràfica «Reactiu transformat (%)» puja de pressa al principi i s’aplana: el pendent és la velocitat |

## Simplificacions que convé conèixer

La simulació prioritza les dues condicions del xoc eficaç i per això simplifica l’energia, el catalitzador i l’escala. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **L’energia d’activació és un llindar de rapidesa.** Una A i una B reaccionen si la seua rapidesa relativa supera un valor fix i, a més, els seus llocs reactius queden prou a prop. No es calcula energia cinètica ni compta només la component al llarg de la línia de xoc. A 2n de Batxillerat convé dir-ho.
2. **Les molècules es mouen en un pla.** El model és bidimensional: les rapideses seguixen una distribució de Maxwell-Boltzmann en dues dimensions, una mica retallada als extrems, i no la de tres dimensions. La seua forma qualitativa és correcta. L’escena no la dibuixa.
3. **La temperatura és una escala d’1 a 10.** No són kelvins ni graus Celsius. La rapidesa creix amb l’arrel quadrada del nivell, coherent amb una energia cinètica mitjana proporcional a T. No convé convertir els nivells en temperatures reals.
4. **El catalitzador rebaixa l’energia d’activació a la meitat.** Subjecta A i B ja orientades i les fa reaccionar amb una Eₐ de 2,9 en lloc de 5,8, sense demanar l’orientació. Cada catalitzador atén una parella cada vegada, per això afegir-ne molts té un límit. La via catalitzada depèn poc de la temperatura. Un catalitzador real rarament reduïx l’Eₐ a la meitat.
5. **La reacció és irreversible i sense intercanvi d’energia.** C mai es descompon en A i B i no s’allibera ni s’absorbix calor. No servix per explicar l’equilibri químic ni les reaccions exotèrmiques o endotèrmiques.
6. **La concentració és el nombre de molècules al mateix matràs.** El volum no canvia, així que «Molècules A» i «Molècules B» són directament concentracions relatives. No hi ha unitats de concentració ni de velocitat (mol/L, mol/(L · s)): la velocitat es mesura com a percentatge transformat per segon o reaccions per segon.
7. **Les últimes molècules triguen molt.** Amb poques molècules l’atzar pesa: és normal que dues curses iguals donen temps diferents i que sense catalitzador les últimes parelles triguin minuts a trobar-se. Per això la comparació declara guanyador en arribar a la meitat i no al final.
8. **La forma és un model.** «Esfèriques», «Simples» i «Complexes» només canvien quants costats reactius oferix la molècula i quanta tolerància hi ha en orientar-la. No representen substàncies concretes.
9. **No hi ha control de superfície de contacte.** L’escena no inclou la mida dels sòlids, encara que l’exemple de la serradura i el tronc de la fitxa el fa servir com a aplicació de la teoria de col·lisions.
10. **A «Xoc» l’energia és un graó.** Cada molècula surt a una rapidesa proporcional a l’arrel quadrada del nivell, així que se supera l’energia d’activació a partir del nivell 4 (nivell 3: no; nivell 4: sí). És un únic xoc amb una energia fixa, sense distribució de rapideses. Els girs es trien a l’atzar, però mai de cara.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/velocidad-reaccion/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, així que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Abans de començar, activitats 1, 3 i 4, preguntes 1 a 3 d’Aplica el que has après i Revisa les teues idees | Una sessió |
| 4t d’ESO | Abans de començar, activitats 1 a 7, Aplica el que has après, Revisa les teues idees i Autoavaluació; l’activitat 8 és opcional | Una sessió de 50–55 minuts |
| Química de 2n de Batxillerat | Activitats 3, 5 i 7 i Per ampliar (velocitat mitjana i instantània amb tangents) | Una sessió |

La taula d’«Abans de començar» recull cinc idees prèvies sobre les reaccions. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». La simulació és aleatòria: les xifres de les solucions són orientatives i es donen amb el seu marge.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Només els xocs eficaços reaccionen (activitats 1 i 2). b) Els àtoms es reorganitzen; no aparixen ni desaparixen (activitat 1). c) Les molècules no creixen; es mouen més de pressa i xoquen amb més energia (activitat 3). d) El catalitzador no es gasta (activitat 5). e) La velocitat baixa a mesura que es gasten els reactius (activitat 7) |
| Activitat 1 | Als 10 s, uns 100 xocs i unes 11 reaccions (entre 8 i 14); eficaços, prop del 12 % (3 de cada 10 xocs fallen per poca energia i 6 de cada 10, per mala orientació). Una molècula C té els àtoms d’A (blaus) i de B (taronja): els àtoms es reorganitzen. No tot xoc produïx reacció |
| Activitat 2 | Cas 1: eficaç. Cas 2: «MAL ORIENTADES», falla l’orientació. Cas 3: «LI FALTA ENERGIA», falla l’energia. Cas 4: eficaç. Condicions: prou energia (com a mínim l’energia d’activació, un nivell de 4) i orientació adequada (els extrems clars es toquen) |
| Activitat 3 | A temperatura 2, unes 8 reaccions als 10 s i la meitat en uns 8 s; a temperatura 8, unes 13 i la meitat en uns 1,5 s. La dreta guanya gairebé sempre. En escalfar, les molècules es mouen més de pressa: xoquen més sovint i una part més gran dels xocs supera l’energia d’activació |
| Activitat 4 | Unes 5 reaccions amb 8 + 8 i unes 19 amb 24 + 24. La meitat arriba en uns 5 s davant d’uns 2 s. Més molècules en el mateix volum xoquen més sovint. Exemple: el lleixiu concentrat actua abans que el diluït |
| Activitat 5 | El matràs amb 4 catalitzadors arriba al 100 % en uns 9 s (entre 5 i 25 s); en este moment l’altre sol anar pel 70 % (entre el 45 % i el 95 %). Hi ha 4 catalitzadors al principi i al final. El catalitzador obre un camí de reacció amb menys energia d’activació i es recupera en acabar cada reacció |
| Activitat 6 | Als 10 s, les esfèriques van pel 70 % (unes 11 reaccions) i les complexes pel 20 % (unes 3). Les esfèriques reaccionen per qualsevol costat i quasi tots els xocs amb prou energia servixen; les complexes tenen un sol lloc reactiu amagat i la majoria dels xocs arriben mal orientats |
| Activitat 7 | El pendent (la velocitat) és més gran al principi i baixa gairebé fins a zero al final, quan no queden A ni B. Es frena perquè cada vegada hi ha menys reactius i xoquen menys sovint (menys concentració). Amb temperatura 8 i 2 catalitzadors, la reacció dura uns 12 s (entre 5 i 22 s) |
| Activitat 8 | Amb 6 catalitzadors i temperatura «Normal (4)» s’aconseguix 9 de cada 10 vegades. Amb la temperatura a «Baixa» (2) s’aconseguix 7 de cada 10: el catalitzador compensa el fred. Si no surt a la primera, n’hi ha prou de reiniciar. Es desbloquegen els dos primers reptes i el segell «Amb catalitzador» |
| Aplica el que has après | 1) A baixa temperatura les molècules es mouen més a poc a poc i hi ha menys xocs eficaços: les reaccions que fan malbé els aliments van més lentes. 2) La serradura té molta més superfície en contacte amb l’oxigen: més xocs. 3) Amb més temperatura, més xocs i més energètics. 4) Accelera les reaccions que transformen els gasos tòxics en uns altres de menys nocius; no es gasta, així que no cal reposar-lo a cada ús |
| Per ampliar | 1) Amb 30 A, 30 B i 4 catalitzadors: x ≈ 60 % als 2 s, ≈ 80 % als 4 s, ≈ 90 % als 6 s i ≈ 93 % als 8 s. Velocitat mitjana entre 0 i 2 s: ≈ 30 %/s (unes 9 molècules/s); entre 2 i 4 s: ≈ 10 %/s; entre 4 i 8 s: ≈ 3 %/s. Tangents: ≈ 25 %/s a 1 s, ≈ 10 %/s a 3 s i ≈ 3 %/s a 6 s. La velocitat disminuïx perquè es consumixen els reactius. La tangent dona la velocitat en un instant; la secant, la mitjana en un interval. 2) B és el limitant: es formen 10 molècules de C i en sobren 6 d’A; el percentatge marca 100 %. 3) La meitat arriba unes 5 vegades abans a temperatura 8 que a temperatura 2; no surt només de la fracció amb energia més gran que Eₐ, també influïx la freqüència dels xocs. El catalitzador oferix un camí amb menor energia d’activació i per això cal menys energia per reaccionar a la mateixa temperatura |
