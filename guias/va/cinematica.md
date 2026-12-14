# Guia docent: Gràfiques del moviment

## Fitxa ràpida

La simulació Gràfiques del moviment posa un cotxe o una persona en un carrer recte, amb una cinta mètrica a la vorera que fa d’eix x, i dibuixa alhora les seues gràfiques posició–temps (x‑t), velocitat–temps (v‑t) i acceleració–temps (a‑t), sempre a la vista. Servix per aprendre a llegir i construir gràfiques del moviment rectilini uniforme (MRU) i uniformement accelerat (MRUA): què vol dir el pendent, què vol dir l’àrea i què indica el signe. Té tres modes: «Explorar», amb exemples de la vida diària; «Copia la gràfica», amb 10 gràfiques que cal reproduir construint el moviment per trams, i «Mou-lo tu», per moure el mòbil amb la mà i veure la gràfica del propi moviment. El seu ús principal és al bloc de 1r a 3r d’ESO (gràfiques del MRU, posició, desplaçament i velocitat) i a 4t d’ESO (MRU i MRUA).

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-cinematica](https://jrgrijota.github.io/simulacion-cinematica/?lang=va) |
| Cursos | 1r a 3r d’ESO i 4t d’ESO |
| Matèria | Física i Química |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada; «Copia la gràfica», una sessió sencera |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. Per explicar és millor una pantalla gran, on es veuen alhora el carrer i les tres gràfiques. En pantalles estretes tot passa a una columna (escena, controls, tauler d’estat i gràfiques). «Mou-lo tu» funciona millor amb el dit en una tauleta o a la pissarra digital |
| Coneixements previs | Llegir un punt en uns eixos cartesians. Per a 4t d’ESO, la velocitat com a quocient entre desplaçament i temps |
| Accessibilitat | Quatre temes visuals (SimulaCiencia, Fosc, Clar i Alt contrast) al botó «Ajustos» (la roda dentada) i pantalla completa. «Ritme» ¼, ½, 1 i 2, i botons ⏮ i ⏭ per anar pas a pas, de 0,1 s en 0,1 s. Es fa servir amb el teclat: barra d’espai per iniciar o pausar, «,» i «.» per al pas a pas, R per reiniciar, Esc per tancar una gràfica ampliada o un tauler i ← → per moure el mòbil a «Mou-lo tu». Els canvis importants (s’atura, gira cua, resultat d’un repte) es llegixen en veu alta amb el lector de pantalla |

## Com funciona la simulació

La pantalla és una escena amb dues zones. A l’esquerra, un carrer recte amb el mòbil i, a sota, els controls del mode triat. A la dreta, un tauler d’estat i les tres gràfiques.

Al carrer, la cinta mètrica de la vorera és l’eix x: va de −20 a 100 m, amb l’«origen» a 0 i el «sentit +» cap a la dreta. Una línia discontínua baixa del mòbil a la cinta i un rètol diu «x = … m». Cada segon el mòbil deixa una marca ▼ a la cinta, amb el segon que li correspon. Sobre el mòbil hi van una fletxa verda, la velocitat, i una fletxa rosa, l’acceleració; la seua longitud és proporcional al valor i el seu sentit és el del vector (amb a = 0 no hi ha fletxa rosa). A dalt a la dreta hi ha un cronòmetre i, a «Explorar» i «Mou-lo tu», un velocímetre (en pantalla ampla) que marca la rapidesa, és a dir, el valor de la velocitat sense signe, en km/h. El cotxe i la persona es dibuixen més grans que a escala, i el fons (el semàfor amb la seua línia de detenció a x = 32 m, el banc, el quiosc) canvia amb l’exemple o el repte.

El tauler d’estat té una etiqueta («A PUNT», «AVANÇA», «TORNA», «ARRENCA», «ACCELERA», «FRENA», «ATURAT», «S’ATURA», «S’ATURA UN INSTANT», «FI» o «FINAL DE LA CINTA»), una o dues frases que expliquen què passa i les dades de l’instant: t, x, v (amb la rapidesa en km/h al costat), a, «recorregut» (tots els metres caminats) i Δx (el desplaçament).

Les tres gràfiques compartixen el temps, de 0 a 20 s, i una línia vertical de l’instant que s’arrossega amb el ratolí o el dit, o es mou amb els botons − i + d’«Instant» (d’1 s en 1 s). Les escales són fixes per poder comparar moviments: x de −20 a 100 m i a de −3 a 3 m/s²; la de v va de −10 a 10 m/s i creix sola si la velocitat se’n surt. Cada gràfica es pot ampliar sobre el carrer amb el botó ⤢ i es tanca amb ✕ o amb Esc.

La barra de dalt té els tres modes, «?» (el tauler «Què es veu a les gràfiques?»), «Equacions i taula», «★ Reptes», «Ajustos» i la pantalla completa. A sota, una fila amb «Moviment» (o «Nivell»), «Mòbil» («Cotxe» o «Persona»), una frase que resumix què passa, «Enllaç per a classe» i «Reinicia».

| Mode | Què es fa |
| --- | --- |
| Explorar | Triar «MRU» o «MRUA» i ajustar «Posició x₀» (−20 a 100 m), «Velocitat v» o «Velocitat v₀» (−10 a 10 m/s, de 0,5 en 0,5) i «Acceleració a» (−3 a 3 m/s², de 0,1 en 0,1), o triar un exemple a «Exemple:». En començar hi ha triat «Frena al semàfor». En MRUA, l’interruptor «S’atura a v = 0» fa que frene sense fer marxa enrere. Moure un control deixa l’exemple a «tria’n un». Els controls de reproducció són ⏮ «Inicia» ⏭ (el botó passa a «Pausa», «Continua» i «Repetix») i «Ritme» |
| Copia la gràfica | 10 gràfiques que cal reproduir construint el moviment per trams. El carril «Nivell» passa de «MRU · 2n d’ESO» (reptes 1 a 5) a «MRUA · 4t d’ESO» (reptes 6 a 10) i el desplegable de reptes permet triar-ne un, o «Lliure: construïx el teu moviment», sense gràfica que copiar. Cada repte té una petita història, una «Pista» i, en prémer «▶ Comprova», un missatge que diu si coincidix o on i per què se separen les gràfiques. Després de tres comprovacions fallides, «Pista» passa a «Solució», que omple els trams |
| Mou-lo tu | L’alumnat arrossega el mòbil pel carrer amb el ratolí o el dit, o amb ← → (amb Maj, més de pressa), durant 20 s, i veu la x‑t i la v‑t del seu propi moviment. A «Gràfica que cal seguir:» pot triar «1. Espera, avança i atura’t», «2. Anada i tornada» o «3. A poc a poc, de pressa i tornada» i provar de mantenir el mòbil dins d’una franja de ±3 m; el tauler dona el percentatge de temps «dins la franja». «Enregistra» (després, «Enregistra de nou») prepara un altre enregistrament, que comença sol tan bon punt es mou el mòbil |

Els exemples d’«Explorar» són, en MRU, «Persona que passeja (1,5 m/s)» i «Persona que corre (4 m/s)» (totes dues surten de x = 0), «Cotxe per un carrer (8,5 m/s ≈ 30 km/h)» (surt de x = −20 m i arriba al final de la cinta a t = 14,1 s), «Persona que torna cap a l’origen» (x₀ = 60 m, v = −2 m/s) i «Cotxe que fa marxa enrere (−2 m/s)» (x₀ = 50 m). En MRUA són «Cotxe que arrenca a poc a poc» (x₀ = −20 m, v₀ = 0, a = 0,5 m/s²), «Frena al semàfor» (v₀ = 10 m/s, a = −2 m/s², «S’atura a v = 0» activat) i «Frena i torna» (una persona amb v₀ = 3 m/s i a = −0,5 m/s², sense «S’atura a v = 0»).

A «Copia la gràfica» es posa primer «x₀ =» (i «v₀ =» en MRUA, que no es veu al nivell MRU). Després, cada tram (fins a quatre, amb «+ Tram» i ✕ per treure l’últim) té una durada, de 0,5 a 20 s, i un valor: la velocitat en MRU (−10 a 10 m/s, canvia de cop d’un tram a l’altre) i l’acceleració en MRUA (−3 a 3 m/s², la velocitat és contínua). El repte dona la gràfica objectiu amb una línia discontínua i la de l’alumne es dibuixa a sobre. Als reptes 5, 6, 9 i 10 la gràfica objectiu és la v‑t i l’enunciat diu d’on surt el mòbil, perquè la v‑t no ho indica. Si coincidix, aparix el segell «CLAVADA!», s’ombreja l’àrea sota la v‑t i el repte queda marcat amb ✓ al desplegable. Si l’alumnat fa servir «Solució», el repte no compta.

Hi ha tres segells a l’escena: «GIRA CUA!» (amb el subtítol «v = 0, però a = −0,5 m/s²»), quan el mòbil s’atura un instant i torna; «JUST A LA LÍNIA!», quan el cotxe s’atura a 0,5 m o menys de la línia del semàfor (x = 32 m), i «CLAVADA!», en copiar bé una gràfica. A més, una enganxina «simulaciencia.es» va al marge de l’escena.

A «Ajustos» es tria el tema visual i, a «Vista», estes ajudes:

- **«Fletxes de la velocitat i l’acceleració».** Activada en començar.
- **«Marques a la cinta cada segon».** Activada. Les marques ▼ queden a la mateixa distància en el MRU i cada cop més separades o més juntes en el MRUA.
- **«Pendent de la x‑t (la velocitat)».** Activada. Dibuixa la recta tangent a la x‑t a l’instant i la rotula «pendent: … m/s». Només es veu a «Explorar».
- **«Àrea sota la v‑t (el desplaçament)».** Desactivada. Ombreja l’àrea entre la v‑t i l’eix, fins a l’instant, i la rotula «àrea = Δx = … m». Funciona a «Explorar» i a «Copia la gràfica».
- **«Deixa el moviment anterior, en gris».** Activada. Conserva el recorregut anterior, en gris, per comparar-lo amb el nou. Només a «Explorar».
- **«Pausa en els moments clau (s’atura o gira cua)».** Activada. Atura la simulació quan el mòbil s’atura o canvia de sentit: el tauler diu «S’ATURA» o «S’ATURA UN INSTANT», aparix el segell «GIRA CUA!» i, a les gràfiques, «cim: v = 0» i «a = −0,5 m/s² ≠ 0». Amb «Continua» seguix.

Per anar a poc a poc, «Ritme» ¼ o ½ és una càmera lenta; amb l’animació en pausa, ⏮ i ⏭ (o les tecles «,» i «.») retrocedixen i avancen 0,1 s, i «Instant» − i + ho fan d’1 s en 1 s.

«Equacions i taula» escriu les equacions del moviment amb les dades d’aquell moment (per exemple, a «Frena al semàfor»: x = 10·t − 1·t², v = 10 − 2·t i a = −2 m/s², amb la nota que valen fins a t = 5,00 s, quan s’atura) i una taula de t, x, v i a cada segon, amb «Copia la taula» per enganxar-la en un full de càlcul. A «Copia la gràfica» dona una equació per tram, i a «Mou-lo tu», només la taula de valors mesurats. El botó «?» obre «Què es veu a les gràfiques?», amb el que diuen el pendent, l’àrea i el signe i cinc «Idees que solen confondre». «Enllaç per a classe» copia un enllaç que obre la simulació tal com és en aquell moment (mode, exemple o repte, valors, mòbil, ritme i, si no és 0, l’instant), per enganxar-lo a l’aula virtual o a la fitxa.

«★ Reptes» obre un tauler amb sis reptes de l’escena i el seu progrés: «Just a la línia» (aturar el cotxe a x = 32 m), «Gira cua» (que el mòbil s’ature un instant i torne amb l’acceleració sempre igual), «Negativa i cada cop més de pressa» (una velocitat negativa que augmenta de rapidesa), «Copia les cinc gràfiques de MRU», «Copia les cinc gràfiques de MRUA» i «Pols ferm» (seguir una gràfica a «Mou-lo tu» més del 80 % del temps). El que s’aconseguix es desa només en aquell navegador, i «↺ Esborra el que has aconseguit» ho esborra. Els reptes «Just a la línia», «Gira cua», «Negativa i cada cop més de pressa» i «Pols ferm» només compten si algú ha tocat l’escena amb el ratolí, el dit o el teclat: un enllaç que només posa en marxa l’animació no els dona per superats.

## Ús a cada curs

Al bloc de 1r a 3r d’ESO la simulació treballa les gràfiques x‑t i v‑t del MRU, la posició, el desplaçament, la distància recorreguda i la velocitat, i introduïx l’acceleració. A 4t d’ESO treballa les magnituds, les equacions i les gràfiques del MRU i del MRUA.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022). A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc.

El currículum català no anomena el MRU ni el MRUA: a 1r a 3r parla de les «característiques fonamentals del moviment» i a 4t, de les «magnituds, equacions i gràfiques principals» del moviment d’un cos. Les dues sessions de 1r a 3r es poden fer al mateix curs o separar-les.

### 1r a 3r d’ESO: gràfiques del MRU, posició i velocitat

*12–15 anys · 7th–9th grade als EUA · Year 8–10 al Regne Unit*

**Sabers.** Interacció: «Predicció de les característiques fonamentals del moviment dels objectes a partir dels conceptes de la cinemàtica, per formular hipòtesis sobre valors futurs d’estes magnituds, mitjançant l’ús del càlcul numèric elemental, la interpretació de gràfiques i el disseny, muntatge i anàlisi d’activitats experimentals com a eines de contrast de les hipòtesis relacionades amb el moviment dels objectes».

**Criteris d’avaluació.** 1.1 (analitzar conceptes, fenòmens i processos interpretant informació en diferents formats, com gràfics i taules), 1.2 (interpretar i predir el comportament de fenòmens quotidians relacionant-lo amb models, lleis i teories) i 3.1 (generar i usar dades de fonts i formats diversos per interpretar, validar i comunicar informació).

**Objectius.** Situar la posició respecte a un origen i un sentit positiu. Reconèixer que una gràfica x‑t no és el camí del mòbil. Llegir la velocitat d’un MRU com el pendent de la x‑t i com el valor d’una v‑t horitzontal. Interpretar els trams horitzontals (aturat) i descendents (torna, velocitat negativa). Distingir posició, desplaçament i distància recorreguda. Calcular la velocitat mitjana i comparar-la amb la instantània. Introduir l’acceleració com el canvi de velocitat a cada segon.

**Seqüència d’explicació, 1a sessió: gràfiques del MRU (15–20 min).**

1. Mode «Explorar», exemple «Persona que passeja (1,5 m/s)». A «Ajustos» estan activades des del principi «Marques a la cinta cada segon», «Pendent de la x‑t (la velocitat)», «Deixa el moviment anterior, en gris» i «Pausa en els moments clau». Abans de prémer «Inicia», preguntar quina forma tindrà la x‑t. La persona deixa marques ▼ a la mateixa distància, el tauler diu «AVANÇA» i la x‑t és una recta: 1,5 m més cada segon. Als 20 s és a x = 30 m.
2. Triar «Persona que corre (4 m/s)» a «Exemple:» i prémer «Inicia»: el passeig queda en gris. Les dues rectes surten del mateix punt: la més inclinada és la del mòbil més ràpid. Als 20 s és a x = 80 m. Amb l’animació en pausa, moure la línia de l’instant: la tangent marca sempre «pendent: 4,0 m/s».
3. Mirar la v‑t dels dos moviments: rectes horitzontals a 1,5 i a 4 m/s. En el MRU la velocitat no canvia; la a‑t és 0 tota l’estona i no hi ha fletxa rosa.
4. «Persona que torna cap a l’origen»: surt de x = 60 m amb v = −2 m/s i el tauler diu «TORNA». La x‑t baixa i la v‑t queda per sota de l’eix. Insistir-hi: la persona no «baixa», va cap a l’esquerra; el signe menys indica el sentit. Als 20 s és a x = 20 m.
5. Mode «Copia la gràfica», repte 3 «Parada al quiosc». Llegir la gràfica per trams: de 0 a 30 m en 6 s (5 m/s), 6 s aturat, de 30 a 50 m en 8 s (2,5 m/s). Construir els trams i prémer «▶ Comprova». Si s’oblida el tram aturat, el missatge ho assenyala («Cap a t = 6,5 s, el mòbil del repte està aturat i el teu es mou»); si falten segons al final, pregunta: «Has comptat els trams en què està aturat?».

**Seqüència d’explicació, 2a sessió: posició, desplaçament i velocitat (15–20 min).**

1. Mode «Copia la gràfica», repte 2 «Anada i tornada» (4 m/s durant 10 s i −4 m/s durant 10 s), resolt per l’alumnat o construït a «Lliure». Als 20 s, el tauler diu x = 0 m, «recorregut» 80 m i Δx = 0 m: la posició final és 0, el desplaçament és 0 m i la distància recorreguda és 80 m. La trajectòria és una recta; la gràfica x‑t és una «teulada», no el camí.
2. Repte 3 «Parada al quiosc»: velocitat mitjana en els 20 s = 50 m / 20 s = 2,5 m/s. Amb «Instant» (botons − i +) es veu que la velocitat instantània val 5, 0 i 2,5 m/s segons el tram. La mitjana no és la velocitat «de gairebé sempre».
3. Velocitat i rapidesa: mode «Explorar», «Cotxe que fa marxa enrere (−2 m/s)». La fletxa verda apunta cap a l’esquerra i v val −2,0 m/s; el velocímetre marca 7 km/h, perquè mesura la rapidesa, que és el valor sense signe. Comparar amb «Persona que corre (4 m/s)»: v = +4 m/s i rapidesa de 4 m/s (14 km/h).
4. Acceleració: «MRUA», exemple «Cotxe que arrenca a poc a poc» (surt aturat de x = −20 m amb a = 0,5 m/s²). La v‑t puja 0,5 m/s cada segon i les marques ▼ se separen cada cop més. Fer servir «Equacions i taula» per comprovar-ho: v = 0, 1, 2 i 3 m/s a t = 0, 2, 4 i 6 s.
5. Velocitat en km/h: amb «Cotxe per un carrer (8,5 m/s ≈ 30 km/h)» fer el canvi d’unitats (8,5 · 3,6 = 30,6 km/h; el tauler dona 31 km/h) i comprovar-ho amb el velocímetre. El cotxe arriba al final de la cinta a t = 14,1 s: «FINAL DE LA CINTA».
6. Reptes 1 a 5 de «Copia la gràfica» per a l’alumnat, per parelles.

### 4t d’ESO: MRU i MRUA

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La interacció: «Predicció i comprovació, utilitzant l’experimentació i el raonament logicomatemàtic, de les magnituds, equacions i gràfiques principals que descriuen el moviment d’un cos, per relacionar-lo amb situacions quotidianes i la millora de la qualitat de vida».

**Criteris d’avaluació.** 1.2 (interpretar i predir el comportament de fenòmens quotidians, argumentant-lo amb rigor d’acord amb models, lleis i teories), 2.2 (dissenyar procediments de recerca que impliquin la deducció, el treball experimental i el raonament logicomatemàtic), 3.1 (generar i usar dades de fonts i formats diversos, com taules i gràfiques) i 3.2 (utilitzar adequadament les unitats de mesura i les eines matemàtiques).

**Objectius.** Escriure i interpretar x = x₀ + v₀ · t + ½ · a · t² i v = v₀ + a · t. Relacionar les tres gràfiques del MRUA: paràbola a la x‑t, recta inclinada a la v‑t i recta horitzontal a la a‑t. Obtenir l’acceleració com a pendent de la v‑t i el desplaçament com a àrea sota la v‑t. Distingir accelerar i frenar pels signes de v i a, no pel signe de a.

**Seqüència d’explicació (15–20 min).**

1. Repàs ràpid del MRU amb «Persona que corre (4 m/s)»: recta a la x‑t, horitzontal a la v‑t. Activar «Àrea sota la v‑t (el desplaçament)» a «Ajustos»: als 10 s l’àrea és 4 · 10 = 40 m («àrea = Δx = 40 m»), igual al que ha avançat.
2. «Frena al semàfor» (v₀ = 10 m/s, a = −2 m/s², «S’atura a v = 0» activat). Predir quan s’atura: 10 / 2 = 5 s. La simulació es pausa sola a t = 5 s amb «S’ATURA». La v‑t baixa en línia recta fins a 0 i la x‑t es corba fins a quedar horitzontal. Àrea del triangle = ½ · 5 · 10 = 25 m: s’atura a x = 25 m, 7 m abans de la línia del semàfor (x = 32 m). Obrir «Equacions i taula»: x = 10·t − 1·t², amb la nota que valen fins a t = 5 s. Demanar que canvien v₀ o a per aturar-se just a la línia (repte «Just a la línia»): per exemple, v₀ = 8 m/s i a = −1 m/s², perquè 8² / (2 · 1) = 32 m. Aparix «JUST A LA LÍNIA!».
3. Triar «Frena i torna» (una persona amb v₀ = 3 m/s i a = −0,5 m/s²; l’interruptor «S’atura a v = 0» queda apagat). Amb «Pausa en els moments clau» activada, a t = 6 s s’atura: «S’ATURA UN INSTANT», segell «GIRA CUA!» i «v = 0, però a = −0,5 m/s²». La velocitat és 0 un instant, però l’acceleració no. El cim de la paràbola és a x = 9 m.
4. Signes: després de la pausa, la persona torna amb v negativa i a negativa: el tauler diu «ACCELERA» i recorda que acceleració negativa no sempre és frenar. Passa per x = 0 a t = 12 s i arriba al final de la cinta a t = 16,8 s. Frena quan v i a tenen signes contraris. Comprovar-ho amb el repte 10 «Marxa enrere» a «Copia la gràfica», que frena amb acceleració positiva, o a «Explorar» (MRUA, amb «S’atura a v = 0» activat) amb x₀ = 60 m, v₀ = −6 m/s i a = 1 m/s² («FRENA»: s’atura a t = 6 s, a x = 42 m).
5. Reptes 6 a 9 de «Copia la gràfica» per a l’alumnat, per parelles. El 6 «El cotxe arrenca» dona la v‑t: el pendent del primer tram és l’acceleració (1 m/s²). El 8 «La muntanya» desmunta la idea que la gràfica és una pujada.
6. Mode «Mou-lo tu» com a tancament: un alumne mou el mòbil a la pissarra digital intentant seguir la gràfica «2. Anada i tornada» i la resta comenta què ha de fer a cada tram. Per a qui acabi abans, el tauler «★ Reptes» proposa «Negativa i cada cop més de pressa» i «Pols ferm».

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la confusió entre la gràfica i el camí del mòbil, la idea que velocitat negativa vol dir frenar i la de que v = 0 implica a = 0. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «La gràfica és el camí que seguix el mòbil» | La gràfica diu com canvia una magnitud amb el temps; el mòbil sempre va en línia recta | Repte 8 «La muntanya»: la x‑t puja i baixa, però la persona avança, s’atura i torna pel mateix carrer |
| «Si la gràfica x‑t baixa, el mòbil baixa una pendent o frena» | Si la x‑t baixa, el mòbil es mou cap al sentit negatiu | «Persona que torna cap a l’origen»: x‑t descendent i persona caminant cap a l’esquerra |
| «Velocitat negativa vol dir que frena» | El signe de v dona el sentit; frena quan v i a tenen signes contraris | Repte 10 «Marxa enrere»: v negativa tota l’estona i, al tercer tram, frena amb a positiva. A «Explorar», x₀ = 60 m, v₀ = −6 m/s i a = 1 m/s²: «FRENA» |
| «Acceleració negativa vol dir frenar» | Amb v negativa, una a negativa fa que vaja cada cop més de pressa | «Frena i torna» després de t = 6 s: v i a negatives, les marques se separen i el tauler diu «ACCELERA» |
| «Si la velocitat és 0, l’acceleració també és 0» | A l’instant en què canvia de sentit, v = 0 però a continua valent el mateix | «Pausa en els moments clau» a «Frena i torna»: «v = 0, però a = −0,5 m/s²» |
| «Un tram horitzontal a la x‑t és velocitat constant, com a la v‑t» | Horitzontal a la x‑t és estar aturat; horitzontal a la v‑t és velocitat constant | Repte 3: el tram aturat és horitzontal a la x‑t i és a v = 0 a la v‑t |
| «Distància recorreguda i desplaçament són el mateix» | Només coincidixen si el mòbil no canvia de sentit | Repte 2 «Anada i tornada»: «recorregut» de 80 m i Δx = 0 m al tauler |
| «Velocitat i rapidesa són el mateix» | La velocitat té signe i sentit; la rapidesa és el seu valor sense signe | «Cotxe que fa marxa enrere (−2 m/s)»: v = −2,0 m/s al tauler i 7 km/h al velocímetre «rapidesa» |
| «Les dues gràfiques d’un mateix moviment han de tenir la mateixa forma» | La v‑t és el pendent de la x‑t: una recta a la x‑t és horitzontal a la v‑t; una paràbola, una recta inclinada | Veure les tres gràfiques alhora en qualsevol exemple del MRUA, per exemple «Frena al semàfor» |

## Simplificacions que convé conèixer

La simulació prioritza que les gràfiques es llegeixin amb claredat i es puguen comparar. Per això fa estes simplificacions; convé conèixer-les per no reforçar idees incorrectes sense voler.

1. **Moviment en una dimensió i mòbil puntual.** La posició és la d’un punt del mòbil (el centre del cotxe o els peus de la persona). No hi ha corbes ni trajectòries en el pla. El cotxe i la persona es dibuixen més grans que a escala, i l’escena ho avisa.
2. **Canvis de velocitat instantanis en el MRU per trams.** A «Copia la gràfica», en MRU amb diversos trams, la velocitat salta d’un valor a un altre sense temps de transició, cosa impossible a la realitat (caldria una acceleració enorme). Per això en estos casos no es dibuixa la a‑t i la simulació ho explica en lloc seu.
3. **Acceleració constant per trams.** A «Explorar», el MRUA té una sola acceleració durant els 20 s, i als reptes de MRUA l’acceleració canvia de cop entre trams. Un cotxe real accelera i frena de manera més suau.
4. **No hi ha causes del moviment.** No aparixen forces, fregament ni massa: la simulació és només de cinemàtica. Per a les forces es poden fer servir altres simulacions del web.
5. **Escales i valors de classe.** Els valors (fins a 10 m/s i 3 m/s²) s’han triat perquè el moviment càpiga en 120 m i 20 s. Un cotxe a la ciutat va a uns 8 a 14 m/s i frena amb uns 3 a 8 m/s². L’escala de la v‑t creix sola si la velocitat passa de ±10 m/s.
6. **El carrer s’acaba.** Si el mòbil arriba a −20 m o a 100 m, el recorregut acaba ací («FINAL DE LA CINTA»). Passa amb «Cotxe per un carrer (8,5 m/s ≈ 30 km/h)», a t = 14,1 s, i amb «Frena i torna», a t = 16,8 s. Fora de la simulació el moviment continuaria.
7. **«Mou-lo tu» no dona l’acceleració.** La velocitat es calcula com el pendent mitjà de l’últim quart de segon, com fan els sensors de moviment, i el moviment del punter se suavitza una mica. L’acceleració d’un moviment fet a mà canvia tan de pressa que la seua gràfica seria il·legible, i no es dibuixa. Arrossegant, el mòbil no passa de 10 m/s; amb les fletxes va a 3 m/s (6 m/s amb Maj).
8. **El velocímetre mesura rapidesa.** Marca el valor de la velocitat sense signe, en km/h, i per això no distingix anar cap a la dreta d’anar cap a l’esquerra; el signe es llegix al tauler i a les gràfiques.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/cinematica/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, així que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r a 3r d’ESO | Activitats 1 a 5, reptes 1 a 5 i problemes 1 a 3 d’Aplica el que has après | Una o dues sessions de 50–55 minuts |
| 4t d’ESO | Fitxa completa, amb els reptes 6 a 10, els reptes ★ i Per ampliar | Dues sessions |

La taula d’«Abans de començar» recull cinc idees prèvies sobre les gràfiques del moviment. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». Els reptes de «Copia la gràfica» desen al navegador quins s’han superat (aparixen amb ✓ al desplegable de reptes) i el tauler «★ Reptes» desa els de l’escena, cosa que permet al professorat comprovar l’avanç a l’ordinador de cada alumne.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) La gràfica no és el camí: el mòbil va en línia recta (activitat 1 i repte 8). b) Si la x‑t baixa, el mòbil va cap al sentit negatiu (activitat 3). c) Horitzontal a la x‑t és estar aturat (activitat 2). d) Velocitat negativa és sentit negatiu; frena si v i a tenen signes contraris (activitat 6). e) Quan canvia de sentit, v = 0 però a no (activitat 7) |
| Activitat 1 | La x‑t és una recta que puja; la persona va en línia recta i deixa marques a la mateixa distància. En 20 s arriba a x = 30 m: 1,5 m cada segon. La recta de la persona que corre és més inclinada i arriba a 80 m. Com més inclinada la x‑t, més ràpid. La gràfica no és el camí |
| Activitat 2 | Trams: 0–6 s de 0 a 30 m (v = 5 m/s); 6–12 s a 30 m (v = 0, aturat); 12–20 s de 30 a 50 m (v = 2,5 m/s). A la v‑t: tres esglaons a 5, 0 i 2,5 m/s. Un tram horitzontal a la x‑t és v = 0 |
| Activitat 3 | La x‑t baixa de 60 a 20 m en 20 s; la v‑t és a −2 m/s, per sota de l’eix; la fletxa verda apunta cap a l’esquerra. Velocitat negativa vol dir moure’s en el sentit negatiu de l’eix, cap a l’origen. x = 60 − 2 · t |
| Activitat 4 | Anada i tornada: posició final 0 m, desplaçament Δx = 0 m, distància recorreguda («recorregut») 80 m. Velocitat mitjana (desplaçament / temps) = 0 m/s; rapidesa mitjana (distància / temps) = 4 m/s. Només coincidixen si el mòbil no canvia de sentit |
| Activitat 5 | Cotxe que arrenca: a = 0,5 m/s². Taula: t = 0, 2, 4, 6 s → v = 0; 1; 2; 3 m/s. La v augmenta 0,5 m/s cada segon; les marques se separen cada cop més. La v‑t és una recta inclinada i la x‑t, una corba (paràbola): x = −20 + 0,25 · t². La a‑t és horitzontal a 0,5 m/s² |
| Activitat 6 | Semàfor: s’atura a t = 10 / 2 = 5 s. Àrea del triangle = ½ · 5 · 10 = 25 m, i el cotxe s’atura a x = 25 m, a 7 m de la línia (x = 32 m). v i a tenen signes contraris: frena. Després d’aturar-se, la x‑t és horitzontal i v = 0. Un pas més: per exemple v₀ = 8 m/s i a = −1 m/s² (8² / (2 · 1) = 32 m) i surt «JUST A LA LÍNIA!»; valen altres parells si la distància de frenada, v₀² / (2 · a) amb a sense signe, queda a 0,5 m o menys de 32 m |
| Activitat 7 | Frena i torna: s’atura un instant a t = 6 s, a x = 9 m, amb v = 0 i a = −0,5 m/s². Després torna amb v negativa i cada cop més de pressa, perquè v i a tenen el mateix signe. Torna a x = 0 a t = 12 s. La x‑t sembla una muntanya però el moviment és rectilini |
| Reptes (trams) | 1: 20 s a 2 m/s. 2: 10 s a 4 m/s i 10 s a −4 m/s. 3: 6 s a 5 m/s, 6 s a 0, 8 s a 2,5 m/s. 4 (x₀ = 80 m): 6 s a −10 m/s, 4 s a 0, 10 s a −3 m/s. 5 (x₀ = 10 m): 5 s a 6 m/s, 5 s a 0, 10 s a −3 m/s. 6 (v₀ = 0): 8 s a 1 m/s², 8 s a 0. 7 (v₀ = 10 m/s): 5 s a −2 m/s², 15 s a 0. 8 (v₀ = 4 m/s): 16 s a −0,5 m/s². 9 (v₀ = 0): 4 s a 2 m/s², 6 s a 0, 4 s a −2 m/s², 6 s a 0. 10 (x₀ = 60 m, v₀ = 0): 4 s a −1 m/s², 4 s a 0, 4 s a 1 m/s², 8 s a 0 |
| Reptes ★ | «Just a la línia»: v₀ = 8 m/s i a = −1 m/s² amb «S’atura a v = 0». «Gira cua»: «Frena i torna» (o qualsevol MRUA amb v₀ i a de signes contraris i sense «S’atura a v = 0»). «Negativa i cada cop més de pressa»: v₀ negativa i a negativa, per exemple v₀ = −2 m/s i a = −0,5 m/s²; també l’aconseguix «Frena i torna» quan v passa a negativa. «Pols ferm»: mantenir el mòbil dins de la franja més del 80 % del temps |
| Aplica el que has après | 1) v = (35 − 5) / 10 = 3 m/s; x = 5 + 3 · t; a t = 20 s, x = 65 m. 2) 72 km/h = 20 m/s; t = 500 / 20 = 25 s. 3) Tram A: v = 2 m/s; B: aturat; C: v = −4 m/s, torna cap a l’origen. 4) a = (0 − 20) / 4 = −5 m/s²; Δx = ½ · 4 · 20 = 40 m. 5) v = 0 + 3 · 6 = 18 m/s; x = ½ · 3 · 36 = 54 m |
| Per ampliar | 1) Amb v₀ = 4 m/s i a = −0,5 m/s² (repte 8), el pendent de la x‑t és 4 m/s a t = 0, 0 a t = 8 s i −2 m/s a t = 12 s (el cim, a 16 m de l’origen, és el moment de v = 0). 2) Àrea sota la v‑t del repte 9: 16 + 48 + 16 = 80 m, la posició final del cotxe. 3) Repte 10: entre 8 i 12 s, v < 0 i a > 0: frena encara que l’acceleració siga positiva |
