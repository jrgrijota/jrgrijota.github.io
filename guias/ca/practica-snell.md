# Guia docent: pràctica de laboratori «Refracció: la llei de Snell»

## Fitxa ràpida

Pràctica de laboratori simulada en què un làser vermell de 650 nm travessa un semicilindre de metacrilat col·locat sobre un **disc òptic** graduat (Ø 260 mm, escala d’1°). Girant el disc, l’alumnat mesura els angles d’incidència i de refracció, descobreix què es manté constant, troba l’angle límit i calcula l’índex de refracció per dos camins. Amb **«El que no es veu»**, l’ona de llum, molt ampliada, travessa la cara plana: les crestes s’ajunten dins del metacrilat i l’ona gira. No és una explicació projectada, sinó una pràctica que fa cada alumne o cada parella: la simulació no dona cap angle, cal llegir-lo a l’escala. El seu ús principal és 4t d’ESO i Física de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-snell](https://simulaciencia.es/ca/simulacions/practica-snell/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-snell](https://simulaciencia.es/ca/guions/practica-snell/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | 4t d’ESO i Física de 2n de Batxillerat |
| Matèria | Física i Química, Física |
| Durada orientativa | Una sessió de 50 minuts amb el nivell guiat; una altra amb el nivell lliure i el guió |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital i calculadora científica (sinus i arcsinus) |
| Coneixements previs | Mesurar angles amb un transportador i la funció sinus |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat (focus a cada objecte); el disc gira de mig en mig grau |

## Com funciona la pràctica

Al banc hi ha un làser vermell amb la seva caixa de piles i interruptor, un disc òptic graduat que gira des d’un pom, un tac amb el semicilindre A (metacrilat) i altres peces, i una **vista ampliada 5 vegades** de l’escala que es porta al raig que es vol llegir. Amb el **llum de la sala** apagat es veuen els raigs sobre el disc i dins del metacrilat; a l’aire el feix no es veu.

- **Els dos angles es compten des de la normal** (la línia vermella del 0), no des de la cara plana.
- El raig **reflectit** es dibuixa amb la seva brillantor real (Fresnel): un 4 % a 30°, que va creixent fins a endur-se tota la llum passat l’angle límit.
- El semicilindre es pot **girar** perquè la llum entri per la cara corba i trobar l’angle límit.

### Dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix deu passos amb un quadern en pantalla. Semicilindre A (metacrilat, n = 1,49) i, per al repte final, la peça B (vidre, n = 1,52) | Un tècnic revisa cada valor i detecta, per exemple, l’angle mesurat des de la superfície (90° − r) |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb el metacrilat i la seva peça numerada (de l’1 al 20), d’índex desconegut | Res. Corregeix el professorat amb la clau d’aquesta guia |

Els deu passos del nivell guiat són:

1. Col·locar el semicilindre.
2. Disc a 0°: es desvia la llum?
3. Girar el disc de 10 en 10° fins a 70° i llegir l’angle de refracció.
4. Comparar les mesures: què es manté igual d’una fila a l’altra?
5. Mirar la llum que torna: l’angle del reflectit.
6. Encendre «El que no es veu».
7. Calcular l’índex de refracció: a l’ESO, la mitjana dels quocients sin i / sin r; al Batxillerat, el pendent de la recta sin i davant de sin r.
8. Girar el semicilindre i buscar l’angle límit L.
9. Calcular n = 1 / sin L i comparar-lo amb el pas 7.
10. Repte: mesurar l’índex de la peça B, amb el mètode que es triï.

### Errors amb conseqüències

| Error | Què passa |
| --- | --- |
| Mesurar l’angle des de la cara plana | S’apunta 90° − r: els quocients surten absurds. El tècnic ho detecta |
| Llegir sense la vista ampliada | Error de fins a 1° en cada angle |
| Calcular i / r en lloc de sin i / sin r | El quocient creix amb l’angle: no és constant |
| Calculadora en radiants | Els sinus surten sense sentit (fins i tot negatius) |
| Buscar l’angle límit amb la llum entrant per la cara plana | No hi ha reflexió total: cal girar el semicilindre |

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-snell/?nivel=libre |
| `pieza=N` | Peça: `M` (metacrilat) o de l’1 al 20 al nivell lliure | …/practica-snell/?nivel=libre&pieza=7 |
| `fijo=1` | No deixa canviar de peça | …/practica-snell/?nivel=libre&pieza=7&fijo=1 |
| `curso=eso` o `bach` | ESO: mitjana dels quocients. Batxillerat: pendent de la recta sin i–sin r | …/practica-snell/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual (clar, fosc o contrast alt) | …/practica-snell/?tema=claro |

## Clau de les peces

Per corregir el nivell lliure. Índexs a 650 nm, d’1,41 a 1,72, sense dos d’iguals. Es donen els angles de refracció per a i = 30° i 60° i l’angle límit, L = arcsin (1 / n). Com que els angles es llegeixen amb ± 0,5°, n ha de sortir dins de ± 0,02.

| Peça | n | r amb i = 30° | r amb i = 60° | Angle límit L |
| --- | --- | --- | --- | --- |
| M (metacrilat) | 1,49 | 19,6° | 35,5° | 42,2° |
| 1 | 1,41 | 20,8° | 37,9° | 45,2° |
| 2 | 1,44 | 20,3° | 37,0° | 44,0° |
| 3 | 1,46 | 20,0° | 36,4° | 43,2° |
| 4 | 1,47 | 19,9° | 36,1° | 42,9° |
| 5 | 1,50 | 19,5° | 35,3° | 41,8° |
| 6 | 1,51 | 19,3° | 35,0° | 41,5° |
| 7 | 1,53 | 19,1° | 34,5° | 40,8° |
| 8 | 1,54 | 18,9° | 34,2° | 40,5° |
| 9 | 1,55 | 18,8° | 34,0° | 40,2° |
| 10 | 1,56 | 18,7° | 33,7° | 39,9° |
| 11 | 1,57 | 18,6° | 33,5° | 39,6° |
| 12 | 1,58 | 18,4° | 33,2° | 39,3° |
| 13 | 1,59 | 18,3° | 33,0° | 39,0° |
| 14 | 1,61 | 18,1° | 32,5° | 38,4° |
| 15 | 1,62 | 18,0° | 32,3° | 38,1° |
| 16 | 1,64 | 17,8° | 31,9° | 37,6° |
| 17 | 1,65 | 17,6° | 31,7° | 37,3° |
| 18 | 1,67 | 17,4° | 31,2° | 36,8° |
| 19 | 1,69 | 17,2° | 30,8° | 36,3° |
| 20 | 1,72 | 16,9° | 30,2° | 35,5° |

La peça B del repte del nivell guiat és vidre: n = 1,52, r = 19,2° amb i = 30° i L = 41,1°.

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: la refracció de la llum

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** El currículum de Madrid per a 4t d’ESO tracta la llum al bloc E («La llum i el so com a ones que transfereixen energia»); la pràctica treballa sobretot el bloc A, «Les destreses científiques bàsiques»: «La mesura i el seu error. Anàlisi de dades experimentals».

**Proposta (50 min), amb `curso=eso`.** Pregunta inicial: «La llum es desvia sempre que canvia de medi?». Nivell guiat per parelles: la llum a 0° surt recta, la taula amb i / r (que creix) i sin i / sin r (que no), «El que no es veu» i l’angle límit com a fibra òptica.

### Física de 2n de Batxillerat: lleis de la refracció

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc C, «Vibracions i ones»: «Velocitat de propagació de la llum. Índex de refracció», «Fenòmens lluminosos: reflexió i refracció de la llum i les seves lleis».

**Proposta.** Amb `curso=bach`, la recta sin i davant de sin r per l’origen amb pendent n, l’índex per dos camins (pendent i angle límit), la longitud d’ona dins del metacrilat (650 / 1,49 = 436 nm) i la velocitat de la llum en ell (c / n = 2,0 · 10⁸ m/s). En una altra sessió, el nivell lliure amb la peça numerada.

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Procediment | Angles mesurats des de la normal amb la vista ampliada; semicilindre centrat; semicilindre girat per a l’angle límit |
| Dades | Angles amb mig grau, sinus amb tres xifres |
| Resultat | n dins de ± 0,02 de la clau pels dos camins |
| Conclusió | Explica què es manté constant i per què la llum es desvia cap a la normal en entrar al metacrilat |

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «L’angle es mesura des de la superfície» | Es mesura des de la normal | El tècnic detecta 90° − r |
| «La llum sempre es desvia en canviar de medi» | A 0° surt recta | Pas 2 |
| «L’angle refractat és proporcional a l’incident» | El que és constant és sin i / sin r | La columna i / r creix; sin i / sin r, no |
| «O entra o es reflecteix: tot o res» | Sempre hi ha un reflectit feble, que creix amb l’angle | El reflectit amb la seva brillantor real |
| «En un material dens la llum va més de pressa» o «canvia de color» | Va més a poc a poc i la seva longitud d’ona s’escurça; el color (la freqüència) no canvia | «El que no es veu»: les crestes s’ajunten |
| «En la reflexió total la llum es queda dins» | Surt sencera per la cara corba | El raig reflectit passat l’angle límit |

## Simplificacions que convé conèixer

1. **Llum monocromàtica** de 650 nm: no hi ha dispersió.
2. **Semicilindre perfecte i centrat:** la llum travessa la cara corba sense desviar-se, sempre per la normal.
3. **Reflectància de Fresnel** per a llum no polaritzada.
4. **Disc de mig en mig grau.** Les mesures ballen només per la lectura de l’escala (± 0,5°).
5. **«El que no es veu»** és un dibuix de l’ona molt ampliat, no a escala.
