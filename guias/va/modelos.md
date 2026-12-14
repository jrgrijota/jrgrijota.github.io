# Guia docent: simulació de models atòmics

## Fitxa ràpida

La simulació reproduïx l’experiment de Geiger i Marsden (1909) vist des de dalt: una font llança partícules α contra una làmina de metall i es comparen les prediccions de Thomson i Rutherford amb el que s’observa en una pantalla que espurneja. A Catalunya el seu ús principal és al bloc de 1r a 3r d’ESO, on el currículum situa el desenvolupament històric del model atòmic, amb aplicacions a 4t d’ESO i a Física de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-modelos](https://jrgrijota.github.io/simulacion-modelos/) |
| Cursos | 1r a 3r d’ESO (ús principal), 4t d’ESO, Física de 2n de Batxillerat; repàs puntual a Química de 2n de Batxillerat |
| Matèria | Física i Química; Física i Química al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Àtom format per protons, neutrons i electrons; les càrregues del mateix signe es repel·lixen; al batxillerat, llei de Coulomb i energia potencial elèctrica |
| Accessibilitat | Quatre temes a la roda dentada («SimulaCiencia», «Fosc», «Clar» i «Alt contrast»), pantalla completa, teclat (↑ i ↓ mouen la mira i Intro llança) i missatges que llegixen els lectors de pantalla |

## Com funciona la simulació

La pantalla és una escena amb tres parts: a l’esquerra, la cambra de buit vista des de dalt, amb la font d’α, la làmina de metall i la pantalla verda que espurneja cada vegada que arriba una α, i a sota els controls de llançament; al centre, el cercle del model, que és el que imaginem que passa dins de la làmina; a la dreta, el tauler que explica què passa. A sota hi ha una tira de paper amb la gràfica «Angle de desviació · quantes α arriben a cada angle». A la capçalera, el carril «Thomson» / «Rutherford» tria el model; a la fila de sota, «Làmina de» tria el metall. La configuració inicial és Rutherford, «Or» (Z = 79), «Veure un àtom», «Pluja» en marxa, «Rapidesa de les α» 10,0 i «Ritme» 20 α/s.

| Control | Què controla el docent | Què mostra |
| --- | --- | --- |
| Carril «Thomson» / «Rutherford» (capçalera) | El model de l’àtom. En canviar-lo es reinicia el recompte | «Thomson»: una esfera de càrrega positiva amb els electrons encaixats, en anells que giren, i el rètol «CÀRREGA REPARTIDA». «Rutherford»: un nucli diminut amb els electrons en capes al voltant i el rètol «NUCLI DIMINUT» |
| «Làmina de» | «Or» (Z = 79), «Plata» (47), «Coure» (29) i «Alumini» (13). «Un altre element» obre el control «Nombre atòmic (Z)», d’1 a 118, que mostra el nombre i el nom, per exemple «79 · Or». En canviar d’element es reinicia el recompte | El nucli canvia de càrrega. Amb Z més gran, l’àtom aïllat es dibuixa més gran (de 80 a 195 unitats de radi) |
| «Veure la làmina» / «Veure un àtom» | L’ampliació del cercle del model | «Veure un àtom»: un sol àtom ampliat, amb els seus electrons i les trajectòries de les α. «Veure la làmina»: molts àtoms petits en 3 columnes, amb les α passant-hi entre mig. Canviar de vista reinicia el recompte |
| «Forma de llançar»: «Una a una» | «Altura del tret», de −1,00 a 1,00 (comença a 0,00, l’altura del centre), i el botó «▶ Llança α». També es pot arrossegar la mira sobre el cercle del model, o tocar el cercle per portar-la allà; un toc sobre la mira, sense arrossegar, llança. Amb el llenç seleccionat, ↑ i ↓ mouen la mira (amb Majúscules, a salts més grans) i Intro llança | Cada tret és una α a esta altura. El tauler diu quant s’ha desviat («Última α»). L’altura és la distància al centre de l’àtom: −0,30 i 0,30 donen el mateix resultat, una per dalt i l’altra per baix |
| «Forma de llançar»: «Pluja» | El botó «❚❚ Atura» / «▶ Llança» i el «Ritme», d’1 a 60 α/s (comença a 20) | Pluja d’α a altures a l’atzar. A «Veure la làmina» arriben sobre molts àtoms; a «Veure un àtom», sobre un sol àtom |
| «Rapidesa de les α» | De 4,0 a 16,0 en passos de 0,5 (comença a 10,0); val per als dos modes | Les α més ràpides, amb més energia cinètica (proporcional al quadrat de la rapidesa), es desvien menys |
| «↺ Reiniciar» | Esborra les α, el recompte i la gràfica | La gràfica torna a zero |

Quatre elements sostenen l’explicació:

- **Les trajectòries i els espurneigs.** Les α no es veuen a l’aparell: només es veu l’espurneig que deixen en arribar a la pantalla verda (fins a 40 alhora, cadascun dura una mica més d’un segon i deixa una marca tènue). Al cercle del model es veuen les α en vol amb la seua estela, i les 8 últimes trajectòries es queden dibuixades uns 9 segons, cada cop més febles. Es veu que l’α es corba abans d’arribar al nucli, sense tocar-lo.
- **El tauler de la dreta.** A dalt, el rètol del model i una frase que explica l’últim que ha passat. A sota, «Què fan les α», amb el total («n α») i tres files amb recompte i percentatge: «Passen quasi rectes» (menys de 10°), «Es desvien» (de 10° a 90°) i «Tornen enrere» (més de 90°). Al final, «Última α» dona l’angle de l’última partícula (amb un decimal si és menor de 10°) i si «passa quasi recta», «es desvia» o «torna enrere».
- **La gràfica.** Té 18 barres de 10° entre 0° i 180°: la primera és blau clar, les de fins a 90° són taronges i les de més de 90° són vermelles. La primera barra es talla quan se surt de l’escala («← primera barra tallada») i el percentatge de dalt s’ajusta sol (10, 20, 50 o 100 %). En passar el ratolí per una barra (o tocar-la) aparix, per exemple, «0°–10° · 436 α · 87 %». El botó «⤢» («Amplia») l’engrandix sobre l’escena i escriu el percentatge sobre cada barra; «✕» o la tecla Esc la tornen al seu lloc. En canviar de model (amb almenys 20 α comptades), el que ha donat l’altre model es queda com un contorn gris discontinu amb la llegenda «el que va donar Thomson» o «el que va donar Rutherford», per comparar. Canviar d’element esborra este contorn.
- **El moment clau: «TORNA ENRERE!».** Quan una α es desvia més de 90°, aparix un segell vermell amb «TORNA ENRERE!» i «desviada 169°, sense tocar el nucli», s’il·lumina la barra vermella i el tauler explica que la repulsió elèctrica l’ha frenada i l’ha tornada. Amb «Una a una» surt a cada tret que torna; amb «Pluja», a la primera α que torna i una altra vegada si es canvia l’energia.

La simulació té a més un tauler d’ajuda («?», «Què estem veient?») amb les idees clau i cinc reptes opcionals («★ Reptes»): «Encerta el nucli» (amb «Una a una», una α que torne), «Gairebé de tornada» (una α desviada més de 170°), «Thomson a prova» (500 α amb Thomson sense cap per sobre de 5°), «Lleuger i pesat» (el mateix tret que torna amb or no torna amb hidrogen) i «A tota velocitat» (a la mateixa altura, amb més energia l’α es desvia menys). No hi ha àlbum de segells. El que s’assolix es desa només en este navegador, es pot esborrar amb «↺ Esborra el que has assolit», i els reptes només es compten si algú toca l’escena: un enllaç amb ajustos no els completa. La roda dentada («Ajustos») oferix «Pantalla completa», «Tema visual» («SimulaCiencia», «Fosc», que és l’inicial, «Clar» i «Alt contrast»), els colors de «Trajectòria α», «Protons», «Neutrons» i «Electrons» i la «Mida dels electrons» (d’1 a 10, inicial 2).

### Valors de referència

Mesurats a l’escena amb «Rutherford», «Veure un àtom» i «Rapidesa de les α» 10,0, tret que s’indiqui una altra cosa. Amb «Una a una» el resultat és sempre el mateix per a la mateixa altura. El control comença a −0,004 (es llegix 0,00): amb exactament 0,00, l’or tornaria l’α a 180°.

| Situació | Desviació |
| --- | --- |
| Or, altura 0,00 / 0,05 / 0,10 / 0,20 / 0,30 / 0,50 / 0,80 | 169° / 76° / 41° / 19° / 12° / 5,5° / 2,2° |
| Altura 0,00, Z = 1 / 6 / 13 / 14 / 29 / 47 / 79 / 118 | 6° / 58° / 117° / 122° / 151° / 162° / 169° / 172° |
| Or, altura 0,05, «Rapidesa de les α» 4 / 8 / 10 / 16 | 148° / 98° / 76° / 36° |
| «Thomson», «Veure un àtom», qualsevol altura | Menys de 2° amb or i energia 10; com a màxim 4,3° (Z = 118, energia 4) |

Amb «Pluja» a «Veure la làmina» i 500 α o més (varien un parell de punts d’una vegada a l’altra):

| Model i situació | «Passen quasi rectes» | «Es desvien» | «Tornen enrere» |
| --- | --- | --- | --- |
| «Thomson», qualsevol metall | 100 % | 0 % | 0 % |
| «Rutherford», or, energia 10 | 88 % | 9 % | 3–4 % |
| «Rutherford», or, energia 4 | 88 % | 0,4 % | 12 % |
| «Rutherford», or, energia 16 | 87 % | 11 % | 1,6 % |
| «Rutherford», Z = 14, energia 10 | 88 % | 9 % | 3 % |
| «Rutherford», Z = 1, energia 10 | 100 % | 0 % | 0 % |

A la làmina de «Rutherford» les α desviades no es repartixen per totes les barres: amb or i energia 10 quasi totes cauen a la barra de 70°–80° (un 8–9 %) i la resta, per sobre de 150°. Amb Z = 14 la barra principal és la de 20°–40°. Amb «Veure un àtom» i «Pluja» la majoria també passa recta (80 % amb or), però es desvien més (16 %).

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació servix per presentar els models de Thomson i Rutherford i l’experiment que els separa, i per lligar l’estructura atòmica amb la naturalesa elèctrica de la matèria. A 4t d’ESO encaixa en el reconeixement dels principals models atòmics i en l’anàlisi de dades. A Física de 2n de Batxillerat servix per aplicar Coulomb, el flux del camp elèctric i la conservació de l’energia. A 1r de Batxillerat no hi ha un saber on encaixi.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r.

La presentació dels dos models i el treball amb la força elèctrica van junts al bloc de 1r a 3r, en dues parts que es poden fer en una o en dues sessions.

### 1r a 3r d’ESO: de Thomson a Rutherford, i la força elèctrica

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** La matèria: «Aplicació dels coneixements sobre l’estructura atòmica de la matèria per entendre la formació de ions, l’existència d’isòtops i les seues propietats, el desenvolupament històric del model atòmic i la seua contribució a l’ordenació dels elements a la taula periòdica». L’energia: «Realització d’experiments relacionats amb la naturalesa elèctrica de la matèria…». Habilitats científiques bàsiques: «Utilització de metodologies pròpies de la investigació científica per a la identificació i la formulació de qüestions, l’elaboració d’hipòtesis i el seu contrast experimental» i «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.1 (analitzar conceptes i fenòmens interpretant informació en diferents formats, com models i gràfics), 2.1 (plantejar preguntes i formular hipòtesis que es puguen contrastar a través de l’experimentació) i 6.1 (interpretar la ciència com un procés en construcció a través de l’anàlisi amb perspectiva històrica).

El currículum català no anomena els models de Thomson i Rutherford ni compara la força elèctrica amb la gravitatòria; entren en el «desenvolupament històric del model atòmic» i en la «naturalesa elèctrica de la matèria».

**Objectius.** Descriure els models de Thomson i Rutherford. Entendre que un experiment pot descartar un model. Reconèixer que l’àtom és gairebé buit i té un nucli petit amb càrrega positiva. Explicar la desviació de les α com a repulsió elèctrica a distància i relacionar-la amb la càrrega del nucli i amb la velocitat de la partícula.

**Seqüència d’explicació, primera part: de Thomson a Rutherford (15–20 min).**

1. Prémer «Thomson» a la capçalera i «Una a una». Es queden «Or» (Z = 79) i «Veure un àtom». Descriure el dibuix: una esfera de càrrega positiva amb electrons incrustats, el «púding de panses». Explicar que la font llança partícules α, amb càrrega positiva, i que no es veuen: només es veu l’espurneig quan arriben a la pantalla verda.
2. Preguntar què li passarà a una α llançada contra este àtom. Canviar l’«Altura del tret» i prémer «▶ Llança α» diverses vegades: totes travessen gairebé rectes, amb desviacions de 2° com a màxim («Última α»). El tauler diu «CÀRREGA REPARTIDA».
3. Provar amb «Plata», «Coure» i «Alumini», o amb «Un altre element» i Z = 118: continuen passant gairebé rectes, sempre per sota de 5°.
4. Prémer «Veure la làmina» i «Pluja», pujar el «Ritme» a 60 i esperar unes 500 α (n = 500 a la gràfica). Amb Thomson totes cauen a la primera barra (0°–10°) i el tauler marca 100 % a «Passen quasi rectes».
5. Prémer «Rutherford» sense tocar res més i esperar unes altres 500 α. Gairebé 9 de cada 10 continuen a la primera barra, però aparixen barres vermelles i el segell «TORNA ENRERE!»: unes poques α reboten cap a la font. El contorn gris discontinu recorda el que va donar Thomson.
6. Tornar a «Veure un àtom» i «Una a una», amb Rutherford i or. Llançar amb altura 0,00: l’α torna enrere. Llançar amb altura 0,80: passa gairebé recta. Concloure que hi ha un nucli diminut i positiu i molt espai buit.

**Seqüència d’explicació, segona part: estructura atòmica i força elèctrica (15–20 min).**

1. «Rutherford», «Veure un àtom» i «Una a una». Prémer «Un altre element» i posar Z = 14 («14 · Silici»). Assenyalar protons (vermells), neutrons (grisos) i electrons a la llegenda sota el cercle. Recordar que l’α té dos protons i dos neutrons, com es veu al seu dibuix. Avisar que el nucli està dibuixat enorme.
2. Llançar una α amb altura 0,03. Fer notar que la trajectòria es corba abans d’arribar al nucli: la força elèctrica actua a distància, sense contacte (una desviació d’uns 28°). Comparar-ho amb la gravetat, que només atrau.
3. Baixar Z a 1 («1 · Hidrogen») i llançar amb altura 0,00: la desviació no passa d’uns 6°. Amb Z = 14 es desvia uns 122°; amb «Or» (Z = 79), rebota (uns 169°). Més protons, més càrrega, més repulsió.
4. Amb or, llançar a la mateixa altura, 0,05, amb «Rapidesa de les α» 4, 10 i 16. La desviació baixa d’uns 148° a uns 76° i a uns 36°.
5. Passar a «Veure la làmina» amb «Pluja» i comparar Z = 1, Z = 14 i Z = 79 (cada canvi d’element reinicia el recompte). Amb Z = 1 totes cauen a la primera barra. Amb Z = 14 les desviades s’agrupen cap als 20°–40°; amb Z = 79, cap als 70°–80°, i aparixen les vermelles. Anotar a la pissarra el percentatge de la primera barra i la barra principal de les desviades.

### 4t d’ESO: evolució dels models atòmics

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La matèria: «Reconeixement dels principals models atòmics i dels constituents dels àtoms per establir la relació amb els avenços de la física i de la química més rellevants de la història recent». Les destreses científiques bàsiques: «Disseny del treball experimental i emprenedoria de projectes de recerca per a la resolució de problemes mitjançant l’ús de l’experimentació i el tractament de l’error…» i «Valoració de la cultura científica i del paper de científics i científiques en les principals fites històriques i actuals de la física i la química per a l’avenç i la millora de la societat».

**Criteris d’avaluació.** 1.1 (analitzar conceptes i fenòmens interpretant informació en diferents formats i obtenint conclusions fonamentades), 2.1 (plantejar preguntes i formular hipòtesis que es puguen contrastar a través de l’experimentació) i 6.1 (interpretar la ciència com un procés en construcció, tant amb perspectiva històrica com a través de les línies de recerca actuals).

**Objectius.** Explicar l’experiment de Geiger i Marsden com la prova d’una hipòtesi. Interpretar una distribució d’angles. Justificar per què el model nuclear substituïx el de Thomson i quins problemes deixa oberts per a Bohr.

**Seqüència d’explicació (15–20 min).**

1. «Thomson», «Veure la làmina», or, «Pluja» i «Ritme» 60. Formular la hipòtesi: si Thomson té raó, totes les α passaran gairebé rectes.
2. Esperar unes 500 α (n = 500, a dalt a la dreta de la gràfica). Totes cauen a la barra de 0°–10° i el tauler marca 100 % a «Passen quasi rectes». Esta és la predicció del model. Amb «⤢» s’amplia la gràfica i es llegix el percentatge de cada barra.
3. Prémer «Rutherford». Passar el ratolí per les barres: la primera té al voltant del 88 % i les vermelles sumen al voltant del 4 %. Explicar que Geiger i Marsden van veure rebots que Thomson no podia explicar, tot i que molts menys: 1 de cada 8000 (la mateixa gràfica avisa que ací en tornen més).
4. Prémer «Veure un àtom» i «Una a una». Explicar que la desviació depèn de com s’acosti l’α al nucli: amb or, 169° amb altura 0,00, 41° amb 0,10 i 2° amb 0,80. Així es va deduir que el nucli és diminut.
5. Amb altura 0,05, moure «Rapidesa de les α» de 4 a 16: la desviació passa d’uns 148° a uns 36°. El control fixa la velocitat; l’energia cinètica creix amb v², de manera que amb 16 és 16 vegades més gran que amb 4 i l’α es desvia molt menys.
6. Assenyalar que la simulació dibuixa els electrons en capes (2, 8, 18, 32, 18 i 1 a l’or). Això no era al model de Rutherford: és l’aportació posterior de Bohr i Sommerfeld.

### Física de 2n de Batxillerat: camp i potencial elèctrics

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Camp electromagnètic: «Càlcul i anàlisi qualitativa de la intensitat del camp elèctric en distribucions de càrregues discretes i contínues i interpretació del flux de camp elèctric» i «Càlcul i anàlisi qualitativa de l’energia d’una distribució de càrregues estàtiques…». Física relativista, quàntica, nuclear i de partícules: «…l’estudi de les principals partícules involucrades en la física atòmica i nuclear: propietats i interaccions…» i «Estudi de la radioactivitat natural…».

**Criteris d’avaluació.** 1.2 (resoldre problemes de manera experimental i analítica fent servir principis, lleis i teories de la física), 2.1 (analitzar i comprendre l’evolució dels sistemes naturals amb models, lleis i teories de la física) i 5.2 (reproduir en laboratoris, reals o virtuals, processos físics modificant les variables que els condicionen).

El currículum català no anomena el teorema de Gauss; entra en la «interpretació del flux de camp elèctric».

**Objectius.** Aplicar el teorema de Gauss a l’esfera de Thomson i la llei de Coulomb al nucli. Calcular la distància de màxima aproximació amb la conservació de l’energia. Relacionar l’angle de desviació i el paràmetre d’impacte.

**Seqüència d’explicació (15–20 min).**

1. «Thomson», «Veure un àtom», or. Aplicar Gauss a l’esfera carregada: a dins, el camp creix amb r; a fora, cau amb 1/r². El camp màxim és a la superfície i és feble. Les α amb prou feines es desvien (menys de 2°).
2. Prémer «Rutherford» amb el mateix Z. Tota la càrrega és en un radi molt menor, i a prop del nucli el camp és enorme. Llançar amb altura 0,00: l’α rebota i surt el segell «TORNA ENRERE!».
3. Xoc frontal: amb ½ m v² = k q Q / r_mín, quadruplicar l’energia reduïx r_mín a la quarta part. Per quadruplicar-la cal doblar la velocitat: «Rapidesa de les α» 8 i després 16. Amb altura 0,02 l’estela passa a unes 20 unitats del nucli amb 8 i a unes 9 amb 16 (la unitat és la del dibuix, on l’àtom d’or fa 177). La reducció és una mica menor que 1/4 perquè a la simulació la força s’anul·la més enllà d’1,2 radis atòmics.
4. Amb energia 10, llançar α cada vegada més a prop del nucli, doblant l’altura cada vegada: 0,20, 0,10 i 0,05. Surten uns 19°, 41° i 76°. La cotangent de θ/2 (5,9, 2,7 i 1,3) es reduïx aproximadament a la meitat cada vegada que es reduïx a la meitat el paràmetre d’impacte, com prediu Rutherford.
5. Comentar que la font α és un emissor radioactiu (l’ajuda diu «una font de radi») i que l’α és un nucli d’heli. Si l’α arribés a tocar el nucli actuaria la força nuclear, que la simulació no inclou.

### Química de 2n de Batxillerat: repàs puntual

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

No hi ha un saber específic de Thomson i Rutherford. La simulació pot obrir la «Caracterització dels espectres atòmics com a evidència experimental responsable de la necessitat de la revisió del model atòmic…» (Enllaç químic i estructura de la matèria › Espectres atòmics i tècniques espectroscòpiques). N’hi ha prou amb «Veure la làmina» i «Rutherford» per recordar el model nuclear. Després es planteja el que no explica: l’estabilitat de l’àtom i els espectres.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea d’àtom massís i la idea que les partícules només es desvien en xocar. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «L’àtom és una boleta massissa, plena de matèria» | L’àtom és gairebé tot espai buit, amb un nucli molt petit | «Rutherford», «Veure la làmina», or, «Pluja»: gairebé 9 de cada 10 α travessen la làmina sense desviar-se més de 10° («Passen quasi rectes») |
| «La partícula α rebota perquè xoca amb el nucli, com una bola de billar» | La repulsió elèctrica actua a distància i corba la trajectòria abans d’arribar-hi | «Rutherford», «Veure un àtom», or, «Una a una»: llançar amb altura 0,05 i veure que l’estela es corba lluny del nucli. El tauler ho diu: «No ha tocat el nucli» |
| «Les α es desvien en xocar amb els electrons» | Els electrons tenen molt poca massa i gairebé no desvien l’α | «Thomson», «Veure un àtom», «Un altre element» amb Z = 118: l’α travessa tots els anells d’electrons i continua gairebé recta (menys de 5°) |
| «Si es canvia de model és perquè l’anterior era una ximpleria» | Un model se substituïx quan un experiment en contradiu la predicció | «Thomson», «Veure la làmina»: tot a la primera barra. Prémer «Rutherford»: aparixen barres vermelles que Thomson no explica, i el contorn discontinu guarda el que va donar Thomson |
| «El nucli ocupa bona part de l’àtom» | El nucli és diminut: per això els rebots són rars | «Rutherford», «Veure un àtom», or: només reboten les α llançades gairebé a l’altura del nucli; amb altura 0,50 la desviació és d’uns 5° i amb 0,80, d’uns 2° |
| «Totes les partícules α es desvien igual, tant se val l’àtom o la seua velocitat» | La desviació creix amb la càrrega del nucli i baixa amb l’energia de l’α | «Rutherford», «Veure un àtom», altura 0,00: Z = 1 (uns 6°) i or (rebota). Després, amb or i altura 0,05, «Rapidesa de les α» 4 i 16 |
| «La partícula α és com un electró» | L’α és un nucli d’heli, amb dos protons i dos neutrons i càrrega positiva | Assenyalar una α en vol: es dibuixa amb dos punts vermells (protons) i dos de grisos (neutrons). Comparar-la amb els electrons blaus de l’àtom |

## Simplificacions que convé conèixer

La simulació prioritza el contrast qualitatiu entre els dos models i per això exagera mides i freqüències. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **El nucli és molt engrandit.** Al dibuix el nucli fa unes 15 vegades menys que l’àtom d’or; a la realitat, unes 100 000 vegades menys. El mateix cercle del model ho avisa: «Nucli dibuixat enorme: a escala seria invisible». Convé dir-ho sempre que es parli de mides.
2. **Els rebots són exagerats.** A la làmina de Rutherford amb or i energia 10, unes 3 o 4 de cada 100 α es desvien més de 90°. Geiger i Marsden en van comptar una de cada 8000; amb esta proporció no es veuria cap rebot a classe. La gràfica ho avisa: «Ací tornen més α que a la realitat (allí, 1 de cada 8000) perquè es vegen».
3. **La làmina només té 3 àtoms de gruix.** El rètol parla de «més de mil àtoms de gruix», però el càlcul fa servir 3 columnes d’àtoms, i cada α només nota l’àtom més proper. A més, a la làmina de Rutherford la força només actua si l’α passa a una unitat aproximadament del nucli, i per això les desviades no seguixen la corba real de Rutherford (1/sin⁴(θ/2)): s’amunteguen en una barra (70°–80° amb or) i en les vermelles.
4. **Cada model fa servir una constant de força diferent.** Rutherford fa servir una constant 5 vegades més gran que Thomson (40 000 davant de 8000). Thomson té a més un límit a la força total, que depèn de la velocitat de l’α i assegura desviacions de menys de 5°. Al batxillerat convé dir que la comparació és qualitativa.
5. **El límit de Thomson és artificial.** Les desviacions són sempre de menys de 5° amb qualsevol Z i energia (com a màxim 4,3°, amb Z = 118 i energia 4) perquè la força està limitada a propòsit. Al model de Thomson real les desviacions per àtom eren encara més petites, d’una fracció de grau.
6. **La pantalla té una obertura.** Al costat de la font la pantalla verda queda oberta, uns 16° per dalt i per baix. Una α desviada més d’uns 164° no deixa espurneig ni marca, tot i que sí que es compta al tauler i a la gràfica. A l’experiment real no es mesurava en totes direccions alhora: es movia el microscopi amb què es comptaven els espurneigs.
7. **El nucli és «tou» i no hi ha força nuclear.** La força se suavitza a prop del centre i s’anul·la més enllà d’1,2 radis atòmics, i l’energia es mesura en unitats de la simulació, no en MeV. Una α llançada exactament al centre d’un àtom amb Z baix i molta energia el travessa sense desviar-se (amb Z = 1 i altura 0,00 exacta, 0°).
8. **El nucli i les capes no són exactes.** El nucli es dibuixa amb com a màxim 34 nucleons, barrejats a l’atzar entre vermells i grisos, de manera que no es poden comptar Z protons i Z neutrons (l’or real en té 118, de neutrons). Els electrons es repartixen en capes segons l’ordre real d’emplenament (2, 8, 18, 32, 18 i 1 a l’or), que és una idea de Bohr i de la mecànica quàntica, no de Rutherford. A partir de 4t d’ESO convé assenyalar l’anacronisme.
9. **Els electrons gairebé mai no xoquen.** La massa de l’α és 7350 vegades la de l’electró, a prop del valor real d’uns 7300. Però el seu radi de xoc és minúscul i els xocs pràcticament no passen. Al model de Rutherford els electrons no fan cap força sobre l’α.
10. **La rapidesa de les α va sense unitats.** El control va de 4 a 16 i fixa la rapidesa de llançament; l’energia cinètica és proporcional al seu quadrat. Una α real de 5 MeV va a uns 15 000 km/s, però això no es mostra.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/modelos/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la. L’alumnat llegix els angles a «Última α» i els percentatges al tauler de la dreta, i fixa l’altura del tret amb «Altura del tret». Si sobra temps, els cinc reptes de «★ Reptes» són un bon tancament.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Abans de començar, activitats 1 a 5, Aplica el que has après, Revisa les teues idees i Autoavaluació | Una o dues sessions, segons si les dues parts de l’explicació es fan juntes o per separat |
| 4t d’ESO | Abans de començar, activitats 1 a 6, Aplica el que has après, Revisa les teues idees i Autoavaluació | Una sessió de 50–55 minuts |
| Física de 2n de Batxillerat | Activitats 3 i 5 i Per ampliar | 30 minuts |

La taula d’«Abans de començar» recull cinc de les idees prèvies de la taula de concepcions alternatives. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees».

### Solucions

Els angles depenen de l’altura que es faça servir; els d’ací baix són amb 0,00, 0,05 i 0,80 a l’activitat 3, amb 0,00 a la 4 i amb 0,05 a la 5. Si l’alumnat s’acosta a estes altures, els resultats seran semblants.

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) L’àtom és gairebé tot buit (activitats 2 i 3). b) La repulsió elèctrica actua a distància i corba la trajectòria abans d’arribar-hi (activitat 3). c) El nucli és diminut (activitat 3). d) Un model es canvia quan un experiment en contradiu la predicció (activitat 2). e) La desviació depèn de la càrrega del nucli i de la velocitat (activitats 4 i 5) |
| Activitat 1 | Totes travessen l’àtom, amb desviacions de menys de 2° (1,4° com a màxim); cap no torna. La càrrega positiva està repartida en una esfera gran i el seu efecte és feble a tot arreu |
| Activitat 2 | Thomson: 100 % a «Passen quasi rectes» (primera barra) i 0 % a «Tornen enrere». Rutherford: al voltant del 88 % a «Passen quasi rectes», al voltant del 9 % a «Es desvien» i entre el 3 % i el 4 % a «Tornen enrere» (barres vermelles). Thomson no pot explicar cap rebot; cal una càrrega positiva molt concentrada (a l’experiment real rebotava 1 de cada 8000) |
| Activitat 3 | Amb altura 0,00 torna enrere (uns 169°); amb 0,05 es corba molt (uns 76°); amb 0,80 passa gairebé recta (uns 2°). No toca el nucli: la desvia la repulsió elèctrica entre càrregues positives, que actua a distància. Gairebé totes passen rectes perquè l’àtom és gairebé tot buit i el nucli és diminut |
| Activitat 4 | Z = 1: es desvia poc (uns 6°). Z = 14: es desvia molt (uns 122°). Z = 79: rebota (uns 169°). Més protons, més càrrega positiva i més repulsió |
| Activitat 5 | Energia 4: molta (uns 148°). 10: mitjana (uns 76°). 16: poca (uns 36°). Amb més energia cinètica, l’α va més de pressa, la repulsió té menys temps i menys efecte per corbar-la |
| Activitat 6 | Nucli: protons (vermells) i neutrons (grisos), molt junts; el silici té 14 protons i, el més habitual, 14 neutrons, però el dibuix no deixa comptar-los. Escorça: 14 electrons en tres capes de 2, 8 i 4. Bohr (1913): els electrons només poden estar en certes òrbites o nivells d’energia; així l’àtom és estable i s’expliquen els espectres |
| Aplica el que has après | 1) Thomson: esfera positiva amb electrons incrustats. Rutherford: nucli positiu diminut al centre i electrons al voltant. 2) Uns 1000 m (1 km) de radi: com una bala de vidre al centre d’un cercle de 2 km d’ample. 3) El model de Thomson explicava el que se sabia aleshores; es va substituir quan un experiment nou el va contradir, que és com avança la ciència. 4) Serien atretes pel nucli: també es desviarien a prop seu, però corbant-se cap a ell |
| Per ampliar | 1) r<sub>mín</sub> es reduïx a la quarta part; per quadruplicar l’energia cal doblar la velocitat (de 8 a 16 al control). A la simulació l’estela passa clarament més a prop del nucli amb 16 que amb 8. 2) r<sub>mín</sub> = 9 · 10⁹ · (2 · 1,6 · 10⁻¹⁹) · (79 · 1,6 · 10⁻¹⁹) / (5 · 10⁶ · 1,6 · 10⁻¹⁹ J) ≈ 4,5 · 10⁻¹⁴ m |
