# Guia docent: pràctica de laboratori «Banc òptic: la lent convergent»

## Fitxa ràpida

Pràctica de laboratori simulada en què, en un banc òptic d’un metre, l’alumnat busca amb una pantalla la imatge que una lent convergent forma d’una lletra R il·luminada, mesura les distàncies al regle del banc i obté la **distància focal** i la **potència** de la lent amb la recta dels inversos de les distàncies. Amb el llum de la sala apagat i **boira**, es veu per on va la llum: la que surt de cada punt de la R s’obre, la lent la torna a ajuntar en un punt (la imatge) i, passat aquest punt, s’obre una altra vegada. Això no es veu en un banc real sense fum ni en un dibuix de tres raigs. El seu ús principal és Física de 2n de Batxillerat, amb una versió per a 4t d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-banco-optico](https://simulaciencia.es/ca/simulacions/practica-banco-optico/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-banco-optico](https://simulaciencia.es/ca/guions/practica-banco-optico/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | Física de 2n de Batxillerat (ús principal) i 4t d’ESO |
| Matèria | Física i Química, Física |
| Durada orientativa | Una sessió de 50 minuts amb el nivell guiat; una altra amb el nivell lliure i el guió |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital, calculadora i paper mil·limetrat per al nivell lliure |
| Coneixements previs | Per a l’ESO, que la llum viatja en línia recta i es desvia en canviar de medi. Per al Batxillerat, l’equació de les lents primes i el conveni de signes DIN |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat: amb el focus en un cavallet, les fletxes el mouen 1 mm (amb Maj, 1 cm) |

## Com funciona la pràctica

Al banc hi ha una làmpada amb una diapositiva amb la lletra **R**, una lent convergent i una pantalla, cadascuna sobre el seu **cavallet** amb un índex vermell, i un regle mil·limetrat al llarg del perfil. La diapositiva i la làmpada són fixes; la lent i la pantalla s’arrosseguen. En tocar un cavallet, la **vista ampliada 6 vegades** ensenya el seu índex sobre el regle. El requadre **«La pantalla, mirant cap a la làmpada»** ensenya la imatge de front.

Botons: **Llum de la sala**, **Boira**, **Cartolina** (tapa la meitat de dalt de la lent), **Raigs dels llibres** (Batxillerat) i **Mirar per la lent** (imatge virtual). Una vista **«El vidre, de cantell»** ensenya que la llum es desvia a les dues cares del vidre.

**La imatge no salta de borrosa a nítida.** Hi ha uns quants mil·límetres en què es veu igual de bé, més com més lluny es forma. Per això s’apunta la primera i l’última marca en què es veu nítida i es pren el punt mitjà. És l’única cosa que fa ballar les mesures: no hi ha soroll amagat.

### Dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix deu passos amb un quadern en pantalla. Lents A, B i C | Un tècnic revisa cada valor: si el que s’ha apuntat és el que marca l’índex del cavallet, si la pantalla és de veritat a la vora de la zona nítida i si s’ha confós la marca del regle amb una distància |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb la seva lent numerada (de l’1 al 30) | Res. Corregeix el professorat amb la clau d’aquesta guia |

Els deu passos del nivell guiat són:

1. Llegir en quina marca del regle és la R.
2. Posar la lent a 20,0 cm de la R.
3. Buscar la imatge nítida amb la pantalla: primera i última marca nítides.
4. Mirar com és la imatge; després, llum apagat i boira.
5. Repetir-ho amb quatre distàncies més, entre 14 i 36 cm.
6. Tapar la meitat de dalt de la lent amb la cartolina.
7. Acostar la lent a 7 cm de la R i mirar per la lent.
8. Representar 1/d<sub>i</sub> davant de 1/d<sub>o</sub> (al Batxillerat, 1/s′ davant de 1/s) i traçar la recta.
9. Calcular la distància focal i la potència.
10. Repte. ESO: predir on sortirà la imatge amb la lent a 18,0 cm. Batxillerat: mètode de Bessel amb la pantalla fixa a 50,0 cm.

A l’ESO les distàncies s’apunten en positiu (d<sub>o</sub>, d<sub>i</sub>) i la recta de pendent −1 es col·loca a ull: 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/f. Al Batxillerat es fa servir el conveni DIN (s negativa), 1/s′ − 1/s = 1/f′, i la recta s’ajusta per mínims quadrats.

### Errors amb conseqüències

| Error | Què passa |
| --- | --- |
| Apuntar la marca del regle com si fos la distància | Totes les distàncies surten malament tret que la R sigui al zero. El tècnic ho detecta; en paper, la recta no dona pendent −1 |
| Prendre la primera posició nítida en lloc del punt mitjà | d<sub>i</sub> surt uns quants mil·límetres curta, més amb la lent a prop de la R |
| Llegir el cavallet sense la vista ampliada | Error d’uns quants mil·límetres |
| Buscar imatge amb la lent més a prop que f | No hi ha imatge a la pantalla: és virtual, es veu mirant per la lent |
| Fer servir les distàncies en cm en calcular la potència | P surt cent vegades més petita: la potència en diòptries demana f en metres |

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-banco-optico/?nivel=libre |
| `lente=N` | Lent: de l’1 al 30 al nivell lliure, A, B o C al guiat | …/practica-banco-optico/?nivel=libre&lente=7 |
| `fijo=1` | No deixa canviar de lent | …/practica-banco-optico/?nivel=libre&lente=7&fijo=1 |
| `curso=eso` o `bach` | ESO: distàncies positives i recta a ull. Batxillerat: conveni DIN, mínims quadrats i Bessel | …/practica-banco-optico/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual (clar, fosc o contrast alt) | …/practica-banco-optico/?tema=claro |

## Clau de les lents

Per corregir el nivell lliure. Les 30 focals van de 7,5 a 10,4 cm, de mil·límetre en mil·límetre, i no n’hi ha dues d’iguals; totes les lents van a la mateixa muntura, sense la focal escrita. Es dona també on surt la imatge amb la lent a 18,0 cm de la R (repte d’ESO) i les dues posicions de la lent, mesurades des de la R, que donen imatge nítida amb la pantalla a 50,0 cm (mètode de Bessel). Amb una bona recta, f surt dins d’uns 2 mm.

| Lent | f (cm) | P (D) | d<sub>i</sub> amb d<sub>o</sub> = 18,0 cm (cm) | Lent, per a Bessel (cm des de la R) |
| --- | --- | --- | --- | --- |
| 1 | 8,9 | 11,2 | 17,6 | 11,6 i 38,4 |
| 2 | 7,8 | 12,8 | 13,8 | 9,7 i 40,3 |
| 3 | 10,2 | 9,8 | 23,5 | 14,3 i 35,7 |
| 4 | 8,4 | 11,9 | 15,8 | 10,7 i 39,3 |
| 5 | 9,6 | 10,4 | 20,6 | 13,0 i 37,0 |
| 6 | 7,5 | 13,3 | 12,9 | 9,2 i 40,8 |
| 7 | 9,2 | 10,9 | 18,8 | 12,2 i 37,8 |
| 8 | 10,0 | 10,0 | 22,5 | 13,8 i 36,2 |
| 9 | 8,1 | 12,3 | 14,7 | 10,2 i 39,8 |
| 10 | 8,7 | 11,5 | 16,8 | 11,2 i 38,8 |
| 11 | 10,4 | 9,6 | 24,6 | 14,8 i 35,2 |
| 12 | 7,9 | 12,7 | 14,1 | 9,8 i 40,2 |
| 13 | 9,4 | 10,6 | 19,7 | 12,6 i 37,4 |
| 14 | 8,5 | 11,8 | 16,1 | 10,9 i 39,1 |
| 15 | 9,8 | 10,2 | 21,5 | 13,4 i 36,6 |
| 16 | 7,6 | 13,2 | 13,2 | 9,3 i 40,7 |
| 17 | 9,1 | 11,0 | 18,4 | 12,0 i 38,0 |
| 18 | 10,3 | 9,7 | 24,1 | 14,5 i 35,5 |
| 19 | 8,2 | 12,2 | 15,1 | 10,3 i 39,7 |
| 20 | 8,8 | 11,4 | 17,2 | 11,4 i 38,6 |
| 21 | 9,7 | 10,3 | 21,0 | 13,2 i 36,8 |
| 22 | 7,7 | 13,0 | 13,5 | 9,5 i 40,5 |
| 23 | 10,1 | 9,9 | 23,0 | 14,0 i 36,0 |
| 24 | 8,6 | 11,6 | 16,5 | 11,0 i 39,0 |
| 25 | 9,3 | 10,8 | 19,2 | 12,4 i 37,6 |
| 26 | 8,0 | 12,5 | 14,4 | 10,0 i 40,0 |
| 27 | 9,9 | 10,1 | 22,0 | 13,6 i 36,4 |
| 28 | 8,3 | 12,0 | 15,4 | 10,5 i 39,5 |
| 29 | 9,5 | 10,5 | 20,1 | 12,8 i 37,2 |
| 30 | 9,0 | 11,1 | 18,0 | 11,8 i 38,2 |

Les lents del nivell guiat són A (f = 9,6 cm, 10,4 D), B (9,0 cm, 11,1 D) i C (8,4 cm, 11,9 D).

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: com forma imatges una lent

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** El currículum de Madrid per a 4t d’ESO no anomena les lents; la pràctica encaixa al bloc A, «Les destreses científiques bàsiques» («La mesura i el seu error. Anàlisi de dades experimentals», «Utilització adequada del material de laboratori i instruments de mesura»), i al bloc E, «La llum i el so com a ones que transfereixen energia».

**Proposta (50 min), amb `curso=eso`.** Pregunta inicial: «Si tapo mitja lent, què li passa a la imatge?». Nivell guiat per parelles amb la boira i la cartolina; la recta de pendent −1 a ull i el repte de predir on sortirà la imatge.

### Física de 2n de Batxillerat: lents primes

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc C, «Vibracions i ones»: «Formació d’imatges en medis i objectes amb diferent índex de refracció. Sistemes òptics: lents primes, miralls plans i corbs. Aplicacions tecnològiques: el microscopi i el telescopi».

**Proposta.** Nivell guiat amb `curso=bach`: conveni DIN, ajust per mínims quadrats de 1/s′ davant de 1/s, l’ordenada a l’origen com a 1/f′ i la potència en diòptries. Els «raigs dels llibres» superposats a la llum real i la cartolina que n’atura algun: la imatge continua allà. El mètode de Bessel com a segona mesura independent de f′. En una altra sessió, el nivell lliure amb el guió.

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Procediment | Llegeix la R, la lent i la pantalla amb l’índex del cavallet; apunta la primera i l’última posició nítides |
| Dades | Distàncies amb mil·límetres, calculades restant marques, i els seus inversos en m⁻¹ |
| Gràfica | Recta de pendent −1 (ESO) o ajustada (Batxillerat), amb eixos retolats |
| Resultat | f dins d’uns 2 mm de la clau i potència en diòptries ben calculada |
| Conclusió | Descriu la imatge (real, invertida, més gran o més petita) i explica què passa en tapar mitja lent |

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Si tapo mitja lent, surt mitja imatge» | La imatge continua sencera, amb menys llum: cada part de la lent forma la imatge completa | Cartolina sobre la meitat de dalt |
| «Sense pantalla no hi ha imatge» | La llum s’ajunta al mateix lloc encara que no hi hagi pantalla | Boira amb la pantalla apartada |
| «La imatge la formen tres raigs» | Els tres raigs són una manera de dibuixar-la; arriba llum per tota la lent | Raigs dels llibres i cartolina que en tapa algun |
| «La imatge només està invertida de dalt a baix» | Està girada mitja volta: també d’esquerra a dreta | La R no és simètrica; el requadre diu des d’on es mira |
| «Com més lluny la pantalla, més gran i nítida» | Passat l’encreuament, la pantalla recull taques | Allunyar la pantalla amb boira |
| «Tan a prop no hi ha imatge» | Hi ha imatge virtual, que es veu mirant per la lent | Lent a 7 cm i «Mirar per la lent» |

## Simplificacions que convé conèixer

1. **Lent prima** sense aberracions: tots els punts de la R s’enfoquen alhora.
2. **Zona nítida.** Es considera nítida mentre la taca de llum de cada punt fa menys d’1,6 mm.
3. **Diapositiva fixa** al banc; només es mouen la lent i la pantalla.
4. **Vista de tres quarts.** Una sola projecció per a tota l’escena; les distàncies es llegeixen al regle, no a la pantalla de l’ordinador.
