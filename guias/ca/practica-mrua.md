# Guia docent: pràctica de laboratori «MRUA amb fotoportes»

## Fitxa ràpida

Pràctica de laboratori simulada en què un carretó baixa per un carril inclinat: el deixa anar un electroimant i una **fotoporta** amb comptador digital mesura quant triga a arribar-hi (t) i quant triga la seva bandera de 10,0 mm a creuar el feix (Δt). L’alumnat col·loca la fotoporta en diverses posicions, construeix les gràfiques x–t, x–t² i v–t, calcula l’acceleració i comprova que el moviment és uniformement accelerat. Al final posa a prova el seu resultat col·locant la fotoporta on el carretó trigui exactament 1,500 s. No és una explicació projectada, sinó una pràctica que fa cada alumne o cada parella: la simulació no dona la posició ni l’acceleració, i l’únic soroll és el de l’electroimant, com al laboratori. El seu ús principal és 4t d’ESO i 1r de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/practica-mrua](https://simulaciencia.es/ca/simulacions/practica-mrua/) |
| Guió de l’alumnat | [simulaciencia.es/ca/guions/practica-mrua](https://simulaciencia.es/ca/guions/practica-mrua/), en Word i LibreOffice per adaptar-lo, i en PDF |
| Cursos | 4t d’ESO i 1r de Batxillerat |
| Matèria | Física i Química |
| Durada orientativa | Una sessió de 50 minuts amb el nivell guiat; una altra amb el nivell lliure i el guió |
| Agrupament | Individual o per parelles, amb un ordinador o tauleta per grup |
| Material | Navegador, sense instal·lar res. El guió imprès o en digital, calculadora i paper mil·limetrat per al nivell lliure |
| Coneixements previs | Velocitat mitjana, equacions del MRUA, aïllar en una fórmula i gràfiques de proporcionalitat directa |
| Accessibilitat | Es fa servir amb el ratolí, amb el dit o amb el teclat (focus a cada objecte); DEIXA ANAR també amb la barra espaiadora |

## Com funciona la pràctica

Al banc hi ha un perfil d’alumini d’1 m amb escala impresa, recolzat sobre un tac de fusta que li dona la inclinació, un carretó de dinàmica amb una bandera de 10,0 mm i un índex vermell, un electroimant a dalt amb el botó **DEIXA ANAR**, una fotoporta de forquilla que llisca pel carril amb un comptador digital (t i Δt), dues peses de 100 g i una lupa que amplia 6 vegades l’escala. Al moble, un botó encén les **fotos cada 0,1 s** de l’última baixada, com una foto estroboscòpica.

- La fotoporta s’arrossega pel carril; la seva posició es llegeix amb la lupa sobre el seu índex.
- DEIXA ANAR allibera el carretó; si es toca, torna a pujar a l’electroimant.
- El pilot de la fotoporta s’encén mentre la bandera tapa el feix.
- **Les distàncies es compten des de la sortida** (l’índex del carretó subjectat, a 10,0 cm de l’escala), no des del zero de l’escala.

### Dos nivells

| Nivell | Què fa l’alumnat | Què comprova la simulació |
| --- | --- | --- |
| Guiada (pas a pas) | Segueix nou passos amb un quadern en pantalla. Rampes A, B i C (tacs de 5,0, 7,0 i 4,0 cm) | Un tècnic revisa cada valor (unitats, xifres, x mesurada des de la sortida, t repetit) i ensenya la tira del comptador |
| Lliure (amb guió) | Segueix el guió de l’alumnat amb la seva rampa numerada (de l’1 al 30), fa les gràfiques en paper i calcula a | Res. Corregeix el professorat amb la clau d’aquesta guia |

Els nou passos del nivell guiat són:

1. Veure on surt el carretó.
2. Fotoporta a uns 20 cm: deixar-lo anar tres vegades.
3. Velocitat en passar per la fotoporta: v = 0,0100 m / Δt.
4. Quatre posicions més, fins a 90 cm de la sortida.
5. Baixa més de pressa amb més massa? Les dues peses de 100 g.
6. Representar x davant de t i després davant de t², i traçar la recta.
7. Calcular l’acceleració: el pendent de x–t² és a / 2.
8. La velocitat davant del temps, amb les fotos cada 0,1 s.
9. Repte: que trigui 1,500 s («Clavat!»).

A l’ESO la recta es traça a ull per l’origen. Al Batxillerat, per mínims quadrats amb la seva incertesa, v es representa a t + Δt/2 i es compara a amb g · h / L.

### Errors amb conseqüències

| Error | Què passa |
| --- | --- |
| Apuntar com a x la lectura de l’escala | x surt 10,0 cm llarga: la recta x–t² no passa per l’origen i el pendent canvia |
| Prendre x / t com la velocitat | Surt la meitat de la velocitat en passar per la fotoporta; a la gràfica v–t aquests punts segueixen una recta amb la meitat de pendent |
| Confondre t i Δt | El tècnic ho detecta; en paper, la velocitat surt absurda |
| Fer servir Δt en ms sense passar-lo a segons | v surt mil vegades més petita |
| Llegir la fotoporta sense la lupa | Error d’uns quants mil·límetres en x |
| Mesurar una sola vegada | L’electroimant deixa anar amb 0,6–2,4 ms de retard: els temps ballen en les mil·lèsimes i convé repetir |

### Repartir la pràctica ja preparada

| Paràmetre | Efecte | Exemple |
| --- | --- | --- |
| `nivel=libre` o `guiada` | Obre el nivell lliure o el guiat | simulaciencia.es/ca/simulacions/practica-mrua/?nivel=libre |
| `rampa=N` | Rampa: de l’1 al 30 al nivell lliure, A, B o C al guiat | …/practica-mrua/?nivel=libre&rampa=7 |
| `fijo=1` | No deixa canviar de rampa | …/practica-mrua/?nivel=libre&rampa=7&fijo=1 |
| `curso=eso` o `bach` | Al Batxillerat, mínims quadrats, v a t + Δt/2 i comparació amb g · h / L | …/practica-mrua/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` o `contraste` | Tema visual (clar, fosc o contrast alt) | …/practica-mrua/?tema=claro |

## Clau de les rampes

Per corregir el nivell lliure. L’acceleració és a = g · (h / L − μ) · m / (m + m<sub>rot</sub>), amb L = 1,000 m entre suports, g = 9,80 m/s², m = 250 g i m<sub>rot</sub> = 1,5 g (les rodes); el fregament μ canvia una mica d’un carril a un altre (de 0,0020 a 0,0032). L’alumnat s’hi ha d’acostar a ± 1 % amb una recta ben traçada. Es dona també el temps fins a x = 50,0 cm (sense el retard de l’electroimant, que hi suma de 0,6 a 2,4 ms) i la posició de la fotoporta, des de la sortida, per al repte d’1,500 s.

| Rampa | h (cm) | a (m/s²) | t per a x = 50,0 cm (s) | x per a t = 1,500 s (cm) |
| --- | --- | --- | --- | --- |
| 1 | 4,4 | 0,401 | 1,579 | 45,1 |
| 2 | 5,8 | 0,544 | 1,356 | 61,2 |
| 3 | 7,2 | 0,672 | 1,220 | 75,6 |
| 4 | 8,6 | 0,814 | 1,108 | 91,6 |
| 5 | 4,0 | 0,359 | 1,669 | 40,4 |
| 6 | 5,4 | 0,501 | 1,413 | 56,4 |
| 7 | 6,8 | 0,643 | 1,247 | 72,3 |
| 8 | 8,2 | 0,772 | 1,138 | 86,9 |
| 9 | 3,6 | 0,329 | 1,743 | 37,0 |
| 10 | 5,0 | 0,458 | 1,478 | 51,5 |
| 11 | 6,4 | 0,600 | 1,291 | 67,5 |
| 12 | 7,8 | 0,729 | 1,171 | 82,0 |
| 13 | 3,2 | 0,286 | 1,870 | 32,2 |
| 14 | 4,6 | 0,429 | 1,527 | 48,3 |
| 15 | 6,0 | 0,557 | 1,340 | 62,7 |
| 16 | 7,4 | 0,700 | 1,195 | 78,8 |
| 17 | 8,8 | 0,828 | 1,099 | 93,2 |
| 18 | 4,2 | 0,386 | 1,610 | 43,4 |
| 19 | 5,6 | 0,514 | 1,395 | 57,8 |
| 20 | 7,0 | 0,657 | 1,234 | 73,9 |
| 21 | 8,4 | 0,799 | 1,119 | 89,9 |
| 22 | 3,8 | 0,343 | 1,707 | 38,6 |
| 23 | 5,2 | 0,485 | 1,436 | 54,6 |
| 24 | 6,6 | 0,614 | 1,276 | 69,1 |
| 25 | 8,0 | 0,756 | 1,150 | 85,0 |
| 26 | 3,4 | 0,300 | 1,826 | 33,8 |
| 27 | 4,8 | 0,442 | 1,504 | 49,7 |
| 28 | 6,2 | 0,585 | 1,307 | 65,8 |
| 29 | 7,6 | 0,713 | 1,184 | 80,2 |
| 30 | 3,0 | 0,271 | 1,921 | 30,5 |

Les rampes del nivell guiat són A (h = 5,0 cm, a = 0,463 m/s², repte a x = 52,1 cm), B (7,0 cm, 0,658 m/s², 74,0 cm) i C (4,0 cm, 0,365 m/s², 41,1 cm).

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de Física i Química de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: el moviment uniformement accelerat

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers bàsics.** Bloc D, «La interacció»: «Predicció i comprovació, utilitzant l’experimentació i el raonament matemàtic, de les principals magnituds, equacions i gràfiques que descriuen el moviment d’un cos […]. Moviment rectilini uniformement accelerat». Bloc A: «La mesura i el seu error. Anàlisi de dades experimentals».

**Proposta (50 min), amb `curso=eso`.**

1. **Pregunta inicial (5 min).** «Si el carretó triga 1 s a recórrer 20 cm, quant trigarà a recórrer-ne 40?». Molts diuen 2 s.
2. **Nivell guiat per parelles (35 min).** Passos 1 a 8, amb la gràfica x–t (corba) i la de x–t² (recta).
3. **Repte i posada en comú (10 min).** Qui ha clavat l’1,500 s? Per què x / t no és la velocitat en passar per la fotoporta?

### 1r de Batxillerat: cinemàtica amb incertesa

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers bàsics.** Bloc D, «Cinemàtica»: «Variables cinemàtiques: posició, desplaçament, velocitat mitjana i instantània, acceleració», «Estudi i elaboració de gràfiques de moviments a partir d’observacions experimentals i/o simulacions interactives», «Estudi dels moviments rectilini i uniforme, rectilini uniformement accelerat […]». Bloc E, «Estàtica i dinàmica», si es compara a amb g · sin θ.

Amb `curso=bach` l’ajust és per mínims quadrats amb a ± u(a), la velocitat instantània se situa a t + Δt/2 (l’instant mitjà del pas de la bandera) i es compara a amb g · h / L: la diferència, d’un 4 a un 8 % segons la rampa, s’explica amb el fregament i la inèrcia de les rodes. A la segona sessió, el nivell lliure amb el guió.

## Avaluació

| Criteri | Què s’observa |
| --- | --- |
| Procediment | x mesurada des de la sortida amb la lupa, tres mesures a la primera posició i posicions ben repartides |
| Dades | Temps amb mil·lèsimes, velocitats amb v = 0,0100 m / Δt i unitats a cada columna |
| Gràfiques | x–t corba, x–t² recta per l’origen, v–t recta; eixos retolats i escala ben triada |
| Resultat | a dins d’un 1–2 % de la clau i fotoporta del repte a menys d’1 cm del seu lloc |
| Conclusió | Explica per què és un MRUA i per què la massa no canvia l’acceleració |

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «x / t és la velocitat» | És la velocitat mitjana; en passar per la fotoporta va gairebé al doble | Comparar x / t amb 0,0100 m / Δt; a v–t, recta amb la meitat de pendent |
| «Doble temps, doble camí» | Al MRUA, doble temps, camí quàdruple | La gràfica x–t es corba; la de x–t² és una recta |
| «La gràfica és un dibuix del camí» | El carril és recte i la gràfica x–t és corba | Totes dues alhora a la pantalla |
| «Amb més massa baixa més de pressa» | L’acceleració gairebé no canvia: amb 200 g més, el temps canvia en mil·lèsimes | Pas 5, amb les dues peses |
| «Si v = 0, a = 0» | En sortir v = 0, però ja accelera | La recta v–t té el mateix pendent des del principi |
| «Cada dècima recorre el mateix» | Cada dècima recorre més que l’anterior, i sempre el mateix de més | Fotos cada 0,1 s |

## Simplificacions que convé conèixer

1. **Fregament de rodolament constant** (μ ≈ 0,0025) i sense fregament amb l’aire.
2. **Inèrcia de les rodes** com una massa equivalent d’1,5 g.
3. **Electroimant** amb un retard a l’atzar de 0,6 a 2,4 ms: és l’únic que fa ballar els temps. No hi ha cap altre soroll amagat.
4. **Fotoporta ideal.** El feix és una línia i el comptador mesura en dècimes de mil·lisegon.
