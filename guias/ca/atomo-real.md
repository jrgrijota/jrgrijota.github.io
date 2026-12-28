# Guia docent: simulació «L'àtom per dins»

## Fitxa ràpida

«L'àtom per dins» permet construir àtoms amb protons, neutrons i electrons i veure què decideix cada partícula: l’element, l’isòtop o l’ió. A més, mostra com es transforma un nucli radioactiu i com n’és de petit el nucli a escala real. A Catalunya el seu ús principal és al bloc de 1r a 3r d’ESO, amb aplicació a 4t d’ESO i a Química de 1r de Batxillerat i Física de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-atomo-real](https://jrgrijota.github.io/simulacion-atomo-real/) |
| Cursos | 1r a 3r d’ESO (ús principal), 4t d’ESO; repàs de propietats periòdiques a Química de 1r de Batxillerat i radioactivitat a Física de 2n de Batxillerat |
| Matèria | Física i Química; Química i Física al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Protons, neutrons i electrons; per a l’escala real, potències de 10 i unitats de longitud (m, pm, fm) |
| Accessibilitat | Quatre temes a l’engranatge «Configuració» («SimulaCiencia», «Fosc», «Clar» i «Contrast alt»), «Pantalla completa», teclat (Tab per anar als botons, fletxes per la taula, ← i → per canviar l’augment, R per reiniciar, Esc per tancar, barra espaiadora per pausar «Espera») i missatges que llegeixen els lectors de pantalla |

## Com funciona la simulació

La pantalla és una escena amb tres parts. A l’esquerra hi ha la «Casella de la taula periòdica» de l’element, «Així s'escriu» (el nombre màssic A a dalt, l’atòmic Z a baix i la càrrega) i els comptadors de «Protons», «Neutrons» i «Electrons», cadascun amb els seus botons «−» i «+» (si es mantenen premuts, repeteixen). Al centre hi ha el model de l’àtom, amb el carril «Vista del model» a sota. A la dreta, un tauler diu què passa, dona la «Càrrega elèctrica» i mostra el «Mapa de nuclis» i la línia de l’isòtop. A baix hi ha una taula periòdica amb els elements de Z = 1 a 36, l’or i l’urani. A la capçalera hi ha «?» (l’ajuda «Què hi ha dins d'un àtom?»), «★ Reptes» i l’engranatge «Configuració» («Pantalla completa» i «Tema visual»), i a sota «Enllaç per a classe» i «Reinicia».

En obrir-la mostra el carboni-12 neutre (6 protons, 6 neutrons i 6 electrons) a la vista «Òrbites». «Reinicia» (o la tecla R) torna a aquesta situació.

| Control | Què controla el docent | Què mostra |
| --- | --- | --- |
| «Protons» («−» i «+») | De 1 a 92 (inicial 6) | Canvien l’element. Rètol «UN ALTRE ELEMENT» i, la primera vegada que s’arriba a un element, el segell «UN ALTRE ELEMENT!» amb «6 → 7 protons: nitrogen» |
| «Neutrons» («−» i «+») | De 0 a un màxim que depèn de Z (fins a 18 amb Z = 6; fins a 160 amb l’urani); inicial 6 | Canvien l’isòtop. Rètol «ISÒTOP» (estable o radioactiu) o «NO EXISTEIX» si el nucli no es manté unit |
| «Electrons» («−» i «+») | De 0 a Z + 4 (inicial 6) | Canvien la càrrega. Rètols «IÓ POSITIU», «IÓ NEGATIU» i, sense electrons, «NOMÉS EL NUCLI». Les capes es redistribueixen |
| Taula periòdica | Prémer una casella (Z = 1 a 36, Au i U) | Construeix l’àtom neutre del seu isòtop més abundant. No deixa estrella a l’àlbum |
| «Vista del model»: «Òrbites» (inicial) | Un botó del carril | Model de Bohr: cada electró gira en la seva òrbita. Llegenda «Model de Bohr · nucli i òrbites no a escala» |
| «Vista del model»: «Núvol» | Un botó del carril | Els electrons apareixen en un lloc de la seva capa i canvien de lloc cada un o dos segons, sense trajectòria. Llegenda «Nucli dibuixat enorme i capes no a escala» |
| «Vista del model»: «A escala real» | Un botó del carril; apareix el carril «Augment» (1, 10, 100, 1000 i 10 000; inicial 1) | Mida real de l’àtom amb una barra de mesura. Amb augment 1 el nucli no es veu («NI ES VEU!»); amb 1000 «s’entreveu»; amb 10 000 es veuen els nucleons. El tauler dona «Àtom», «Nucli» i «Massa al nucli» |
| «▶ Espera» | Només a «Òrbites» i «Núvol» i amb un nucli radioactiu amb dades. Després apareixen «⏸ Pausa» i «▶ Continua» | El rellotge corre accelerat fins que el nucli es desintegra (rètols «DESINTEGRACIÓ BETA», «DESINTEGRACIÓ BETA +», «CAPTURA ELECTRÒNICA» o «DESINTEGRACIÓ ALFA») |
| «⤢» («Amplia el mapa de nuclis») | Un botó sobre el mapa petit; «✕» o Esc per tornar | Mapa gran de neutrons davant de protons, amb la franja de nuclis estables |
| «Enllaç per a classe» | Un botó | Copia un enllaç que obre la simulació tal com és ara (vegeu «Preparar-la des d’un enllaç») |

Sis elements sostenen l’explicació:

- **«Així s'escriu».** Dibuixa el símbol amb A a dalt a l’esquerra, Z a baix a l’esquerra i la càrrega a dalt a la dreta, i a sota el nom de l’isòtop («carboni-12»). És la notació ¹²₆C. Canvia en directe amb cada partícula.
- **El tauler de la dreta.** Un rètol de color («ÀTOM NEUTRE», «IÓ POSITIU», «ISÒTOP»…) i una explicació de dues o tres frases sobre l’últim canvi. «Càrrega elèctrica» mostra, per exemple, «6 − 6 = 0», amb una fitxa + per cada protó i una fitxa − per cada electró; les que sobren o falten es destaquen.
- **La línia de l’isòtop.** Sota el mapa: el nom («Carboni-12»), «A = 6 + 6 = 12» i si és estable («estable · carboni natural: 98,9 %») o radioactiu («radioactiu · semivida 5730 anys · natural»). Si l’isòtop té una aplicació coneguda, la diu («El carboni-14 serveix per datar restes d'éssers vius»).
- **El mapa de nuclis.** Cada casella és un nucli amb aquest nombre de protons (horitzontal) i de neutrons (vertical): verd estable, taronja radioactiu, blanc que no existeix, i un anell al «teu nucli». Ampliat amb «⤢» afegeix quatre notes: els estables formen una franja; per sobre sobren neutrons (β⁻); per sota en falten (β⁺ o captura); els molt pesants expulsen partícules α. La diagonal és N = Z.
- **La vista «A escala real».** El cercle és la regió central de l’àtom. La barra de mesura dona una longitud rodona en pm o fm i en metres amb notació científica (per exemple, «50 pm = 5 · 10⁻¹¹ m»). Una banda verda compara l’àtom amb un camp de futbol («nucli: bala de vidre d'1 cm»).
- **El rellotge d’«Espera».** Un únic nucli es desintegra en un moment a l’atzar. Perquè no calgui esperar anys, el temps va accelerat i el rellotge marca el temps simulat («temps accelerat»; «càmera lenta» si la semivida és de menys de 2,5 s). El tauler avisa: «Ningú no sap quan es desintegrarà aquest nucli. En 5730 anys s'haurà desintegrat la meitat d'una mostra gran de carboni-14.»

A més, el tauler «?» recull les fórmules de Z, A i la càrrega i vuit idees que solen confondre, i «★ Reptes» obre sis reptes amb un àlbum, «La teva taula periòdica», de 38 caselles (una estrella per cada element de la taula que es construeix com a àtom neutre canviant protons amb «+» i «−» o per una desintegració). El que s’aconsegueix es desa només en aquest navegador. Ni els reptes ni les estrelles s’aconsegueixen obrint un enllaç amb paràmetres: cal fer l’acció a mà.

### Valors de referència

Mides de la vista «A escala real» tal com les dona el tauler (l’àtom, arrodonit a dues xifres; «vegades» és quant més ample és l’àtom que el nucli).

| Isòtop | Línia de l’isòtop | Capes (neutre) | Àtom | Nucli | Vegades |
| --- | --- | --- | --- | --- | --- |
| Hidrogen-1 | estable · 100 % | K 1 | 110 pm | 1,7 fm | 63 000 |
| Heli-4 | estable · 100 % | K 2 | 62 pm | 3,8 fm | 16 000 |
| Carboni-12 | estable · 98,9 % | K 2 · L 4 | 130 pm | 5,5 fm | 24 000 |
| Oxigen-16 | estable · 99,8 % | K 2 · L 6 | 96 pm | 6,0 fm | 16 000 |
| Sodi-23 | estable · 100 % | K 2 · L 8 · M 1 | 380 pm | 6,8 fm | 56 000 |
| Ferro-56 | estable · 91,8 % | K 2 · L 8 · M 14 · N 2 | 310 pm | 9,2 fm | 34 000 |
| Or-197 | estable · 100 % | K 2 · L 8 · M 18 · N 32 · O 18 · P 1 | 350 pm | 14 fm | 25 000 |
| Urani-238 | radioactiu · semivida 4470 milions d'anys · 99,3 % | K 2 · L 8 · M 18 · N 32 · O 21 · P 9 · Q 2 | 390 pm | 14,9 fm | 26 000 |

En tots, la massa al nucli és del 99,97 % (99,94 % a l’hidrogen-1). Amb la vista «A escala real» i l’àtom de carboni-12, la barra de mesura dona «50 pm», «5 pm», «500 fm», «50 fm» i «5 fm» amb els augments 1, 10, 100, 1000 i 10 000 (en una pantalla estreta la mida de la barra canvia, i amb ella aquests valors).

### Què passa en esperar

«▶ Espera» està disponible si el nucli és radioactiu i l’escena en té la semivida i el mode de desintegració (uns 230 nuclis). El temps fins a la desintegració surt a l’atzar i es reparteix com a la natura: la meitat de les vegades triga menys de 2,5 s reals i de vegades triga deu segons o més. Si el nucli té diversos camins, la simulació en tria un amb la seva probabilitat.

| Mode | Què canvia al nucli | Exemples de l’escena |
| --- | --- | --- |
| Beta menys (β⁻) | Un neutró passa a protó: Z + 1, A igual | Hidrogen-3 → heli-3 (12 anys); carboni-14 → nitrogen-14 (5730 anys); cobalt-60 → níquel-60 (5,3 anys); iode-131 → xenó-131 (8,0 dies) |
| Beta més (β⁺) | Un protó passa a neutró: Z − 1, A igual | Carboni-11 → bor-11 (20 min); fluor-18 → oxigen-18 (1,8 h) |
| Captura electrònica | Un protó captura un electró de la capa més propera: Z − 1, A igual i un electró menys | Beril·li-7 → liti-7 (53 dies); argó-37 → clor-37 (35 dies) |
| Alfa (α) | Surt un tros de 2 protons i 2 neutrons: Z − 2, A − 4 | Poloni-210 → plom-206 (138 dies); radi-226 → radó-222 (1600 anys); urani-238 → tori-234 |
| Dos camins | En tria un a l’atzar | Potassi-40: β⁻ (89,3 %) a calci-40 o captura (10,7 %) a argó-40 |

La sèrie de l’urani-238 es pot recórrer sencera prement «▶ Espera» a cada nucli: urani-238, tori-234, protactini-234, urani-234, tori-230, radi-226, radó-222, poloni-218, plom-214, bismut-214, poloni-214, plom-210, bismut-210, poloni-210 i plom-206 (estable). Són 8 desintegracions α i 6 β⁻.

### Preparar-la des d’un enllaç

Un enllaç amb paràmetres obre la simulació en l’estat que es vulgui. Cada paràmetre s’aplica com si s’hagués premut el comandament a mà. Es poden posar en una inserció o en un enllaç de l’aula virtual, i «Enllaç per a classe» els escriu sol.

| Paràmetre | Valors | Efecte |
| --- | --- | --- |
| `p` (o `z`) | 1 a 92 | Protons. Sense `n`, posa l’isòtop més abundant |
| `n` | 0 a 160 | Neutrons (es retalla al màxim de l’element) |
| `e` | 0 a Z + 4 | Electrons (sense `e`, l’àtom és neutre) |
| `a` | Nombre màssic | Alternativa a `n`: neutrons = A − Z |
| `escala` | `1` | Vista «A escala real» |
| `aumento` | 1, 10, 100, 1000 o 10000 | Augment (i vista «A escala real») |
| `electrones` o `vista` | `nube`, `orbitas` (`vista` també `escala`) | Model dels electrons |
| `tema` | `simulaciencia`, `claro`, `oscuro`, `contraste` | Tema visual |
| `retos` | `1` | Obre el tauler de reptes |
| `lang` | `en`, `ca`, `eu`, `gl` | Idioma |

Exemple: `?p=11&n=12&e=10` obre el sodi-23 amb 10 electrons, és a dir, l’ió Na⁺. Un valor que no s’entén s’ignora.

**Enllaços i insercions antigues.** Els paràmetres de la versió anterior continuen funcionant: `elemento` (amb nom o símbol, amb o sense accent: `elemento=oro`, `elemento=Na`) posa l’àtom neutre del seu isòtop més abundant, i `zoom=1` a `zoom=4` obre la vista «A escala real» amb augment 10, 100, 1000 i 10 000. Els enllaços amb només `elemento` o amb `zoom=0` continuen obrint-se a escala real amb augment 1, com abans. L’única diferència és que `intermedias` s’ignora perquè ja no existeixen les línies de zoom intermèdies.

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació serveix per presentar el model de Rutherford i la relació entre el nombre atòmic i l’element, i per treballar l’estructura atòmica, els isòtops, els ions i les mides amb notació científica. A 4t d’ESO dona suport a la comparació de models i a les capes electròniques. Al batxillerat serveix de repàs de les propietats periòdiques (Química de 1r) i il·lustra la radioactivitat (Física de 2n).

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decideix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

A Catalunya l’estructura atòmica i el desenvolupament històric del model atòmic són al bloc de 1r a 3r, i 4t hi torna amb els models atòmics i la configuració electrònica. Per això la presentació del model de Rutherford i el treball amb isòtops, ions i escales van junts al bloc de 1r a 3r, en dues parts que es poden fer en una o en dues sessions.

### 1r a 3r d’ESO: l’àtom de Rutherford, els isòtops i els ions

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** La matèria: «Aplicació dels coneixements sobre l’estructura atòmica de la matèria per entendre la formació de ions, l’existència d’isòtops i les seves propietats, el desenvolupament històric del model atòmic i la seva contribució a l’ordenació dels elements a la taula periòdica». Habilitats científiques bàsiques: «Ús del llenguatge científic, incloent-hi l’ús adequat de representacions, sistemes d’unitats i eines matemàtiques…» i «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.1 (analitzar conceptes i fenòmens interpretant informació en diferents formats, com models i esquemes), 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques) i 6.1 (interpretar la ciència com un procés en construcció a través de l’anàlisi amb perspectiva històrica).

El currículum català no anomena la notació científica; entra en les «eines matemàtiques».

**Objectius.** Reconèixer que l’àtom té un nucli central amb protons i neutrons i electrons al voltant. Comprendre que el nucli és molt petit comparat amb l’àtom. Relacionar el nombre atòmic amb el nombre de protons i amb l’element. Interpretar Z, A i la càrrega amb la notació ᴬ_Z X. Distingir element, isòtop i ió i calcular protons, neutrons i electrons. Expressar mides atòmiques i nuclears en notació científica i calcular quantes vegades és més gran l’àtom que el nucli.

**Seqüència d’explicació, primera part: l’àtom de Rutherford i el nombre atòmic (15–20 min).**

1. Carboni-12 a «Òrbites» (configuració inicial). Llegir «Protons», «Neutrons» i «Electrons» (6, 6 i 6). Preguntar per què és neutre: «Càrrega elèctrica: 6 − 6 = 0».
2. Recordar el model de Thomson: càrrega positiva repartida per tot l’àtom. Contraposar-hi el de Rutherford: càrrega positiva concentrada en un nucli diminut. Prémer «A escala real» i pujar l’«Augment» d’1 a 10 000: amb 1 el tauler diu «A aquesta escala el nucli no es veu» i apareix «NI ES VEU!»; amb 1000 «s’entreveu»; amb 10 000 es veu.
3. Llegir quantes vegades és més ample l’àtom: unes 24 000. Traduir-ho: si el nucli fos una bala de vidre d’1 cm, l’àtom faria 240 m.
4. Tornar a «Òrbites» i prémer «+» de «Protons» dues vegades: carboni, nitrogen, oxigen. A la «Casella de la taula periòdica» canvien el nom i Z. Concloure que Z, el nombre de protons, identifica l’element.
5. Prémer caselles de la taula (H, He, Li…) i veure com creix Z i com apareixen les capes K, L, M. Recordar que el nucli dibuixat és enorme: la llegenda ho diu.

**Seqüència d’explicació, segona part: isòtops, ions i escala en notació científica (20–25 min).**

1. Carboni-12 (inici). Llegir «Així s'escriu»: 12 a dalt, 6 a baix. Escriure ¹²₆C a la pissarra i A = Z + N: 12 = 6 + 6.
2. Prémer «+» de «Neutrons». Rètol «ISÒTOP»: «Continua sent carboni: els neutrons no canvien l'element, només la massa. És carboni-13, un isòtop (estable).» Una altra vegada: carboni-14, radioactiu. Mateixa Z, diferent A.
3. Prémer «Na» a la taula: 11 protons, 12 neutrons, 11 electrons i capes K · 2, L · 8, M · 1. Prémer «−» d’«Electrons»: «IÓ POSITIU», «Té 11 protons i només 10 electrons: li falta 1 electró, així que és l'ió Na⁺.» Preguntar si el sodi ha perdut protons. Desapareix la capa M.
4. Prémer «Cl» i «+» d’«Electrons»: l’ió Cl⁻, amb capes 2 · 8 · 8. Escriure ²³₁₁Na⁺ i ³⁵₁₇Cl⁻.
5. Passar a «A escala real» amb carboni-12. Al tauler, «Àtom: 130 pm = 1,3 · 10⁻¹⁰ m» i «Nucli: 5,5 fm = 5,5 · 10⁻¹⁵ m». Dividir a la pissarra: 1,3 · 10⁻¹⁰ / 5,5 · 10⁻¹⁵ ≈ 2,4 · 10⁴ i comprovar-ho amb el tauler: «unes 24 000 vegades». Introduir el femtòmetre, 10⁻¹⁵ m.
6. Tancar amb la regla de la barra de mesura: cada augment multiplicat per 10 divideix entre 10 la longitud que representa la barra (50 pm, 5 pm, 500 fm…).

### 4t d’ESO: models atòmics i capes electròniques

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La matèria: «Reconeixement dels principals models atòmics i dels constituents dels àtoms per establir la relació amb els avenços de la física i de la química més rellevants de la història recent» i «Relació, a partir de la seva configuració electrònica, de la distribució dels elements a la taula periòdica amb les seves propietats fisicoquímiques més importants, per trobar-hi generalitats».

**Criteris d’avaluació.** 1.1 (analitzar conceptes i fenòmens interpretant informació en diferents formats, com models i esquemes) i 6.1 (interpretar la ciència com un procés en construcció a través de l’anàlisi amb perspectiva històrica).

**Objectius.** Situar el model de Rutherford i el de Bohr en el desenvolupament històric i contrastar-los amb el model actual. Descriure protons, neutrons i electrons per la seva localització. Relacionar el nombre de capes amb el període i reconèixer la capa de valència. Reconèixer els límits del dibuix d’òrbites.

**Seqüència d’explicació (15–20 min).**

1. Ferro-56 (casella «Fe»), a «Òrbites». Llegir l’etiqueta de capes: «K 2 · L 8 · M 14 · N 2». Relacionar quatre capes amb el període 4. Assenyalar que la capa M no té 8 electrons: continua omplint-se (subcapa 3d) després de començar la N.
2. Prémer «Núvol». Els electrons ja no giren: apareixen en un lloc de la seva capa i canvien de lloc cada un o dos segons. Llegir a l’ajuda («?»): «Les òrbites són el model de Bohr (1913): ajuden a comptar electrons per capes, però els electrons no giren com els planetes». Contrastar el model de Bohr i el model quàntic: què es conserva (les capes i el seu nombre d’electrons) i què no (les trajectòries).
3. Comparar el neó i l’ió Na⁺ (prémer «Ne», després «Na» i «−» d’«Electrons»): tots dos tenen 10 electrons i capes K 2 · L 8, però diferent nucli. Introduir la capa de valència: la M del Na desapareix en formar l’ió.
4. Amb carboni-12 i «A escala real», recordar l’experiment de Rutherford amb làmina d’or (casella «Au»): l’àtom és unes 25 000 vegades més ample que el nucli, així que gairebé totes les partícules alfa travessen la làmina.
5. Assenyalar els límits del dibuix: «Nucli dibuixat enorme i capes no a escala» i els electrons com a punts «perquè puguis veure en quina capa són, no per indicar-ne la mida real».

### Química de 1r de Batxillerat: repàs de propietats periòdiques

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

No hi ha un saber específic sobre la mida nuclear. La simulació pot servir de repàs en tractar la «Identificació i argumentació del desenvolupament de la taula periòdica…» (Enllaç químic i estructura de la matèria). A la vista «A escala real», el tauler dona el diàmetre de l’àtom neutre: de liti a neó baixa de 330 a 76 pm (330, 220, 170, 130, 110, 96, 84 i 76 pm) i de liti a sodi i potassi puja de 330 a 380 i 490 pm. La mida disminueix al llarg d’un període i augmenta en baixar en un grup. Tots els radis surten de la mateixa taula, així que es poden comparar entre si (vegeu les simplificacions). El tauler mostra la mida de l’àtom neutre: no canvia en formar un ió, així que no serveix per comparar el radi iònic amb l’atòmic.

### Física de 2n de Batxillerat: radioactivitat i estabilitat nuclear

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

A Física relativista, quàntica, nuclear i de partícules, la simulació il·lustra «…l’estudi de les principals partícules involucrades en la física atòmica i nuclear: propietats i interaccions» i l’«Estudi de la radioactivitat natural: descripció dels processos i de les constants implicats que permeten el càlcul de la variació poblacional i l’activitat de mostres radioactives». El currículum català no anomena l’estabilitat dels nuclis ni les lleis de Soddy i Fajans; entren en l’estudi de la radioactivitat natural. Una seqüència de 30–40 minuts:

1. Obrir el mapa de nuclis ampliat amb «⤢»: els estables formen una franja que es corba cap a N > Z en pujar Z.
2. Posar carboni-11 i carboni-15 i prémer «▶ Espera» a cadascun. El primer és per sota de la franja (falten neutrons) i emet β⁺; el segon, per sobre (sobren), i emet β⁻. Escriure les reaccions: ¹¹₆C → ¹¹₅B + e⁺ + ν (la simulació no dibuixa el neutrí) i ¹⁵₆C → ¹⁵₇N + e⁻ + ν̄.
3. Comprovar les lleis de Soddy i Fajans: α, Z − 2 i A − 4; β⁻, Z + 1 i A igual; β⁺ i captura, Z − 1 i A igual.
4. Recórrer la sèrie de l’urani-238 fins al plom-206: 8 desintegracions α i 6 β⁻. Comprovar el balanç: 238 − 206 = 32 = 8 · 4 i 92 − 82 = 10 = 8 · 2 − 6.
5. Parlar de la naturalesa estadística. Demanar a cada alumne que premi «▶ Espera» al carboni-15 (semivida 2,5 s, que el rellotge marca gairebé en temps real) i anoti el temps. El conjunt de temps es reparteix amb una mediana d’uns 2,5 s i una mitjana d’uns 3,5 s (τ = T½ / ln 2), tot i que cap alumne no pot predir el seu.
6. Datació: carboni-14 amb semivida de 5730 anys («El carboni-14 serveix per datar restes d'éssers vius»). La simulació no mesura la quantitat de mostra: la llei N = N₀ · e^(−λt) es treballa a part.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la confusió entre element, isòtop i ió, la idea que els electrons giren com els planetes i la d’un nucli gran. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «L’element depèn dels electrons» o «dels neutrons» | Només el nombre de protons decideix l’element | Carboni-12 amb «+» de «Protons»: carboni, nitrogen, oxigen. Amb «+» de «Neutrons» continua sent carboni («ISÒTOP») |
| «Un isòtop és un altre element» | És el mateix element amb una altra massa | Hidrogen-1, 2 i 3: mateix símbol H i mateix Z = 1, diferent A |
| «Un ió positiu ha guanyat protons» | Li falten electrons; els protons no canvien | Sodi amb «−» d’«Electrons»: «Té 11 protons i només 10 electrons» |
| «L’àtom de sodi perd la capa externa i es converteix en un altre element» | Continua sent sodi: només en canvia la càrrega | Na⁺: la capa M desapareix, però Z continua sent 11 |
| «Els electrons giren al voltant del nucli com els planetes» | El model de Bohr és una ajuda; avui es parla d’un núvol sense trajectòries | Prémer «Òrbites» i «Núvol» amb el mateix àtom |
| «El nucli ocupa bona part de l’àtom, com als dibuixos» | És unes 12 000 a 73 000 vegades més estret que l’àtom | «A escala real»: amb augment 1, «NI ES VEU!»; el tauler dona «unes 24 000 vegades» |
| «Amb una lupa que augmenti una mica ja es veuria el nucli» | Calen uns quatre ordres de magnitud d’augment | Pujar l’«Augment» d’1 a 10 000: només es veu a l’últim |
| «A és la massa de l’àtom en grams» | A és un nombre enter que compta protons i neutrons | La línia de l’isòtop dona «A = 6 + 6 = 12» |
| «Els àtoms amb més protons són molt més grans» | La mida de l’àtom no creix amb Z en general | «A escala real»: de Li (330 pm) a Ne (76 pm) baixa; l’or (Z = 79) mesura 350 pm i el sodi (Z = 11), 380 pm |
| «Qualsevol barreja de protons i neutrons és un nucli» | Només certs nuclis es mantenen units | Carboni amb 2 neutrons: «NO EXISTEIX» |
| «Un àtom radioactiu brilla o es va gastant a poc a poc» | Es transforma de cop, en un moment imprevisible | «▶ Espera»: el nucli és el mateix fins que es desintegra de sobte |
| «La semivida és el temps que viu un nucli» | És el temps en què es desintegra la meitat d’una mostra gran; un nucli concret pot fer-ho abans o després | Carboni-14: el tauler diu 5730 anys i, tot i això, es desintegra en uns segons |
| «La radiació beta són electrons de l’escorça» | Surt del nucli: un neutró passa a protó | Rètol «DESINTEGRACIÓ BETA» i llegenda «β⁻: un electró que surt del nucli» |
| «El que s’irradia es torna radioactiu» | Rebre radiació no fa radioactiu l’objecte | Idea de l’ajuda («?»): la fruita esterilitzada amb raigs gamma no emet res després |

## Simplificacions que convé conèixer

La simulació prioritza la relació entre les partícules, l’element, l’isòtop i l’ió, i la idea que el nucli és diminut. Per això simplifica el dibuix i les dades. Convé conèixer aquestes llicències per no reforçar idees incorrectes sense voler.

1. **Elements i límits.** Amb els botons es construeixen àtoms de Z = 1 a 92; el neptuni i el plutoni (Z = 93 i 94) només apareixen quan es desintegra un urani. Els neutrons arriben fins a 1,7 · Z + 8 (màxim 160) i els electrons fins a Z + 4. Un ió amb càrrega +5 o més (amb algun electró) o amb càrrega −4 o menys rep l’avís «Un ió amb tanta càrrega no es forma a la natura.».
2. **Nuclis amb dades.** Els nuclis coneguts de Z = 1 a 10 són un a un; de Z = 11 a 94 només es donen els límits del més lleuger i del més pesant (segons NUBASE2020). Tots els elements de l’hidrogen a l’urani tenen els isòtops estables amb la seva abundància (IUPAC) i diversos radioactius. El neptuni (Z = 93) i el plutoni (Z = 94) no són a la taula ni s’hi arriba amb «+», però apareixen quan s’espera la desintegració d’un urani. De Z = 84 en endavant cap isòtop és estable.
3. **Radioactius amb dades.** Uns 400 nuclis tenen semivida, mode i, de vegades, aplicació (semivides de NUBASE2020, arrodonides). Els altres radioactius només diuen «li sobren neutrons» o «li falten neutrons» i no es poden esperar. Les semivides de més de 10¹⁸ anys es mostren com a «estable a la pràctica» (calci-48, bismut-209…).
4. **Quines desintegracions.** «Espera» és disponible en tots els radioactius amb semivida: cada camí porta a un altre nucli amb dades i, al final, a un d’estable. Per exemple, l’urani-239 passa a neptuni-239 i després a plutoni-239, com en un reactor nuclear. No hi ha desintegracions gamma, fissió, ni emissió de protons o neutrons, ni es dibuixa el neutrí o l’antineutrí. Els isòmers nuclears (com el tecneci-99m) no hi són: el tecneci-99 els esmenta.
5. **Els electrons no es recol·loquen en desintegrar-se.** Després d’una β⁻ l’àtom conserva els seus electrons i queda com a ió positiu (6 electrons amb 7 protons després del carboni-14); després d’una α o d’una β⁺, com a ió negatiu. Només la captura electrònica retira un electró. El tauler manté aquest valor a «Càrrega elèctrica». És el que passa just després de la desintegració, abans que l’àtom capti o perdi electrons.
6. **Temps accelerat.** El rellotge no és la semivida real: la semivida equival a 2,5 s de simulació. Una desintegració triga de mitjana uns 3,5 s, amb molts casos d’1 s o de 10 s. El rellotge mostra el temps simulat (anys, dies…) i es pausa si es canvia de pestanya.
7. **Capes, no orbitals.** Les capes (K, L, M…) corresponen al nombre quàntic principal, amb la distribució de l’estat fonamental de l’àtom neutre (ordre de Madelung i les seves excepcions: Cr, Cu, Nb, Mo, Ru, Rh, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Pa i U). No es distingeixen subcapes s, p, d o f. Als ions es treuen els electrons de la capa més externa, i s’afegeixen a aquesta (8 com a màxim, 2 a la K) o a la següent.
8. **Dos models per al mateix àtom.** «Òrbites» és el model de Bohr: circumferències amb els electrons repartits per igual i girant amb una velocitat que no té sentit físic. «Núvol» col·loca cada electró en un punt a l’atzar de la seva capa i el canvia cada 1–3 s: representa que no hi ha trajectòria, però no dibuixa densitats de probabilitat ni orbitals.
9. **Nucli dibuixat enorme.** A «Òrbites» i «Núvol» el nucli es dibuixa milers de vegades més gran que a la realitat, perquè se’n vegin les partícules. Protons (vermells) i neutrons (grisos) s’agiten a l’atzar en un cercle pla. A la realitat el nucli és tridimensional, té la vora difusa i els nucleons no es distingeixen per colors. Els electrons són punts de mida fixa.
10. **Mides.** La mida de l’àtom surt d’una taula de radis atòmics calculats (Clementi, Raimondi i Reinhardt, 1967), igual per a tots els elements, també els gasos nobles; de Fr a U, dels radis covalents de Cordero et al. (2008). El diàmetre és el doble i s’arrodoneix a dues xifres. És el de l’àtom neutre: no canvia amb els electrons. Altres taules donen valors diferents: la «mida» d’un àtom depèn de com es mesuri. El diàmetre del nucli surt de 2 · 1,2 fm · A^(1/3), tret del protó sol (hidrogen-1: 0,84 fm de radi).
11. **Massa al nucli.** Es calcula com A / (A + massa dels electrons), amb A en unitats de massa atòmica. No té en compte el defecte de massa.
12. **Posició de les capes a escala real.** Les capes a escala real surten d’una aproximació senzilla (tipus Slater), només per donar la impressió de núvol. No cal fer-les servir per mesurar.
13. **La taula.** Prémer una casella construeix l’isòtop més abundant (en tori, protactini, urani, radi i actini, un de vida llarga). No és una construcció i no dona estrella.
14. **L’«Enllaç per a classe».** L’enllaç recull l’estat actual (protons, neutrons, electrons, model i augment) però no el tema ni el tauler de «Reptes».

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/atomo-real/) segueix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la. La fitxa no depèn dels reptes, però algunes activitats els aconsegueixen quan es fan a mà (oxigen, ions, isòtops de l’hidrogen i datació).

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Abans de començar, activitats 1 a 5 (la 6 i la 7 com a ampliació), Aplica el que has après, Revisa les teves idees i Autoavaluació | Una sessió de 50–55 minuts, o dues si abans es fa la primera part de l’explicació |
| 4t d’ESO | Activitats 3, 4 i 5 i Per ampliar 1 i 4 | 30 minuts |
| Química de 1r de Batxillerat | Activitat 3 i Per ampliar 4, com a repàs | 20 minuts |
| Física de 2n de Batxillerat | Activitats 6 i 7 i Per ampliar 3 | 30–40 minuts |

La taula d’«Abans de començar» recull sis idees prèvies. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teves idees». Els temps de desintegració surten a l’atzar, així que cada alumne anotarà un valor diferent. Els enllaços només preparen el punt de partida: l’activitat es fa amb els botons.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) F: un altre nombre de protons és un altre element (activitat 1). b) V (activitat 2). c) F: li falten electrons (activitat 3). d) F: és un model; avui es parla d’un núvol (activitat 4). e) F: l’àtom és unes 24 000 vegades més ample que el nucli (activitat 5). f) F: la semivida és estadística, no una hora fixa (activitat 6) |
| Activitat 1 | Inici: 6, 6, 6, carboni, càrrega 0, «ÀTOM NEUTRE». Un protó: 7, 6, 6, nitrogen, +1, «UN ALTRE ELEMENT». Dos protons: 8, 6, 6, oxigen, +2. Dos electrons més: 8, 6, 8, oxigen, 0 (oxigen-14, radioactiu). Dos neutrons més: 8, 8, 8, oxigen-16, «ISÒTOP», estable. Els protons decideixen l’element; els electrons canvien la càrrega (ió); els neutrons canvien la massa (isòtop). En afegir protons amb els mateixos electrons la càrrega és positiva (ions N⁺, O²⁺) |
| Activitat 2 | Hidrogen-1: A = 1, ¹₁H, estable, 100 %. Hidrogen-2: A = 2, ²₁H, estable, 0,02 %. Hidrogen-3: A = 3, ³₁H, radioactiu, semivida 12 anys. Comparteixen el protó (Z = 1) i, per tant, l’element; canvien el nombre de neutrons i la massa. L’hidrogen-3 (triti) il·lumina rellotges i senyals de sortida sense piles |
| Activitat 3 | Na: 11, 12, 11, 0, «ÀTOM NEUTRE», K 2 · L 8 · M 1. Na⁺: 11, 12, 10, +1, «IÓ POSITIU», K 2 · L 8. Cl: 17, 18, 17, 0, K 2 · L 8 · M 7. Cl⁻: 17, 18, 18, −1, «IÓ NEGATIU», K 2 · L 8 · M 8. Un ió positiu ha perdut electrons, no ha guanyat protons. Na⁺ i el neó tenen 10 electrons amb capes K 2 · L 8 |
| Activitat 4 | Ferro: K 2 · L 8 · M 14 · N 2 (suma 26). A «Òrbites» els electrons giren en circumferències; a «Núvol» apareixen i canvien de lloc cada un o dos segons. Les òrbites són el model de Bohr (1913); avui es descriu un núvol sense trajectòria. Es conserven les capes i el seu nombre d’electrons. Els punts assenyalen la capa, no la mida |
| Activitat 5 | Barra: 50 pm = 5 · 10⁻¹¹ m (augment 1), 5 pm = 5 · 10⁻¹² m (augment 10), 500 fm = 5 · 10⁻¹³ m (augment 100), 50 fm = 5 · 10⁻¹⁴ m (augment 1000), 5 fm = 5 · 10⁻¹⁵ m (augment 10 000). El nucli es veu amb 10 000 augments i amb prou feines «s’entreveu» amb 1000. Tauler: àtom 130 pm = 1,3 · 10⁻¹⁰ m; nucli 5,5 fm = 5,5 · 10⁻¹⁵ m; massa al nucli 99,97 %. 1,3 · 10⁻¹⁰ / 5,5 · 10⁻¹⁵ ≈ 2,4 · 10⁴ (unes 24 000 vegades). Amb un nucli d’1 cm, l’àtom mesuraria uns 240 m. Gairebé tota la massa és en un volum ínfim: l’àtom és gairebé buit |
| Activitat 6 | Abans: 6 protons, 8 neutrons, A = 14, carboni-14. Després: 7, 7, A = 14, nitrogen-14; «DESINTEGRACIÓ BETA»; segell «S'HA TRANSFORMAT!» amb «carboni-14 → nitrogen-14». Un neutró es converteix en protó i surt un electró. Z canvia (6 a 7) i A no. El temps del rellotge varia a cada intent. No hi ha contradicció amb la semivida de 5730 anys: és el temps en què es desintegraria la meitat d’una mostra gran, i el rellotge va accelerat. La càrrega passa a 7 − 6 = +1: hi ha 7 protons i encara 6 electrons (ió N⁺) |
| Activitat 7 | Carboni-11: 5 neutrons, per sota de la franja (falten neutrons), «DESINTEGRACIÓ BETA +», bor-11. Carboni-15: 9 neutrons, per sobre de la franja (sobren), «DESINTEGRACIÓ BETA», nitrogen-15. Si sobren neutrons, un passa a protó (β⁻, Z + 1); si en falten, un protó passa a neutró (β⁺, Z − 1) |
| Aplica el que has après | 1) 11 protons, 12 neutrons i 10 electrons. 2) Clor; ³⁷₁₇Cl⁻; A = 37; càrrega −1; és el clor-37. 3) No són isòtops: tenen el mateix A (14) i diferent Z (6 i 7). 4) 3,1 · 10⁻¹⁰ / 9,2 · 10⁻¹⁵ ≈ 3,4 · 10⁴, unes 34 000 vegades. 5) El sodi no perd protons: perd un electró i queda amb 11 protons i 10 electrons, així que és l’ió Na⁺ |
| Per ampliar | 1) Or: àtom 350 pm = 3,5 · 10⁻¹⁰ m; nucli 14 fm = 1,4 · 10⁻¹⁴ m; unes 25 000 vegades. 2) Per exemple, carboni-14 i nitrogen-14, tots dos neutres (repte «Construeix àtoms de dos elements diferents amb el mateix nombre màssic»). 3) Tori-234 (α), protactini-234 (β⁻), urani-234 (β⁻), tori-230 (α)…; acaba en plom-206 amb 8 α i 6 β⁻. 4) Li 330 pm, Na 380 pm i K 490 pm: creix en baixar en el grup; de Li a Ne baixa de 330 a 76 pm: decreix al llarg del període |
