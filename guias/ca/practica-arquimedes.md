# Guia docent: pràctica de laboratori «Principi d’Arquimedes»

## Fitxa ràpida

Pràctica de laboratori simulada en què l’alumnat penja un cilindre d’un dinamòmetre de tub, el submergeix en un **vas de sobreeiximent** ple fins al bec i compara l’**empenyiment** E = P − P′ amb el **pes del líquid desallotjat** m · g, recollit en un vas petit sobre una balança. Tot es fa amb gestos: omplir el vas fins que deixa de degotar, tarar, baixar el dinamòmetre a poc a poc i llegir amb l’ull a l’altura de l’índex. No és una explicació projectada, sinó una pràctica que fa cada alumne o cada parella, sense soroll ocult: cada desviació té una causa visible. El seu ús principal és 4t d’ESO, amb ampliació a 1r de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-arquimedes](https://simulaciencia.es/ca/simulacions/practica-arquimedes/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-arquimedes](https://simulaciencia.es/ca/guions/practica-arquimedes/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | 4t d’ESO (ús principal) i 1r de Batxillerat |
| Matèria | Física i Química |
| Durada orientativa | Una sessió de 50 minuts |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital i calculadora |
| Coneixements previs | Pes (P = m · g), lectura d’un dinamòmetre, pas de grams a quilograms |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat: el dinamòmetre i l’ull són lliscadors (fletxes; Maj per a passos llargs) |

## Com funciona la pràctica

Al banc hi ha un suport amb un dinamòmetre de tub (k = 25,0 N/m, divisió de 0,05 N), els cilindres de Ø 36 mm amb ratlles gravades cada 10 mm, un vas de sobreeiximent de Ø 60 mm amb el seu bec, un vas de precipitats amb el líquid, un vas petit sobre una balança amb ON i TARA, i un ull que s’arrossega pel seu carril per llegir el dinamòmetre a la vista ampliada 5 vegades (l’índex és 3 mm per dins de la banda: fora de la seva altura hi ha paral·laxi). Al nivell lliure hi ha a més el **líquid problema** i una **proveta de 50 mL**.

- El vas de precipitats s’arrossega sobre el de sobreeiximent i s’inclina sol per abocar. Cal omplir-lo fins que vessi i esperar que deixi de degotar.
- El cilindre es porta al ganxo; el dinamòmetre s’arrossega cap avall per submergir-lo. **Si es baixa de cop, el líquid surt per la vora** i la balança no el recull.
- El cilindre oscil·la (més esmorteït dins del líquid) i cal esperar que s’aturi per llegir.
- Si el cilindre sura, l’armella se separa del ganxo i el dinamòmetre marca 0.

### Dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix vuit passos amb el seu perquè. Cilindres A (alumini), B (PVC, mateix volum), C (alumini, meitat de volum) i D (faig, sura) | Un quadern revisa cada lectura i cada càlcul (valor, xifres i unitat) |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb el seu cilindre numerat (de l’1 al 30) i el líquid problema | Res. Corregeix el professorat amb la clau d’aquesta guia |

A ESO: P, P′ i m, amb E = P − P′ i m · g; predicció prèvia i «canvia l’empenyiment si l’enfonso més?». A Batxillerat: taula per trams de 10 mm (les ratlles del cilindre), gràfica E–h amb barres d’incertesa davant de m · g, «quant te’n fies?» i densitat del cilindre ρ = ρ<sub>líquid</sub> · P / (m · g).

### Errors amb conseqüències

| Error | Què passa |
| --- | --- |
| No omplir el vas de sobreeiximent fins al bec | El primer líquid desallotjat no surt: m surt baixa |
| Tarar sense el vas petit o mentre degota | La balança no marca només el líquid desallotjat |
| Submergir de cop | El líquid surt per la vora i la balança no el recull |
| Llegir mentre oscil·la o degota | Lectura que canvia |
| Llegir amb l’ull per sobre o per sota de l’índex | Paral·laxi |
| Tocar el fons amb el cilindre | El fons sosté part del pes: P′ surt baixa i E alta |
| Pujar el cilindre i tornar-lo a baixar | El vas queda per sota del bec i cal tornar-lo a omplir |
| Fer servir la massa en grams a m · g | El pes del líquid surt mil vegades més gran |

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-arquimedes/?nivel=libre |
| `cilindro=N` | Cilindre: A, B, C o D al guiat; de l’1 al 30 al lliure | …/practica-arquimedes/?nivel=libre&cilindro=7 |
| `liquido=` | `agua` (aigua), `alcohol`, `aceite` (oli), `salada` (aigua salada), `glicerina` o `problema` | …/practica-arquimedes/?nivel=libre&cilindro=7&liquido=problema |
| `curso=eso` o `bach` | Batxillerat: taula per trams, gràfica E–h i densitat del cilindre | …/practica-arquimedes/?nivel=guiada&curso=bach |

## Clau dels cilindres

Per corregir el nivell lliure. Tots els cilindres tenen 10,18 cm² de base; V = 10,18 · h. Amb g = 9,80 m/s². El dinamòmetre aprecia 0,05 N, així que P i P′ es llegeixen arrodonides a 0,05 N; la balança aprecia 0,05 g. A l’aigua, la massa desallotjada en grams coincideix amb el volum en cm³. Cada alumne rep a més un líquid problema diferent: amb el seu empenyiment se’n calcula la densitat, ρ = m / V.

| Cilindre | Material | h (mm) | V (cm³) | P (N) | E a l’aigua (N) | P′ a l’aigua (N) | m d’aigua (g) | ρ del líquid problema (g/cm³) | E al líquid problema (N) | m de líquid problema (g) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Alumini | 30 | 30,5 | 0,81 | 0,299 | 0,51 | 30,5 | 1,10 | 0,329 | 33,6 |
| 2 | PVC | 40 | 40,7 | 0,55 | 0,399 | 0,16 | 40,7 | 1,06 | 0,423 | 43,2 |
| 3 | Tefló | 35 | 35,6 | 0,77 | 0,349 | 0,42 | 35,6 | 1,14 | 0,398 | 40,6 |
| 4 | Alumini | 25 | 25,4 | 0,67 | 0,249 | 0,42 | 25,4 | 1,08 | 0,269 | 27,5 |
| 5 | POM | 45 | 45,8 | 0,63 | 0,449 | 0,18 | 45,8 | 1,16 | 0,521 | 53,1 |
| 6 | Llautó | 14 | 14,3 | 1,19 | 0,140 | 1,05 | 14,3 | 1,12 | 0,156 | 16,0 |
| 7 | Alumini | 40 | 40,7 | 1,08 | 0,399 | 0,68 | 40,7 | 1,05 | 0,419 | 42,8 |
| 8 | PVC | 35 | 35,6 | 0,49 | 0,349 | 0,14 | 35,6 | 1,18 | 0,412 | 42,0 |
| 9 | Tefló | 25 | 25,4 | 0,55 | 0,249 | 0,30 | 25,4 | 1,09 | 0,272 | 27,7 |
| 10 | Alumini | 35 | 35,6 | 0,94 | 0,349 | 0,59 | 35,6 | 1,13 | 0,395 | 40,3 |
| 11 | POM | 40 | 40,7 | 0,56 | 0,399 | 0,16 | 40,7 | 1,07 | 0,427 | 43,6 |
| 12 | Acer | 15 | 15,3 | 1,17 | 0,150 | 1,02 | 15,3 | 1,15 | 0,172 | 17,6 |
| 13 | PVC | 45 | 45,8 | 0,62 | 0,449 | 0,18 | 45,8 | 1,11 | 0,498 | 50,8 |
| 14 | Alumini | 20 | 20,4 | 0,54 | 0,200 | 0,34 | 20,4 | 1,17 | 0,233 | 23,8 |
| 15 | Tefló | 45 | 45,8 | 0,99 | 0,449 | 0,54 | 45,8 | 1,04 | 0,467 | 47,6 |
| 16 | POM | 30 | 30,5 | 0,42 | 0,299 | 0,12 | 30,5 | 1,12 | 0,335 | 34,2 |
| 17 | Alumini | 44 | 44,8 | 1,19 | 0,439 | 0,75 | 44,8 | 1,06 | 0,465 | 47,5 |
| 18 | PVC | 25 | 25,4 | 0,35 | 0,249 | 0,10 | 25,4 | 1,14 | 0,284 | 29,0 |
| 19 | Tefló | 40 | 40,7 | 0,88 | 0,399 | 0,48 | 40,7 | 1,08 | 0,431 | 44,0 |
| 20 | Alumini | 32 | 32,6 | 0,86 | 0,319 | 0,54 | 32,6 | 1,16 | 0,370 | 37,8 |
| 21 | POM | 35 | 35,6 | 0,49 | 0,349 | 0,14 | 35,6 | 1,10 | 0,384 | 39,2 |
| 22 | Llautó | 12 | 12,2 | 1,02 | 0,120 | 0,90 | 12,2 | 1,05 | 0,126 | 12,8 |
| 23 | PVC | 30 | 30,5 | 0,42 | 0,299 | 0,12 | 30,5 | 1,13 | 0,338 | 34,5 |
| 24 | Alumini | 38 | 38,7 | 1,02 | 0,379 | 0,64 | 38,7 | 1,09 | 0,413 | 42,2 |
| 25 | Tefló | 30 | 30,5 | 0,66 | 0,299 | 0,36 | 30,5 | 1,18 | 0,353 | 36,0 |
| 26 | POM | 25 | 25,4 | 0,35 | 0,249 | 0,10 | 25,4 | 1,07 | 0,267 | 27,2 |
| 27 | Alumini | 28 | 28,5 | 0,75 | 0,279 | 0,47 | 28,5 | 1,15 | 0,321 | 32,8 |
| 28 | PVC | 42 | 42,8 | 0,58 | 0,419 | 0,16 | 42,8 | 1,04 | 0,436 | 44,5 |
| 29 | Acer | 14 | 14,3 | 1,10 | 0,140 | 0,96 | 14,3 | 1,11 | 0,155 | 15,8 |
| 30 | Tefló | 42 | 42,8 | 0,92 | 0,419 | 0,50 | 42,8 | 1,12 | 0,469 | 47,9 |

Densitats dels materials (g/cm³): alumini 2,70, PVC 1,39, POM 1,41, tefló 2,20, llautó 8,50, acer 7,85 i faig 0,72. Líquids fixos: aigua 1,00, alcohol de 96° 0,81, oli de gira-sol 0,92, aigua salada saturada 1,20 i glicerina 1,26.

Cilindres del nivell guiat, a l’aigua: A, alumini de 40 mm (P = 1,08 N, E = 0,399 N, P′ = 0,68 N, m = 40,7 g); B, PVC del mateix volum (P = 0,55 N, el mateix empenyiment, P′ = 0,16 N); C, alumini de 20 mm (P = 0,54 N, E = 0,200 N, P′ = 0,34 N); D, faig de 40 mm (P = 0,29 N): sura, el dinamòmetre marca 0 i el líquid desallotjat pesa el mateix que el cilindre, uns 29 g.

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: l’empenyiment

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** Bloc D, «La interacció»: «Forces i pressió en els fluids: efectes de les forces i la pressió sobre els líquids i els gasos, estudiant els principis fonamentals que les descriuen. […] Principi d’Arquimedes i Principi de Pascal».

**Proposta (50 min), amb `curso=eso`.** Pregunta inicial: «L’aigua empeny més un cilindre d’alumini o un de plàstic de la mateixa mida?». Nivell guiat per parelles amb A, B i C: l’empenyiment depèn del volum, no del material. D, que sura, per tancar. «Canvia l’empenyiment si l’enfonso més?», un cop submergit sencer.

### 1r de Batxillerat: empenyiment i incertesa

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

Amb `curso=bach`: E davant de l’altura submergida, tram a tram amb les ratlles del cilindre, amb barres d’incertesa (± 0,05 N a E) davant de m · g; la densitat del cilindre amb ρ = ρ<sub>líquid</sub> · P / (m · g); i al nivell lliure, la densitat del líquid problema. Sabers de Madrid d’1r de Batxillerat, bloc E, «Estàtica i dinàmica» (forces sobre un cos en equilibri).

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Procediment | Vas de sobreeiximent ple fins que deixa de degotar, balança tarada amb el vas petit, cilindre baixat a poc a poc sense tocar el fons |
| Lectures | Dinamòmetre amb 0,05 N i l’ull a l’altura de l’índex; balança amb la seva unitat |
| Càlcul | E = P − P′ i pes del líquid m · g amb la massa en quilograms |
| Resultat | E i m · g coincideixen dins de l’apreciació del dinamòmetre; densitat del líquid problema a ± 0,05 g/cm³ |
| Conclusió | Enuncia el principi d’Arquimedes amb les seves dades |

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Els cossos pesants reben més empenyiment» | L’empenyiment depèn del volum submergit, no del pes | A i B: mateix volum, mateix empenyiment |
| «Com més fondo, més empenyiment» | Un cop submergit sencer, l’empenyiment no canvia | Baixar més el cilindre A |
| «L’empenyiment només actua sobre el que sura» | Actua sobre tot cos submergit | L’alumini pesa menys dins de l’aigua |
| «El líquid desallotjat és el que puja» | És el que ocupa el volum submergit; aquí surt pel bec | El vas petit sobre la balança |
| «El que sura no rep empenyiment» o «sura perquè no pesa» | Sura perquè l’empenyiment iguala el seu pes | Cilindre D: el dinamòmetre marca 0 |

## Simplificacions que convé conèixer

1. **Moll ideal** de k = 25,0 N/m; el cilindre és un oscil·lador esmorteït, més dins del líquid i més com més viscós és.
2. **Sobreeiximent** calculat amb el volum submergit; pel bec en surt més com més alt és el líquid i, per sota de 0,05 mm, la tensió superficial el reté.
3. **Sense soroll ocult.** Cada desviació té una causa visible.
4. **g = 9,80 m/s²** i densitats de taula.
