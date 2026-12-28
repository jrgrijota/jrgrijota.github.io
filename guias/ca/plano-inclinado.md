# Guia docent: simulació del pla inclinat

## Fitxa ràpida

La simulació del pla inclinat posa la trigonometria al centre: una rampa de laboratori d’1 m amb un bloc, i el pes partit en les seves dues components, Px = P · sin α al llarg de la rampa i Py = P · cos α contra ella. En arrossegar l’extrem alt de la rampa, les forces (a escala) i la gràfica de les components en funció de l’angle canvien en directe, i dos triangles semblants, el de la rampa i el del pes, expliquen per què hi va un sinus i no un cosinus. Té tres modes: **Descompondre el pes**, **Quan llisca?** (l’angle límit, tan α = μe, també amb una superfície misteriosa) i **Pujar i baixar** (llançar el bloc o estirar-lo amb un dinamòmetre, amb la gràfica velocitat-temps). El seu ús principal és 1r de Batxillerat, amb aplicació a 4t d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/plano-inclinado](https://simulaciencia.es/ca/simulacions/plano-inclinado/) |
| Cursos | 1r de Batxillerat (ús principal) i 4t d’ESO |
| Matèria | Física i Química |
| Durada orientativa | 15–20 minuts per mode amb la simulació projectada; la fitxa d’activitats dona per a una sessió |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Pes, normal i fregament; sinus, cosinus i tangent; segona llei de Newton |
| Accessibilitat | Quatre temes visuals a l’engranatge (SimulaCiencia, Fosc, Clar i Alt contrast) i pantalla completa. Pausa, avanç pas a pas i ritme per veure-ho a càmera lenta. Tecles: ← → l’angle i ↑ ↓ la massa |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

Una rampa d’1 m amb un bloc. L’**extrem alt** (cercle cian) s’arrossega per inclinar-la; s’enganxa a 30°, 45° i 60°, i l’angle també es pot escriure. Les forces es dibuixen a escala (l’escala és al costat del títol): pes P (salmó), normal N (lila) i fregament Fr (taronja). Les **components del pes** són discontínues: no són forces noves, sinó el mateix pes partit en dos. P, N i les components surten del centre del bloc, perquè es vegi que N i Py són iguals i oposades; el fregament, a la cara de contacte.

- **Superfície**: sense fregament (llisa), fusta (μe = 0,40, μd = 0,30), goma (μe = 0,80, μd = 0,60) o misteriosa (canvia cada vegada que s’obre la pàgina).
- **Massa del bloc** de 0,5 a 10 kg.
- **Eixos**: cap, inclinats o horitzontals.
- **Dos triangles semblants**: el de la rampa (altura h, base b, llargada L) i el del pes (Px, Py, P), amb els costats corresponents del mateix color. **«Veure per què és α»** gira l’angle de la rampa 90° per veure que l’angle entre P i Py també és α.

### Els tres modes

| Mode | Què es fa |
| --- | --- |
| Descompondre el pes | Inclinar i veure Px, Py, N i el fregament, amb la gràfica de les components en funció de l’angle. Casos límit: a 0°, Px = 0 i N = P; a 90°, Px = P, N = 0 i el bloc cau lliure |
| Quan llisca? | Inclinar a poc a poc. Mentre el bloc està quiet, el fregament estàtic val el que calgui, fins a μe · N (el tauler dona el valor real i el màxim entre parèntesis). En passar de l’angle límit, tan α = μe, el bloc tremola i baixa en prémer «▶ Deixar anar el bloc»; el fregament cau a μd · N i surt «de cop». La massa no compta |
| Pujar i baixar | Llançar el bloc rampa amunt amb una velocitat inicial (0 a 6 m/s) o estirar-lo amb un dinamòmetre paral·lel a la rampa (0 a 60 N). Gràfica v-t amb l’acceleració de pujada i la de baixada; l’eix x és positiu rampa amunt |

### Reptes

1. Comprova els dos casos límit: a quin angle Px val 0 i a quin val tot el pes.
2. Troba l’angle al qual la normal val la meitat del pes.
3. Mira per què l’angle del triangle del pes també és α.
4. Mesura l’angle límit de la fusta inclinant la rampa a poc a poc.
5. Mesura el μe de la superfície misteriosa.
6. Llança el bloc de goma rampa amunt a 30°: torna a baixar?
7. Puja el bloc de fusta a velocitat constant amb el dinamòmetre.
8. Llança el bloc perquè s’aturi just al final de la rampa, a menys de 3 cm.

### Repartir la simulació ja preparada

| Paràmetre | Efecte |
| --- | --- |
| `modo=` | `descomponer`, `desliza` o `subir` |
| `a=` | Angle en graus |
| `sup=` | `lisa`, `madera`, `goma` o `misteriosa` |
| `m=` | Massa en kg (0,5 a 10) |
| `v=`, `f=` | Velocitat inicial en m/s i força del dinamòmetre en N |
| `ejes=` | `ninguno`, `inclinados` o `horizontales` |
| `descomponer=1` | Dibuixa les components del pes |
| `ritmo=0.5`, `pausa=1`, `retos=1` | Càmera lenta, començar en pausa, obrir els reptes |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: forces i la seva descomposició

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** Bloc D: «Caràcter vectorial de les forces: ús de l’àlgebra vectorial bàsica per a la realització gràfica i numèrica d’operacions amb forces […]» i «Principals forces de l’entorn quotidià: reconeixement del pes, la normal, el fregament, la tensió o l’empenyiment».

Només **Descompondre el pes** i els casos límit, sense fregament i després amb fusta. Per què un camió puja a poc a poc una pujada i per què és més fàcil empènyer una càrrega per una rampa que aixecar-la. Uns 25 minuts.

### 1r de Batxillerat: dinàmica al pla inclinat

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers bàsics.** Bloc E, «Estàtica i dinàmica»: lleis de Newton, forces de fregament i la seva aplicació a plans inclinats.

**Proposta (50 min).**

1. **Pregunta inicial (5 min).** «A la component al llarg de la rampa, hi va sinus o cosinus?».
2. **Descompondre el pes (15 min).** Els dos triangles semblants i «Veure per què és α». Casos límit.
3. **Quan llisca? (15 min).** Angle límit de la fusta (21,8°); un bloc de 5 kg i un altre d’1 kg llisquen alhora; μe de la superfície misteriosa per parelles.
4. **Pujar i baixar (15 min).** Acceleració de pujada i de baixada amb fregament; torna a baixar? Força per pujar a velocitat constant.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «En inclinar la rampa, el pes disminueix» | El pes no canvia; canvia com es reparteix | La fletxa P no canvia en inclinar |
| «Les components són forces que se sumen al pes» | Són el mateix pes partit en dos | Les fletxes discontínues i l’ajuda |
| «Px sempre va amb cosinus» | Depèn de quin angle es mesuri; amb α el de la rampa, Px = P · sin α | Casos límit i «Veure per què és α» |
| «La normal sempre val m · g» | A la rampa, N = P · cos α | A 60°, N és la meitat del pes |
| «La normal és la reacció del pes» | Totes dues actuen sobre el bloc; la reacció del pes és la força amb què el bloc atreu la Terra | L’ajuda |
| «El fregament estàtic sempre val μe · N» | Val el que calgui, fins a aquest màxim | El tauler amb el valor real i el màxim entre parèntesis |
| «Un bloc més pesant llisca abans» | Llisca al mateix angle: tan α = μe, la massa se’n va | Canviar la massa a «Quan llisca?» |
| «Si llanço el bloc cap amunt, sempre torna a baixar» | Només si tan α > μe | Repte 6 amb la goma a 30° |

## Simplificacions que convé conèixer

1. **Bloc que no gira.** Per al seu moviment és igual on es dibuixin les forces.
2. **Coeficients orientatius.** Depenen de l’acabat de les superfícies. g = 9,8 m/s².
3. **Fregament de Coulomb.** El dinàmic és constant i no depèn de la velocitat. En passar l’angle límit, el bloc només baixa en prémer «Deixar anar el bloc», per poder llegir els valors.
4. **Rampa d’1 m.** Els llançaments es limiten a la llargada de la rampa.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/plano-inclinado/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 4t d’ESO | Activitats 1 i 2 i Aplica el que has après (1) | Mitja sessió |
| 1r de Batxillerat | Activitats 1 a 5, reptes i Aplica el que has après | Una sessió de 50 minuts |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: el pes no canvia (activitat 1). b) Falsa: N = P · cos α (activitat 2). c) Falsa: llisquen alhora (activitat 3). d) Falsa: val el que calgui, fins a μe · N (activitat 3). e) Falsa: només si tan α > μe (activitat 4) |
| Activitat 1 | Amb 2 kg, P = 19,6 N sempre. A 0°: Px = 0, Py = 19,6 N. A 30°: Px = 9,8 N, Py = 17,0 N. A 60°: Px = 17,0 N, Py = 9,8 N. A 90°: Px = 19,6 N, Py = 0. Px creix com el sinus i Py baixa com el cosinus. sin α = h / L = Px / P |
| Activitat 2 | A 60° la normal val la meitat del pes: N = P · cos 60° = 0,5 · P. N i Py són iguals i oposades, per això el bloc no s’enfonsa ni se separa de la rampa |
| Activitat 3 | Fusta: arrenca a 21,8°, tan 21,8° = 0,40 = μe. Amb 1 kg i amb 5 kg, al mateix angle: Px i el fregament màxim creixen igual amb la massa. Abans de lliscar el fregament val Px, no μe · N. La superfície misteriosa: μe = tan de l’angle mesurat |
| Activitat 4 | Goma a 30°: puja, s’atura i s’hi queda, perquè tan 30° = 0,58 < 0,80 (amb 2 kg, Px = 9,8 N davant d’un fregament màxim de 13,6 N). Fusta a 30° amb 2,5 m/s: puja amb a = −9,8 · (0,5 + 0,30 · 0,866) = −7,4 m/s², recorre 0,42 m i torna a baixar amb a = 9,8 · (0,5 − 0,30 · 0,866) = 2,4 m/s², perquè tan 30° > 0,40 |
| Activitat 5 | Fusta, 30°, 2 kg: F = P · sin α + μd · P · cos α = 9,8 + 5,1 = 14,9 N. Amb aquesta força la resultant és zero i el bloc puja a velocitat constant |
| Aplica el que has après | 1) P = 98 N; Px = 98 · sin 20° = 33,5 N; N = 98 · cos 20° = 92,1 N. 2) μe = tan 35° = 0,70. 3) a = 9,8 · (sin 40° − 0,2 · cos 40°) = 9,8 · (0,643 − 0,153) = 4,8 m/s². 4) Sense fregament, a = −g · sin 30° = −4,9 m/s²; d = 3² / (2 · 4,9) = 0,92 m |
