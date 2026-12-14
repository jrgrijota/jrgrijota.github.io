# Guia docent: simulació de gasos

## Fitxa ràpida

La simulació de gasos mostra un globus de goma i un cilindre amb èmbol i, al costat, un model amb les molècules que xoquen contra la paret. Estos xocs són la pressió. A Catalunya el seu ús principal és a 4t d’ESO, on el currículum situa la pressió en líquids i gasos, i al bloc de 1r a 3r d’ESO per presentar la teoria cineticomolecular. Servix també de repàs qualitatiu a Química de 1r de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-gases](https://jrgrijota.github.io/simulacion-gases/) |
| Cursos | 4t d’ESO (ús principal), 1r a 3r d’ESO; repàs qualitatiu a Química de 1r de Batxillerat |
| Matèria | Física i Química; Química al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Idea de molècula, temperatura en K i °C, volum en litres; a 4t d’ESO, pressió com a força per unitat de superfície |
| Accessibilitat | Quatre temes a «⚙» (SimulaCiencia, Fosc, Clar i Alt contrast), lletra gran per llegir-la des del fons de l’aula, gràfica ampliable, pantalla completa, teclat (barra espaiadora per aturar, R per reiniciar, Esc per tancar la gràfica ampliada) i missatges que llegixen els lectors de pantalla |

## Com funciona la simulació

La pantalla és una escena amb tres parts: a l’esquerra, el recipient amb els seus aparells i els comandaments; al centre, el model de molècules; a la dreta, el tauler que explica què passa i què mesuren els aparells. A sota hi ha una tira de paper amb la gràfica. A la capçalera, el carril «Recipient» tria entre «Globus», l’opció inicial, i «Recipient rígid».

| Recipient | Què controla el docent | Què mostra |
| --- | --- | --- |
| Globus | «Temperatura», de 0 a 500 K (inicial 273 K), o de −273 a 227 °C amb el carril K · °C. «Molècules», de 0 a 500 (inicial 50). Els dos valors es poden escriure | Un globus de goma lligat a un broquet, amb termòmetre (sonda dins el gas), manòmetre i termòstat. El globus creix o s’encongix fins que a dins i a fora empenyen igual: la pressió es queda en 1 atm i el que canvia és el volum |
| Recipient rígid | Els mateixos comandaments i, a més, «Volum», de 0,09 a 4,60 L. Comença amb el volum que tenia el globus (1,20 L) | Un cilindre de vidre amb l’èmbol subjectat i graduat en litres. El volum només canvia amb el comandament: el que canvia és la pressió |
| ⚙ Ajustos | «Color segons la rapidesa» i «Mostra la velocitat (estela)», activats; «Mida mitjana del globus», desactivat; «Mida de les molècules» (1–15, inicial 2); pantalla completa i tema visual | Molècules de turquesa (lentes) a rosa (ràpides), amb una estela que marca cap on van, i una circumferència discontínua amb la mida mitjana del globus |

Quatre elements sostenen l’explicació:

- **El model de molècules.** És un tall de tot el gas, ampliat. Al globus es veu també l’aire de fora, en gris: són molècules de debò a 273 K que xoquen amb la goma i l’empenyen cap a dins. Cada xoc contra la paret deixa una marca curta.
- **El tauler de la dreta.** Un rètol diu què passa («Equilibri», «S’INFLA», «ES DESINFLA», «LA GOMA ESTIRA», «AL LÍMIT», «BUIT», «ZERO ABSOLUT», «MOLT FRED», «PUJA LA PRESSIÓ»…) i a sota ho explica en una o dues frases. «El que mesuren els aparells» dona pressió, volum, temperatura i molècules; al costat de cada valor aparix «· 2», «/ 2» o «igual» en comparar-lo amb la situació anterior. Al final, els xocs contra la paret cada segon i V / T (globus) o P · V i P / T (rígid).
- **La gràfica.** Un carril tria P–V, V–T o P–T. La ploma marca un punt quan el gas s’ha estabilitzat: espera 5 s (rígid) o 7 s (globus) després de cada canvi i anota la mitjana dels 3 s següents. Guarda els 35 últims punts.
- **La gràfica ampliada.** El botó «⤢» de la cantonada de la tira de paper (al lector de pantalla, «Amplia la gràfica») l’engrandix sobre el model i el tauler, per projectar-la gran; els comandaments de l’esquerra continuen a mà. La gràfica ampliada porta una quadrícula més fina i, al costat de l’últim punt, dues etiquetes amb el valor exacte de cada eix (per exemple «P = 0,98 atm» i «V = 1,20 L»). Es torna a l’escena amb «✕» o amb la tecla Esc, i també en canviar de recipient. Al mòbil la gràfica guanya alçada al seu lloc i el mateix botó passa a «✕».
- **El moment clau.** Si, amb la resta igual, es porta un comandament al doble o a la meitat i el gas complix la llei, aparix un segell («LLEI DE BOYLE», «LLEI DE CHARLES», «LLEI DE GAY-LUSSAC», «LLEI D’AVOGADRO») i el tauler explica la llei amb el model. A 0 K aparix «ZERO ABSOLUT».

Té a més un tauler d’ajuda («?») amb les idees clau i les quatre lleis, i uns reptes opcionals («★ Reptes») amb un àlbum de cinc segells. El que s’aconseguix es guarda només en este navegador, i «↺ Esborra el que has aconseguit» ho buida.

| Repte | Segell | Com s’aconseguix |
| --- | --- | --- |
| «Reduïx el volum a la meitat sense canviar la temperatura. I la pressió?» | Llei de Boyle | Recipient rígid: «Volum» a la meitat amb la temperatura fixa |
| «Fes que el globus duplique el volum sense posar-hi molècules (pista: refreda molt el gas i després escalfa’l)» | Llei de Charles | Globus: duplicar la temperatura en kelvins |
| «Duplica la pressió del recipient rígid sense moure l’èmbol ni posar-hi gas (pista: refreda molt el gas i després escalfa’l)» | Llei de Gay-Lussac | Recipient rígid: duplicar la temperatura en kelvins |
| «Duplica el volum del globus sense canviar la temperatura» | Llei d’Avogadro | Globus: duplicar el nombre de molècules |
| «Porta el gas a 0 K: què queda de la pressió?» | Zero absolut | Baixar la temperatura a 0 K amb el comandament. Un enllaç amb ?temperatura=0 no ho dona per aconseguit |

El tauler de reptes s’obre amb «★ Reptes» o amb ?retos=1 a l’adreça. Cada llei es guanya quan es comprova de veritat: cal esperar que el gas s’assente després del canvi.

### El globus, de principi a fi

El globus és el recipient més ric per explicar. Amb 50 molècules a 273 K ocupa uns 1,2 L. La goma tremola una mica perquè hi ha poques molècules i els xocs no arriben sempre igual; el tauler ho explica, i un globus real, amb milers de trilions de molècules, no tremola.

| Situació (273 K) | Què passa | Pressió |
| --- | --- | --- |
| 0 molècules | «BUIT»: l’aire de fora aixafa el globus, que queda arrugat al broquet | 0 atm |
| 10 a 200 molècules | «Equilibri»: el volum és proporcional al nombre de molècules (uns 0,3 L amb 10 i uns 4,6 L amb 200) | unes 1,0 atm |
| Unes 260 o més | «LA GOMA ESTIRA»: la goma, molt estirada, estira cap a dins (fletxes) i el globus gairebé no creix. A dins hi ha més pressió que a fora | 1,3 atm amb 300; 2,1 atm amb 500 |
| Per sobre de 2,8 atm | «AL LÍMIT»: la goma està a punt de trencar-se | 2,8–3 atm |
| Més de 3 atm durant 4 s | «HA ESPETEGAT!»: la goma es trenca i les molècules surten a l’aire. «↺ Globus nou» torna a començar | — |

A 273 K el globus no arriba a esclatar ni amb 500 molècules. Esclata si a més s’escalfa: amb 500 molècules aguanta a 400 K (unes 2,9 atm, «AL LÍMIT») i rebenta per sobre d’uns 450 K; a 500 K rebenta amb unes 450 molècules.

### Valors de referència

Mitjanes de 30 s amb 50 molècules de mida 2. Varien unes centèsimes d’una vegada a una altra (al globus, alguna dècima).

| Recipient | Situació | Volum | Pressió | Xocs/s |
| --- | --- | --- | --- | --- |
| Globus | 100 K | 0,49 L | 1,07 atm | 43 |
| Globus | 200 K | 0,90 L | 1,05 atm | 41 |
| Globus | 273 K | 1,27 L | 1,08 atm | 40 |
| Globus | 400 K | 1,75 L | 1,04 atm | 38 |
| Globus | 500 K | 2,52 L | 1,00 atm | 37 |
| Globus | 25 / 100 / 200 molècules | 0,61 / 2,45 / 4,58 L | 1,04 atm | 28 / 56 / 79 |
| Rígid | 136 / 200 / 273 / 400 / 500 K | 1,20 L | 0,49 / 0,75 / 1,03 / 1,61 / 1,85 atm | 38 / 46 / 55 / 67 / 72 |
| Rígid | 0,30 / 0,60 / 2,40 / 4,60 L | — | 4,42 / 2,28 / 0,50 / 0,24 atm | 199 / 102 / 32 / 22 |
| Rígid | 25 / 100 / 200 molècules | 1,20 L | 0,52 / 1,96 / 4,19 atm | 27 / 105 / 225 |

Al globus, V / T ronda 0,0047 L/K. Al rígid d’1,20 L, P / T ronda 0,0037 atm/K, i P · V es queda entre 1,1 i 1,4 atm·L de 4,6 a 0,3 L.

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació servix per presentar el model cinètic i les escales de temperatura; a 4t d’ESO, per al concepte de pressió i les lleis dels gasos.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

El currículum català d’ESO no anomena les lleis dels gasos. La pressió en gasos és a 4t, i les variables d’estat dels gasos ideals, a Química de 1r de Batxillerat. Per això la seqüència de lleis dels gasos va a 4t, de manera qualitativa i semiquantitativa.

### 1r a 3r d’ESO: teoria cinètica i temperatura

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** La matèria: «Aplicació del model cinètic de la matèria i la teoria cineticomolecular a partir d’observacions sobre la matèria per explicar-ne les propietats, els estats d’agregació i els canvis d’estat, i la formació de barreges i dissolucions». L’energia: «Anàlisi i aplicació dels mecanismes i efectes de la transferència i conducció de calor sobre els sistemes materials (fluids i sòlids)…». Habilitats científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians relacionant-lo amb models i teories) i 3.2 (utilitzar adequadament les unitats de mesura).

El currículum no anomena les escales de temperatura; la conversió entre K i °C encaixa en l’ús d’unitats del criteri 3.2.

**Objectius.** Descriure un gas com a molècules en moviment amb espai buit entre elles. Relacionar la temperatura amb la rapidesa de les molècules. Convertir entre K i °C. Explicar la dilatació d’un gas en escalfar-lo.

**Seqüència d’explicació (15–20 min).**

1. Configuració inicial: globus, 50 molècules, 273 K. Preguntar què hi ha entre les molècules. Prémer «⏸ Atura»: el tauler recorda que entre elles no hi ha res, ni tan sols aire. Reprendre amb «▶ Reprén».
2. Passar el carril a °C: 273 K són 0 °C. Escriure a la pissarra T (K) = t (°C) + 273. Els extrems del comandament canvien a −273 °C i 227 °C.
3. Pujar a 500 K. Les molècules van més de pressa i passen de turquesa a rosa; el tauler diu «S’INFLA» i el globus creix fins a uns 2,5 L. Les molècules continuen igual de grans: la idea clau de l’ajuda.
4. Baixar a 100 K: «ES DESINFLA», uns 0,5 L. Relacionar-ho amb la dilatació dels gasos.
5. Baixar a 0 K: les molècules s’aturen, la pressió marca 0 atm i l’aire de fora aixafa el globus contra elles. Presentar el zero absolut com el límit inferior de l’escala Kelvin.

### 4t d’ESO: pressió i lleis dels gasos

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La interacció: «Valoració dels efectes de les forces aplicades en líquids i gasos, i especialment del concepte de pressió, i els seus efectes en diferents situacions». La matèria: «Realització d’activitats de naturalesa variada sobre els sistemes materials més comuns, incloent-hi dissolucions i sistemes dispersos, per a la resolució de problemes relacionats amb situacions quotidianes diverses». Les destreses científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians argumentant-lo amb models, lleis i teories), 2.3 (portar a terme l’experimentació i interpretar-ne els resultats amb eines matemàtiques) i 3.2 (utilitzar adequadament diversos sistemes d’unitats).

El currículum no anomena les lleis de Boyle, Charles i Gay-Lussac ni la llei general dels gasos; entren en el concepte de pressió en gasos i en la resolució de problemes sobre sistemes materials comuns.

**Objectius.** Interpretar la pressió com a efecte dels xocs de les molècules amb les parets, repartits per tota la paret. Predir com canvien la pressió i el volum en variar la temperatura, el volum i el nombre de molècules. Explicar cada llei dels gasos amb el model cinètic i relacionar alhora pressió, volum, temperatura i quantitat de gas. Distingir la pressió del gas de la força que fa una paret elàstica.

**Seqüència d’explicació (25–30 min).**

1. Globus a 273 K amb 50 molècules: explicar l’equilibri amb el tauler. A dins, les molècules empenyen la goma; a fora, l’aire empeny igual (1 atm). El globus és rodó perquè els xocs empenyen per igual en totes direccions. Activar «Mida mitjana del globus» per veure que el tremolor és al voltant d’una mida fixa.
2. Llei de Charles: passar de 200 K a 400 K i esperar. El globus passa d’uns 0,9 L a uns 1,8 L i aparix el segell «LLEI DE CHARLES». Triar la gràfica V–T: els punts queden en una recta que apunta a l’origen.
3. Llei d’Avogadro: tornar a 273 K i passar de 50 a 100 molècules. El volum es duplica (d’1,2 a 2,4 L) i la pressió torna a 1 atm.
4. Passar a «Recipient rígid». Llei de Gay-Lussac: de 200 K a 400 K la pressió passa d’unes 0,75 a unes 1,6 atm, amb P / T gairebé constant.
5. Llei de Boyle amb la gràfica P–V: 0,6, 1,2, 2,4 i 4,6 L. De 1,20 a 0,60 L la pressió passa d’1 a unes 2,3 atm; el tauler marca «· 2» i dibuixa on era l’èmbol. Els punts dibuixen una hipèrbola i P · V es queda entorn d’1,2–1,4 atm·L.
6. Amb 2,40 L, pujar a 500 K i després a 100 molècules. Escriure P · V / T = constant i raonar cada canvi amb el model: xocs més forts, més xocs.
7. Tornar al globus i pujar a 500 molècules. A partir d’unes 260, «LA GOMA ESTIRA»: la goma estirada fa una força cap a dins i per això la pressió de dins supera 1 atm (unes 2,1 atm amb 500). Escalfar este globus: a 400 K «AL LÍMIT» i a uns 450 K esclata. Relacionar-ho amb per què no s’han d’escalfar recipients tancats.
8. Tancar amb una taula a la pissarra: quina variable es fixa, quina es canvia i què passa, i amb la idea comuna: més xocs, o xocs més forts, és més pressió.

### Química de 1r de Batxillerat: repàs qualitatiu

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

La simulació pot servir de repàs en tractar el «Càlcul de quantitats de matèria en sistemes fisicoquímics concrets, com ara gasos ideals o dissolucions, i investigació i interpretació de les seues propietats i de les variables mesurables pròpies del seu estat…» (Reaccions químiques), que és on el currículum català situa les variables d’estat dels gasos. A Física de 1r encaixa amb l’«Anàlisi de les variables termodinàmiques d’un sistema en funció de les condicions…». Servix per lligar la temperatura amb l’energia cinètica mitjana de les molècules i la pressió amb els xocs, i per parlar de les fluctuacions: amb N molècules, el volum del globus oscil·la de l’ordre d’1/√N (amb 50, al voltant d’un 15 %). Però no servix per a P · V = n · R · T amb nombres: les seues unitats són d’escala.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea d’un gas continu i estàtic, la confusió entre propietats del gas i de les seues molècules i la idea que un globus s’infla perquè la goma empeny. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Entre les molècules del gas hi ha aire» | Entre les molècules hi ha buit | 10 molècules i «⏸ Atura»: gairebé tot el globus és buit, i el tauler ho diu |
| «En escalfar un gas, les seues molècules es fan més grans» | Les molècules no canvien; es mouen més de pressa i xoquen més | Globus de 100 a 500 K: el globus creix i les molècules continuen amb la mateixa mida |
| «En comprimir un gas, les molècules s’encongixen» | Es reduïx l’espai entre elles, no la seua mida | Recipient rígid de 2,40 a 0,30 L: la mateixa mida de molècula, més amuntegades i més xocs |
| «El gas només empeny cap avall, pel seu pes» | La pressió es deu a xocs en totes direccions | El globus és rodó i les marques de xoc surten per tot el contorn |
| «El globus s’infla perquè la goma empeny cap enfora» | La goma estira cap a dins; el que empeny cap enfora és el gas | Globus amb 500 molècules: les fletxes de «LA GOMA ESTIRA» apunten cap al centre |
| «Dins d’un globus inflat no hi ha més pressió que fora» o «sempre n’hi ha més» | Mentre la goma no està tensa, a dins hi ha la mateixa pressió que a fora (1 atm); només quan la goma estira n’hi ha més | Globus de 50 a 200 molècules: 1 atm; amb 500, unes 2,1 atm |
| «Un globus buit es queda ple de res i no canvia» | Sense gas a dins, l’aire de fora l’aixafa | Baixar a 0 molècules: «BUIT» |
| «Totes les molècules d’un gas van a la mateixa velocitat» | A una temperatura donada hi ha molècules lentes i ràpides | «Color segons la rapidesa»: hi conviuen molècules turqueses i roses |
| «En escalfar un gas hi ha més gas» | La quantitat de molècules no canvia en escalfar | Recipient rígid de 273 a 500 K: continuen sent 50 i la pressió puja |

## Simplificacions que convé conèixer

La simulació prioritza la relació entre xocs i pressió i, per això, simplifica la geometria, les unitats i el càlcul. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **El gas és bidimensional.** Les molècules es mouen en un pla i el «volum» és l’àrea del dibuix, convertida a litres en proporció directa. La «pressió» és força per unitat de longitud de la paret. Tot i així, P · V, V / T i P / T es comporten com en un gas real.
2. **La pressió és una mitjana.** Se sumen els xocs contra la paret durant els últims 3 s. Després d’un canvi cal esperar uns segons que s’assente; la gràfica ja ho fa sola. Si la pestanya del navegador queda oculta, la simulació s’atura i continua en tornar.
3. **Poques molècules, molt de tremolor.** Amb 50 molècules el globus oscil·la al voltant d’un ±15 %. Per això «S’INFLA» i «ES DESINFLA» només surten després de moure un comandament, i els segells de les lleis es comproven amb una mitjana més llarga.
4. **L’aire de fora és real, però de poques molècules.** Al seu voltant, la vora del visor fa de resta de l’atmosfera: entren o surten molècules perquè a fora hi haja sempre 1 atm i 273 K. L’aire no s’escalfa en escalfar el gas del globus.
5. **La goma només estira al final.** Fins a uns 5,5 L la goma no fa força i a dins hi ha 1 atm; un globus real ja estira una mica des del principi. A partir d’ací estira cada cop més i rebenta amb 3 atm durant 4 s.
6. **Les unitats són d’escala.** El factor de la pressió i la conversió a litres s’han triat perquè donen xifres raonables: amb 1 atm, 1,2 L i 273 K sortirien uns 0,05 mol, no 50 molècules. Els nombres servixen per comparar, no per aplicar P · V = n · R · T.
7. **El termòstat manté la temperatura.** En canviar-la, la rapidesa de totes les molècules es multiplica per √(T nova / T anterior). No hi ha refredament en expandir-se: tots els processos són isoterms tret que es moga la temperatura. La conversió fa servir 273, no 273,15.
8. **El zero absolut és clàssic.** A 0 K les molècules s’aturen del tot i la pressió és 0 atm. Per sota de 80 K el tauler avisa que un gas real ja seria líquid: este model és un gas ideal. A l’ESO n’hi ha prou; al batxillerat es pot matisar que és un límit inassolible.
9. **Les molècules tenen mida.** Amb la mida inicial (2) gairebé no importa; amb volums molt petits o molècules grans la pressió puja una mica més del que diu la llei de Boyle (P · V passa d’1,2 a 1,4 atm·L entre 1,2 i 0,3 L). Per mesurar lleis convé no pujar la mida.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/gases/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 4t d’ESO | Abans de començar, activitats 1 a 6, Aplica el que has après, Revisa les teues idees, Per ampliar i Autoavaluació; les activitats 7 i 8 com a ampliació | Una sessió de 50–55 minuts, o dues si es fan a classe els problemes i les activitats 7 i 8 |
| 1r a 3r d’ESO | Abans de començar, activitats 1 a 3 i Revisa les teues idees | 25–30 minuts |
| Química de 1r de Batxillerat | Activitats 5, 7 i 8 i Per ampliar, com a repàs qualitatiu | 20–25 minuts |

La taula d’«Abans de començar» recull sis idees prèvies sobre els gasos. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». Els valors de la simulació varien unes centèsimes (al globus, alguna dècima) d’una vegada a una altra; les solucions donen valors aproximats.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Entre les molècules hi ha buit (activitat 1). b) Les molècules no canvien de mida; es mouen més de pressa (activitat 3). c) Es reduïx l’espai entre elles (activitat 5). d) El gas empeny igual en totes direccions: el globus és rodó (activitat 1). e) Les molècules es mouen sense parar (activitat 1). f) La goma estira cap a dins; empeny el gas (activitat 7) |
| Activitat 1 | Les molècules ocupen una part molt petita; gairebé tot és buit. Es mouen en línia recta, en totes direccions, fins que xoquen. En xocar amb la paret l’empenyen i reboten. El globus no es desinfla perquè els xocs empenyen la goma des de dins igual que l’aire l’empeny des de fora |
| Activitat 2 | 50 molècules: uns 55 xocs/s i 1,0 atm. 100: uns 105 xocs/s i 2,0 atm. 200: uns 225 xocs/s i 4,2 atm. La pressió és proporcional al nombre de xocs per segon |
| Activitat 3 | El volum creix amb la temperatura: uns 0,5 L a 100 K, 0,9 L a 200 K, 1,8 L a 400 K. V / T ≈ 0,0045–0,005 L/K: llei de Charles. Les molècules passen de turquesa a rosa: van més de pressa i empenyen més la goma, que cedix. No canvien de mida |
| Activitat 4 | El volum no canvia (1,20 L). P ≈ 0,75 atm a 200 K, ≈ 1,0 atm a 273 K i ≈ 1,6 atm a 400 K; P / T ≈ 0,0037–0,004 atm/K (llei de Gay-Lussac). El gas que queda al pot augmenta la seua pressió en escalfar-se i el pot fer rebentar |
| Activitat 5 | P ≈ 2,3 atm amb 0,6 L, ≈ 1,0 atm amb 1,2 L, ≈ 0,5 atm amb 2,4 L i ≈ 0,24 atm amb 4,6 L. P · V es manté en unes 1,1–1,4 atm·L: llei de Boyle. Les molècules no s’encongixen: hi ha menys espai entre elles i xoquen més sovint amb la paret |
| Activitat 6 | Amb 50 molècules, uns 1,2 L; amb 100, uns 2,4 L; amb 25, uns 0,6 L. La pressió es queda en 1 atm: el globus creix fins que a dins hi ha tants xocs per unitat de paret com abans (llei d’Avogadro). Amb 0 molècules, l’aire de fora aixafa el globus: «BUIT» |
| Activitat 7 | Fins a unes 250 molècules, 1 atm. Amb 300, unes 1,3 atm; amb 500, unes 2,1 atm. Les fletxes apunten cap a dins: la goma estirada estira cap al centre i, juntament amb l’aire de fora, sosté més pressió a dins |
| Activitat 8 | A 400 K, «AL LÍMIT» (unes 2,9 atm). Per sobre d’uns 450 K el globus esclata. En escalfar, les molècules xoquen més fort; la goma ja no es pot estirar prou i la pressió puja fins a trencar-la (llei de Gay-Lussac en un globus gairebé rígid) |
| Aplica el que has après | 1) Boyle: P₂ = 1 atm · 4 L / 1 L = 4 atm. 2) Gay-Lussac: P₂ = 1 atm · 450 K / 300 K = 1,5 atm. 3) Charles: V₂ = 2 L · 360 K / 300 K = 2,4 L. 4) El fregament escalfa l’aire de les rodes; les seues molècules es mouen més de pressa i xoquen més i més fort contra les parets, que amb prou feines canvien de volum |
| Per ampliar | 1) Una hipèrbola: P baixa en augmentar V. 2) P · V / T surt aproximadament igual, amb unes centèsimes de diferència. 3) Boyle: es manté T i es canvia V (a la meitat, la pressió es duplica). Charles: es mantenen N i la pressió (1 atm) i es duplica T, amb la qual cosa V es duplica. Gay-Lussac: es mantenen N i V i es duplica T, amb la qual cosa P es duplica. Avogadro: es mantenen T i la pressió i es duplica N, amb la qual cosa V es duplica. Zero absolut: es baixa T a 0 K i P passa a 0 atm |
