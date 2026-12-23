# Guía docente: simulación do núcleo atómico

## Ficha rápida

A simulación do núcleo atómico reúne a radiactividade e a enerxía nuclear en catro modos coa mesma pantalla: o modelo á esquerda, unha gráfica a escala no centro e «A conta» e «Pensa e comproba» á dereita. En **Desintegracións**, o núcleo emite α, β⁻, β⁺ ou γ, a ecuación nuclear complétase soa e cada emisión é un salto no mapa de núcleos, ata percorrer a serie do uranio-238 ao chumbo-206. En **Semivida**, unha mostra de núcleos que se desintegran ao chou, de verdade, compárase coa lei, e dátanse mostras con carbono-14 ou uranio-238. En **Enerxía de enlace**, unha balanza ensina o defecto de masa e a curva de enerxía de enlace por nucleón explica por que a fusión e a fisión liberan enerxía. En **Reacción en cadea**, o núcleo dun reactor con barras de control e moderador. Os datos son reais (AME2020 e NUBASE2020, 3557 núcleos). O seu uso principal é a Física de 2.º de Bacharelato, cunha versión para 4.º de ESO.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/nucleo](https://simulaciencia.es/gl/simulacions/nucleo/) |
| Cursos | Física de 2.º de Bacharelato (uso principal); 4.º de ESO co nivel ESO |
| Materia | Física e Química, Física |
| Duración orientativa | 15–20 minutos por modo coa simulación proxectada; a ficha de actividades dá para unha ou dúas sesións |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Estrutura do átomo, número atómico e másico, isótopos. Para Bacharelato, E = m · c² e funcións exponenciais |
| Accesibilidade | Botóns grandes e números escritos na gráfica. «A conta» e «Pensa e comproba» pódense ocultar. Toda a páxina escálase á xanela; no móbil os paneis apílanse |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

### Desintegracións

Escóllese un núcleo e prémese α, β⁻, β⁺ ou γ. A ecuación nuclear complétase soa (coas leis de Soddy e Fajans) e o núcleo salta no mapa N–Z: a α baixa dúas casas en cada eixe, a β⁻ cambia un neutrón por un protón. A emisión real do núcleo vai marcada con contorno verde; as demais valen como exercicio. «O que fai de verdade» percorre a serie do uranio-238 ata o chumbo-206. A franxa **«Que a detén?»** pon láminas de papel, aluminio e chumbo diante da fonte. Un reto, **«Completa a ecuación»**, pide o número atómico e o másico do núcleo fillo. Con `nivel=eso` a linguaxe e as preguntas adáptanse a 4.º de ESO.

### Semivida

Unha mostra de 16 a 10 000 núcleos de carbono-14, iodo-131, cobalto-60 ou uranio-238. Cada núcleo sortéase de verdade: con poucos núcleos a curva afástase da lei, con moitos pégase a ela. Pódense repetir tentativas e superpoñelas, ver a actividade e pasar a **«1 µg real»** para ver os becquerelios dunha mostra de verdade. **«Datar unha mostra»** propón madeira dun barco, un óso, unha rocha e un óso de dinosauro (con trampa: unha rocha nunca estivo viva e o dinosauro é demasiado antigo para o carbono-14), e un meteorito con uranio-238.

### Enerxía de enlace

Unha balanza compara a masa dos protóns e neutróns soltos coa do núcleo: falta masa (defecto de masa), e esa masa é a enerxía de enlace, E = Δm · c². A curva de enerxía de enlace por nucleón, tamén debuxada como val, ten o máximo preto do ferro-56 e do níquel-62. **Fusión** (deuterio + tritio) e **fisión** (uranio-235) calcúlanse por masas e por enerxías de enlace: os produtos están máis abaixo no val.

### Reacción en cadea

Unha fisión de preto (uranio-235 + n → uranio-236 → dous fragmentos + 2 ou 3 neutróns + enerxía) e o núcleo dun reactor. As **barras de control** absorben neutróns; o **moderador** (auga) fréaos para que provoquen fisións. O factor k e as fisións por xeración din se a reacción se apaga (k < 1), se mantén (k = 1) ou se desboca (k > 1); se se desboca, o reactor párase só. Situacións: Arrancar, Potencia estable, Parada e Un núcleo só.

### Repartir a simulación xa preparada

| Exemplo | Que abre |
| --- | --- |
| `?modo=desint&nuc=C14&nivel=eso` | Desintegracións co carbono-14, nivel ESO |
| `?modo=semivida&iso=C14&n=400&t=1.4` | Semivida con 400 núcleos de C-14, a 1,4 semividas |
| `?modo=semivida&iso=C14&datar=madera` | Datar a madeira dun barco |
| `?modo=enlace&A=56&ver=fision&valle=1` | Enerxía de enlace, fisión, curva como val |
| `?modo=cadena&sit=arrancar&barras=30` | Reactor arrincando, barras ao 30 % |

Outros parámetros: `laminas`, `fuente`, `reto` (Desintegracións); `sem`, `real` (Semivida); `Z` (Enerxía de enlace); `agua=0` (Reacción en cadea, sen moderador).

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE da Comunidade de Madrid, en tradución propia.

### 4.º de ESO: radiactividade e enerxía nuclear

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

O currículo de Madrid de 4.º de ESO non nomea a enerxía nuclear de forma explícita; encaixa no bloque E, «A enerxía no noso mundo», e na estrutura atómica e os isótopos. Con `nivel=eso`: que son as radiacións α, β e γ e que as detén, que é a semivida co carbono-14 e como funciona unha central nuclear (fisión, reacción en cadea, barras de control). Uns 30 minutos.

### Física de 2.º de Bacharelato: física nuclear

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque D, «Física relativista, cuántica, nuclear e de partículas»: «Radiactividade natural e outros procesos nucleares. Tipos de radiacións e desintegración radiactiva. Leis de Soddy e Fajans. Núcleos atómicos e estabilidade dos isótopos. O núcleo atómico: forzas nucleares e enerxía de enlace. Reaccións nucleares. Leis da desintegración radiactiva. Actividade nunha mostra radiactiva. Efectos das radiacións. Riscos e aplicacións no campo da enxeñaría, a tecnoloxía e a saúde. Datación de fósiles e medicina nuclear».

**Proposta (dúas sesións).**

1. **Desintegracións (20 min).** Leis de Soddy e Fajans co mapa N–Z; a serie do uranio-238 (8 α e 6 β⁻).
2. **Semivida (30 min).** O azar de cada núcleo fronte á lei; N = N₀ · e^(−λt), λ = ln 2 / T; actividade; datación.
3. **Enerxía de enlace (25 min).** Defecto de masa do helio-4; a curva; por que a fusión de núcleos lixeiros e a fisión de pesados liberan enerxía.
4. **Reacción en cadea (15 min).** Factor k, barras e moderador.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Tras unha semivida a mostra pesa a metade» | A masa case non cambia: os núcleos transfórmanse (o C-14 pasa a N-14) | «Pensa e comproba» de Semivida |
| «Tras dúas semividas non queda nada» | Queda unha cuarta parte; a lei é exponencial | A curva a 2 semividas |
| «Pódese saber cando se desintegra un núcleo» | Cada núcleo é azar; só a mostra grande segue a lei | Mostra de 16 núcleos fronte a 10 000 |
| «Quentar unha mostra acelera a desintegración» | A semivida non depende da temperatura nin da presión | «Pensa e comproba» |
| «A radiación α é sempre a máis perigosa» | Fóra do corpo párana a pel ou un papel; dentro do corpo é a máis daniña | «Que a detén?» e a súa pregunta |
| «O carbono-14 serve para datar dinosauros e rochas» | Só seres que estiveron vivos e ata uns 50 000 anos | As trampas de «Datar unha mostra» |
| «Na fisión o núcleo rompe dun golpe» | O U-235 captura un neutrón, fórmase U-236 e logo pártese | A fisión de preto |
| «A enerxía nuclear sae da masa que desaparece de todo» | Libérase como enerxía cinética dos fragmentos, que quenta a auga | A conta da fisión |
| «O que sae das torres de refrixeración é fume radiactivo» | É vapor de auga | «Pensa e comproba» de Reacción en cadea |
| «A radiactividade é sempre artificial» | Hai radiactividade natural; no corpo hai uns 3000 Bq de C-14 | A axuda |

## Simplificacións que convén coñecer

1. **Semividas dos libros.** C-14 5730 anos e U-238 4,47 · 10⁹ anos (NUBASE dá 5700 e 4,46 · 10⁹), como nos libros de texto.
2. **Masa nuclear** calculada como masa atómica menos a dos electróns, sen a pequena enerxía de enlace dos electróns.
3. **Reactor sinxelo.** O factor k depende só das barras e do moderador; non hai velenos, temperatura nin neutróns retardados.
4. **Serie radiactiva resumida.** Percórrese a rama principal.
5. **Cores como código.** Protóns e neutróns debúxanse con cores que non teñen.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/nucleo/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 4.º de ESO | Actividades 1, 2 e 5 e Aplica o aprendido (1 e 2) | Unha sesión de 50 minutos |
| 2.º de Bacharelato | Actividades 1 a 5, Aplica o aprendido e Para ampliar | Dúas sesións |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: a masa case non cambia (actividade 2). b) Falsa: queda unha cuarta parte (actividade 2). c) Falsa: párana un papel, pero dentro do corpo é moi daniña (actividade 1). d) Falsa: o C-14 só serve para restos de seres vivos de menos duns 50 000 anos (actividade 3). e) Verdadeira: os produtos están máis abaixo na curva (actividade 4) |
| Actividade 1 | O U-238 emite α: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. O C-14 emite β⁻: ¹⁴₆C → ¹⁴₇N + e⁻ + antineutrino. α: A − 4, Z − 2. β⁻: A igual, Z + 1. A α párana o papel; a β, o aluminio; a γ atenúase con chumbo |
| Actividade 2 | Tras 1 semivida queda a metade; tras 2, un cuarto; tras 3, un oitavo. Con 16 núcleos a curva afástase moito da lei; con 10 000 case coincide. A masa da mostra case non cambia: o C-14 convértese en N-14 |
| Actividade 3 | Madeira: 25 %, dúas semividas, 2 · 5730 = 11 460 anos. Óso: 70 %, uns 2950 anos (t = 5730 · log₂(1/0,70)). Rocha: non se pode, nunca estivo viva. Dinosauro: demasiado antigo, non queda C-14. Meteorito: 50 % de U-238, 4,47 · 10⁹ anos |
| Actividade 4 | O núcleo de helio-4 ten menos masa ca os seus 2 protóns e 2 neutróns soltos: uns 0,030 u, que son uns 28 MeV, 7,1 MeV por nucleón. O máximo da curva, uns 8,8 MeV por nucleón, está no ferro-56 e no níquel-62. A fusión de núcleos lixeiros e a fisión de pesados levan a núcleos máis estables e liberan enerxía |
| Actividade 5 | Coas barras metidas k < 1 e a reacción apágase; sacándoas k sobe; a k = 1 a potencia é estable; con k > 1 desbócase e o reactor párase só. Sen moderador os neutróns van demasiado rápidos e case non provocan fisións |
| Aplica o aprendido | 1) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. 2) 8 días son unha semivida do I-131: quedan 50 mg; tras 24 días (3 semividas), 12,5 mg. 3) De U-238 a Pb-206: A baixa 32, 8 α; Z baixa 16 polas α e debe baixar só 10, así que hai 6 β⁻. 4) λ = ln 2 / 5730 = 1,21 · 10⁻⁴ anos⁻¹ |
| Para ampliar | 1) Δm = 2 · 1,00728 + 2 · 1,00866 − 4,00151 = 0,0304 u; E = 0,0304 · 931,5 = 28,3 MeV. 2) Unha fisión de U-235 libera uns 200 MeV, uns 0,85 MeV por nucleón; a fusión D + T, 17,6 MeV, uns 3,5 MeV por nucleón: a fusión libera máis por unidade de masa. 3) A = λ · N; con 1 µg de C-14 (4,3 · 10¹⁶ núcleos), λ = ln 2 / (5730 · 3,16 · 10⁷ s) = 3,8 · 10⁻¹² s⁻¹ e A ≈ 1,6 · 10⁵ Bq |
