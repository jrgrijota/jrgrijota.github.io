# Guia docent: simulació de magnetisme

## Fitxa ràpida

La simulació de magnetisme passa en una taula de física vista des de dalt, amb una idea comuna: el camp magnètic no es veu, però el delaten les limalles de ferro, les brúixoles i les càrregues que es mouen. Té quatre modes. **Imants**: un imant sobre una cartolina amb limalles i brúixoles, que s’arrossega, es gira i es parteix; dos imants que s’atrauen o es repel·leixen, un imant amagat, la ferradura i la Terra. **El corrent imanta**: l’experiment d’Ørsted, amb un fil amb corrent envoltat de brúixoles que competeixen amb el camp de la Terra; dos fils, una espira i una bobina. **Càrregues en moviment**: el tub de feix filiforme, l’espectròmetre de masses i el selector de velocitats. **Inducció**: un imant que entra i surt d’una bobina amb galvanòmetre, dues bobines sobre un nucli de ferro i un generador amb bombeta. El seu ús principal és 3r d’ESO (Imants i El corrent imanta, sense fórmules) i Física de 2n de Batxillerat (tot).

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/magnetismo](https://simulaciencia.es/ca/simulacions/magnetismo/) |
| Cursos | 3r d’ESO i Física de 2n de Batxillerat |
| Matèria | Física i Química, Física |
| Durada orientativa | 15–20 minuts per mode amb la simulació projectada; la fitxa d’activitats dona per a una o dues sessions |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Per a 3r d’ESO, cap. Per a 2n de Batxillerat, producte vectorial, moviment circular i corrent elèctric |
| Accessibilitat | Quatre temes visuals a l’engranatge (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa i «Sense fórmules (per a 3r d’ESO)». N en vermell i S en blau, sempre amb la seva lletra |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

Colors: N en vermell i S en blau (no són càrregues + i −), línies de camp en morat, corrent en ambre i forces en groc. Les **limalles** molt juntes indiquen camp fort; marquen la direcció, però no el sentit: això ho diu la punta vermella de les **brúixoles** (el seu pol N).

### Imants

- Situacions: **Un**, **Dos que s’atrauen**, **Dos que es repel·leixen** i **Amagat** (un imant sota la cartolina que cal trobar).
- Formes: barra, ferradura, imant de nevera i la Terra (amb el seu model: el camp el creen corrents al ferro líquid del nucli; al costat del nord geogràfic hi ha un pol S magnètic).
- **✂ Parteix l’imant**: cada tros surt amb el seu N i el seu S.
- Limalles, brúixoles i línies de camp (tancades: surten del N, entren pel S i continuen per dins de S a N).
- Una safata d’objectes per veure què atreu un imant i una lupa amb el model de **dominis**.

### El corrent imanta

L’experiment d’Ørsted. ⊙ és corrent que puja cap a tu i ⊗, que baixa cap a la taula (sentit convencional). Conductor: un fil, dos fils (amb les seves forces), una espira o una bobina de 12 espires. **Intensitat de corrent** de 0 a 20 A (obert, pila 1 A, font 6 A, alta 20 A). El camp de la Terra (26 µT) competeix amb el del fil i es pot apagar. Les limalles només s’ordenen amb corrent alt i **«✊ Dona copets»**. Un requadre «vist de costat» mostra la regla de la mà dreta. Gràfica B-distància.

### Càrregues en moviment

- **Tub de feix:** electrons accelerats (200 V) en un camp d’1 mT descriuen una circumferència de 4,8 cm de radi. Un electró quiet no nota força.
- **Espectròmetre de masses:** neó natural (²⁰Ne⁺ i ²²Ne⁺) i un ió negatiu (¹⁹F⁻) que es corba al revés.
- **Selector de velocitats:** només passen sense desviar-se els ions amb v = E / B, amb histograma.

La força magnètica (groga) és sempre perpendicular a la velocitat (verda): corba la trajectòria però no canvia la rapidesa.

### Inducció

- **Imant i bobina:** un imant entra i surt d’una bobina de 200 espires amb galvanòmetre de zero central (mA). Velocitat de l’imant de 0 a 0,80 m/s. «Pols de la bobina» ensenya la llei de Lenz. «Mou la bobina» per veure que només importa el moviment relatiu.
- **Dues bobines** sobre un nucli de ferro, amb pila (només hi ha corrent en tancar i obrir l’interruptor) o alterna lenta; espires de la segona bobina de 50 a 400.
- **Generador** amb bombeta: a 1,0 voltes per segon fa poca llum; a 2,5, bé; a 3,2, es fon. «Com més llum fa, més costa girar». Gràfiques de la fem i del flux.

### Reptes

1. Hi ha un imant amagat sota la cartolina. Porta la brúixola gran just a sobre del seu N.
2. Amb dos imants que es repel·leixen, troba el punt on la brúixola no sap cap a on apuntar.
3. Col·loca la brúixola gran on el fil i la Terra empaten: l’agulla marca 45°.
4. Fes que el feix d’electrons faci voltes de 3,0 cm de radi.
5. Ajusta B perquè el neó-22 caigui a la ranura del detector.
6. Treu l’imant de la bobina amb «Pols de la bobina» activat. Quin pol posa la bobina?
7. Gira el generador el just perquè la bombeta faci bona llum durant 3 segons, sense fondre’s.

### Repartir la simulació ja preparada

| Paràmetre | Efecte |
| --- | --- |
| `modo=` | `imanes`, `corriente`, `cargas` o `induccion` |
| `formulas=0` | Sense fórmules, per a 3r d’ESO |
| Imants | `situacion=uno\|atraen\|repelen\|escondido`, `forma=barra\|herradura\|nevera\|tierra`, `giro`, `partido`, `limaduras`, `brujulas`, `lineas` |
| Corrent | `conductor=hilo\|dos\|espira\|bobina`, `corriente=0…20`, `invertida`, `tierra=0`, `limaduras`, `lineas` |
| Càrregues | `experimento=tubo\|espectro\|selector`, `B`, `U`, `ion=natural\|ne20\|ne22\|f19`, `invertido`, `canon=0`, `flechas=0` |
| Inducció | `experimento=iman\|dos\|gen`, `v`, `mueve=bobina`, `espiras`, `alimentacion=alterna`, `vueltas`, `bombilla=0`, `lineas`, `polos` |
| `retos=1` | Obre el tauler de reptes |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de la Comunitat de Madrid, en traducció pròpia.

### 3r d’ESO: imants i electroimants

*14–15 anys · 9th grade als EUA · Year 10 al Regne Unit*

**Sabers bàsics.** Bloc D, «La interacció»: «Fenòmens gravitatoris, elèctrics i magnètics: experiments senzills que evidencien la relació amb les forces de la naturalesa».

**Proposta (50 min), amb `formulas=0`.**

1. **Pregunta inicial (5 min).** «Si parteixo un imant per la meitat, tindré un tros N i un altre S?».
2. **Imants (20 min).** Limalles i brúixoles; dos imants; partir l’imant; quins objectes atreu; la Terra com a imant.
3. **L’imant amagat (5 min).** Repte 1, per parelles.
4. **El corrent imanta (15 min).** Ørsted: en tancar el circuit, la brúixola es mou. Invertir el corrent. La bobina com a electroimant.
5. **Inducció, qualitativa (5 min).** Ficar i treure l’imant de la bobina: així funciona una dinamo.

### Física de 2n de Batxillerat: camp electromagnètic

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc B, «Camp electromagnètic»: «Moviments de càrregues en camps elèctrics i/o magnètics uniformes», «Camps magnètics generats per fils amb corrent elèctric en diferents configuracions geomètriques: rectilinis, espires, solenoides […]. Força de Lorentz. […] Interacció entre conductors rectilinis i paral·lels», «Línies de camp […] imants i fils amb corrent», «Flux de camp magnètic. Generació de la força electromotriu induïda: funcionament de motors, generadors i transformadors […]. Llei de Faraday-Henry. Llei de Lenz. Generació de corrent altern».

**Proposta (dues o tres sessions).** Camp d’un fil (B = μ₀ · I / (2π · r)) i la distància a la qual empata amb la Terra; força entre dos fils. Força de Lorentz amb el tub de feix (r = m · v / (q · B)), l’espectròmetre i el selector. Faraday i Lenz amb la bobina, el transformador amb les dues bobines i el generador.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Si parteixo un imant, separo el N del S» | Cada tros té el seu N i el seu S; no hi ha pols solts | ✂ Parteix l’imant i la lupa amb dominis |
| «El pol nord geogràfic és un N magnètic» | És un pol S magnètic: atreu la punta vermella | La Terra i el seu model |
| «Un imant atreu qualsevol metall» | Només el ferro, el níquel, el cobalt i els seus aliatges | La safata d’objectes |
| «Un imant atreu els paperets, com un globus fregat» | Això és atracció elèctrica | «Pensa i comprova» |
| «Les línies de camp comencen al N i acaben al S» | Són tancades: per dins van de S a N | Línies de camp amb traç discontinu a dins |
| «N i S són càrregues + i −» | Són pols magnètics; no hi ha càrregues magnètiques | Colors amb la seva lletra i l’ajuda |
| «Una càrrega quieta en un camp magnètic nota força» | Només si es mou | L’electró quiet del tub de feix |
| «La força magnètica accelera les càrregues» | És perpendicular a la velocitat: canvia la direcció, no la rapidesa | Tub de feix amb fletxes v i F |
| «Un imant quiet dins d’una bobina dona corrent» | Només hi ha corrent si el flux canvia | Imant aturat: el galvanòmetre marca zero |
| «Amb pila, el transformador funciona» | Només en tancar i obrir l’interruptor | Dues bobines amb pila davant d’alterna |

## Simplificacions que convé conèixer

1. **Vista zenital.** Tot es veu des de dalt; el cable del laboratori que puja un metre es dibuixa més curt.
2. **Limalles amb llindar.** Només s’ordenen amb camps grans (més d’uns 260 µT, o 55 µT amb copets), com a la realitat; amb 6 A amb prou feines es veuen cercles.
3. **Camp de la Terra** de 26 µT horitzontals.
4. **L’espira** es calcula de manera exacta; la bobina, com a suma d’espires.
5. **Generador i bombeta** amb valors orientatius (bombeta de 3,5 V que es fon per sobre de 4,4 V eficaços).
6. **Sentit del galvanòmetre.** Depèn de com es connectin els cables; l’important és que en treure l’imant va al revés que en ficar-lo.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/magnetismo/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 3r d’ESO | Activitats 1 a 3 i Aplica el que has après (1 i 2) | Una sessió de 50 minuts |
| 2n de Batxillerat | Activitats 3 a 5, Aplica el que has après (3 i 4) i Per ampliar | Una o dues sessions |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: cada tros té N i S (activitat 1). b) Falsa: és un S magnètic (activitat 1). c) Falsa: només ferro, níquel, cobalt i els seus aliatges (activitat 1). d) Vertadera (activitat 2). e) Falsa: només si l’imant es mou (activitat 5) |
| Activitat 1 | Limalles més juntes a prop dels pols. En partir l’imant, cada tros té el seu N i el seu S. Atreu: clau, clip, cargol d’acer, níquel; no: alumini, coure, plàstic, paper. El nord geogràfic és un S magnètic: atreu la punta vermella (N) de la brúixola |
| Activitat 2 | Amb el circuit obert les brúixoles apunten al nord; en tancar-lo, les properes al fil giren i es col·loquen en cercles al voltant del fil. En invertir el corrent giren mitja volta. Les llunyanes continuen gairebé al nord, perquè guanya la Terra. Un corrent crea un camp magnètic |
| Activitat 3 | Amb 6 A, B = 2 · 10⁻⁷ · 6 / r; empata amb 26 µT a r = 4,6 cm; allà l’agulla marca 45°. A 2 cm, 60 µT; a 10 cm, 12 µT. B ∝ 1 / r |
| Activitat 4 | 200 V i 1 mT: r = 4,8 cm. En pujar B, el radi disminueix; en pujar U, augmenta. Per a r = 3,0 cm amb 200 V, B ≈ 1,6 mT. La força és perpendicular a la velocitat: la rapidesa no canvia. L’electró quiet no nota força |
| Activitat 5 | En ficar l’imant l’agulla va cap a un costat; en treure’l, cap a l’altre; aturat, zero. Més de pressa, més corrent. La bobina posa un pol que s’oposa al moviment: N en acostar el N (repel·leix) i S en allunyar-lo (atreu). Llei de Lenz |
| Aplica el que has après | 1) Dos N encarats: es repel·leixen; N i S: s’atrauen. 2) Amb el circuit obert no hi ha corrent i no hi ha camp del fil. 3) B = 2 · 10⁻⁷ · 10 / 0,05 = 4,0 · 10⁻⁵ T = 40 µT. 4) v = E / B = 2,0 · 10⁴ / 0,10 = 2,0 · 10⁵ m/s |
| Per ampliar | 1) v = √(2 · e · U / m) = √(2 · 1,6 · 10⁻¹⁹ · 200 / 9,11 · 10⁻³¹) = 8,4 · 10⁶ m/s; r = m · v / (e · B) = 4,8 cm. 2) r ∝ m: el ²²Ne⁺ descriu un radi 22 / 20 = 1,1 vegades més gran. 3) Amb 400 espires a la segona bobina, la tensió de sortida és el doble: V₂ / V₁ = N₂ / N₁ |
