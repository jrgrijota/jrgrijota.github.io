# Guia docent: simulació de pressió en fluids

## Fitxa ràpida

La simulació de pressió en fluids ensenya, en tall lateral i amb una sola idea comuna, que en un fluid en repòs la pressió només depèn de la profunditat i empeny igual en totes les direccions. Té tres modes. **Sota l’aigua**: una sonda recorre una piscina de busseig dibuixada a escala, amb una part ampla, un pou de 40 m i una gruta lateral, i mesura la pressió en atm i kPa. **La premsa hidràulica**: un elevador de taller en tall, amb peses a l’èmbol petit, un cotxe al gran i un manòmetre; el que es guanya en força es perd en recorregut. **L’aire pesa**: l’experiment de Torricelli, amb el tub de mercuri al nivell del mar, a Madrid, al Teide i a l’Everest. El seu ús principal és 4t d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/presion-fluidos](https://simulaciencia.es/ca/simulacions/presion-fluidos/) |
| Cursos | 4t d’ESO (ús principal); 1r de Batxillerat com a repàs |
| Matèria | Física i Química |
| Durada orientativa | 15 minuts per mode amb la simulació projectada; la fitxa d’activitats dona per a una sessió |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Força, pes (P = m · g), superfície, densitat i canvi d’unitats |
| Accessibilitat | Quatre temes visuals a l’engranatge (SimulaCiencia, Fosc, Clar i Alt contrast) i pantalla completa. Lliscadors amb teclat. Els valors mesurats s’anuncien amb lector de pantalla |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

Fletxes **roses**: la pressió, totes de la mateixa mida al voltant d’un punt, perquè el fluid empeny igual en totes les direccions. Fletxes **grogues**: forces, amb el seu valor.

### Sota l’aigua

Una piscina de busseig a escala (part ampla de 6 m, lleixa a 14 m, pou de 40 m i gruta lateral a 20 m; la persona mesura 1,8 m). La sonda s’arrossega o es mou amb el lliscador «Profunditat de la sonda» (dreceres: superfície, piscina 3 m, gruta 20 m, fons 39 m).

- **Pressió total · Només la del líquid**: la total suma 1 atm de l’aire de sobre; els manòmetres de busseig solen marcar només la de l’aigua.
- **📌 Deixar marca** per comparar dos punts a la mateixa profunditat; **⟳ Girar la sonda** per veure que marca el mateix en qualsevol orientació.
- **Columna equivalent**: la pressió equival al pes d’una columna de líquid d’aquesta altura, encara que just a sobre hi hagi roca, com a la gruta.
- **Líquid**: aigua (1000 kg/m³), aigua de mar (1025), oli (920), glicerina (1260) i un líquid misteri.
- Gràfica pressió-profunditat: una recta.

### La premsa hidràulica

Un esquema sense escala d’un elevador. L’èmbol petit fa 8 cm de diàmetre; el gran, de 16 a 80 cm. A sobre del gran, una moto (300 kg), un cotxe (1200 kg) o una furgoneta (2400 kg). Les peses (0 a 96 kg) es posen al petit. El manòmetre marca la pressió que afegeixen les peses. **Bombar** fa baixar el petit i pujar el gran, per embolades amb comptador; un requadre diu «el que guanyes en força ho perds en recorregut».

### L’aire pesa

El tub de Torricelli, de 90 cm, comença ple de mercuri. En girar-lo sobre la cubeta, la columna baixa fins a 760 mm. Es pot canviar l’**altitud** (mar 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm mesurats el 1981), **inclinar** el tub, fer servir un **tub ample** o **treure l’aire** amb una campana de buit. Amb aigua o oli el pla s’allunya: el tub hauria de fer uns 12 m.

### Reptes

1. En aigua, troba la profunditat a la qual la pressió total és el triple que a la superfície.
2. Deixa una marca al pou i porta la sonda a la gruta, a la mateixa profunditat. Marquen el mateix?
3. Amb el líquid misteri, troba a quina profunditat hi ha 2 atm. És més o menys dens que l’aigua?
4. Sostén la furgoneta amb només 24 kg de peses.
5. Puja el cotxe 10 cm bombant. Quantes embolades calen?
6. Gira el tub i puja’l a l’Everest. Quant fa la columna de mercuri?
7. Inclina el tub fins que no quedi buit a dalt.

### Repartir la simulació ja preparada

| Paràmetre | Efecte |
| --- | --- |
| `modo=agua`, `prensa` o `aire` | Obre un dels tres modes |
| `liquido=` | `agua`, `mar`, `aceite`, `glicerina` o `misterio` |
| `h=` (0 a 39), `x=` | Profunditat i posició horitzontal de la sonda, en m |
| `presion=liquido` | Només la pressió del líquid |
| `flechas=0`, `columna=1` | Treu les fletxes o mostra la columna equivalent |
| `carga=` | `moto`, `coche` o `furgoneta` |
| `pesas=` (0 a 120), `d=` (16 a 80) | Peses en kg i diàmetre de l’èmbol gran en cm |
| `tubo=` | `mercurio`, `agua` o `aceite` |
| `vuelta=1`, `altitud=`, `inclinar=`, `ancho=1`, `vacio=1` | Tub ja girat, altitud en m, inclinació en graus, tub ample, sense aire |
| `retos=1` | Obre el tauler de reptes |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: pressió hidrostàtica, Pascal i Torricelli

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** Bloc D, «La interacció»: «Forces i pressió en els fluids: efectes de les forces i la pressió sobre els líquids i els gasos, estudiant els principis fonamentals que les descriuen. Concepte de pressió. Pressió hidrostàtica. Pressió atmosfèrica. Principi d’Arquimedes i principi de Pascal. Física de l’atmosfera».

**Objectius.** Calcular la pressió hidrostàtica amb p = d · g · h. Explicar que només depèn de la profunditat i de la densitat, no de la forma del recipient ni de la quantitat de líquid. Aplicar el principi de Pascal a la premsa. Explicar l’experiment de Torricelli i la disminució de la pressió amb l’altitud.

**Proposta (dues sessions de 50 min o una de llarga).**

1. **Pregunta inicial (5 min).** «Hi ha més pressió al fons d’una piscina ampla o al d’un pou estret de la mateixa profunditat?».
2. **Sota l’aigua (20 min).** Profunditat, marca i gruta; girar la sonda; columna equivalent; el líquid misteri.
3. **La premsa (15 min).** Per què 12 kg sostenen un cotxe amb l’èmbol de 80 cm; les embolades i el treball.
4. **L’aire pesa (15 min).** Girar el tub, pujar a l’Everest, inclinar i treure l’aire.

### 1r de Batxillerat

Com a repàs ràpid en començar l’estàtica de fluids, o per enllaçar el treball de la premsa amb la conservació de l’energia.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «La pressió només empeny cap avall» | Empeny en totes les direccions | Girar la sonda: marca el mateix |
| «Com més aigua hi hagi, més pressió» | Només compta la profunditat | Marca al pou i a la part ampla a la mateixa profunditat |
| «A la gruta, amb roca a sobre, la pressió és menor» | És la mateixa que a aquesta profunditat en qualsevol altre punt | Repte 2 |
| «La premsa multiplica l’energia» | Multiplica la força a canvi de recorregut: el treball és el mateix | Les embolades per pujar el cotxe |
| «El buit xucla» | El buit no estira res: l’aire de fora empeny | «Treure l’aire»: la columna baixa |
| «Si inclino el tub, la columna és més curta» | L’altura vertical continua sent 760 mm | Inclinar el tub |
| «L’aire no pesa» | Una columna d’aire de tota l’atmosfera pesa el mateix que 760 mm de mercuri | Torricelli al nivell del mar |

## Simplificacions que convé conèixer

1. **g = 9,8 m/s²** i densitats a 20 °C. 1 atm = 101 325 Pa = 760 mmHg.
2. **Líquids incompressibles.** La densitat no canvia amb la profunditat.
3. **Premsa sense escala i sense fregament.** No es dibuixen les vàlvules ni el dipòsit que omplen l’èmbol petit.
4. **Atmosfera mitjana.** La pressió amb l’altitud segueix l’atmosfera estàndard internacional, excepte a l’Everest, on es fa servir el valor mesurat (253 mmHg, més que a l’atmosfera mitjana).
5. **Columna d’aigua ideal.** Amb aigua, la simulació dona 10,3 m; a la realitat surt una mica menys, perquè a dalt no queda buit del tot, sinó vapor d’aigua.
6. **Models de partícules** molt ampliats i simplificats.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/presion-fluidos/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 4t d’ESO | Activitats 1 a 6, reptes i Aplica el que has après | Una o dues sessions de 50 minuts |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: empeny en totes les direccions (activitat 1). b) Falsa: només compta la profunditat (activitat 2). c) Falsa: el treball és el mateix (activitat 4). d) Falsa: l’aire de fora empeny (activitat 6). e) Vertadera (activitat 5) |
| Activitat 1 | A 10 m en aigua: només el líquid, 98 kPa (0,97 atm); total, 199 kPa (1,97 atm). En girar la sonda marca el mateix: la pressió empeny igual en totes les direccions. A 20 m, 196 kPa del líquid: el doble que a 10 m |
| Activitat 2 | A 20 m, el pou i la gruta marquen el mateix. La pressió només depèn de la profunditat, no de quanta aigua hi hagi al voltant ni del que hi hagi just a sobre. Total de 3 atm a 20,7 m (repte 1) |
| Activitat 3 | El líquid misteri suma 1 atm cada 6,5 m, en lloc de 10,3 m: és 10,3 / 6,5 = 1,6 vegades més dens, uns 1600 kg/m³. 2 atm a uns 6,5 m |
| Activitat 4 | Èmbol petit Ø 8 cm; amb el gran de 80 cm la superfície és 100 vegades més gran. El cotxe (1200 kg) se sosté amb 12 kg i el manòmetre marca uns 23 kPa; amb l’èmbol de 40 cm (25 vegades) calen 48 kg i uns 94 kPa. La furgoneta (2400 kg), amb 24 kg i l’èmbol de 80 cm. Amb l’èmbol de 40 cm (25 vegades), cada embolada puja el cotxe 1 cm: 10 embolades per a 10 cm i 100 per a 1 m; la força es multiplica per 25 i el recorregut es divideix entre 25 |
| Activitat 5 | Mar 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm. En pujar hi ha menys aire a sobre i pesa menys. Amb aigua, uns 10,3 m: l’aigua és 13,6 vegades menys densa que el mercuri |
| Activitat 6 | En inclinar-lo, el mercuri avança pel tub, però l’altura vertical continua sent 760 mm; amb el tub ample, també. En treure l’aire del voltant, la columna baixa fins a igualar-se amb la cubeta: era l’aire de fora el que la sostenia |
| Aplica el que has après | 1) p = 1025 · 9,8 · 30 = 301 000 Pa = 301 kPa; total 402 kPa, unes 4 atm. 2) 1 atm = 101 325 Pa; h = 101 325 / (1000 · 9,8) = 10,3 m. 3) F₂ = F₁ · S₂ / S₁ = 200 · 50 = 10 000 N. 4) p = 13 600 · 9,8 · 0,760 = 101 300 Pa |
