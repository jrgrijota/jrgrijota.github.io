# Guia docent: pràctica de laboratori «Llei d’Ohm amb multímetre»

## Fitxa ràpida

Pràctica de laboratori simulada en què l’alumnat llegeix el codi de colors d’una resistència, munta un circuit amb una font de 0 a 12 V, un portaresistències i dos multímetres (amperímetre en sèrie i voltímetre en paral·lel), mesura cinc parells de tensió i intensitat, obté R del pendent de la recta V–I i la comprova amb l’ohmímetre. No hi ha botons al banc: els cables s’arrosseguen de born a born i els selectors es giren. Els errors deixen empremta: el fusible de mA es fon si l’amperímetre es posa en paral·lel i la resistència d’1/4 W s’escalfa i es crema per sobre de la seva potència. El seu ús principal és 3r d’ESO, amb ampliació a Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-ohm](https://simulaciencia.es/ca/simulacions/practica-ohm/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-ohm](https://simulaciencia.es/ca/guions/practica-ohm/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | 3r d’ESO (ús principal); Batxillerat amb la incertesa dels multímetres |
| Matèria | Física i Química |
| Durada orientativa | Una sessió de 50 minuts |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital, calculadora i paper mil·limetrat per al nivell lliure |
| Coneixements previs | Circuit, tensió, intensitat i resistència; pas de mA a A |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat (focus a cada born i a cada comandament) |

## Com funciona la pràctica

Al banc hi ha una font d’alimentació de 0 a 12 V amb el seu comandament i interruptor, un portaresistències amb pinces, dos multímetres amb selector giratori i borns COM, VΩ i mA, cables de colors, una capsa amb les resistències i una lupa de 5 augments per llegir el codi de colors. Al nivell lliure hi ha a més una bombeta de llanterna de 6 V per al repte final.

- Els cables s’arrosseguen de born a born.
- El selector de cada multímetre es gira fins a la funció i l’escala.
- El comandament de la font puja la tensió; la font s’encén amb el seu interruptor.
- La resistència s’escalfa si es passa de la seva potència (1/4 W) i acaba cremant-se.
- El multímetre fos i la resistència cremada es porten al prestatge del tècnic, que en dona uns altres de nous.

### Dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix set passos amb un quadern. Resistències A (100 Ω), B (220 Ω) i C (470 Ω) | El tècnic corregeix el quadern i anota a l’informe les errades de muntatge (cables canviats amb la font encesa, fusible fos, resistència cremada) |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb la seva resistència numerada (de l’1 al 30); full sense corregir, gràfica i CSV. Repte final: la bombeta de 6 V | Res. Corregeix el professorat amb la clau d’aquesta guia |

Els set passos són: llegir el codi de colors; muntar en sèrie amb la font apagada (font, amperímetre en mA i COM, i resistència); connectar el voltímetre en paral·lel; revisar selectors i borns i encendre; prendre cinc mesures de V i I sense passar de 4 V; calcular V / I i fer la gràfica; comparar amb el codi de colors i mesurar R amb l’ohmímetre, amb la font apagada.

A Batxillerat s’afegeix la incertesa de cada multímetre (V: 0,5 % + 2 dígits; I: 1,2 % + 2 dígits) i la de R.

### Errors amb conseqüències

| Error | Què passa |
| --- | --- |
| Amperímetre en paral·lel amb la resistència | Curtcircuit per l’amperímetre: es fon el fusible de mA |
| Voltímetre en sèrie | Gairebé no hi passa corrent: l’amperímetre marca 0 |
| Cable al born equivocat o selector en una altra funció | El multímetre no mesura el que s’espera |
| Escala massa baixa | Fora d’escala: es comença per l’alta i es baixa |
| Passar de 4 V amb resistències petites | La resistència d’1/4 W s’escalfa i es crema; amb la de 100 Ω, a partir d’uns 5 V |
| Canviar cables amb la font encesa | Queda anotat a l’informe |
| Mesurar amb l’ohmímetre dins del circuit o amb la font encesa | La mesura no val |
| I en mA en calcular R | R surt mil vegades més petita |

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-ohm/?nivel=libre |
| `resistencia=N` | Resistència: A, B o C al guiat; de l’1 al 30 al lliure | …/practica-ohm/?nivel=libre&resistencia=7 |
| `curso=eso` o `bach` | Batxillerat: incertesa dels multímetres i de R | …/practica-ohm/?nivel=guiada&curso=bach |

## Clau de les resistències

Per corregir el nivell lliure. Totes són d’1/4 W. «Valor real» és el que té de veritat la peça i el que surt en mesurar (amb el pendent o amb l’ohmímetre); totes són dins de la seva tolerància. Es dona també la intensitat amb 4,0 V i la tensió màxima abans de passar d’1/4 W (V = √(P · R)).

| Resistència | Bandes | Valor nominal | Valor real (Ω) | I amb 4,0 V (mA) | V màxima (V) | Dins de la tolerància? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | marró, gris, marró, or | 180 ± 5 % | 176,3 | 22,7 | 6,6 | sí |
| 2 | taronja, blanc, marró, or | 390 ± 5 % | 402,1 | 9,9 | 10,0 | sí |
| 3 | marró, negre, vermell, or | 1000 ± 5 % | 978,0 | 4,1 | 15,6 | sí |
| 4 | marró, vermell, marró, or | 120 ± 5 % | 122,9 | 32,5 | 5,5 | sí |
| 5 | blau, gris, marró, or | 680 ± 5 % | 661,5 | 6,0 | 12,9 | sí |
| 6 | groc, violeta, marró, or | 470 ± 5 % | 484,6 | 8,3 | 11,0 | sí |
| 7 | vermell, violeta, marró, or | 270 ± 5 % | 263,8 | 15,2 | 8,1 | sí |
| 8 | marró, verd, marró, or | 150 ± 5 % | 147,6 | 27,1 | 6,1 | sí |
| 9 | verd, blau, marró, or | 560 ± 5 % | 571,2 | 7,0 | 11,9 | sí |
| 10 | gris, vermell, marró, or | 820 ± 5 % | 796,4 | 5,0 | 14,1 | sí |
| 11 | marró, negre, marró, or | 100 ± 5 % | 102,7 | 38,9 | 5,1 | sí |
| 12 | taronja, taronja, marró, plata | 330 ± 10 % | 351,4 | 11,4 | 9,4 | sí |
| 13 | vermell, vermell, marró, or | 220 ± 5 % | 214,9 | 18,6 | 7,3 | sí |
| 14 | marró, negre, vermell, or | 1000 ± 5 % | 1031,0 | 3,9 | 16,1 | sí |
| 15 | marró, negre, marró, or | 100 ± 5 % | 97,2 | 41,2 | 4,9 | sí |
| 16 | vermell, vermell, marró, or | 220 ± 5 % | 226,4 | 17,7 | 7,5 | sí |
| 17 | taronja, taronja, marró, or | 330 ± 5 % | 338,4 | 11,8 | 9,2 | sí |
| 18 | groc, violeta, marró, or | 470 ± 5 % | 458,3 | 8,7 | 10,7 | sí |
| 19 | blau, gris, marró, or | 680 ± 5 % | 702,8 | 5,7 | 13,3 | sí |
| 20 | marró, vermell, marró, or | 120 ± 5 % | 117,4 | 34,1 | 5,4 | sí |
| 21 | taronja, blanc, marró, or | 390 ± 5 % | 381,7 | 10,5 | 9,8 | sí |
| 22 | marró, verd, marró, or | 150 ± 5 % | 153,9 | 26,0 | 6,2 | sí |
| 23 | verd, blau, marró, or | 560 ± 5 % | 543,6 | 7,4 | 11,7 | sí |
| 24 | vermell, violeta, marró, or | 270 ± 5 % | 278,5 | 14,4 | 8,3 | sí |
| 25 | gris, vermell, marró, plata | 820 ± 10 % | 762,0 | 5,2 | 13,8 | sí |
| 26 | marró, gris, marró, or | 180 ± 5 % | 184,8 | 21,6 | 6,8 | sí |
| 27 | marró, negre, vermell, or | 1000 ± 5 % | 1012,0 | 4,0 | 15,9 | sí |
| 28 | blau, gris, marró, or | 680 ± 5 % | 668,9 | 6,0 | 12,9 | sí |
| 29 | taronja, blanc, marró, or | 390 ± 5 % | 395,2 | 10,1 | 9,9 | sí |
| 30 | groc, violeta, marró, or | 470 ± 5 % | 476,1 | 8,4 | 10,9 | sí |

Resistències del nivell guiat: A (marró, negre, marró, or; 100 Ω ± 5 %; real 101,3 Ω), B (vermell, vermell, marró, or; 220 Ω; real 223,0 Ω) i C (groc, violeta, marró, or; 470 Ω; real 462,5 Ω).

**Repte de la bombeta (nivell lliure).** La bombeta de llanterna de 6 V i 100 mA no compleix la llei d’Ohm: el seu filament de tungstè augmenta la resistència en escalfar-se. En fred mesura uns 8 Ω amb l’ohmímetre; amb 1 V hi passen uns 34 mA (R ≈ 29 Ω) i amb 6 V, 100 mA (R = 60 Ω). La gràfica V–I es corba cap amunt.

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 3r d’ESO: la llei d’Ohm

*14–15 anys · 9th grade als EUA · Year 10 al Regne Unit*

**Sabers bàsics.** Bloc E, «L’energia»: «Naturalesa elèctrica de la matèria: electrització dels cossos i els circuits elèctrics. […] L’electricitat com a moviment de càrregues elèctriques. Llei d’Ohm. Circuits elèctrics bàsics».

**Proposta (50 min), amb `curso=eso`.** Pregunta inicial: «Com es connecta un amperímetre? I un voltímetre?». Nivell guiat per parelles amb la resistència A. Posada en comú: per què el pendent de la recta és R? La resistència és dins de la seva tolerància? En una altra sessió, el nivell lliure amb una resistència diferent per a cada alumne i el repte de la bombeta.

### Batxillerat: mesures amb la seva incertesa

*16–18 anys · 11th i 12th grade als EUA · Year 12 i 13 al Regne Unit*

Amb `curso=bach`, cada lectura porta la incertesa del multímetre (V: 0,5 % + 2 dígits; I: 1,2 % + 2 dígits), R es dona amb u(R) i es decideix si el valor mesurat és compatible amb el nominal i la seva tolerància. Útil com a repàs de circuits i del tractament de dades.

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Muntatge | Amperímetre en sèrie (mA i COM), voltímetre en paral·lel (VΩ i COM), canvis amb la font apagada |
| Mesures | Cinc parells repartits sense passar de 4 V, amb la seva unitat |
| Gràfica | V davant d’I amb I en ampers, recta per l’origen i pendent ben calculat |
| Resultat | R a menys d’un 2 % del valor real de la clau i comparació amb la tolerància |
| Conclusió | Explica què diu la llei d’Ohm i per què la bombeta no la compleix |

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «El corrent es gasta a la resistència» | La intensitat és la mateixa abans i després | Amperímetre a qualsevol punt de la sèrie |
| «L’amperímetre es connecta com el voltímetre» | Amperímetre en sèrie i voltímetre en paral·lel | Amperímetre en paral·lel: es fon el fusible |
| «Tot conductor compleix la llei d’Ohm» | Només els òhmics; la bombeta no | Repte de la bombeta |
| «Més tensió sempre és millor» | Una resistència té una potència màxima | La d’1/4 W s’escalfa i es crema |
| «El valor del codi és l’exacte» | És el nominal, amb una tolerància | Valor real mesurat davant del nominal |

## Simplificacions que convé conèixer

1. **Circuit resolt per anàlisi nodal** amb les resistències internes de cada aparell.
2. **Resistències** de valor fix que no canvia amb la temperatura (fins que es cremen).
3. **Bombeta** amb I = K · V<sup>0,6</sup>, un model senzill del filament.
4. **Incerteses** dels multímetres segons les seves especificacions típiques.
