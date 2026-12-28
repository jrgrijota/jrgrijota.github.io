# Guia docent: simulació de propietats periòdiques

## Fitxa ràpida

La simulació de propietats periòdiques no només ensenya com varien el radi atòmic, el radi iònic, l’energia d’ionització, l’afinitat electrònica i l’electronegativitat, sinó per què. Dibuixa dos àtoms tallats per la meitat i a la mateixa escala, amb les seves capes d’electrons, i a sota fa el compte de la càrrega nuclear efectiva amb les regles de Slater: quants protons hi ha i quants en tapa cada grup d’electrons. Així es veu que al llarg d’un període guanya la càrrega i en baixar en un grup guanya la capa. Les energies són sempre les mesurades (NIST i X-Ray Data Booklet), i es poden arrencar electrons interiors o un darrere l’altre per trobar el gran salt. El seu ús principal és Química de 2n de Batxillerat, amb aplicació a 1r de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/propiedades-periodicas](https://simulaciencia.es/ca/simulacions/propiedades-periodicas/) |
| Cursos | Química de 2n de Batxillerat (ús principal) i Física i Química de 1r de Batxillerat |
| Matèria | Física i Química, Química |
| Durada orientativa | 20–25 minuts d’explicació per propietat amb la simulació projectada; la fitxa d’activitats dona per a una o dues sessions |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. Per explicar, millor una pantalla gran |
| Coneixements previs | Configuració electrònica amb el diagrama de Moeller, capes i subcapes, posició a la taula periòdica |
| Accessibilitat | Quatre temes visuals a l’engranatge (SimulaCiencia, Fosc, Clar i Alt contrast) i pantalla completa. Els canvis d’element i els electrons arrencats s’anuncien amb lector de pantalla. La taula es recorre amb el teclat |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

A dalt es trien les cinc propietats: **Radi atòmic**, **Radi iònic**, **Ionització**, **Afinitat** i **Electronegativitat**. Totes comparteixen la mateixa pantalla:

- **Els àtoms.** A l’esquerra, dos àtoms (A i B) tallats per la meitat i a la mateixa escala. Les corones són les capes amb electrons, amb els colors del visor de Configuració electrònica (1 vermell, 2 taronja, 3 verd, 4 blau, 5 violeta, 6 rosa). Els punts són els electrons externs, però no són òrbites: l’electró està repartit en un núvol. Les capes internes es dibuixen com una esfera.
- **El compte de la càrrega.** A sota de cada àtom, una barra amb els seus protons i, en cascada, els tres grups de Slater: els electrons de capes més internes en tapen 1 cadascun (gris), els de la capa n − 1 en tapen 0,85 (groc) i els de la mateixa capa només 0,35 (ratllat; 0,30 a l’1s). A la dreta hi ha la resta escrita, per exemple «11 − 2 · 1 − 8 · 0,85 = 2,2». El que queda sense tapar és la càrrega nuclear efectiva, Z<sub>ef</sub> = Z − S.
- **La targeta central** canvia amb el mode: contorns superposats dels dos radis, la sèrie isoelectrònica, l’escala d’energies, l’anió o l’escala de Pauling.
- **El plafó** de la dreta dona els valors d’A i B i explica la diferència en quatre línies.
- **La taula periòdica** acolorida per la propietat serveix per triar l’element (de l’H al Rn, sense el bloc f), i la **gràfica** en funció de Z mostra les dents de serra de cada període. Les excepcions porten un punt.

**Compara amb** tria l’àtom B: el següent del període (→), el següent del grup (↓) o cap. «▶ Recorre el grup» o el període els va canviant sol.

### Els cinc modes

| Mode | Què es veu | Dades |
| --- | --- | --- |
| Radi atòmic | Els dos àtoms a escala, la Z<sub>ef</sub> de l’electró extern i el radi | Calculat (Clementi i Raimondi, 1967) |
| Radi iònic | L’àtom i el seu ió, o una sèrie isoelectrònica (per exemple N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ i Al³⁺, tots amb 10 electrons). «Recorre la sèrie» | Shannon (1976), coordinació 6; l’àtom amb el seu radi covalent (Cordero, 2008) |
| Ionització | L’escala d’energies de cada capa. Es toca un nivell per arrencar un electró interior (segell «N VEGADES MÉS!») o «Continua arrencant» per a les energies successives (segell «SALT!» en començar una capa interior) | NIST; interiors de l’X-Ray Data Booklet, mesurades en el sòlid |
| Afinitat | «Afegeix un electró»: on entra i quanta energia s’allibera, amb ΔH al costat i el seu signe. Si l’anió no és estable (gasos nobles, Be, Mg, N, Zn…), ho marca | Valors mesurats |
| Electronegativitat | El parell d’un enllaç i l’escala de Pauling. L’ajuda cita Mulliken i Allred-Rochow | Pauling, sense unitats |

El model de Slater **explica la tendència**, però no s’usa per calcular energies: les energies que apareixen són sempre mesurades. L’escala d’energies no està a escala, perquè les de les capes interiors són enormes; els nombres sí que són els mesurats.

### Reptes

1. Recorre un grup a Radi atòmic i explica per què creix encara que hi hagi més protons.
2. Arrenca un electró interior i compara’n l’energia amb la del més extern.
3. Troba el gran salt en les energies d’ionització successives.
4. Troba una excepció en l’energia d’ionització d’un període.
5. Intenta donar un electró a un gas noble.
6. Recorre una sèrie isoelectrònica i explica per què els ions no fan el mateix.

### Repartir la simulació ja preparada

El botó 🔗 copia una adreça amb el que hi ha a la pantalla. També es pot escriure a mà:

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `modo=` | `radio`, `ionico`, `ionizacion`, `afinidad` o `electronegatividad` | …/propiedades-periodicas/?modo=ionizacion |
| `z=` o `elemento=` | Element, per nombre atòmic, símbol o nom en castellà | `z=11`, `elemento=cl` |
| `comparar=` | `periodo`, `grupo` o `ninguno`; a Radi iònic, `atomo` o `iso` | `comparar=grupo` |
| `electron=` | A Ionització, la subcapa de l’electró que s’arrenca | `electron=2p` |
| `retos=1` | Obre el tauler de reptes | |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de la Comunitat de Madrid, en traducció pròpia.

### 1r de Batxillerat: radi, ionització i afinitat

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers bàsics.** Bloc A, «Enllaç químic i estructura de la matèria»: «La configuració electrònica i el sistema periòdic. Propietats periòdiques dels elements químics: radi atòmic, energia d’ionització i afinitat electrònica».

**Objectius.** Explicar la variació del radi i de l’energia d’ionització amb dues idees: la capa de l’electró i la càrrega que l’atrau. Saber que els electrons de la mateixa capa gairebé no es tapen entre ells.

**Proposta (50 min).**

1. **Pregunta inicial (5 min).** «El clor té 17 electrons i el sodi 11. Quin és més gran?». Gairebé tothom diu el clor.
2. **Radi atòmic al llarg del període 3 (15 min).** Del sodi al clor amb «→ període»: el compte mostra que Z<sub>ef</sub> puja de 2,2 a 6,1 i la capa 3 s’encongeix.
3. **Baixar en el grup 1 (10 min).** «↓ grup» i «Recorre el grup»: Z<sub>ef</sub> es queda en 2,2, però l’electró és en una capa més.
4. **Ionització (15 min).** La primera energia al llarg del període 2 i les excepcions B i O. Arrencar un electró 2p del sodi: costa unes 6 vegades més que el 3s.
5. **Tancament (5 min).** Les dues idees a la pissarra: més protons amb la mateixa capa, més atracció; una capa més, més lluny.

### Química de 2n de Batxillerat: les cinc propietats

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc A, «Enllaç químic i estructura de la matèria», apartat 3: «Propietats periòdiques: radi atòmic, radi iònic, energia d’ionització, afinitat electrònica, electronegativitat. Aplicació a la predicció dels valors de les propietats dels elements de la taula a partir de la seva posició».

**Proposta (dues sessions).** Primera: radi atòmic, radi iònic (àtom → ió i sèries isoelectròniques) i energies d’ionització successives, amb el gran salt com a prova de les capes. Segona: afinitat (per què el fluor allibera menys que el clor i els gasos nobles no capten electrons) i electronegativitat, enllaçant amb el tipus d’enllaç. Els problemes de les PAU que demanen «justifica l’ordre» es resolen amb el compte de Slater.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Més electrons, àtom més gran» | En un període, els electrons van a la mateixa capa i gairebé no es tapen; els protons de més estiren més i l’àtom s’encongeix | Sodi davant de clor: 190 pm davant de 79 pm |
| «Més protons, sempre àtom més petit» | En baixar en un grup, els protons de més queden tapats per una capa completa; mana la capa nova | Potassi davant de sodi: Z<sub>ef</sub> = 2,2 en tots dos, i el K és més gran |
| «Tots els electrons tapen el mateix» | Els interns en tapen gairebé 1; els de la mateixa capa, només 0,35 | La cascada de Slater amb els seus colors |
| «Els electrons giren en òrbites» | L’electró està repartit en un núvol; les corones són zones de probabilitat | «Com llegir l’escena» |
| «L’energia d’ionització creix sempre al llarg del període» | Hi ha excepcions: B menor que Be, O menor que N | El punt a la gràfica i el repte 4 |
| «Els ions amb el mateix nombre d’electrons fan el mateix» | Amb més protons, el mateix núvol s’estreny més | Sèrie isoelectrònica: de N³⁻ (146 pm) a Al³⁺ (53,5 pm) |
| «El fluor és el que allibera més energia en captar un electró» | El clor n’allibera més (348,6 davant de 328,2 kJ/mol): en el fluor, tan petit, l’electró nou es repel·leix amb els altres | Mode Afinitat, F davant de Cl |
| «Els gasos nobles tenen l’afinitat més alta perquè són estables» | No capten electrons: l’anió no és estable | Repte 5 amb l’argó |

## Simplificacions que convé conèixer

1. **Slater explica, no calcula.** Les regles de Slater donen una idea de la càrrega efectiva, però no distingeixen un electró p d’un s de la mateixa capa ni la repulsió entre dos electrons al mateix orbital. Per això no expliquen les excepcions B/Be i O/N, i l’escena ho diu.
2. **Radis d’origen diferent.** El radi atòmic és calculat (Clementi); a Radi iònic s’usen radis de cristall (Shannon) i l’àtom es dibuixa amb el seu radi covalent, per no barrejar orígens. En les energies successives, l’ió es dibuixa amb un radi estimat («≈»).
3. **Electrons interiors mesurats en el sòlid.** Les energies de l’X-Ray Data Booklet són aproximades per comparar amb la de l’àtom lliure.
4. **Escala comprimida** a l’escala d’energies.
5. **Sense bloc f.** Lantànids i actínids no es poden triar; de l’H al Rn.
6. **Afinitat amb signe.** Es dona com a energia alliberada (positiva si s’allibera), amb ΔH al costat amb el seu signe, que és el conveni de molts llibres de Batxillerat.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/propiedades-periodicas/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r de Batxillerat | Activitats 1 a 4 i Aplica el que has après (1 i 2) | Una sessió de 50 minuts |
| 2n de Batxillerat | Totes, amb Aplica el que has après i Per ampliar | Dues sessions |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: el clor és més petit (activitat 1). b) Falsa: el potassi és més gran (activitat 2). c) Falsa: B < Be i O < N (activitat 4). d) Falsa: amb més protons, l’ió és més petit (activitat 5). e) Falsa: els gasos nobles no capten electrons (activitat 6) |
| Activitat 1 | Na: 11 − 2 · 1 − 8 · 0,85 = 2,2; radi 190 pm. Cl: 17 − 2 · 1 − 8 · 0,85 − 6 · 0,35 = 6,1; radi 79 pm. Els electrons nous van a la mateixa capa i en tapen només 0,35; cada protó nou atrau més del que tapa l’electró nou, així que Z<sub>ef</sub> puja i la capa 3 s’encongeix |
| Activitat 2 | Li 167 pm, Na 190 pm, K 243 pm. Z<sub>ef</sub> = 1,3 al Li i 2,2 al Na i al K: gairebé igual. El que canvia és la capa de l’electró extern (2, 3 i 4), cada vegada més lluny |
| Activitat 3 | Na: 3s 495,8 kJ/mol; un 2p costa unes 6 vegades més (Z<sub>ef</sub> = 6,85 davant de 2,2 i una capa més a prop). Mg successives: 737,7; 1450,7; 7732,7 kJ/mol. El gran salt, unes 5,3 vegades, arriba a la tercera, perquè surt d’una capa interior: el magnesi té 2 electrons de valència i forma Mg²⁺ |
| Activitat 4 | Li 520,2; Be 899,5; B 800,6; C 1086,5; N 1402,3; O 1313,9; F 1681,0; Ne 2080,7 kJ/mol. Creix per la Z<sub>ef</sub>. Excepcions: el B (el seu electró 2p està una mica més alt en energia que el 2s) i l’O (el quart electró 2p entra en un orbital ja ocupat i es repel·leix). Slater no les explica |
| Activitat 5 | N³⁻ 146, O²⁻ 140, F⁻ 133, Na⁺ 102, Mg²⁺ 72, Al³⁺ 53,5 pm. Tots tenen 10 electrons; el nombre de protons puja de 7 a 13 i estreny el núvol. Na 190 pm (covalent 166) → Na⁺ 102: perd la capa 3 sencera |
| Activitat 6 | F 328,2; Cl 348,6 kJ/mol alliberats. El fluor és tan petit que l’electró nou es repel·leix amb els altres set de la capa 2. Argó: l’anió no és estable, l’electró hauria d’anar a la capa 4, molt tapada |
| Activitat 7 | Creix cap amunt i cap a la dreta: F 3,98 (la més alta), Cs 0,79. Diferència Na–Cl: 3,16 − 0,93 = 2,23, enllaç iònic; C–H: 2,55 − 2,20 = 0,35, covalent gairebé apolar |
| Aplica el que has après | 1) Mg > Si > S: mateixa capa, Z<sub>ef</sub> creixent. 2) Rb > K > Na: una capa més en cadascun. 3) O²⁻ > F⁻ > Na⁺ > Mg²⁺: isoelectrònics, més protons. 4) El salt entre la 3a i la 4a indica 3 electrons de valència: grup 13 (és l’alumini). 5) L’EI del K és menor que la del Na: l’electró és a la capa 4, més lluny, amb la mateixa Z<sub>ef</sub> |
| Per ampliar | 1) Mulliken: (EI + AE) / 2; Allred-Rochow: proporcional a Z<sub>ef</sub> / r². Les tres donen la mateixa tendència. 2) Na 3s: Z<sub>ef</sub> = 2,2; Na 2p: 11 − 2 · 0,85 − 7 · 0,35 = 6,85. 3) El salt és més clar en les energies successives que en les primeres energies d’ionització: és la prova experimental de les capes |
