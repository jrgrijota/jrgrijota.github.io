# Guia docent: simulació d’òrbites i gravitació

## Fitxa ràpida

La simulació reunix quatre escenaris de mecànica orbital: la bala de canó de Newton, el Sistema Solar, les lleis de Kepler i les estrelles binàries. A Catalunya el seu ús principal és a Física de 2n de Batxillerat, amb aplicacions a Física de 1r de Batxillerat, a 4t d’ESO i al bloc de 1r a 3r d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-orbitas](https://jrgrijota.github.io/simulacion-orbitas/) |
| Cursos | Física de 2n de Batxillerat (ús principal), Física de 1r de Batxillerat, 4t d’ESO, 1r a 3r d’ESO |
| Matèria | Física i Química (ESO); Física (batxillerat) |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. En pantalles estretes el llenç passa a dalt i els controls a sota; per explicar és millor una pantalla gran |
| Coneixements previs | Velocitat i força; el pes com a atracció de la Terra. Al batxillerat, vectors i energia mecànica |
| Accessibilitat | Quatre temes a «Ajustos» (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa, teclat (Espai continua o pausa, «,» i «.» avancen pas a pas, Retorn dispara, R reinicia i Esc tanca) i missatges que llegixen els lectors de pantalla |

## Com funciona la simulació

La pantalla és una escena amb tres parts: a l’esquerra, el cel amb els controls a sota; a dalt a la dreta, un tauler que diu què passa; a sota, dues gràfiques. A la capçalera, el carril de modes tria «Bala de Newton» (el mode inicial), «Sistema Solar», «Lleis de Kepler» o «Estrelles binàries». Una fila sota la capçalera oferix els exemples del mode, una frase que resumix la idea i els botons «Enllaç per a classe» i «Reinicia». Sota el cel hi ha el transport (⏮, «Pausa» o «Continua», ⏭) i el «Ritme», que accelera o frena el temps.

| Mode | Què controla el docent | Què mostra |
| --- | --- | --- |
| Bala de Newton | «Exemple»: «Cau» (4,00 km/s), «Circular» (6,89), «El·líptica» (7,60, l’inicial) i «Escapa» (10,20). Control «Rapidesa de llançament» de 0,6 a 11,5 km/s, amb les marques «circular» i «escapa». «Dispara», l’interruptor «Estela i marques» i «Ritme» ¼, ½, 1, 2 i 4 | La bala surt en horitzontal des d’una muntanya a 2017 km d’altura, amb la Terra, la muntanya i l’òrbita a escala. Deixa estela amb una marca cada 10 min. El tauler dona rapidesa, altura, gravetat ací, període, voltes i energia/kg |
| Sistema Solar | Botons de «Planeta» (de Mercuri a Neptú; comença a Mart) o clic al planeta del cel. «Zoom» amb − i + (1:1, 2:1, 4:1 i 8:1) i «Ritme» 1, 3 (l’inicial), 8 i 20 | Els vuit planetes, amb distàncies i períodes reals, en òrbites circulars dibuixades amb escala comprimida. El tauler del planeta triat dona a, T, T²/a³, rapidesa mitjana, voltes i la rapidesa de la Terra per comparar |
| Lleis de Kepler | «Llei»: «1a · el·lipse», «2a · àrees» (la inicial) i «3a · període». «Semieix major a» de 0,35 a 1,30 UA (comença a 1,00) i «Excentricitat e» de 0 a 0,90 (comença a 0,60). Menú «Exemple» («Com la Terra», «Com Mercuri», «Molt allargada», «Com un cometa»), interruptor «Òrbita de la Terra» i «Ritme» ¼, ½, 1, 3 i 8 | Un planeta en òrbita el·líptica amb el Sol en un focus, el centre i el focus buit. Segons la llei: les distàncies r₁ i r₂ als dos focus, dotze zones de color d’àrea igual o la gràfica T–a amb la Terra girant al costat |
| Estrelles binàries | «Exemple»: «Bessones», «Doble» (l’inicial) i «Molt diferents». «Massa de la taronja» i «Massa de la blava» de 0,5 a 5,0 M☉ (comencen a 2,0 i 1,0) i «Separació» de 0,8 a 3,0 UA (comença a 1,6). Interruptor «Forces i velocitats» i «Ritme» ½, 1, 3 i 8 | Dues estrelles en òrbita circular al voltant del centre de masses, amb les fletxes de la força (rosa, igual a les dues) i de la velocitat (verda). El tauler dona r₁, r₂, r₁ / r₂, v₁, v₂ i el període |

Cinc elements sostenen l’explicació:

- **El tauler.** Un rètol diu què passa i una frase ho explica. A Newton: «A PUNT PER DISPARAR», «CAU A LA TERRA», «A TERRA», «ÒRBITA CIRCULAR», «ÒRBITA EL·LÍPTICA», «ESCAPA», «S'ESCAPA» i «UNA VOLTA!». A Kepler: «GAIREBÉ UN CERCLE», «PERIHELI», «AFELI», «S'ACOSTA» i «S'ALLUNYA». A les binàries: «GIREN JUNTES» i «BESSONES». Al Sistema Solar, el nom del planeta. A sota hi ha sis dades amb les unitats.
- **Les gràfiques.** N’hi ha dues per mode. A Newton: «Altura h» i «Energia per kg» (cinètica, potencial i total). A Kepler, segons la llei: «Distància al Sol r» i «Suma de distàncies r₁ + r₂» (1a); «Rapidesa v» i «Àrea escombrada cada…» (2a); T davant de a, amb la corba T² = a³, i «T² / a³» (3a). Al Sistema Solar: T davant de a i «T² / a³ de cada planeta». A les binàries: «Energia» i «Força sobre cada estrella». El botó «⤢» amplia una gràfica sobre l’escena i Esc o «✕» la torna al seu lloc.
- **L’instant.** La línia vertical de les gràfiques marca el moment de l’escena. Es pot arrossegar, i els botons − i + d’«Instant» o ⏮ i ⏭ (tecles «,» i «.») avancen pas a pas: 1 min a Newton, 1 setmana a Kepler, 3 dies a les binàries i 1 mes al Sistema Solar. Amb «Ritme» ¼ es veu càmera lenta.
- **Els segells i els reptes.** En els moments clau aparix un segell («EN ÒRBITA!», «A TERRA!», «ESCAPA!», «ÀREES IGUALS!», «MIG ANY!», «BESSONES!», «UNA VOLTA!»); es poden treure a «Ajustos». El botó «★ Reptes» obre vuit reptes opcionals: fer una volta, òrbita circular, caure a l’altre costat de la Terra (a més de 150° del canó), escapar, completar els 12 sectors de la 2a llei amb e ≥ 0,5, trobar l’òrbita de 0,50 anys, veure Neptú fer una volta i aconseguir dues estrelles bessones. El que s’aconseguix es guarda només en este navegador. El que deixa posat un enllaç no compta fins que l’alumnat toca algun control.
- **L’«Enllaç per a classe».** Copia una adreça que obre la simulació tal com és ara (mode, rapidesa, llei, a, e, planeta, masses, ritme i fins i tot l’instant). Servix per enganxar-la a l’aula virtual.

El botó «?» («Què es veu?») resumix la idea de cada mode, les fletxes (v verda, P · F rosa) i les idees que solen confondre, i «Ajustos» té tres caselles de vista (fletxes, rètols i segells) i quatre temes.

### Valors de referència

La física es calcula amb exactitud, així que estos valors no varien d’una vegada a l’altra. La bala surt a 2017 km d’altura (r = 8388 km).

| Rapidesa de llançament | Què passa | Dades |
| --- | --- | --- |
| 3,45 km/s | «A TERRA» | Cau a 2957 km del canó al cap de 16 min |
| 4,00 km/s («Cau») | «A TERRA» | A 3662 km, al cap de 17 min |
| 5,75 km/s | «A TERRA» | A 8226 km, al cap de 26 min |
| 6,38 a 6,40 km/s | «A TERRA» | Cau gairebé a l’altre costat (més de 150°); amb 6,40, a 18 636 km, al cap de 50 min |
| 6,41 km/s | «ÒRBITA EL·LÍPTICA» | Fregant el terra: perigeu a 17 km d’altura. És la rapidesa mínima per no xocar |
| 6,83 a 6,96 km/s | «ÒRBITA CIRCULAR» | Excentricitat menor que 0,02. Amb 6,89 km/s («Circular»): altura entre 2000 i 2017 km, període 127 min, energia/kg −23,8 MJ/kg |
| 7,60 km/s («El·líptica») | «ÒRBITA EL·LÍPTICA» | Apogeu a 6625 km d’altura, període 183 min, −18,6 MJ/kg |
| 8,05 km/s | «ÒRBITA EL·LÍPTICA» | Apogeu a 11 605 km, rapidesa allà 3,76 km/s, període 251 min, −15,1 MJ/kg |
| 9,66 km/s | «ÒRBITA EL·LÍPTICA» | Apogeu a 447 378 km, període d’uns 12,8 dies, −0,9 MJ/kg |
| 9,75 km/s | «ESCAPA» per ben poc | Rapidesa d’escapament: energia/kg ≈ 0 (la marca «escapa») |
| 9,78 km/s, 10,20 km/s («Escapa») i 10,35 km/s | «ESCAPA» | Energia/kg de +0,3, +4,5 i +6,0 MJ/kg. L’animació acaba a uns 54 000 km d’altura («S'ESCAPA») |

A Kepler amb a = 1,00 UA (T = 1,00 any), la rapidesa de la Terra és 29,8 km/s:

| Excentricitat | Periheli | Afeli | Rapidesa al periheli | Rapidesa a l’afeli |
| --- | --- | --- | --- | --- |
| 0,02 | 0,98 UA | 1,02 UA | 30,4 km/s | 29,2 km/s |
| 0,50 | 0,50 UA | 1,50 UA | 51,6 km/s | 17,2 km/s |
| 0,60 | 0,40 UA | 1,60 UA | 59,6 km/s | 14,9 km/s |
| 0,90 | 0,10 UA | 1,90 UA | 129,8 km/s | 6,8 km/s |

A les estrelles binàries (la separació en UA, les masses en M☉):

| Taronja i blava | Separació | r₁ i r₂ | v₁ i v₂ | Període |
| --- | --- | --- | --- | --- |
| 2,0 i 1,0 («Doble») | 1,6 | 0,53 i 1,07 UA | 13,6 i 27,2 km/s | 1,17 anys |
| 1,5 i 1,5 («Bessones») | 1,6 | 0,80 i 0,80 UA | 20,4 i 20,4 km/s | 1,17 anys |
| 3,0 i 3,0 | 1,6 | 0,80 i 0,80 UA | 28,8 i 28,8 km/s | 0,83 anys |
| 5,0 i 0,5 («Molt diferents») | 2,4 | 0,22 i 2,18 UA | 4,1 i 41,0 km/s | 1,59 anys |

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació introduïx la gravitació a partir de les lleis de Newton. A 4t d’ESO treballa el pes, el moviment circular i l’energia mecànica. A Física de 1r de Batxillerat servix per al moviment circular, el tir horitzontal i l’energia potencial. A Física de 2n de Batxillerat cobrix el camp gravitatori, les òrbites i les lleis de Kepler.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

El currículum català d’ESO no anomena la llei de la gravitació universal en cap curs; a l’ESO la gravitació entra com a aplicació de les lleis de Newton i com a origen del pes.

### Física de 2n de Batxillerat: camp gravitatori i lleis de Kepler

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Camp gravitatori: «Moment angular d’un objecte en un camp gravitatori: càlcul, relació amb les forces centrals i aplicació de la conservació en l’estudi del moviment», «Energia mecànica d’un objecte sotmès a un camp gravitatori: deducció del tipus de moviment que posseix, càlcul del treball o balanços energètics existents en desplaçaments entre diferents posicions, velocitats i tipus de trajectòries» i «Lleis que es verifiquen en el moviment planetari i extrapolació al moviment de satèl·lits i cossos celestes».

**Criteris d’avaluació.** 1.2 (resoldre problemes plantejats a partir de situacions quotidianes de manera experimental i analítica), 2.1 (analitzar i comprendre l’evolució dels sistemes naturals amb models, lleis i teories de la física) i 5.2 (reproduir en laboratoris, reals o virtuals, processos físics modificant les variables que els condicionen).

**Objectius.** Classificar les trajectòries pel signe de l’energia mecànica. Relacionar la segona llei de Kepler amb la conservació del moment angular. Comprovar la tercera llei i la seua dependència de la massa central. Descriure un sistema de dos cossos al voltant del seu centre de masses.

**Seqüència d’explicació (15–20 min).**

1. «Bala de Newton» amb «Circular». El tauler dona energia/kg = −23,8 MJ/kg, igual a −GM/2r = −23,8 km²/s² (1 MJ/kg = 1 km²/s²). Posar 8,05 km/s: −15,1 MJ/kg i a = −GM/2ε ≈ 13 200 km, la mitjana de les distàncies al centre al perigeu (8388 km) i a l’apogeu (17 976 km).
2. Buscar el llindar d’escapament. Amb 9,66 km/s, energia/kg = −0,9 MJ/kg: continua sent «ÒRBITA EL·LÍPTICA», amb apogeu a 447 378 km d’altura. Amb 9,78 km/s, +0,3 MJ/kg i la bala s’escapa. El límit és 9,75 km/s.
3. Mode «Lleis de Kepler», «1a · el·lipse». Moure l’«Excentricitat e» de 0 a 0,90. El Sol queda en un focus i l’altre focus és buit. El tauler dona r₁ + r₂ = 2a sempre. Periheli a(1 − e) i afeli a(1 + e).
4. «2a · àrees» amb e = 0,90. El planeta passa pel periheli a 129,8 km/s i per l’afeli a 6,8 km/s: 19 vegades més ràpid, perquè r · v es conserva i (1 + e) / (1 − e) = 19. Les dotze zones de color tenen la mateixa àrea (0,11 UA² cada mes); les dues marcades en groc, una a prop i una altra lluny del Sol, ho mostren.
5. «3a · període» i moure el «Semieix major a» de 0,35 a 1,30 UA. T passa de 0,21 a 1,48 anys, però T²/a³ queda en 1,00 anys²/UA³ (al SI és 4π²/GM). Canviar e: el període no varia. Amb a = 0,63 UA surt el segell «MIG ANY!».
6. «Estrelles binàries» amb els valors inicials. Les estrelles giren en radis 0,53 i 1,07 UA, en raó inversa a les seues masses, amb el mateix període (1,17 anys). Les forces són iguals (9,2·10²⁷ N). A la gràfica «Energia», la cinètica és la meitat de la potencial amb el signe canviat: Ec = −E = −Ep/2.


### Física de 1r de Batxillerat: moviment circular, tir horitzontal i energia potencial

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers.** Cinemàtica: «Variables que influïxen en un moviment rectilini i circular: magnituds i unitats emprades…» i «Descripció i argumentació de la relació de la trajectòria d’un moviment compost amb les magnituds que el descriuen». Estàtica i dinàmica: «Descripció i argumentació de la relació entre la mecànica vectorial aplicada sobre una partícula o un sòlid rígid amb el seu estat de repòs o moviment…». Energia: «Càlcul de l’energia potencial i l’energia cinètica d’un sistema senzill: aplicació a la conservació de l’energia mecànica en sistemes conservatius i no conservatius…».

**Criteris d’avaluació.** 1.2 (resoldre problemes plantejats a partir de situacions quotidianes aplicant les lleis i les teories científiques), 2.3 (integrar els models, les teories i les lleis de la física en la validació de les hipòtesis) i 3.1 (utilitzar de manera rigorosa el Sistema Internacional d’Unitats).

El currículum català de 1r no anomena la força centrípeta ni l’energia potencial gravitatòria −GMm/r; la seqüència les presenta com a pas cap al camp gravitatori de 2n.

**Objectius.** Deduir la rapidesa orbital igualant el pes a la força centrípeta. Veure el tir horitzontal com a cas límit d’una òrbita. Fer servir Ep = −GMm/r quan mgh deixa de valer. Introduir la rapidesa d’escapament.

**Seqüència d’explicació (15–20 min).**

1. Mode «Bala de Newton» amb 0,6 km/s, el mínim del control. La bala surt en horitzontal i cau gairebé en vertical, a uns 440 km del canó: és un tir horitzontal. Explicar que no és una paràbola exacta, perquè cau des de 2017 km i «gravetat ací» passa de 5,7 a 9,8 m/s²: amb g uniforme sí que ho seria.
2. Escriure la condició d’òrbita circular: GMm/r² = mv²/r, per tant v = √(GM/r). Amb GM = 3,986·10⁵ km³/s² i r = 8388 km surt 6,89 km/s, el valor de l’exemple «Circular».
3. Prémer «Circular», disparar i llegir el període. Amb T = 2πr/v surt 7646 s ≈ 127 min, el que dona el tauler.
4. Posar 8,05 km/s. L’energia/kg es manté en −15,1 MJ/kg mentre l’altura canvia de 2017 a 11 605 km. Explicar que amb estos canvis d’altura mgh no servix i cal fer servir Ep = −GMm/r.
5. Portar el control a la marca «escapa» (9,75 km/s). Mostrar que la rapidesa d’escapament és √2 vegades la circular i que amb energia/kg positiva (per exemple, amb «Escapa», 10,20 km/s) la bala s’escapa.


### 4t d’ESO: pes, moviment circular i energia mecànica

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La interacció: «Identificació i representació de les principals forces de l’entorn quotidià, com ara el pes, la normal, el fregament, la tensió o l’empenta…» i «Predicció i comprovació, utilitzant l’experimentació i el raonament logicomatemàtic, de les magnituds, equacions i gràfiques principals que descriuen el moviment d’un cos…». L’energia: «Formulació i comprovació d’hipòtesis sobre les diferents formes d’energia i les seues aplicacions a partir de les seues propietats i del principi de conservació, per a la resolució de problemes relacionats amb l’energia mecànica en situacions quotidianes i de rellevància social».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians argumentant-lo amb models, lleis i teories), 2.3 (portar a terme l’experimentació i interpretar-ne els resultats amb eines matemàtiques) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

El currículum català de 4t no anomena el moviment circular uniforme ni la gravitació universal; entren en descriure «les magnituds, equacions i gràfiques principals que descriuen el moviment d’un cos» i en reconèixer el pes.

**Objectius.** Identificar el pes com la força que corba la trajectòria d’un satèl·lit. Descriure una òrbita circular com un moviment circular uniforme. Explicar amb l’energia mecànica per què el satèl·lit accelera en acostar-se a la Terra.

**Seqüència d’explicació (15–20 min).**

1. Mode «Bala de Newton». Prémer «Circular» i «Dispara». El tauler marca «ÒRBITA CIRCULAR» amb rapidesa quasi constant (6,89 a 6,90 km/s) i període de 127 min. És un moviment circular uniforme: canvia la direcció de la velocitat, no el seu valor.
2. Preguntar quina força actua sobre la bala. Només el seu pes (fletxa rosa). A 2017 km d’altura val g = 9,8 · (6371 / 8388)² ≈ 5,7 m/s², com mostra «gravetat ací». No hi ha «ingravidesa» per manca de gravetat.
3. Posar 8,05 km/s amb el control i disparar: «ÒRBITA EL·LÍPTICA». La rapidesa baixa fins a 3,76 km/s a l’apogeu (11 605 km d’altura) i torna a pujar fins a 8,05 km/s al perigeu.
4. Mirar la gràfica «Energia per kg» i la dada «energia/kg» del tauler, fixa en −15,1 MJ/kg durant tota la volta. En pujar, l’energia cinètica es convertix en potencial i, en baixar, passa al contrari; la suma no canvia.
5. Prémer «Escapa» (10,20 km/s). L’energia/kg surt positiva (+4,5 MJ/kg), el tauler passa a «ESCAPA» i surt el segell «ESCAPA!». La bala ja no torna.


### 1r a 3r d’ESO: introducció a la gravitació

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** Interacció: «Aplicació de les lleis de Newton per entendre com es comporten els sistemes materials davant l’acció de les forces i predir-ne els efectes en situacions quotidianes i de seguretat viària» i «Descripció dels efectes de les forces a partir d’observacions de fenòmens quotidians o de situacions simulades en el laboratori».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians relacionant-lo amb models, lleis i teories) i 2.1 (plantejar preguntes sobre fenòmens quotidians i formular hipòtesis que es puguen contrastar).

El currículum català de 1r a 3r no anomena la gravitació ni les òrbites; entren com a exemple de les lleis de Newton i dels efectes d’una força sobre el moviment.

**Objectius.** Entendre que la gravetat que fa caure els objectes és la mateixa que manté la Lluna i els planetes en òrbita. Relacionar la rapidesa de llançament amb la trajectòria. Reconèixer que l’atracció gravitatòria és mútua.

**Seqüència d’explicació (15–20 min).**

1. Mode «Bala de Newton». Prémer l’exemple «Cau» (4,00 km/s) i «Dispara». La bala cau a uns 3660 km del canó i el tauler diu «A TERRA». Preguntar per què cau.
2. Pujar la «Rapidesa de llançament» a 5,75 km/s i disparar. La bala cau molt més lluny (a 8226 km). Preguntar què passaria si fos encara més ràpida.
3. Prémer «Circular» (6,89 km/s) i disparar. La bala fa voltes sense tocar el terra: «ÒRBITA CIRCULAR», i en tancar la primera volta surt el segell «EN ÒRBITA!». Explicar que continua caient, però la Terra es corba al mateix ritme.
4. Prémer «?» i llegir la idea de Newton. Al tauler, «gravetat ací» marca 5,7 m/s² (el 58 % de la de terra): la gravetat no ha desaparegut. Concloure que la força que fa caure una poma és la que manté un satèl·lit en òrbita.
5. Mode «Sistema Solar» amb el «Ritme» inicial (3). La Terra fa una volta en menys de 2 s i Neptú triga més de 3 min; amb «Ritme» 20, mig minut. Com més lluny del Sol, més lenta és l’òrbita.
6. Tancar amb «Estrelles binàries»: les dues estrelles es mouen i les fletxes rosa de la força són iguals. L’atracció gravitatòria és mútua, no només «del gran sobre el petit».

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que en òrbita no hi ha gravetat, la que fa falta un motor per continuar girant i la imatge d’òrbites molt allargades a rapidesa constant. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «En òrbita no hi ha gravetat» | El satèl·lit està en caiguda lliure contínua; a 2017 km d’altura g encara val uns 5,7 m/s² | «Circular»: «gravetat ací» marca 5,7 m/s² (58 %) i la fletxa rosa apunta sempre a la Terra. La bala cau tot el temps, però mai arriba a terra |
| «Per continuar en òrbita cal una força cap endavant» | Només actua la gravetat, dirigida al centre; la velocitat tangent es manté per inèrcia | «Circular»: la fletxa verda és tangent, la rosa apunta al centre i no hi ha motor. El tauler diu que, sense aire, res no la frena |
| «Si es llança més ràpid, cau més lluny però sempre acaba caient» | Per sobre d’un llindar (6,41 km/s) la bala no toca el terra, i amb energia positiva s’escapa | «Cau» (4,00 km/s, a 3662 km), «Circular» (6,89 km/s, òrbita) i «Escapa» (10,20 km/s) |
| «Les òrbites dels planetes són el·lipses molt allargades» | Gairebé totes són quasi circulars; la de la Terra té e ≈ 0,017 | «Lleis de Kepler» amb l’exemple «Com la Terra» (e = 0,017): l’el·lipse és gairebé un cercle i r només varia entre 0,98 i 1,02 UA |
| «El Sol és al centre de l’òrbita» | El Sol ocupa un dels focus; el centre de l’el·lipse i l’altre focus són buits | «1a · el·lipse» amb e = 0,50: el Sol és en un focus i els rètols «centre» i «focus buit» marquen els altres dos punts |
| «Un planeta va sempre amb la mateixa rapidesa» | Va més ràpid a prop del Sol i més lent lluny | «2a · àrees» amb e = 0,90: 129,8 km/s al periheli i 6,8 km/s a l’afeli |
| «Els planetes llunyans només triguen més perquè el seu camí és més llarg» | També van més a poc a poc | «Sistema Solar»: la rapidesa mitjana de Mercuri és 47,8 km/s i la de Neptú, 5,4 km/s |
| «En una parella d’estrelles la gran està quieta i la petita gira» | Totes dues giren al voltant del centre de masses | «Doble» (2,0 i 1,0 M☉): radis 0,53 i 1,07 UA. Amb «Molt diferents» (5,0 i 0,5 M☉) la gran gairebé no es mou, com el Sol |
| «L’estrella gran atrau més la petita que no pas al revés» | Les dues forces són iguals i oposades; la petita accelera més perquè té menys massa | «Forces i velocitats»: les dues fletxes rosa fan el mateix, i la gràfica «Força sobre cada estrella» té dues barres iguals |

## Simplificacions que convé conèixer

La simulació prioritza que es vegen les idees clau i per això simplifica escales i moviments. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **Una muntanya de 2017 km.** El canó és en una muntanya imaginària que el puja a 8388 km del centre de la Terra. La Terra, la muntanya i l’òrbita van a escala, però la bala és molt més gran i la muntanya, molt més alta que qualsevol de real. No hi ha aire, fregament ni rotació de la Terra. Convé dir-ho: un canó real arran de terra necessitaria uns 7,9 km/s.
2. **Càlcul exacte, sense passos.** La posició es calcula amb les equacions de l’òrbita, no pas a pas. Per això ⏮ i ⏭, l’instant i les gràfiques valen en qualsevol moment, i les dades són les mateixes a cada repetició (l’altura de l’òrbita de 6,89 km/s oscil·la entre 2000 i 2017 km perquè no és un cercle perfecte, no per un error de càlcul).
3. **«Circular» amb marge.** El tauler anomena «ÒRBITA CIRCULAR» qualsevol òrbita amb excentricitat menor que 0,02, és a dir, amb rapidesa entre 6,83 i 6,96 km/s, encara que estes òrbites són lleugerament el·líptiques. Per sota de 6,41 km/s la bala toca el terra i des de 9,75 km/s s’escapa; la simulació acaba el vol d’escapament a uns 54 000 km d’altura.
4. **Temps accelerat.** A «Ritme» 1, cada segon real són 20 min a Newton, 1 mes a Kepler, 1,2 mesos a les binàries i 0,25 anys al Sistema Solar. L’òrbita circular de 127 min dura uns 6 s a la pantalla.
5. **Sistema Solar comprimit.** Les òrbites són circulars i uniformes, i els seus radis es dibuixen proporcionals a l’arrel quadrada de la distància real (al dibuix Neptú no és 30 vegades més lluny que la Terra); un avís de l’escena ho recorda («escala comprimida: més lluny del que sembla»). Les mides dels planetes i del Sol no són a escala. Les dades sí que són reals: la rapidesa mitjana és 2πa/T i T²/a³ surt 1,00 en els vuit planetes, així que la tercera llei es comprova amb els números del tauler, no mesurant a la pantalla.
6. **Kepler amb el Sol fix.** El Sol no es mou, com si tingués massa infinita, i no hi ha pertorbacions d’altres planetes. Es fan servir unitats reals (UA i anys), així que T²/a³ val 1,00 anys²/UA³. El rang d’a (0,35 a 1,30 UA) i d’e (fins a 0,90) cobrix òrbites com les de Mercuri, la Terra o un cometa; l’òrbita de la Terra que es dibuixa per comparar és un cercle (en realitat e = 0,017). El Sol i el planeta són molt més grans que a escala. Les zones de color de la 2a llei són sempre dotze, una per cada dotzena part del període (un mes quan T = 1 any); cadascuna té l’àrea πab/12.
7. **Estrelles binàries només circulars.** Cada canvi de control reinicia una òrbita circular; no hi ha binàries excèntriques. Les unitats són reals (masses en M☉, distàncies en UA, temps en anys, rapideses en km/s, energies en J i forces en N) i el període surt de la tercera llei de Kepler per a dos cossos, T² = d³/(m₁ + m₂). La mida de les estrelles creix amb la massa, però sense escala. L’escena es reescala perquè les dues siguen sempre a la vista.
8. **La bala és un punt.** No té mida ni forma, ni canvis de massa. «Gravetat ací» és GM/r² (amb GM = 3,986·10⁵ km³/s²) i es compara amb 9,81 m/s². L’«energia/kg» és l’energia total per unitat de massa, v²/2 − GM/r, en MJ/kg (que equival a km²/s²).

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/orbitas/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, així que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Abans de començar, activitats 1, 2, 4 i 6, problemes 1 i 4 d’Aplica el que has après i Autoavaluació | Una sessió de 50–55 minuts |
| 4t d’ESO | Fitxa completa excepte Per ampliar | Una sessió, o dues si es fan a classe els problemes |
| Física de 1r de Batxillerat | Activitats 2 i 3, problema 3 i apartats 1 i 2 de Per ampliar | Una sessió |
| Física de 2n de Batxillerat | Activitats 3, 5 i 6 i Per ampliar complet | Una sessió |

La taula d’«Abans de començar» recull sis idees prèvies sobre la gravitació. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». Les dades que llegix cada estudiant depenen del moment en què premi «Pausa» (per exemple, l’altura de l’òrbita circular és entre 2000 i 2017 km), així que les solucions donen els valors o els marges que surten a la simulació.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Hi ha gravetat: l’Estació cau contínuament cap a la Terra, igual que els astronautes (activitat 2). b) Només actua la gravetat; la velocitat es manté per inèrcia (activitat 2). c) Per sobre de certa rapidesa la bala orbita, i més ràpid s’escapa (activitats 1 i 3). d) El Sol és en un focus de l’el·lipse (activitat 5). e) Va més ràpid a prop del Sol (activitat 5). f) Totes dues giren al voltant del centre de masses (activitat 6) |
| Activitat 1 | 3,45 km/s: «A TERRA», cau a 2957 km del canó. 5,75 km/s: «A TERRA», a 8226 km. 6,89 km/s: no arriba a terra, «ÒRBITA CIRCULAR». Cau perquè la Terra l’atreu (el seu pes). En òrbita continua caient cap a la Terra, però avança tan ràpid que el terra es corba al mateix ritme i mai l’atrapa |
| Activitat 2 | Rapidesa entre 6,89 i 6,90 km/s, altura entre 2000 i 2017 km, gravetat ací 5,7 m/s² (el 58 % de la de terra), període 127 min; les voltes passen de 0 a 1 en tancar el cercle. És un moviment circular uniforme: canvia la direcció de la velocitat, no el seu valor. Només actua el pes, dirigit cap al centre de la Terra; no hi ha cap força cap endavant |
| Activitat 3 | 8,05 km/s: «ÒRBITA EL·LÍPTICA»; 8,05 km/s al perigeu (2017 km d’altura) i 3,76 km/s a l’apogeu (11 605 km); energia/kg = −15,1 MJ/kg sempre. 10,35 km/s: «ESCAPA» (i «S'ESCAPA» al final); energia/kg = +6,0 MJ/kg. Va més ràpida a prop de la Terra: en allunyar-se, l’energia cinètica es transforma en potencial i, en acostar-se, al revés, amb l’energia total constant. Amb energia positiva la bala té prou energia per allunyar-se indefinidament |
| Activitat 4 | Mercuri: 0,39 UA, 0,24 anys, 1,00, 47,8 km/s. Terra: 1,00 UA, 1,00 anys, 1,00, 29,8 km/s. Mart: 1,52 UA, 1,88 anys, 1,00, 24,1 km/s. Júpiter: 5,20 UA, 11,86 anys, 1,00, 13,1 km/s. Neptú: 30,07 UA, 164,80 anys, 1,00, 5,4 km/s. Com més lluny és el planeta, més triga a fer la volta: recorre més camí i a més va més a poc a poc. T²/a³ = 1,00 anys²/UA³ per a tots els planetes del Sistema Solar: tercera llei de Kepler |
| Activitat 5 | e = 0,00: circumferència, amb el Sol al centre. e = 0,50: el·lipse; el Sol és en un focus, l’altre focus («focus buit») és buit i r₁ + r₂ = 2,00 UA. e = 0,90: el·lipse molt allargada (periheli 0,10 UA, afeli 1,90 UA). A la 2a llei el planeta va a 129,8 km/s al periheli i a 6,8 km/s a l’afeli; les zones de color tenen la mateixa àrea (0,11 UA² cada mes): estretes i llargues lluny del Sol, amples i curtes a prop. Amb e = 0,02 l’òrbita és gairebé una circumferència (r entre 0,98 i 1,02 UA): dibuixar-la molt estirada dona una idea falsa |
| Activitat 6 | 2,0 i 1,0: la blava (menys massa) fa l’òrbita més gran, el doble que la taronja (r₁ = 0,53 UA, r₂ = 1,07 UA); el centre de masses és més a prop de la taronja. 3,0 i 3,0: òrbites iguals (0,80 UA cadascuna), centre de masses al punt mitjà. 5,0 i 0,5: la blava fa gairebé tota l’òrbita (r₂ = 1,45 UA); la taronja gairebé no es mou (r₁ = 0,15 UA) i el centre de masses és gairebé en ella. Les forces gravitatòries són una parella d’acció i reacció: les dues estrelles s’atreuen amb la mateixa força (les fletxes rosa fan el mateix). El Sol té tanta massa que el centre de masses del sistema Sol-Terra és dins del Sol |
| Aplica el que has après | 1) P = m · g: 70 kg · 9,8 m/s² = 686 N a la superfície; 70 kg · 8,7 m/s² ≈ 609 N a l’Estació. Sí que pesa; sura perquè ell i l’Estació cauen junts. 2) a³ = T² = 64, a = 4 UA. 3) v = 2πr / T = 2π · 8388 km / (127 · 60 s) ≈ 6,92 km/s, molt a prop dels 6,89 km/s del tauler (la diferència ve d’arrodonir el període). 4) La Lluna cau contínuament cap a la Terra, però la seua velocitat tangent fa que mai hi arribe: està en òrbita |
| Per ampliar | 1) v = √(GM/r) = √(3,986·10⁵ / 8388) ≈ 6,89 km/s, el valor de «Circular». 2) √2 · 6,89 ≈ 9,75 km/s, la marca «escapa». Amb 9,66 km/s, energia/kg ≈ −0,9 MJ/kg (òrbita el·líptica molt allargada); amb 9,78 km/s, ≈ +0,3 MJ/kg (s’escapa). 3) T passa de 0,25 anys (a = 0,40 UA) a 1,48 anys (a = 1,30 UA) i T²/a³ es manté en 1,00 anys²/UA³. El període no depèn de l’excentricitat, només del semieix major |
