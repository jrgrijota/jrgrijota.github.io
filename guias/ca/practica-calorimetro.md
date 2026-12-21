# Guia docent: pràctica de laboratori «Calor específica d’un metall»

## Fitxa ràpida

Pràctica de laboratori simulada en què l’alumnat escalfa un **cilindre de metall desconegut** en aigua bullent, el passa a un **calorímetre** amb aigua freda, mesura la temperatura d’equilibri i calcula la **calor específica** del metall pel mètode de les mescles, per esbrinar de quin metall és amb la taula de la paret. No és una explicació projectada, sinó una pràctica que fa cada alumne o cada parella: la simulació no dona cap valor fet, els instruments comencen apagats i cada error de procediment té la conseqüència que tindria al laboratori. El seu ús principal és 4t d’ESO i 1r de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-calorimetro](https://simulaciencia.es/ca/simulacions/practica-calorimetro/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-calorimetro](https://simulaciencia.es/ca/guions/practica-calorimetro/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | 4t d’ESO i 1r de Batxillerat |
| Matèria | Física i Química |
| Durada orientativa | Una sessió de 50 minuts: uns 15 de mesura i la resta de càlcul i discussió |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital i calculadora |
| Coneixements previs | Temperatura i calor, Q = m · c · ΔT, pas de grams a quilograms |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat (focus a cada objecte). Els avisos es llegeixen amb lector de pantalla |

## Com funciona la pràctica

Al banc hi ha unes **ulleres** penjades a la paret (sense elles no es pot agafar res), una balança de 0,1 g, un setrill amb aigua destil·lada, una placa calefactora amb un vas d’aigua, un termòmetre de vidre (ratlles d’1 °C) amb el seu suport, un calorímetre amb tap de suro i agitador, un termòmetre digital de sonda (0,1 °C) i el cilindre de metall penjat del seu fil. A la paret, la taula de calors específiques.

**Tot es fa amb gestos sobre el material:**

- El cilindre es porta penjat del seu fil; amb un vaivé ràpid (o la tecla S) deixa anar les gotes.
- L’aigua es pesa per diferència: setrill al plat, TARA, tirar l’aigua al calorímetre (mantenint premut el setrill sobre la boca) i tornar a pesar el setrill.
- El tap es toca per treure’l i posar-lo; el pom de l’agitador puja i baixa.
- L’ull s’arrossega fins al final de la columna del termòmetre del bany (paral·laxi).
- El temps corre **deu vegades més de pressa**, excepte mentre el cilindre calent va per l’aire: els 5 minuts de bany són 30 segons reals.

### Dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix vuit passos amb instruccions que canvien segons l’estat del banc. Escriu cada valor amb la seva unitat i fa els càlculs en una finestra: porta cada dada al seu buit de la fórmula i la pràctica explica les xifres significatives del resultat. Cilindres A (alumini), B (acer) i C (llautó) | Un tècnic revisa les condicions de cada mesura, el valor, les xifres i la unitat (amb rigor: «gr», «graus» o «ºc» no valen) i, al final, diu quins errors ha vist i quant pesen en el resultat |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb el seu cilindre numerat (de l’1 al 30) | Res. Corregeix el professorat amb la clau d’aquesta guia |

Els vuit passos del nivell guiat són: pesar el cilindre sec; penjar-lo 5 minuts en aigua bullent; pesar uns 150 g d’aigua al calorímetre i llegir-ne la temperatura; llegir la temperatura de l’aigua bullent; passar el cilindre al calorímetre, ràpid i sense gotes; tapar, agitar i llegir la temperatura més alta; calcular la calor guanyada i la calor específica; identificar el metall amb la taula. El quadern exporta un CSV amb les mesures i la corba.

A ESO la sonda dibuixa sola la corba de temperatura. A Batxillerat els punts s’apunten amb HOLD i la gràfica ampliada té un regle per extrapolar fins a l’instant de la mescla.

### Dades fixes de la pràctica

| Dada | Valor |
| --- | --- |
| Equivalent en aigua del calorímetre | 12 g (gravat al vas) |
| Calor específica de l’aigua | 4180 J/(kg · K) |
| Pressió de la sala | 94,2 kPa |
| Temperatura d’ebullició de l’aigua | 97,9 °C |
| Diàmetre de tots els cilindres | 25,2 mm |

### Errors amb conseqüències

Cap error és soroll ocult: cadascun té una causa que es veu al banc. A la Guiada, el tècnic els anomena al final amb el seu efecte en tant per cent.

| Error | Què es veu | Efecte en c |
| --- | --- | --- |
| Gotes d’aigua bullent enganxades al cilindre | Gotes al metall i avís per sacsejar-lo | Puja. Al cilindre A, un 6,5 % per gram |
| Trigar en el trasllat | El cronòmetre passa a velocitat real i el metall fa baf | Baixa: uns 8 s a l’aire, un 2 %; 15 s, un 3,6 % |
| Treure’l abans de 5 minuts | L’avís marca el temps de bany | Baixa |
| Suposar 100 °C | El termòmetre marca 97,9 °C | Baixa un 3 %, aproximadament |
| No agitar | Ones d’aigua tèbia al costat del metall; la sonda mesura a baix | Baixa |
| Deixar la boca sense tap | Avís de boca oberta | Baixa a poc a poc |
| Deixar anar el cilindre des de dalt | Esquitxades sobre la tapa | Puja: hi ha menys aigua de l’apuntada |
| Paral·laxi en llegir el bany | L’ull no és a l’altura de la columna | Puja o baixa, fins a 1 °C de lectura |
| Oblidar els 12 g del calorímetre | Només en el càlcul | Baixa un 7 %, amb 150 g d’aigua |

Dues errades no deixen continuar sense corregir-les. La balança acabada d’encendre marca unes dècimes de gram amb el plat buit, i cal treure-les amb TARA abans de pesar. I pesar el cilindre mullat obliga a començar de nou.

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-calorimetro/?nivel=libre |
| `cilindro=N` | Cilindre: de l’1 al 30 al nivell lliure, A, B o C al guiat | …/practica-calorimetro/?nivel=libre&cilindro=7 |
| `fijo=1` | No deixa canviar de cilindre | …/practica-calorimetro/?nivel=libre&cilindro=7&fijo=1 |
| `curso=eso` o `bach` | A Batxillerat, la corba s’apunta amb HOLD i s’extrapola | …/practica-calorimetro/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual (clar, fosc o contrast) | …/practica-calorimetro/?tema=claro |

Al nivell lliure els 30 cilindres es dibuixen iguals, niquelats, perquè l’aspecte no delati el metall.

## Clau dels cilindres

El número no diu el metall: l’ordre està barrejat i és sempre el mateix. La temperatura de la sala canvia una mica d’un cilindre a un altre, i l’aigua del setrill és a aquesta mateixa temperatura.

| Cilindre | Metall | Massa (g) | Altura (mm) | c de la taula, J/(kg·K) | Sala (°C) |
| --- | --- | --- | --- | --- | --- |
| A | Alumini | 71,3 | 53 | 897 | 21,3 |
| B | Acer | 156,6 | 40 | 470 | 21,3 |
| C | Llautó | 169,6 | 40 | 380 | 21,3 |
| 1 | Llautó | 148,4 | 35 | 380 | 20,5 |
| 2 | Zinc | 106,8 | 30 | 388 | 20,9 |
| 3 | Alumini | 60,6 | 45 | 897 | 21,3 |
| 4 | Zinc | 160,3 | 45 | 388 | 21,7 |
| 5 | Coure | 134,1 | 30 | 385 | 22,1 |
| 6 | Coure | 156,4 | 35 | 385 | 20,5 |
| 7 | Zinc | 142,4 | 40 | 388 | 20,9 |
| 8 | Estany | 145,8 | 40 | 228 | 21,3 |
| 9 | Coure | 223,4 | 50 | 385 | 21,7 |
| 10 | Alumini | 72,7 | 54 | 897 | 22,1 |
| 11 | Alumini | 56,6 | 42 | 897 | 20,5 |
| 12 | Zinc | 124,6 | 35 | 388 | 20,9 |
| 13 | Llautó | 212,0 | 50 | 380 | 21,3 |
| 14 | Estany | 182,3 | 50 | 228 | 21,7 |
| 15 | Coure | 201,1 | 45 | 385 | 22,1 |
| 16 | Acer | 195,8 | 50 | 470 | 20,5 |
| 17 | Acer | 137,0 | 35 | 470 | 20,9 |
| 18 | Llautó | 190,8 | 45 | 380 | 21,3 |
| 19 | Acer | 176,2 | 45 | 470 | 21,7 |
| 20 | Zinc | 178,1 | 50 | 388 | 22,1 |
| 21 | Acer | 156,6 | 40 | 470 | 20,5 |
| 22 | Acer | 117,5 | 30 | 470 | 20,9 |
| 23 | Alumini | 64,6 | 48 | 897 | 21,3 |
| 24 | Estany | 200,5 | 55 | 228 | 21,7 |
| 25 | Coure | 178,8 | 40 | 385 | 22,1 |
| 26 | Estany | 164,1 | 45 | 228 | 20,5 |
| 27 | Llautó | 169,6 | 40 | 380 | 20,9 |
| 28 | Llautó | 127,2 | 30 | 380 | 21,3 |
| 29 | Estany | 127,6 | 35 | 228 | 21,7 |
| 30 | Alumini | 68,7 | 51 | 897 | 22,1 |

Amb 150 g d’aigua i sense cap error, la temperatura d’equilibri dels cilindres de la Guiada seria 27,0 °C (A), 27,9 °C (B) i 27,0 °C (C).

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: la calor com a transferència d’energia

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** Bloc E, «L’energia»: «Transferències d’energia: el treball i la calor com a formes de transferència d’energia entre sistemes relacionats amb les forces o la diferència de temperatura», «Efecte de la calor sobre els cossos». Bloc A: «La mesura i el seu error», «Utilització adequada del material de laboratori i instruments de mesura».

**Proposta (50 min), amb `curso=eso`.** Pregunta inicial: «Si poso un metall a 98 °C en aigua a 21 °C, a quina temperatura quedarà la mescla?» (molts diuen la mitjana). Nivell guiat amb el cilindre A a la pantalla de classe o per parelles, i després el nivell lliure amb un cilindre diferent per a cada parella. Posada en comú: valors de tota la classe i quins metalls es distingeixen.

### 1r de Batxillerat: balanç d’energia i incertesa

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers bàsics.** Bloc F, «Energia»: «Variables termodinàmiques d’un sistema en funció de les condicions: determinació de les variacions de temperatura que experimenta i les transferències d’energia que es produeixen amb el seu entorn. La calor com a mecanisme de transferència d’energia entre dos cossos».

Amb `curso=bach`, la corba de temperatura s’apunta amb HOLD cada 15 s i s’extrapola el tram de baixada fins a l’instant de la mescla. Es treballa la incertesa de la pujada de temperatura (± 0,2 °C, un ± 3 % amb 6 o 7 °C de pujada) i la compatibilitat amb els valors de la taula.

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Mesures | Masses amb una dècima de gram. Temperatures del digital amb una dècima. La del bany, amb mig grau com a molt: val 98,0 °C i no val 97,9 °C |
| Unitats | Cada valor porta la seva. La calor específica val en J/(kg · K) o en J/(g · °C) si el nombre és coherent |
| Resultat | Amb una tècnica neta i 150 g d’aigua, la pujada de temperatura és de 6 a 8 °C i el resultat queda a menys d’un 4 % del valor de la taula. A les proves, l’alumini va sortir entre 865 i 880 J/(kg · K) (taula: 897) |
| Xifres significatives | La pujada de temperatura de l’aigua té 2 xifres significatives, així que la calor específica es dona amb 2: per exemple, 870 J/(kg · K). A la calor guanyada es guarda una xifra més perquè és un resultat intermedi |

### Respostes a les qüestions del guió

1. Són compatibles els metalls el valor de taula dels quals cau dins de l’interval de l’alumne. L’alumini, l’acer i l’estany es distingeixen sols.
2. El zinc (388), el coure (385) i el llautó (380) no es distingeixen amb aquesta mesura: difereixen menys que la incertesa. Per decidir caldria una altra propietat, com la densitat: coure 8,96 g/cm³, llautó 8,50 g/cm³ i zinc 7,14 g/cm³.
3. L’aigua necessita molta més energia que el metall per canviar un grau: n’hi ha més massa i la seva calor específica és entre 5 i 18 vegades més gran. La mitjana només sortiria si tots dos tinguessin la mateixa capacitat calorífica.
4. Les gotes porten una calor que no és del metall i el resultat puja. Si triga, el metall entra més fred del que s’ha apuntat i el resultat baixa.
5. Sense agitar, l’aigua tèbia es queda a dalt, al costat del metall, i la sonda mesura l’aigua freda de baix: la lectura surt baixa.
6. L’extrapolació puja la temperatura d’equilibri una o dues dècimes i la calor específica entre un 1 i un 3 %. En una prova amb el cilindre C va passar de 26,9 a 27,0 °C i de 372 a 378 J/(kg · K).

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «La mescla queda a la temperatura mitjana» | Depèn de la massa i de la calor específica de cadascun | L’aigua puja 6 o 8 °C i el metall baixa 70 |
| «L’aigua bull sempre a 100 °C» | Depèn de la pressió: aquí, a 94,2 kPa, bull a 97,9 °C | El termòmetre del bany |
| «Calor i temperatura són el mateix» | La calor és energia que passa; la temperatura diu cap a on passa | El mateix ΔT de l’aigua amb metalls diferents dona calors diferents |
| «El recipient no compta» | El vas, l’agitador i la sonda també s’escalfen: 12 g d’aigua equivalent | Oblidar-ho baixa el resultat un 7 % |
| «Els metalls semblants es distingeixen sempre per la calor específica» | Zinc, coure i llautó difereixen menys que la incertesa | Pregunta final del nivell guiat |

## Simplificacions que convé conèixer

1. **Calors específiques de taula.** Cada metall té exactament el valor de la taula de la paret, sense variar amb la temperatura.
2. **Pèrdues senzilles.** El metall perd calor a l’aire mentre es trasllada i el calorímetre tapat en perd molt poca (constant de temps de 12 000 s); destapat, més.
3. **Aigua estratificada.** L’aigua tèbia queda a dalt fins que s’agita: és un model de dues capes, no una simulació de fluids.
4. **Temps accelerat.** Deu vegades més de pressa, excepte durant el trasllat del cilindre calent.
