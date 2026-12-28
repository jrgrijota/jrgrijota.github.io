# Guia docent: simulació de camps (gravetat i electricitat)

## Fitxa ràpida

La simulació de camps ensenya el camp gravitatori i l’elèctric amb el mateix llenguatge, perquè són la mateixa idea amb dues fonts diferents: el camp va en verd menta, la força en groc, les equipotencials en taronja, la càrrega + en vermell i la − en blau, sempre amb el seu signe. Tot es veu de cara, sobre un pla. Té tres modes. **El mapa del camp**: càrregues o masses que s’arrosseguen des d’una safata, línies de camp calculades de debò, reixeta de vectors, equipotencials i un punt de mesura que dibuixa l’aportació de cada font i la seva suma. **Potencial i energia**: un mapa de color del potencial, la Terra i la Lluna a la seva distància real, el punt on g = 0 i el treball d’anar d’A a B per dos camins. **Llançar al camp**: un tub de raigs catòdics amb plaques, on es llancen electrons, protons o partícules α. Està pensada per a Física de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/campos](https://simulaciencia.es/ca/simulacions/campos/) |
| Cursos | Física de 2n de Batxillerat |
| Matèria | Física |
| Durada orientativa | 15–20 minuts per mode amb la simulació projectada; la fitxa d’activitats dona per a dues sessions |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Llei de la gravitació universal, llei de Coulomb, suma de vectors, energia potencial i cinemàtica del tir horitzontal |
| Accessibilitat | Quatre temes visuals a l’engranatge (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa, càmera lenta i pas a pas. Les càrregues porten sempre el seu signe, no només el seu color |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

A dalt es tria el camp, **Elèctric** o **Gravitatori**, i els tres modes serveixen per als dos.

### El mapa del camp

- **Càrregues o masses** que s’arrosseguen i es treuen de la safata (fins a quatre). Configuracions de partida: en elèctric, **Una càrrega** (+4 nC), **Oposades** (+4 / −2), **Iguals** (+2 / +2) i **Tres càrregues**; en gravitatori, la Terra sola, la Terra i la Lluna, dues masses iguals i tres masses. No hi ha masses negatives a la safata, perquè no se’n coneix cap.
- **Línies de camp** calculades de debò. El seu nombre és un conveni proporcional a la càrrega: 4 per cada nC (16 surten de +4 nC) i 20 per cada massa terrestre.
- **Reixeta de vectors**, encesa en obrir, perquè no sembli que només hi ha camp sobre les línies. **Equipotencials** opcionals.
- **Punt de mesura** amb mànec: no és una càrrega i no canvia el camp. Dibuixa el camp de cada font i la seva suma, també al paper de la dreta com a suma de vectors. Si una fletxa és massa llarga, es talla amb dues ratlletes i el seu valor continua sent el correcte.
- **Deixar anar la càrrega de prova**: una càrrega deixada anar en repòs no segueix la seva línia de camp quan la línia es corba.
- En gravitatori obre amb la Terra sola i el punt de mesura a l’Estació Espacial Internacional (EEI): 8,7 N/kg, el 89 % que a terra.
- Unitats: en elèctric, càrregues en nC i distàncies en cm, amb els càlculs en SI; en gravitatori, masses en masses terrestres i la quadrícula de 5000 km.

### Potencial i energia

- **Mapa de potencial**: més fosc com més baix, amb la mateixa escala de color als dos camps. V = 0 és molt lluny de tot, de manera que el potencial gravitatori és sempre negatiu: un pou.
- **Equipotencials** retolades (en MJ/kg en gravitatori) i **gràfica** del tall del mapa per la recta puntejada.
- En gravitatori, la **Terra i la Lluna** a la seva distància real (dibuixades 3 vegades més grans). Una nau es porta a la superfície, a l’EEI (6771 km), a l’òrbita geoestacionària (42 164 km) o al **punt neutre** (346 000 km), on g = 0 però V = −1,28 MJ/kg. També es marca L1 (uns 326 000 km) per no confondre’l amb el punt neutre.
- **Comparar camins**: porta 1 kg (o +1 nC) d’A a B per dos camins diferents. De la superfície al punt neutre, el treball que fas tu és +61,3 MJ pels dos camins i el de la gravetat, −61,3 MJ.

### Llançar al camp

- Tub de raigs catòdics amb **plaques de 10 cm separades 4 cm** (la de dalt és la +) i la pantalla 10 cm més enllà. Trajectòria a escala.
- **Partícula**: electró, protó o partícula α. **Tensió** entre les plaques de 0 a 400 V i **velocitat** d’entrada.
- Amb 200 V, un electró a 2,0 · 10⁷ m/s es desvia 1,1 cm cap amunt dins de les plaques i 3,3 cm a la pantalla. Amb 400 V xoca amb la placa +.
- Vectors E i F, gràfica vᵧ-t i el requadre **«El mateix amb g»**, que compara la paràbola amb un tir horitzontal.

### Reptes

1. En gravitatori, mesura el camp a l’Estació Espacial Internacional, a 400 km d’altura. És zero?
2. Amb dues càrregues, troba un punt on el camp elèctric s’anul·li.
3. Deixa anar una càrrega de prova i comprova que no segueix la seva línia de camp.
4. Porta la nau al punt entre la Terra i la Lluna on g = 0. Quant hi val el potencial?
5. Compara el treball d’anar d’A a B per dos camins diferents.
6. Fes que la partícula xoqui amb una de les plaques.
7. Llança un protó fins a la pantalla. Cap a on es desvia?

### Repartir la simulació ja preparada

| Paràmetre | Efecte |
| --- | --- |
| `modo=` | `mapa`, `potencial` o `lanzar` |
| `campo=` | `e` (elèctric) o `g` (gravitatori) |
| `fuentes=` | En elèctric, `una`, `opuestas`, `iguales` o `tres`; en gravitatori, `tierra`, `luna`, `dos` o `tres` |
| `cargas=4,-2` / `masas=1,0.0123` | Càrregues en nC o masses en masses terrestres |
| `lineas=0`, `rejilla=0`, `equi=1` | Línies de camp, reixeta de vectors i equipotencials |
| `mapa=0`, `r=6771` | En potencial: sense mapa de color; nau a r km del centre de la Terra |
| `particula=` | `electron`, `proton` o `alfa` |
| `v=0…400`, `vel=` | Tensió entre les plaques (V) i velocitat d’entrada |
| `g=0` | Sense el requadre «El mateix amb g» |
| `ritmo=0.25`, `pausa=1` | Càmera lenta i començar en pausa |
| `retos=1` | Obre el tauler de reptes |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de la Comunitat de Madrid, en traducció pròpia.

### Física de 2n de Batxillerat: camp gravitatori i camp elèctric

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc A, «Camp gravitatori»: «Intensitat del camp gravitatori creat per una o diverses masses», «Determinació, a través del càlcul vectorial, del camp gravitatori produït per un sistema de masses», «Línies de camp gravitatori», «Caràcter conservatiu del camp gravitatori. Treball en el camp gravitatori. Velocitat d’escapament», «Potencial gravitatori creat per una o diverses masses. Superfícies equipotencials». Bloc B, «Camp electromagnètic»: «Moviments de càrregues en camps elèctrics i/o magnètics uniformes», «Intensitat del camp elèctric en distribucions de càrregues discretes i contínues. Llei de Coulomb», «Caràcter conservatiu del camp elèctric. Treball en el camp elèctric», «Potencial elèctric creat per una o diverses càrregues. Diferència de potencial i moviment de càrregues. Superfícies equipotencials», «Línies de camp elèctric […] produït per distribucions de càrrega senzilles».

**Objectius.**

- Calcular el camp d’una o diverses càrregues o masses per superposició i comprovar-ho amb el punt de mesura.
- Distingir camp i potencial: un punt amb camp nul no ha de tenir necessàriament potencial nul.
- Relacionar línies de camp i equipotencials (sempre perpendiculars) i saber que el nombre de línies és un conveni proporcional a la càrrega.
- Aplicar el caràcter conservatiu: el treball d’A a B no depèn del camí.
- Descriure el moviment d’una càrrega entre plaques com un tir horitzontal amb una altra acceleració.

**Proposta (dues sessions).**

1. **Pregunta inicial (5 min).** «Si deixo anar una càrrega en repòs, es mou per la línia de camp?».
2. **El mapa del camp, elèctric (20 min).** Una càrrega: el camp baixa amb el quadrat de la distància. Oposades: quantes línies s’escapen. Iguals: el punt mitjà amb E = 0 i V ≠ 0. Deixar anar la càrrega de prova.
3. **El mapa del camp, gravitatori (10 min).** La Terra sola i l’EEI: hi ha gravetat, els astronautes suren perquè són en caiguda lliure.
4. **Potencial i energia (25 min).** El pou de potencial, el punt neutre Terra-Lluna, comparar camins i la velocitat d’escapament.
5. **Llançar al camp (25 min).** L’electró entre plaques, el protó (que s’ha de llançar molt més a poc a poc), el xoc amb la placa i el requadre «El mateix amb g».
6. **Tancament (5 min).** Taula d’analogies entre els dos camps: massa i càrrega, G i k, només atracció davant d’atracció i repulsió.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Una càrrega deixada anar segueix la línia de camp» | La línia dona la direcció de la força; la càrrega, per inèrcia, se n’allunya tan bon punt es corba | Deixar anar la càrrega de prova entre dues càrregues |
| «Només hi ha camp on hi ha línies» | El camp és a tot l’espai; les línies són una manera de dibuixar-lo | Reixeta de vectors encesa en obrir |
| «El nombre de línies és una propietat física» | És un conveni proporcional a la càrrega (llei de Gauss) | 16 línies surten de +4 nC i 8 arriben a −2 nC |
| «Si el camp és zero, el potencial també» | El camp depèn de com canvia el potencial, no del seu valor | Punt mitjà de dues càrregues iguals; punt neutre Terra-Lluna (V = −1,28 MJ/kg) |
| «A l’estació espacial no hi ha gravetat» | Hi ha 8,7 N/kg; els astronautes suren perquè són en caiguda lliure | Punt de mesura a l’EEI |
| «El punt neutre Terra-Lluna és L1» | El punt neutre és a 346 000 km; L1, a uns 326 000 km, perquè allà també compta l’òrbita | Les dues marques a Potencial i energia |
| «El treball depèn del camí» | En un camp conservatiu només depèn dels punts inicial i final | Comparar camins: 61,3 MJ pels dos |
| «El punt de mesura és una càrrega més» | Mesura el camp sense canviar-lo | Es dibuixa amb mànec, diferent d’una càrrega |
| «El potencial gravitatori negatiu és un error» | És negatiu perquè es pren V = 0 molt lluny | Mapa de potencial amb «0 V (referència)» |
| «Un protó es desvia igual que un electró» | Va cap al costat contrari i, amb la mateixa velocitat, molt menys, perquè té 1836 vegades més massa | Llançar un protó |

## Simplificacions que convé conèixer

1. **Pla.** Les càrregues i les masses són puntuals i tot es dibuixa en un pla; les línies i les equipotencials són els talls de les superfícies reals.
2. **Nombre de línies.** Conveni de 4 per nC i 20 per massa terrestre; la Lluna en porta 2 encara que li’n tocaria menys d’una.
3. **Terra i Lluna, 3 vegades més grans.** Les distàncies van a escala, però els astres es dibuixen 3 vegades més grans; a prop de la Terra el pla s’estira perquè hi càpiguen la superfície i l’EEI.
4. **Plaques ideals.** Camp uniforme entre les plaques i nul fora; s’ignora l’efecte de les vores. La partícula entra pel centre.
5. **Sense gravetat al tub.** El pes de l’electró és menyspreable davant de la força elèctrica.
6. **Càrrega deixada anar.** S’atura en sortir del pla visible.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/campos/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 2n de Batxillerat | Activitats 1 a 3 (camp elèctric) i Aplica el que has après (1 i 3) | Una sessió de 50 minuts |
| 2n de Batxillerat | Activitats 4 a 6 (gravitatori i llançar), Aplica el que has après (2, 4 i 5) i Per ampliar | Una sessió de 50 minuts |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: se surt de la línia quan es corba (activitat 3). b) Falsa: hi ha camp a tot l’espai (activitat 1). c) Falsa: 8,7 N/kg (activitat 4). d) Falsa: entre dues càrregues iguals E = 0 i V ≠ 0 (activitat 2). e) Vertadera: a cada punt el camp té una sola direcció |
| Activitat 1 | Amb +4 nC: a 1 cm, 3,6 · 10⁵ N/C; a 2 cm, 9,0 · 10⁴ N/C; a 4 cm, 2,2 · 10⁴ N/C. E · r² és constant: el camp baixa amb el quadrat de la distància. En surten 16 línies. Amb +4 i −2, arriben 8 línies a la −2 i les altres 8 s’escapen: de lluny es veu com una càrrega de +2 nC |
| Activitat 2 | Amb +2 i +2 nC separades 6,8 cm, el camp s’anul·la al punt mitjà: els dos camps són iguals i oposats. El potencial no: V = 2 · 8,99 · 10⁹ · 2 · 10⁻⁹ / 0,034 ≈ 1,1 · 10³ V. Les línies tallen les equipotencials en angle recte |
| Activitat 3 | Amb una sola càrrega, la càrrega de prova segueix la línia (és recta). Entre dues càrregues se surt de la línia: la força té la direcció de la línia, però la velocitat no, per inèrcia |
| Activitat 4 | Superfície, 9,8 N/kg; EEI, 8,7 N/kg (89 %); geoestacionària, 0,22 N/kg. g · r² constant. A l’EEI hi ha gravetat: suren perquè cauen sense parar juntament amb l’estació |
| Activitat 5 | Punt neutre a 346 000 km de la Terra: g = 0 i V = −1,28 MJ/kg. Superfície: V = −62,6 MJ/kg. Treball que fas tu de la superfície al punt neutre: +61,3 MJ pels dos camins (el de la gravetat, −61,3 MJ). El camp és conservatiu |
| Activitat 6 | Electró amb 200 V i 2,0 · 10⁷ m/s: 1,1 cm cap amunt (placa +) a dins i 3,3 cm a la pantalla. Amb 400 V es desviaria 2,2 cm i xoca amb la placa +. El protó (4 · 10⁵ m/s, 200 V) es desvia cap avall, 1,5 cm a dins i 4,5 cm a la pantalla. És un tir horitzontal: x = v · t, y = ½ · a · t² amb a = q · E / m |
| Aplica el que has après | 1) F = 8,99 · 10⁹ · 2 · 10⁻⁶ · 3 · 10⁻⁶ / 0,30² = 0,60 N, d’atracció. 2) A una altura igual al radi terrestre, r = 2 · R: g = 9,8 / 4 = 2,45 N/kg. 3) W = q · ΔV = 2 · 10⁻⁹ · (400 − 100) = 6,0 · 10⁻⁷ J (el fas tu; el del camp, −6,0 · 10⁻⁷ J). 4) E = 200 / 0,04 = 5,0 · 10³ N/C; F = 1,6 · 10⁻¹⁹ · 5,0 · 10³ = 8,0 · 10⁻¹⁶ N; a = F / m = 8,8 · 10¹⁴ m/s². 5) v = √(2 · 62,6 · 10⁶) = 1,12 · 10⁴ m/s ≈ 11,2 km/s |
| Per ampliar | 1) Amb 400 V, a = 1,76 · 10¹⁵ m/s²; arriba a la placa (2 cm) en t = √(2 · 0,02 / a) = 4,8 · 10⁻⁹ s, a x = 2,0 · 10⁷ · 4,8 · 10⁻⁹ = 9,5 cm: xoca just abans del final. 2) Amb +4 i −2 nC separades 8 cm, el camp s’anul·la fora, pel costat de la −2: 4 / x² = 2 / (x − 8)² dona x = 27,3 cm des de la +4, fora de l’escena. 3) De +4 en surten 16 línies i a −2 n’arriben 8: el flux és proporcional a la càrrega tancada (llei de Gauss) |
