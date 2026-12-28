# Guía docente: simulación de presión en fluídos

## Ficha rápida

A simulación de presión en fluídos ensina, en corte lateral e cunha soa idea común, que nun fluído en repouso a presión só depende da profundidade e empurra igual en todas as direccións. Ten tres modos. **Baixo a auga**: unha sonda percorre unha piscina de mergullo debuxada a escala, cunha parte ancha, un pozo de 40 m e unha gruta lateral, e mide a presión en atm e kPa. **A prensa hidráulica**: un elevador de taller en corte, con pesas no émbolo pequeno, un coche no grande e un manómetro; o que se gaña en forza pérdese en percorrido. **O aire pesa**: o experimento de Torricelli, co tubo de mercurio ao nivel do mar, en Madrid, no Teide e no Everest. O seu uso principal é 4.º de ESO.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/presion-fluidos](https://simulaciencia.es/gl/simulacions/presion-fluidos/) |
| Cursos | 4.º de ESO (uso principal); 1.º de Bacharelato como repaso |
| Materia | Física e Química |
| Duración orientativa | 15 minutos por modo coa simulación proxectada; a ficha de actividades dá para unha sesión |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Forza, peso (P = m · g), superficie, densidade e cambio de unidades |
| Accesibilidade | Catro temas visuais na engrenaxe (SimulaCiencia, Escuro, Claro e Alto contraste) e pantalla completa. Esvaradores co teclado. Os valores medidos anúncianse con lector de pantalla |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

Frechas **rosas**: a presión, todas do mesmo tamaño arredor dun punto, porque o fluído empurra igual en todas as direccións. Frechas **amarelas**: forzas, co seu valor.

### Baixo a auga

Unha piscina de mergullo a escala (parte ancha de 6 m, repisa a 14 m, pozo de 40 m e gruta lateral a 20 m; a persoa mide 1,8 m). A sonda arrástrase ou móvese co esvarador «Profundidade da sonda» (atallos: superficie, piscina 3 m, gruta 20 m, fondo 39 m).

- **Presión total · Só a do líquido**: a total suma 1 atm do aire de enriba; os manómetros de mergullo adoitan marcar só a da auga.
- **📌 Deixar marca** para comparar dous puntos á mesma profundidade; **⟳ Xirar a sonda** para ver que marca o mesmo en calquera orientación.
- **Columna equivalente**: a presión equivale ao peso dunha columna de líquido desa altura, aínda que xusto enriba haxa rocha, como na gruta.
- **Líquido**: auga (1000 kg/m³), auga de mar (1025), aceite (920), glicerina (1260) e un líquido misterio.
- Gráfica presión-profundidade: unha recta.

### A prensa hidráulica

Un esquema sen escala dun elevador. O émbolo pequeno mide 8 cm de diámetro; o grande, de 16 a 80 cm. Enriba do grande, unha moto (300 kg), un coche (1200 kg) ou unha furgoneta (2400 kg). As pesas (0 a 96 kg) póñense no pequeno. O manómetro marca a presión que engaden as pesas. **Bombear** baixa o pequeno e sobe o grande, por emboladas con contador; un recadro di «o que gañas en forza pérdelo en percorrido».

### O aire pesa

O tubo de Torricelli, de 90 cm, comeza cheo de mercurio. Ao darlle a volta sobre a cubeta, a columna baixa ata 760 mm. Pódese cambiar a **altitude** (mar 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm medidos en 1981), **inclinar** o tubo, usar un **tubo ancho** ou **sacar o aire** cunha campá de baleiro. Con auga ou aceite o plano afástase: o tubo tería que medir uns 12 m.

### Retos

1. En auga, atopa a profundidade á que a presión total é o triplo que na superficie.
2. Deixa unha marca no pozo e leva a sonda á gruta, á mesma profundidade. Marcan o mesmo?
3. Co líquido misterio, atopa a que profundidade hai 2 atm. É máis ou menos denso ca a auga?
4. Sostén a furgoneta con só 24 kg de pesas.
5. Sobe o coche 10 cm bombeando. Cantas emboladas fan falta?
6. Dálle a volta ao tubo e sóbeo ao Everest. Canto mide a columna de mercurio?
7. Inclina o tubo ata que non quede baleiro arriba.

### Repartir a simulación xa preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=agua`, `prensa` ou `aire` | Abre un dos tres modos |
| `liquido=` | `agua`, `mar`, `aceite`, `glicerina` ou `misterio` |
| `h=` (0 a 39), `x=` | Profundidade e posición horizontal da sonda, en m |
| `presion=liquido` | Só a presión do líquido |
| `flechas=0`, `columna=1` | Quita as frechas ou amosa a columna equivalente |
| `carga=` | `moto`, `coche` ou `furgoneta` |
| `pesas=` (0 a 120), `d=` (16 a 80) | Pesas en kg e diámetro do émbolo grande en cm |
| `tubo=` | `mercurio`, `agua` ou `aceite` |
| `vuelta=1`, `altitud=`, `inclinar=`, `ancho=1`, `vacio=1` | Tubo xa virado, altitude en m, inclinación en graos, tubo ancho, sen aire |
| `retos=1` | Abre o panel de retos |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 4.º de ESO: presión hidrostática, Pascal e Torricelli

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Saberes básicos.** Bloque D, «A interacción»: «Forzas e presión nos fluídos: efectos das forzas e a presión sobre os líquidos e os gases, estudando os principios fundamentais que as describen. Concepto de presión. Presión hidrostática. Presión atmosférica. Principio de Arquímedes e principio de Pascal. Física da atmosfera».

**Obxectivos.** Calcular a presión hidrostática con p = d · g · h. Explicar que só depende da profundidade e da densidade, non da forma do recipiente nin da cantidade de líquido. Aplicar o principio de Pascal á prensa. Explicar o experimento de Torricelli e a diminución da presión coa altitude.

**Proposta (dúas sesións de 50 min ou unha longa).**

1. **Pregunta inicial (5 min).** «Hai máis presión no fondo dunha piscina ancha ou no dun pozo estreito da mesma profundidade?».
2. **Baixo a auga (20 min).** Profundidade, marca e gruta; xirar a sonda; columna equivalente; o líquido misterio.
3. **A prensa (15 min).** Por que 12 kg sosteñen un coche co émbolo de 80 cm; as emboladas e o traballo.
4. **O aire pesa (15 min).** Darlle a volta ao tubo, subir ao Everest, inclinar e sacar o aire.

### 1.º de Bacharelato

Como repaso rápido ao comezar a estática de fluídos, ou para ligar o traballo da prensa coa conservación da enerxía.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «A presión só empurra cara abaixo» | Empurra en todas as direccións | Xirar a sonda: marca o mesmo |
| «Canta máis auga haxa, máis presión» | Só conta a profundidade | Marca no pozo e na parte ancha á mesma profundidade |
| «Na gruta, con rocha enriba, a presión é menor» | É a mesma que a esa profundidade en calquera outro punto | Reto 2 |
| «A prensa multiplica a enerxía» | Multiplica a forza a cambio de percorrido: o traballo é o mesmo | As emboladas para subir o coche |
| «O baleiro chucha» | O baleiro non tira de nada: o aire de fóra empurra | «Sacar o aire»: a columna baixa |
| «Se inclino o tubo, a columna mide menos» | A altura vertical segue sendo 760 mm | Inclinar o tubo |
| «O aire non pesa» | Unha columna de aire de toda a atmosfera pesa o mesmo que 760 mm de mercurio | Torricelli ao nivel do mar |

## Simplificacións que convén coñecer

1. **g = 9,8 m/s²** e densidades a 20 °C. 1 atm = 101 325 Pa = 760 mmHg.
2. **Líquidos incompresibles.** A densidade non cambia coa profundidade.
3. **Prensa sen escala e sen rozamento.** Non se debuxan as válvulas nin o depósito que enchen o émbolo pequeno.
4. **Atmosfera media.** A presión coa altitude segue a atmosfera estándar internacional, agás no Everest, onde se usa o valor medido (253 mmHg, máis ca na atmosfera media).
5. **Columna de auga ideal.** Con auga, a simulación dá 10,3 m; na realidade sae algo menos, porque arriba non queda baleiro de todo, senón vapor de auga.
6. **Modelos de partículas** moi ampliados e simplificados.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/presion-fluidos/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º de ESO | Actividades 1 a 6, retos e Aplica o aprendido | Unha ou dúas sesións de 50 minutos |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: empurra en todas as direccións (actividade 1). b) Falsa: só conta a profundidade (actividade 2). c) Falsa: o traballo é o mesmo (actividade 4). d) Falsa: o aire de fóra empurra (actividade 6). e) Verdadeira (actividade 5) |
| Actividade 1 | A 10 m en auga: só o líquido, 98 kPa (0,97 atm); total, 199 kPa (1,97 atm). Ao xirar a sonda marca o mesmo: a presión empurra igual en todas as direccións. A 20 m, 196 kPa do líquido: o dobre que a 10 m |
| Actividade 2 | A 20 m, o pozo e a gruta marcan o mesmo. A presión só depende da profundidade, non de canta auga haxa arredor nin do que haxa xusto enriba. Total de 3 atm a 20,7 m (reto 1) |
| Actividade 3 | O líquido misterio suma 1 atm cada 6,5 m, en vez de 10,3 m: é 10,3 / 6,5 = 1,6 veces máis denso, uns 1600 kg/m³. 2 atm a uns 6,5 m |
| Actividade 4 | Émbolo pequeno Ø 8 cm; co grande de 80 cm a superficie é 100 veces maior. O coche (1200 kg) sostense con 12 kg e o manómetro marca uns 23 kPa; co émbolo de 40 cm (25 veces) fan falta 48 kg e uns 94 kPa. A furgoneta (2400 kg), con 24 kg e o émbolo de 80 cm. Co émbolo de 40 cm (25 veces), cada embolada sobe o coche 1 cm: 10 emboladas para 10 cm e 100 para 1 m; a forza multiplícase por 25 e o percorrido divídese entre 25 |
| Actividade 5 | Mar 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm. Ao subir hai menos aire enriba e pesa menos. Con auga, uns 10,3 m: a auga é 13,6 veces menos densa ca o mercurio |
| Actividade 6 | Ao inclinalo, o mercurio avanza polo tubo, pero a altura vertical segue sendo 760 mm; co tubo ancho, tamén. Ao sacar o aire de arredor, a columna baixa ata igualarse coa cubeta: era o aire de fóra o que a sostiña |
| Aplica o aprendido | 1) p = 1025 · 9,8 · 30 = 301 000 Pa = 301 kPa; total 402 kPa, unhas 4 atm. 2) 1 atm = 101 325 Pa; h = 101 325 / (1000 · 9,8) = 10,3 m. 3) F₂ = F₁ · S₂ / S₁ = 200 · 50 = 10 000 N. 4) p = 13 600 · 9,8 · 0,760 = 101 300 Pa |
