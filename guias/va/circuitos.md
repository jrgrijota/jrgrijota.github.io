# Guia docent: simulació de circuits elèctrics

## Fitxa ràpida

La simulació de circuits elèctrics és una escena amb un tauler de fusta: una font d’alimentació, bombetes (o resistències), amperímetres, un voltímetre i un interruptor de ganivet, units amb cables pels quals es veuen moure els electrons. Mostra la tensió, la intensitat i la potència de cada receptor i, al costat, el cable «per dins», un gràfic o una taula, segells i reptes. Té tres modes: llei d’Ohm amb un receptor i aparells de mesura, receptors en sèrie i receptors en paral·lel. A Catalunya el seu ús principal és al bloc de 1r a 3r d’ESO, on el currículum demana el disseny, el muntatge i l’anàlisi de circuits elèctrics elementals «tant en un entorn físic com simulat», amb ús puntual a 4t d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-circuitos](https://jrgrijota.github.io/simulacion-circuitos/) |
| Cursos | 1r a 3r d’ESO (ús principal); ús puntual a 4t d’ESO i a Física de 1r de Batxillerat |
| Matèria | Física i Química; Física al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada (dues sessions al bloc de 1r a 3r) |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. En pantalles estretes l’escena passa a una sola columna (tauler, comandaments, panell, cable per dins i gràfic, de dalt a baix); per explicar és millor una pantalla gran |
| Coneixements previs | La matèria està formada per àtoms amb electrons. Per a la llei d’Ohm, aïllar en una fórmula de tres magnituds i llegir una gràfica |
| Accessibilitat | Quatre temes a l’engranatge «Ajustos» (SimulaCiencia, Fosc, Clar i Contrast alt), pantalla completa, interruptor «Electrons» per amagar l’animació, teclat (barra espaiadora, Intro, 1, 2, 3, R i Esc) i missatges que llegixen els lectors de pantalla. Les bombetes i l’interruptor del tauler també es poden manejar amb el teclat |

## Com funciona la simulació

La pantalla és una escena amb tres zones. A l’esquerra hi ha el tauler amb els aparells i, a sota, els comandaments. A la dreta, de dalt a baix, hi ha el panell d’estat, el model del cable per dins i el gràfic (o la taula). A la capçalera, el carril de modes «Llei d'Ohm», «Sèrie» i «Paral·lel», i just a sota «Receptor» («Bombetes» o «Resistències»), «Vista» («Muntatge» o «Esquema»), una frase que resumix la idea del mode, «Enllaç per a classe» i «Reinicia». Els canvis es veuen a l’instant: no cal prémer res perquè el circuit «funcioni».

| Mode | Què controla el docent | Què mostra |
| --- | --- | --- |
| Llei d’Ohm | «Tensió de la font», de 0 a 12 V en passos de 0,5 (comença a 6,0 V). «Resistència R», de 5 a 100 Ω en passos de 5 (comença a 20 Ω). «Anotar mesura» i «Esborrar mesures» | Font d’alimentació, amperímetre en sèrie, una bombeta (o una resistència) amb el voltímetre connectat als seus dos costats, i interruptor. Al panell, V, I, R, V / I i P. A sota, el gràfic «Intensitat I (A)» en funció de la tensió V o la taula «Mesures anotades» |
| Sèrie | «Tensió» (0–12 V), «R₁», «R₂» i «R₃» (5–100 Ω; comencen a 10, 20 i 30 Ω), «Receptors» (2 o 3; comença a 3) i els botons R₁, R₂ i R₃ de «Connectats» | Els receptors l’un darrere l’altre, amb un amperímetre a l’entrada («A₁ · entra») i un altre a la sortida («A₂ · surt»). Al costat de cada receptor, la seua V, la seua I i la seua P. A sota, les barres «Tensions (V)» i «Intensitats (A)» o la taula «Receptors» |
| Paral·lel | Els mateixos comandaments que en sèrie | Cada receptor a la seua branca, entre el cable de dalt i el de baix, amb els seus valors al costat i un únic amperímetre «A · total» a la línia principal. Les mateixes barres o la mateixa taula |
| En els tres modes | «Obre l'interruptor» i «Tanca l'interruptor». Interruptor «Electrons» (activat en començar). «Receptor»: «Bombetes» o «Resistències». «Vista»: «Muntatge» o «Esquema» | Les bombetes brillen més com més potència tenen; les resistències porten les seues bandes de colors i el rètol «s'escalfa», amb la seua potència. «Esquema» dibuixa el mateix circuit amb els símbols del llibre |

L’interruptor s’obre i es tanca amb el seu botó, prement la fulla al tauler o amb la barra espaiadora. A «Sèrie» i «Paral·lel», un receptor es treu i es torna a posar amb els botons R₁, R₂ i R₃ de «Connectats», prement-lo al tauler o amb les tecles 1, 2 i 3; al seu lloc queden els dos borns buits i el rètol «R₂ treta · 0 A». A «Llei d'Ohm», Intro anota una mesura. La tecla R reinicia. En reiniciar es conserva el mode, però tornen els valors de partida, i en canviar de mode la tensió i les resistències es conserven.

### Cinc elements sostenen l’explicació

- **El tauler.** La font d’alimentació té un comandament de tensió i dos borns: el vermell és el pol + i el negre el pol −. Els cables vermell i negre són només un conveni per no equivocar-se de born: per dins són iguals. Els electrons són punts blaus molt ampliats que recorren els cables de − a + (en obrir l’interruptor es queden quiets, no desaparixen). Les fletxes taronges marquen el sentit convencional del corrent, de + a −. A la part de baix del tauler hi ha una llegenda amb els dos sentits. Els aparells de mesura tenen pantalla amb la seua lectura i el seu rètol («amperímetre», «voltímetre»).
- **El panell d’estat.** Un rètol diu què passa, una frase ho explica i a sota van les dades amb el seu símbol. A «Llei d'Ohm»: «CIRCUIT TANCAT» («la bombeta brilla» o «la resistència s'escalfa»), «S'ENCÉN» durant uns segons després de tancar, «CIRCUIT OBERT», «SENSE TENSIÓ» (amb 0 V) i «UNA RECTA». A «Sèrie»: «UN SOL CAMÍ», «S'ENCENEN», «S'APAGUEN TOTES» i «CIRCUIT OBERT». A «Paral·lel»: «EN PARAL·LEL», «S'ENCENEN», «LES ALTRES CONTINUEN», «SENSE CAMÍ» (totes tretes) i «CIRCUIT OBERT». Les dades són «tensió V», «intensitat I», «resistència R», V / I, «potència P» i el nombre de «mesures» (Llei d’Ohm); en sèrie, «intensitat I», la suma V₁ + V₂ + V₃, «R equivalent», «entra (A₁)», «surt (A₂)» i «potència total»; en paral·lel, «V en cadascuna», la suma I₁ + I₂ + I₃, «R equivalent», cada I i la «potència total».
- **«Model: així imaginem el cable per dins».** Un cercle puntejat numerat «1» marca al tauler el tros de cable que s’amplia ací: ions de coure que «vibren al seu lloc» i electrons lliures que «avancen molt a poc a poc». A sota, la «velocitat real» dels electrons en un cable de coure d’1 mm² i quants passen «cada segon»: amb 0,300 A són uns 0,02 mm/s i 1,9 · 10¹⁸ electrons per segon. Sense corrent diu «quiets: no hi ha corrent».
- **El gràfic i la taula.** El carril «Gràfic» · «Taula» tria com veure les dades, i el botó ⤢ amplia cada gràfic sobre el tauler (✕ o Esc per tornar). A «Llei d'Ohm», cada mesura anotada és un punt del gràfic i la recta I = V / R de cada resistència utilitzada queda dibuixada; un cercle marca el punt de funcionament actual. L’escala d’intensitat canvia per trams (fins a 0,15, 0,3, 0,6, 1,2 o 2,5 A) i sempre està retolada. La taula «Mesures anotades» (Núm., R, V, I i V / I) guarda fins a 12 files i al panell petit només hi caben les quatre últimes: per veure-les totes, cal ampliar amb ⤢. A «Sèrie» i «Paral·lel» les barres «Tensions (V)» i «Intensitats (A)» tenen una barra per receptor i una altra més: «font» a les tensions i «total» a les intensitats. Quan l’última és la suma de les altres, es dibuixa apilada. Un receptor tret deixa un buit puntejat. La taula «Receptors» dona R, V, I i P de cadascun i, a l’última fila, «font» amb els totals.
- **Segells i reptes.** Quatre segells surten sobre el tauler uns segons: «UNA RECTA!» (a «Llei d'Ohm», en anotar cinc mesures amb la mateixa R i cinc tensions diferents), «TOTES ALHORA!» (a «Sèrie» o «Paral·lel», en tancar l’interruptor amb dues o més bombetes), «S'APAGUEN TOTES!» (en treure un receptor en sèrie) i «LES ALTRES CONTINUEN!» (en treure’n un en paral·lel). A més, «★ Reptes» obre cinc reptes opcionals, que es guarden només en este navegador: «Exactament 0,5 A» (a «Llei d'Ohm», de dues maneres diferents), «Dues rectes» (cinc mesures amb una R i unes altres cinc amb una altra), «La de darrere brilla més» (a «Sèrie», R₃ la que més brilla), «Al revés» (a «Paral·lel», R₃ la que més brilla) i «R equivalent de 10 Ω» (a «Paral·lel», amb dos receptors). Els dos reptes amb R₃ obliguen a canviar l’ordre de les resistències; amb 10, 20 i 30 Ω en sèrie R₃ ja brilla més, així que cal canviar-les i tornar-les a ordenar.

Té a més un panell d’ajuda («?», titulat «Què es veu?») amb la idea de cada mode, les fórmules i set idees que se solen confondre, i «Enllaç per a classe»: copia un enllaç que obre la simulació tal com està en aquell moment (mode, tensió, resistències, receptors trets, interruptor i vista), per enganxar-lo a l’aula virtual o en una fitxa.

### Valors de referència

Amb 6,0 V i receptors «Bombetes». L’escena mostra la R equivalent amb un decimal i les intensitats amb tres.

| Situació | R equivalent | Intensitat total | Potència total |
| --- | --- | --- | --- |
| «Llei d'Ohm», 20 Ω | 20 Ω | 0,300 A | 1,80 W |
| «Sèrie», 10, 20 i 30 Ω | 60 Ω | 0,100 A | 0,60 W |
| «Sèrie», 10, 20 i 30 Ω, sense R₂ | ∞ (tallat) | 0,000 A | 0,00 W |
| «Paral·lel», 10, 20 i 30 Ω | 5,5 Ω (5,45 Ω) | 1,100 A | 6,60 W |
| «Paral·lel», 10, 20 i 30 Ω, sense R₂ | 7,5 Ω | 0,800 A | 4,80 W |
| «Paral·lel», 2 receptors de 10 i 20 Ω | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |
| «Sèrie», 3 bombetes de 20 Ω | 60 Ω | 0,100 A | 0,60 W |
| «Paral·lel», 3 bombetes de 20 Ω | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació servix per presentar el circuit elèctric, els seus elements i les magnituds elèctriques amb els seus aparells de mesura, i després per treballar la llei d’Ohm i l’associació de resistències en sèrie i en paral·lel. A 4t d’ESO i a Física de 1r de Batxillerat el seu ús és puntual.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

A Catalunya els circuits elèctrics són al bloc de 1r a 3r i el currículum preveu explícitament treballar-los en un entorn simulat. Les dues sessions es poden fer al mateix curs o separar-les: la primera en un curs i la segona, amb els càlculs, en un altre.

### 1r a 3r d’ESO: el circuit, les magnituds elèctriques i la llei d’Ohm

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** L’energia: «Disseny, muntatge i anàlisi de circuits elèctrics elementals, tant en un entorn físic com simulat», «Realització d’experiments relacionats amb la naturalesa elèctrica de la matèria, i comprovació i interpretació de les propietats conductores dels materials» i «Anàlisi crítica dels diferents processos d’obtenció d’energia elèctrica, per desenvolupar consciència sobre la necessitat de l’estalvi energètic…». Habilitats científiques bàsiques: «Ús del llenguatge científic, incloent-hi l’ús adequat de representacions, sistemes d’unitats i eines matemàtiques…».

**Criteris d’avaluació.** 1.1 (analitzar conceptes, fenòmens i processos interpretant informació en diferents formats, com esquemes, símbols i gràfics), 2.3 (portar a terme dissenys experimentals amb les eines adequades i interpretar-ne els resultats amb eines matemàtiques) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

El currículum català no anomena la llei d’Ohm, el corrent continu ni l’associació de resistències; formen part de l’«anàlisi de circuits elèctrics elementals».

**Objectius.** Reconèixer els elements d’un circuit i els seus símbols. Distingir tensió, intensitat i resistència, amb les seues unitats. Saber com es connecten l’amperímetre i el voltímetre. Explicar el corrent continu com un moviment d’electrons en un sol sentit. Comprovar experimentalment la llei d’Ohm i representar-la en una gràfica. Calcular la resistència equivalent de dues o tres resistències en sèrie i en paral·lel.

**Seqüència d’explicació, 1a sessió: el circuit i les magnituds (15–20 min).**

1. Mode «Llei d'Ohm» amb els valors inicials. Assenyalar la font d’alimentació (born vermell +, born negre −), l’interruptor de ganivet, els cables i la bombeta. Prémer «Esquema» a «Vista» i dibuixar a la pissarra els símbols del llibre; al de la font, la placa llarga és el pol +. Tornar a «Muntatge».
2. Prémer «Obre l'interruptor». La bombeta s’apaga, el panell diu «CIRCUIT OBERT» i els electrons es queden quiets, però continuen als cables: no surten de la font, ja hi eren. L’amperímetre marca 0,000 A. Prémer «Tanca l'interruptor»: aparix «S'ENCÉN» i tots els electrons arrenquen alhora.
3. Llegir els aparells. L’amperímetre, en sèrie, mesura la intensitat: 0,300 A. Explicar que la intensitat és la càrrega que passa cada segon (I = q / t): 0,3 C cada segon, 18 C en un minut. El voltímetre, connectat als dos costats de la bombeta, mesura la tensió: 6,00 V. Escriure les unitats: volt (V), ampere (A) i ohm (Ω).
4. Pujar la «Tensió de la font» a 12 V. La intensitat es duplica (0,600 A), els electrons van el doble de ràpid i la bombeta brilla més. Baixar-la a 0 V: aparix «SENSE TENSIÓ», la font no impulsa els electrons i no hi ha corrent.
5. Explicar el corrent continu: els electrons es mouen sempre en el mateix sentit, de − a +. Per conveni, el sentit del corrent és el contrari, de + a −, com marquen les fletxes taronges. Mirar el model del cable per dins: els electrons lliures avancen de debò a uns 0,02 mm/s, molt a poc a poc, i tot i això la bombeta s’encén a l’instant perquè tots arrenquen alhora.
6. Passar a «Sèrie» i després a «Paral·lel» i treure en cada cas la bombeta R₂ (botó R₂ de «Connectats» o prement la bombeta). En sèrie surt «S'APAGUEN TOTES!» i s’apaguen totes; en paral·lel, «LES ALTRES CONTINUEN!». Preguntar com deuen estar connectats els llums de casa.

**Seqüència d’explicació, 2a sessió: llei d’Ohm i associació de resistències (15–20 min).**

1. Mode «Llei d'Ohm» amb R = 20 Ω. Formular la pregunta: com canvia la intensitat en canviar la tensió? Portar la «Tensió de la font» a 2, 4, 6, 8, 10 i 12 V i prémer «Anotar mesura» a cadascuna. En anotar la cinquena mesura surt el segell «UNA RECTA!». Prémer «Taula» i ampliar amb ⤢: dona 0,100, 0,200, 0,300, 0,400, 0,500 i 0,600 A, i la columna V / I val sempre 20 Ω.
2. Tornar a «Gràfic»: els punts formen una recta que passa per l’origen. Tensió i intensitat són proporcionals i la constant és la resistència: V = I · R.
3. Canviar «Resistència R» a 40 Ω i anotar 4, 8 i 12 V: 0,100, 0,200 i 0,300 A. La recta nova té la meitat de pendent (0,025 A/V davant de 0,050 A/V): amb més resistència passa menys corrent per a la mateixa tensió. Amb cinc mesures diferents a 40 Ω (per exemple, a més de les tres, 2 i 6 V) es complix el repte «Dues rectes».
4. Plantejar un problema: quina resistència fa passar 0,240 A amb una font de 12 V? R = 12 / 0,24 = 50 Ω. Comprovar-ho amb el lliscador.
5. Mode «Sèrie» amb els valors inicials (6,0 V; 10, 20 i 30 Ω). La intensitat és la mateixa als tres, 0,100 A, i les tensions, 1,00, 2,00 i 3,00 V, sumen els 6,0 V de la font: la barra «font» és apilada. R equivalent = 10 + 20 + 30 = 60 Ω i I = 6 / 60 = 0,100 A. Treure R₂: es talla l’únic camí i no circula corrent per cap receptor; el panell diu que entre els extrems del buit hi ha 6,0 V.
6. Mode «Paral·lel» amb els mateixos valors. Tots tenen 6,0 V i les intensitats, 0,600, 0,300 i 0,200 A, sumen 1,100 A. 1 / R equivalent = 1/10 + 1/20 + 1/30, per tant R equivalent = 5,45 Ω (l’escena mostra 5,5 Ω), menor que la més petita. Treure R₂: les altres branques no canvien i la intensitat total baixa a 0,800 A (R equivalent = 7,5 Ω).
7. Opcional, amb «★ Reptes»: «R equivalent de 10 Ω» a «Paral·lel» amb dos receptors (dos de 20 Ω, o un de 15 Ω i un de 30 Ω) i «Exactament 0,5 A» a «Llei d'Ohm».

### 4t d’ESO: ús puntual

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

A L’energia hi ha l’«Estimació de valors d’energia i consums energètics en situacions quotidianes mitjançant l’aplicació de coneixements, la cerca d’informació contrastada, l’experimentació i el raonament científic…». La simulació dona la potència de cada receptor (P = V · I) i servix per estimar l’energia consumida amb E = P · t. Per exemple, la bombeta del mode «Llei d'Ohm» amb 6 V i 20 Ω consumix 1,80 W; en una hora són 1,80 W · 3600 s = 6480 J. Amb tres bombetes iguals de 20 Ω a 6 V, en paral·lel cadascuna consumix 1,80 W i en sèrie només 0,20 W: nou vegades menys, per això en sèrie brillen molt menys. No tracta l’energia en kWh ni el cost de la factura.

### Física de 1r de Batxillerat: repàs puntual

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

A Energia hi ha els «Conceptes de treball i potència: elaboració d’hipòtesis sobre el consum energètic de sistemes mecànics o elèctrics de l’entorn quotidià i el seu rendiment». La taula «Receptors» permet comprovar que la potència total és la suma de les potències de cada receptor, tant en sèrie com en paral·lel, i repassar P = V · I = I² · R = V² / R.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que el corrent «es gasta» en passar pels receptors i la idea que la font dona sempre el mateix corrent. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «El corrent es gasta a les bombetes: a l’última n’arriba menys» | En sèrie la intensitat és la mateixa a tots els punts del circuit; el que es transforma és l’energia | Mode «Sèrie»: A₁ i A₂ marquen el mateix, 0,100 A, i la intensitat és 0,100 A a les tres bombetes |
| «Els electrons surten de la font i triguen a arribar a la bombeta» | Els electrons ja són a tots els cables; en tancar l’interruptor es posen en moviment tots alhora | «Obre l'interruptor» i «Tanca l'interruptor»: els electrons s’aturen i arrenquen alhora a tot el circuit; el segell «TOTES ALHORA!» ho recorda en sèrie i en paral·lel |
| «Els electrons corren pel cable» | Avancen molt a poc a poc, unes centèsimes de mil·límetre per segon; el senyal no és un electró que viatja | Al model del cable per dins, «velocitat real»: 0,02 mm/s amb 0,300 A |
| «El cable està carregat» | El coure té tantes càrregues positives (els ions) com negatives (els electrons lliures): és neutre | Al model del cable es veuen ions i electrons; els electrons només es posen en marxa |
| «La font dona sempre la mateixa intensitat» | La font manté la tensió; la intensitat depèn de la resistència del circuit | Amb 6 V: 0,300 A amb un receptor de 20 Ω, 0,100 A amb tres en sèrie i 1,100 A amb tres en paral·lel |
| «Amb més bombetes, més resistència» | En sèrie la resistència equivalent augmenta; en paral·lel disminuïx | «Paral·lel» amb 2 receptors: 6,7 Ω i 0,900 A; amb 3: 5,5 Ω i 1,100 A |
| «Si una bombeta es fon s’apaguen totes» | Només en sèrie; en paral·lel cada branca és independent | Treure R₂ a «Sèrie» («S'APAGUEN TOTES!») i a «Paral·lel» («LES ALTRES CONTINUEN!») |
| «Tensió i intensitat són el mateix» | Hi pot haver tensió sense corrent | «Llei d'Ohm» amb l’interruptor obert: l’amperímetre marca 0,000 A i el panell diu que la font continua marcant 6,0 V |
| «La bombeta amb més resistència sempre brilla menys» | En sèrie brilla més la de més resistència (P = I² · R); en paral·lel, la de menys | Valors inicials: en sèrie brilla més R₃ (0,30 W); en paral·lel, R₁ (3,60 W). Són els reptes «La de darrere brilla més» i «Al revés» |
| «Els electrons van de + a −, com el corrent» | El sentit convencional és de + a −; els electrons van de − a + | Les fletxes taronges i els electrons blaus van en sentits oposats; la llegenda del tauler ho diu |

## Simplificacions que convé conèixer

La simulació prioritza que es vegen les regles de la sèrie i del paral·lel i, per això, tracta tots els elements com a ideals. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **Font ideal.** Fa de pila i no té resistència interna: dona sempre la seua tensió, passe el corrent que passe. Amb tres receptors de 5 Ω en paral·lel a 12 V circulen 7,2 A, cosa que una font real no podria mantenir. No se simulen curtcircuits ni fusibles.
2. **Receptors òhmics.** Les bombetes tenen una resistència constant («bombeta ideal»). En una bombeta real de filament la resistència creix molt en escalfar-se, així que el seu gràfic I–V no és una recta. La llei d’Ohm es complix bé en resistències a temperatura constant.
3. **Cables, interruptor i aparells ideals.** Els cables i l’interruptor no tenen resistència; l’amperímetre tampoc i el voltímetre no deixa passar corrent. Els colors vermell i negre dels cables no canvien res.
4. **Electrons dibuixats.** Són punts molt ampliats. La seua velocitat al tauler és proporcional a la intensitat (100 px/s per ampere) amb un límit: si la intensitat més gran del circuit el supera, totes es reduïxen per igual, de manera que el corrent es conserva també als nusos. La velocitat real aparix a part, al model del cable, calculada per a un cable de coure d’1 mm². Al model del cable els electrons avancen sempre a poc a poc, sense escala.
5. **Brillantor orientativa.** La brillantor creix amb la potència però se satura (P / (P + 0,5 W)), perquè es distingeixin tant 0,1 W com 3 W. No és una mesura de la llum emesa. La resistència «s'escalfa» només de manera orientativa.
6. **Tensió als buits.** Amb un únic buit en sèrie (un receptor tret o l’interruptor obert), entre els seus extrems hi ha tota la tensió de la font; el panell ho diu amb paraules. Amb dos buits alhora esta tensió no està definida en un circuit ideal i l’escena no la dona.
7. **Només corrent continu i valors a salts.** No hi ha corrent altern, ni xarxa domèstica de 230 V, ni consum en kWh. Les resistències van de 5 en 5 Ω, la tensió de 0,5 en 0,5 V i hi ha dos o tres receptors com a màxim. A «Llei d'Ohm» només hi ha un receptor.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/circuitos/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Fitxa completa excepte Per ampliar | Dues sessions, o una si els problemes es fan com a tasca |
| 1r a 3r d’ESO, només la 1a sessió | Abans de començar, activitats 1 i 6, i Revisa les teues idees | Una sessió |
| 4t d’ESO | Activitats 4 a 6 i Per ampliar, com a repàs amb potència i energia | Una sessió |

La taula d’«Abans de començar» recull sis idees prèvies sobre el corrent elèctric. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». Els valors de la simulació són exactes, així que les solucions també; l’escena arrodonix la R equivalent a un decimal.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) En sèrie la intensitat és la mateixa a totes les bombetes (activitat 4). b) Els electrons ja són a tots els cables i es posen en marxa alhora (activitat 1). c) La intensitat depèn de la resistència (activitat 3). d) En paral·lel la resistència equivalent disminuïx (activitat 5). e) Només en sèrie; en paral·lel les altres continuen enceses (activitats 4 i 5). f) Amb l’interruptor obert hi ha tensió, però no corrent (activitat 1) |
| Activitat 1 | Font d’alimentació: dona l’energia que mou els electrons; marca 6,0 V amb l’interruptor tancat i obert. Amperímetre: mesura la intensitat, en sèrie; 0,300 A tancat i 0,000 A obert. Voltímetre: mesura la tensió de la bombeta, connectat als seus dos costats, en paral·lel; 6,00 V tancat i 0,00 V obert. Els electrons s’aturen, però continuen als cables. L’amperímetre ha de deixar passar tot el corrent; el voltímetre compara dos punts del circuit. Els electrons van de − a +; per conveni, el corrent va de + a −. Els ions de coure vibren al seu lloc i els electrons lliures avancen molt a poc a poc: uns 0,02 mm/s, i tot i això la bombeta s’encén a l’instant perquè tots arrenquen alhora |
| Activitat 2 | 0,100, 0,200, 0,300, 0,400, 0,500 i 0,600 A; V / I = 20 Ω sempre. El gràfic és una recta que passa per l’origen: V i I són directament proporcionals. La constant és la resistència: V = I · R. En anotar la cinquena mesura surt el segell «UNA RECTA!» |
| Activitat 3 | 10 Ω: 0,600 A i 3,60 W. 20 Ω: 0,300 A i 1,80 W. 30 Ω: 0,200 A i 1,20 W. 60 Ω: 0,100 A i 0,60 W. En augmentar R, la intensitat i la brillantor disminuïxen. La font manté la tensió; la intensitat depèn de la resistència: I = V / R. Repte «Exactament 0,5 A»: per exemple 20 Ω amb 10 V i 10 Ω amb 5 V (també valen 5 Ω amb 2,5 V i 15 Ω amb 7,5 V) |
| Activitat 4 | R₁: 10 Ω, 1,00 V, 0,100 A, 0,10 W. R₂: 20 Ω, 2,00 V, 0,100 A, 0,20 W. R₃: 30 Ω, 3,00 V, 0,100 A, 0,30 W. Total («font»): 60 Ω, 6,00 V, 0,100 A, 0,60 W. En treure R₂ s’apaguen totes («S'APAGUEN TOTES!»): es talla l’únic camí i el panell diu que entre els extrems del buit hi ha 6,0 V. La intensitat és la mateixa a totes: el corrent no es gasta, el que es transforma és l’energia. V = V₁ + V₂ + V₃ i R equivalent = R₁ + R₂ + R₃ |
| Activitat 5 | R₁: 10 Ω, 6,00 V, 0,600 A, 3,60 W. R₂: 20 Ω, 6,00 V, 0,300 A, 1,80 W. R₃: 30 Ω, 6,00 V, 0,200 A, 1,20 W. Total («font»): 5,5 Ω (5,45 Ω), 6,00 V, 1,100 A, 6,60 W. En treure R₂ («LES ALTRES CONTINUEN!») les altres continuen igual i la intensitat total baixa a 0,800 A (7,5 Ω). Totes tenen la tensió de la font; I = I₁ + I₂ + I₃. La R equivalent és menor que la més petita: cada branca nova és un camí més per al corrent |
| Activitat 6 | Sèrie: 2,00 V, 0,100 A i 0,20 W cadascuna; total 0,100 A; en treure’n una s’apaguen totes. Paral·lel: 6,00 V, 0,300 A i 1,80 W cadascuna; total 0,900 A; les altres continuen enceses. A les cases es connecten en paral·lel: cada aparell rep tota la tensió de la xarxa i funciona encara que se n’apagui o se n’espatlli un altre |
| Aplica el que has après | 1) I = 9 V / 30 Ω = 0,300 A. 2) R = 12 V / 0,240 A = 50 Ω. 3) R = 15 + 45 = 60 Ω; I = 12 / 60 = 0,200 A; V₁ = 0,2 · 15 = 3 V i V₂ = 0,2 · 45 = 9 V (sumen 12 V). 4) I₁ = 12 / 15 = 0,800 A; I₂ = 12 / 45 ≈ 0,267 A; I = 1,067 A; R = 12 / 1,067 ≈ 11,25 Ω (o 1/R = 1/15 + 1/45); l’escena l’arrodonix a 11,3 Ω |
| Per ampliar | 1) E = 1,80 W · 3600 s = 6480 J. 2) Nou vegades: en paral·lel cadascuna té el triple de tensió i el triple d’intensitat que en sèrie (1,80 W davant de 0,20 W). 3) En sèrie brilla més R₃ (0,30 W), la de més resistència, perquè P = I² · R amb la mateixa I; en paral·lel brilla més R₁ (3,60 W), la de menys resistència, perquè P = V² / R amb la mateixa V. No és cert en sèrie. 4) Repte «R equivalent de 10 Ω»: dues de 20 Ω, o una de 15 Ω i una altra de 30 Ω (1 / R = 1/15 + 1/30 = 1/10) |
