# Guia docent: pràctica de laboratori «Pila Daniell»

## Fitxa ràpida

Pràctica de laboratori simulada en què l’alumnat llima les làmines, omple els vasos, munta la pila Daniell (Zn | ZnSO₄ ‖ CuSO₄ | Cu) amb un pont salí de KNO₃ i la mesura amb un polímetre: voltatge sense pont i amb pont, amb els cables canviats de costat, i corrent amb una resistència de 100 Ω. Al Batxillerat munta, a més, les piles Cu | Ag i Zn | Ag i les compara amb els potencials de reducció. Amb **«El que no es veu»** apareixen els electrons avançant (a poc a poc) pels cables, els ions K⁺ i NO₃⁻ travessant el gel del pont i, amb una lupa sobre cada làmina, l’àtom de zinc que surt com a ió i l’ió de coure que arriba i en pren els electrons. El seu ús principal és 4t d’ESO (qualitativa) i Química de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-pila-daniell](https://simulaciencia.es/ca/simulacions/practica-pila-daniell/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-pila-daniell](https://simulaciencia.es/ca/guions/practica-pila-daniell/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | 4t d’ESO i Química de 2n de Batxillerat |
| Matèria | Física i Química, Química |
| Durada orientativa | Una sessió de 50 minuts |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital |
| Coneixements previs | Ions i corrent elèctric; per al Batxillerat, oxidació, reducció i potencials estàndard |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat (focus a cada objecte) |

## Com funciona la pràctica

Al banc hi ha ulleres i guants, làmines de zinc, coure i plata amb un paper de vidre, vasos de 250 mL, flascons de ZnSO₄, CuSO₄ i AgNO₃ a 0,1 mol/L (amb els seus pictogrames de perill), un pont salí en U amb gel de KNO₃, cables amb pinces de cocodril, un portaresistències de 100 Ω i un polímetre amb escales de voltatge (20 V) i corrent (20 mA) i borns COM, VΩ i mA. A la paret, la taula de potencials de reducció. En acabar, les dissolucions van al bidó de metalls, no a la pica.

### Dos cursos i dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix vuit passos amb un quadern en pantalla | El tècnic revisa cada valor contra les lectures estables que ha donat el polímetre i amb quin muntatge |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb tot el material | Res. Corregeix el professorat amb els valors d’aquesta guia |

**ESO (qualitativa):** llimar les làmines; omplir els vasos (cada metall a la dissolució dels seus ions); voltímetre sense pont (0,00 V); posar el pont i mesurar; canviar els cables de costat; tancar amb 100 Ω i mesurar el corrent; «El que no es veu»; provar amb una làmina més petita i recollir.

**Batxillerat:** muntar la pila Zn | Cu i mesurar-ne la fem; comparar-la amb E = E°(càtode) − E°(ànode); escriure les semireaccions i la reacció global; «El que no es veu» amb la resistència; muntar la pila Cu | Ag (qui és ara el pol −?); predir i mesurar la Zn | Ag; explicar les diferències amb la taula.

### Valors que dona la pràctica

| Muntatge | Lectura |
| --- | --- |
| Zn i Cu sense pont salí | 0,00 V |
| Zn \| Cu amb pont, COM al zinc | 1,09 V (taula: 1,10 V) |
| Zn \| Cu amb els cables canviats | −1,09 V |
| Zn \| Cu amb 100 Ω i amperímetre en sèrie | 2,61 mA |
| El mateix amb la làmina petita de zinc | 1,09 V en buit i uns 2,1 mA |
| Cu \| Ag (el coure és el pol −) | 0,42 V (taula: 0,46 V) |
| Zn \| Ag | 1,51 V (taula: 1,56 V), la suma de les dues anteriors |
| Massa en 10 min amb 2,61 mA | +0,52 mg de coure a la làmina de coure i −0,53 mg de zinc |

La diferència amb la taula es deu al fet que aquí les dissolucions són 0,1 mol/L i no 1 mol/L; a la pila Zn | Cu les dues concentracions iguals es compensen, però no a les de plata (Ag⁺ porta un electró i Cu²⁺ i Zn²⁺, dos).

### Errors amb conseqüències

| Error | Què passa |
| --- | --- |
| No llimar les làmines | Lectura baixa que no s’està quieta: l’òxid falseja la mesura |
| Mesurar sense pont salí | 0,00 V: el circuit no està tancat |
| Posar l’amperímetre sense resistència | Curtcircuit: la pila es descarrega a tot el corrent que pot donar |
| Cables a l’inrevés | La lectura surt negativa: el signe diu quin és el pol + |
| Escala o born equivocats | El polímetre marca 0, «1» de fora d’escala o res |
| Pont de KCl amb la plata | Precipitaria AgCl: per això el pont és de KNO₃ |
| Llençar les dissolucions a la pica | El tècnic demana portar-les al bidó de metalls |

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-pila-daniell/?nivel=libre |
| `curso=eso` o `bach` | ESO: la pila Daniell, qualitativa. Batxillerat: a més, Cu \| Ag i Zn \| Ag amb els potencials | …/practica-pila-daniell/?nivel=guiada&curso=bach |
| `fijo=1` | No deixa canviar el nivell ni el curs | …/practica-pila-daniell/?nivel=guiada&curso=eso&fijo=1 |
| `tema=claro`, `oscuro` o `contraste` | Tema visual (clar, fosc o contrast alt) | …/practica-pila-daniell/?tema=claro |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: una pila per dins

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** Bloc C, «El canvi»: «Descripció qualitativa de reaccions químiques d’interès: reaccions de combustió, neutralització i processos electroquímics senzills, valorant-ne les implicacions en la tecnologia, la societat o el medi ambient».

**Proposta (50 min), amb `curso=eso`.** Pregunta inicial abans de posar el pont: «Què creus que travessa el pont salí: electrons, ions o res?». Nivell guiat per parelles. Tancament amb «El que no es veu»: pel fil van electrons, pel pont van ions, i a cada làmina un metall es dissol i l’altre creix.

### Química de 2n de Batxillerat: piles galvàniques

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc B, «Reaccions químiques», 5. Reaccions redox: «Elèctrodes. Potencial estàndard d’un parell redox. Espontaneïtat de processos químics i electroquímics que impliquin dos parells redox. Piles galvàniques i cel·les electroquímiques», «Lleis de Faraday: quantitat de càrrega elèctrica i quantitats de substància en un procés».

**Proposta.** Amb `curso=bach`: fem de la pila Zn | Cu i E = E°(càtode) − E°(ànode); semireaccions Zn → Zn²⁺ + 2 e⁻ i Cu²⁺ + 2 e⁻ → Cu; la pila Cu | Ag, en què el coure passa a ser el pol −; la pila Zn | Ag com a suma de les dues. La massa dipositada en 10 min serveix per aplicar la llei de Faraday: m = I · t · M / (z · F) = 2,61 · 10⁻³ · 600 · 63,55 / (2 · 96 485) = 0,52 mg de coure. La pràctica no fa servir l’equació de Nernst, que no és al currículum de Madrid.

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Muntatge | Llima les làmines, cada metall a la dissolució dels seus ions, pont salí i resistència en sèrie amb l’amperímetre |
| Mesures | Voltatges amb dos decimals i signe, corrent en mA amb l’escala adequada |
| Interpretació | Identifica l’ànode (−, oxidació) i el càtode (+, reducció) i explica què travessa el pont |
| Batxillerat | Semireaccions ajustades, fem calculada amb la taula i comparada amb la mesurada |
| Seguretat i residus | Ulleres i guants; dissolucions al bidó de metalls |

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Els electrons travessen el pont» | Pel pont van ions; els electrons van pels cables | Predicció abans de posar el pont i «El que no es veu» |
| «El pont no cal» | Sense ell no hi ha circuit tancat: 0,00 V | Mesurar sense pont |
| «El coure és sempre el pol +» | Depèn del metall amb què faci parella: davant de la plata és el pol − | Pila Cu \| Ag |
| «El voltatge depèn de la mida de la làmina» | La fem no; el corrent, una mica | Làmina petita: mateix voltatge, menys corrent |
| «Els electrons corren pel cable a gran velocitat» | Avancen al voltant d’1 mm per hora | «El que no es veu» amb la llegenda |
| «Els ions del pont reaccionen» | Només compensen la càrrega dels vasos | Els K⁺ i NO₃⁻ no canvien |

## Simplificacions que convé conèixer

1. **Potencials ajustats** al que es mesura en un institut a 0,1 mol/L: Zn | Cu 1,09 V, Cu | Ag 0,42 V i Zn | Ag 1,51 V.
2. **Resistència interna** fixa de 316 Ω (420 Ω amb la làmina petita); la pila no s’esgota durant la pràctica.
3. **Circuit resolt per nusos:** el voltímetre té 10 MΩ entre VΩ i COM, i el born mA, 1 Ω.
4. **«El que no es veu»** dibuixa unes quantes partícules; la seva velocitat és proporcional al corrent, no a escala.
