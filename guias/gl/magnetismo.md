# Guía docente: simulación de magnetismo

## Ficha rápida

A simulación de magnetismo pasa nunha mesa de física vista desde arriba, cunha idea común: o campo magnético non se ve, pero delátano as limaduras de ferro, as brúxulas e as cargas que se moven. Ten catro modos. **Imáns**: un imán sobre unha cartolina con limaduras e brúxulas, que se arrastra, se xira e se parte; dous imáns que se atraen ou se repelen, un imán agochado, a ferradura e a Terra. **A corrente imanta**: o experimento de Ørsted, cun fío con corrente rodeado de brúxulas que compiten co campo da Terra; dous fíos, unha espira e unha bobina. **Cargas en movemento**: o tubo de feixe filiforme, o espectrómetro de masas e o selector de velocidades. **Indución**: un imán que entra e sae dunha bobina con galvanómetro, dúas bobinas sobre un núcleo de ferro e un xerador con lámpada. O seu uso principal é 3.º de ESO (Imáns e A corrente imanta, sen fórmulas) e Física de 2.º de Bacharelato (todo).

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/magnetismo](https://simulaciencia.es/gl/simulacions/magnetismo/) |
| Cursos | 3.º de ESO e Física de 2.º de Bacharelato |
| Materia | Física e Química, Física |
| Duración orientativa | 15–20 minutos por modo coa simulación proxectada; a ficha de actividades dá para unha ou dúas sesións |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Para 3.º de ESO, ningún. Para 2.º de Bacharelato, produto vectorial, movemento circular e corrente eléctrica |
| Accesibilidade | Catro temas visuais na engrenaxe (SimulaCiencia, Escuro, Claro e Alto contraste), pantalla completa e «Sen fórmulas (para 3.º da ESO)». N en vermello e S en azul, sempre coa súa letra |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

Cores: N en vermello e S en azul (non son cargas + e −), liñas de campo en morado, corrente en ámbar e forzas en amarelo. As **limaduras** moi xuntas indican campo forte; marcan a dirección, pero non o sentido: iso dio a punta vermella das **brúxulas** (o seu polo N).

### Imáns

- Situacións: **Un**, **Dous que se atraen**, **Dous que se repelen** e **Agochado** (un imán baixo a cartolina que hai que atopar).
- Formas: barra, ferradura, imán de neveira e a Terra (co seu modelo: o campo créano correntes no ferro líquido do núcleo; xunto ao norte xeográfico hai un polo S magnético).
- **✂ Partir o imán**: cada anaco sae co seu N e o seu S.
- Limaduras, brúxulas e liñas de campo (pechadas: saen do N, entran polo S e seguen por dentro de S a N).
- Unha bandexa de obxectos para ver que atrae un imán e unha lupa co modelo de **dominios**.

### A corrente imanta

O experimento de Ørsted. ⊙ é corrente que sobe cara a ti e ⊗, que baixa cara á mesa (sentido convencional). Condutor: un fío, dous fíos (coas súas forzas), unha espira ou unha bobina de 12 espiras. **Intensidade de corrente** de 0 a 20 A (aberto, pila 1 A, fonte 6 A, alta 20 A). O campo da Terra (26 µT) compite co do fío e pódese apagar. As limaduras só se ordenan con corrente alta e **«✊ Dar golpiños»**. Un recadro «visto de lado» mostra a regra da man dereita. Gráfica B-distancia.

### Cargas en movemento

- **Tubo de feixe:** electróns acelerados (200 V) nun campo de 1 mT describen unha circunferencia de 4,8 cm de raio. Un electrón quieto non nota forza.
- **Espectrómetro de masas:** neón natural (²⁰Ne⁺ e ²²Ne⁺) e un ión negativo (¹⁹F⁻) que se curva ao revés.
- **Selector de velocidades:** só pasan sen desviarse os ións con v = E / B, con histograma.

A forza magnética (amarela) é sempre perpendicular á velocidade (verde): curva a traxectoria pero non cambia a rapidez.

### Indución

- **Imán e bobina:** un imán entra e sae dunha bobina de 200 espiras con galvanómetro de cero central (mA). Velocidade do imán de 0 a 0,80 m/s. «Polos da bobina» ensina a lei de Lenz. «Move a bobina» para ver que só importa o movemento relativo.
- **Dúas bobinas** sobre un núcleo de ferro, con pila (só hai corrente ao pechar e abrir o interruptor) ou alterna lenta; espiras da segunda bobina de 50 a 400.
- **Xerador** con lámpada: a 1,0 voltas por segundo luce pouco; a 2,5, ben; a 3,2, fúndese. «Canto máis luce, máis custa xirar». Gráficas da fem e do fluxo.

### Retos

1. Hai un imán agochado baixo a cartolina. Leva a brúxula grande xusto enriba do seu N.
2. Con dous imáns que se repelen, atopa o punto onde a brúxula non sabe cara a onde apuntar.
3. Coloca a brúxula grande onde o fío e a Terra empatan: a agulla marca 45°.
4. Fai que o feixe de electróns dea voltas de 3,0 cm de raio.
5. Axusta B para que o neón-22 caia na fenda do detector.
6. Saca o imán da bobina con «Polos da bobina» acendido. Que polo pon a bobina?
7. Xira o xerador o xusto para que a lámpada luza ben durante 3 segundos, sen fundirse.

### Repartir a simulación xa preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=` | `imanes`, `corriente`, `cargas` ou `induccion` |
| `formulas=0` | Sen fórmulas, para 3.º de ESO |
| Imáns | `situacion=uno\|atraen\|repelen\|escondido`, `forma=barra\|herradura\|nevera\|tierra`, `giro`, `partido`, `limaduras`, `brujulas`, `lineas` |
| Corrente | `conductor=hilo\|dos\|espira\|bobina`, `corriente=0…20`, `invertida`, `tierra=0`, `limaduras`, `lineas` |
| Cargas | `experimento=tubo\|espectro\|selector`, `B`, `U`, `ion=natural\|ne20\|ne22\|f19`, `invertido`, `canon=0`, `flechas=0` |
| Indución | `experimento=iman\|dos\|gen`, `v`, `mueve=bobina`, `espiras`, `alimentacion=alterna`, `vueltas`, `bombilla=0`, `lineas`, `polos` |
| `retos=1` | Abre o panel de retos |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE da Comunidade de Madrid, en tradución propia.

### 3.º de ESO: imáns e electroimáns

*14–15 anos · 9th grade nos EUA · Year 10 no Reino Unido*

**Saberes básicos.** Bloque D, «A interacción»: «Fenómenos gravitatorios, eléctricos e magnéticos: experimentos sinxelos que evidencian a relación coas forzas da natureza».

**Proposta (50 min), con `formulas=0`.**

1. **Pregunta inicial (5 min).** «Se parto un imán pola metade, terei un anaco N e outro S?».
2. **Imáns (20 min).** Limaduras e brúxulas; dous imáns; partir o imán; que obxectos atrae; a Terra como imán.
3. **O imán agochado (5 min).** Reto 1, por parellas.
4. **A corrente imanta (15 min).** Ørsted: ao pechar o circuíto, a brúxula móvese. Inverter a corrente. A bobina como electroimán.
5. **Indución, cualitativa (5 min).** Meter e sacar o imán da bobina: así funciona unha dínamo.

### Física de 2.º de Bacharelato: campo electromagnético

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque B, «Campo electromagnético»: «Movementos de cargas en campos eléctricos e/ou magnéticos uniformes», «Campos magnéticos xerados por fíos con corrente eléctrica en distintas configuracións xeométricas: rectilíneos, espiras, solenoides […]. Forza de Lorentz. […] Interacción entre condutores rectilíneos e paralelos», «Liñas de campo […] imáns e fíos con corrente», «Fluxo de campo magnético. Xeración da forza electromotriz inducida: funcionamento de motores, xeradores e transformadores […]. Lei de Faraday-Henry. Lei de Lenz. Xeración de corrente alterna».

**Proposta (dúas ou tres sesións).** Campo dun fío (B = μ₀ · I / (2π · r)) e a distancia á que empata coa Terra; forza entre dous fíos. Forza de Lorentz co tubo de feixe (r = m · v / (q · B)), o espectrómetro e o selector. Faraday e Lenz coa bobina, o transformador coas dúas bobinas e o xerador.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Se parto un imán, separo o N do S» | Cada anaco ten o seu N e o seu S; non hai polos soltos | ✂ Partir o imán e a lupa con dominios |
| «O polo norte xeográfico é un N magnético» | É un polo S magnético: atrae a punta vermella | A Terra e o seu modelo |
| «Un imán atrae calquera metal» | Só o ferro, o níquel, o cobalto e as súas aliaxes | A bandexa de obxectos |
| «Un imán atrae os papeliños, coma un globo fregado» | Iso é atracción eléctrica | «Pensa e comproba» |
| «As liñas de campo comezan no N e acaban no S» | Son pechadas: por dentro van de S a N | Liñas de campo con trazo descontinuo dentro |
| «N e S son cargas + e −» | Son polos magnéticos; non hai cargas magnéticas | Cores coa súa letra e a axuda |
| «Unha carga quieta nun campo magnético nota forza» | Só se se move | O electrón quieto do tubo de feixe |
| «A forza magnética acelera as cargas» | É perpendicular á velocidade: cambia a dirección, non a rapidez | Tubo de feixe con frechas v e F |
| «Un imán quieto dentro dunha bobina dá corrente» | Só hai corrente se o fluxo cambia | Imán parado: o galvanómetro marca cero |
| «Con pila, o transformador funciona» | Só ao pechar e abrir o interruptor | Dúas bobinas con pila fronte a alterna |

## Simplificacións que convén coñecer

1. **Vista cenital.** Todo se ve desde arriba; o cable do laboratorio que sobe un metro debúxase máis curto.
2. **Limaduras con limiar.** Só se ordenan con campos grandes (máis duns 260 µT, ou 55 µT con golpiños), como na realidade; con 6 A apenas se ven círculos.
3. **Campo da Terra** de 26 µT horizontais.
4. **A espira** calcúlase de forma exacta; a bobina, como suma de espiras.
5. **Xerador e lámpada** con valores orientativos (lámpada de 3,5 V que se funde por riba de 4,4 V eficaces).
6. **Sentido do galvanómetro.** Depende de como se conecten os cables; o importante é que ao sacar o imán vai ao revés que ao metelo.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/magnetismo/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 3.º de ESO | Actividades 1 a 3 e Aplica o aprendido (1 e 2) | Unha sesión de 50 minutos |
| 2.º de Bacharelato | Actividades 3 a 5, Aplica o aprendido (3 e 4) e Para ampliar | Unha ou dúas sesións |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: cada anaco ten N e S (actividade 1). b) Falsa: é un S magnético (actividade 1). c) Falsa: só ferro, níquel, cobalto e as súas aliaxes (actividade 1). d) Verdadeira (actividade 2). e) Falsa: só se o imán se move (actividade 5) |
| Actividade 1 | Limaduras máis xuntas preto dos polos. Ao partir o imán, cada anaco ten o seu N e o seu S. Atrae: cravo, clip, parafuso de aceiro, níquel; non: aluminio, cobre, plástico, papel. O norte xeográfico é un S magnético: atrae a punta vermella (N) da brúxula |
| Actividade 2 | Co circuíto aberto as brúxulas apuntan ao norte; ao pechalo, as próximas ao fío xiran e colócanse en círculos arredor do fío. Ao inverter a corrente xiran media volta. As afastadas seguen case ao norte, porque gaña a Terra. Unha corrente crea un campo magnético |
| Actividade 3 | Con 6 A, B = 2 · 10⁻⁷ · 6 / r; empata con 26 µT a r = 4,6 cm; alí a agulla marca 45°. A 2 cm, 60 µT; a 10 cm, 12 µT. B ∝ 1 / r |
| Actividade 4 | 200 V e 1 mT: r = 4,8 cm. Ao subir B, o raio diminúe; ao subir U, aumenta. Para r = 3,0 cm con 200 V, B ≈ 1,6 mT. A forza é perpendicular á velocidade: a rapidez non cambia. O electrón quieto non nota forza |
| Actividade 5 | Ao meter o imán a agulla vai cara a un lado; ao sacalo, cara ao outro; parado, cero. Máis rápido, máis corrente. A bobina pon un polo que se opón ao movemento: N ao achegar o N (repele) e S ao afastalo (atrae). Lei de Lenz |
| Aplica o aprendido | 1) Dous N enfrontados: repélense; N e S: atráense. 2) Co circuíto aberto non hai corrente e non hai campo do fío. 3) B = 2 · 10⁻⁷ · 10 / 0,05 = 4,0 · 10⁻⁵ T = 40 µT. 4) v = E / B = 2,0 · 10⁴ / 0,10 = 2,0 · 10⁵ m/s |
| Para ampliar | 1) v = √(2 · e · U / m) = √(2 · 1,6 · 10⁻¹⁹ · 200 / 9,11 · 10⁻³¹) = 8,4 · 10⁶ m/s; r = m · v / (e · B) = 4,8 cm. 2) r ∝ m: o ²²Ne⁺ describe un raio 22 / 20 = 1,1 veces maior. 3) Con 400 espiras na segunda bobina, a tensión de saída é o dobre: V₂ / V₁ = N₂ / N₁ |
