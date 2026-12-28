# Guía docente: a táboa de SimulaCiencia

## Ficha rápida

A táboa de SimulaCiencia é unha táboa periódica interactiva pensada para proxectala na clase: tócase un grupo, un período ou unha casa e a táboa apaga o demais e explica, en grande e con debuxos, por que é así. Ten cinco vistas: **Familias** (cos bloques s, p, d e f e a escaleira de metais e non metais), **Estado** a calquera temperatura, **Descubrimento** ano a ano cos ocos de Mendeleiev, **Na vida diaria** (usos, o móbil por dentro e o risco de subministración) e **Outras táboas** (a táboa longa, os isótopos, a orixe dos elementos e seis táboas históricas). Non substitúe as simulacións de configuración electrónica ou de propiedades periódicas: é a porta de entrada. O seu uso principal é 2.º e 3.º de ESO, e acompaña ata o Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/tabla-periodica](https://simulaciencia.es/gl/simulacions/tabla-periodica/) |
| Cursos | 2.º e 3.º de ESO (uso principal); 4.º de ESO e 1.º de Bacharelato |
| Materia | Física e Química |
| Duración orientativa | Uns minutos cada vez que se precise na clase; a ficha de actividades dá para unha sesión |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada. No móbil a táboa pártese en dúas metades |
| Coñecementos previos | Ningún para 2.º de ESO: protóns, neutróns e electróns introdúcense ao tocar o número atómico |
| Accesibilidade | Catro temas visuais na engrenaxe (SimulaCiencia, Escuro, Claro e Alto contraste) e pantalla completa. Casas grandes, pensadas para lerse desde o fondo da aula. As explicacións péchanse con ✕ ou Esc. Os xiros ao cambiar de vista respectan «reducir o movemento» |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

Os números de arriba son os **grupos** e os da esquerda, os **períodos**. Ao tocar un, a táboa apaga o resto e explícao:

- **Un grupo**: que teñen en común os seus elementos. A tarxeta é honesta: leva un selo que di se se parecen moito (grupos 1, 2, 17 e 18), algo ou pouco, un titular coas súas propiedades e o que se repite sempre: «N electróns na última capa → a mesma fórmula», coa fila de fórmulas dos seus óxidos ou hidruros. Os grupos 3 a 12 explícanse xuntos, como bloque d.
- **Un período**: por que se colocan así. Nos períodos 1 a 3 aparece o átomo de cada elemento debaixo da súa casa, coas súas capas; nos demais, unha tarxeta. O período é o nivel máis alto ocupado.
- **Unha casa**: a ficha do elemento, na que se toca cada dato. O número atómico («ten N protóns no núcleo; se tivese outro número, sería outro elemento»), o símbolo, a masa atómica, os electróns por capa e a configuración (de Moeller, con aviso cando o átomo real é unha excepción), o seu estado, quen o descubriu e o seu uso.

### As cinco vistas

| Vista | Que ensina |
| --- | --- |
| Familias | Cores por familias. «Bloques s, p, d, f» colorea polo orbital que se está enchendo, coas cores de Configuración electrónica. A liña en escaleira separa metais e non metais. Disposición da IUPAC: lutecio e laurencio no grupo 3. Do 104 en diante, bordo descontinuo: propiedades previstas, non medidas |
| Estado | Sólido, líquido ou gas á temperatura do termómetro (de −273 a 6000 °C) e a 1 atm, con partículas que se moven máis rápido ao quentar. Atallos a 25, 37, 100 e 1538 °C. Escala comprimida. O helio non se solidifica a 1 atm; o carbono e o arsénico subliman; o astato, o francio e os do 100 en diante nunca se puideron medir |
| Descubrimento | Móvese o ano e aparecen os elementos segundo se descubriron ou illaron. En 1869, os ocos que deixou Mendeleiev (escandio, galio, xermanio e tecnecio). Cada casa leva a bandeira do país de hoxe onde se descubriu; en España, o volframio (irmáns Elhuyar, 1783) e o platino (Antonio de Ulloa, 1748) |
| Na vida diaria | Un uso cotián de cada elemento (usos), que hai dentro dun móbil (móbil) e o risco de subministración de 1 a 10 (risco, do Servizo Xeolóxico Británico, recollido pola Royal Society of Chemistry) |
| Outras táboas | En miniatura, e amplíanse con ⤢: a táboa longa de 32 columnas, a dos isótopos (uns 3100 núcleos coa súa semivida), a orixe dos elementos (Big Bang, estrelas, supernovas, colisións de estrelas de neutróns…) e seis táboas históricas: tríades de Döbereiner, parafuso de Chancourtois, oitavas de Newlands, Mendeleiev 1869, Meyer e Moseley |

O botón ? abre «Como usar a táboa» e «Pensa e comproba», con catro preguntas: se está ordenada por masa, se o hidróxeno é un metal alcalino, se todos os metais son sólidos e se un isótopo é outro elemento.

### Retos

1. Abre a explicación dun grupo e a dun período.
2. Atopa unha temperatura á que o bromo xa é gas e o mercurio segue líquido.
3. Viaxa a 1869 e toca os ocos que deixou Mendeleiev.

Gárdanse no navegador, sen enviar nada.

### Repartir a simulación xa preparada

O botón 🔗 copia un enderezo co que hai na pantalla. Tamén se pode escribir a man:

| Parámetro | Efecto | Exemplo |
| --- | --- | --- |
| `vista=` | `familias`, `estado`, `descubrimiento`, `diaria` ou `otras` | …/tabla-periodica/?vista=estado |
| `grupo=`, `periodo=` | Abre a explicación dun grupo (1–18) ou dun período (1–7) | `grupo=17` |
| `z=` ou `elemento=` | Abre a ficha dun elemento, por número, símbolo ou nome en castelán | `elemento=w` |
| `dato=` | Na ficha, o dato que se explica: `z`, `masa`, `simbolo`, `niveles`, `estado`, `desc` ou `uso` | `z=6&dato=masa` |
| `t=` | Temperatura en °C na vista Estado | `vista=estado&t=37` |
| `anio=` | Ano na vista Descubrimento | `vista=descubrimiento&anio=1869` |
| `modo=` | Na vida diaria: `usos`, `movil` ou `riesgo` | `vista=diaria&modo=movil` |
| `bloques=1`, `metales=0` | Cores por bloques; quitar a escaleira de metais | |
| `tabla=` | Abre ampliada outra táboa: `larga`, `isotopos`, `origen`, `triadas`, `tornillo`, `octavas`, `m1869`, `meyer` ou `moseley` | `tabla=moseley` |
| `retos=1` | Abre o panel de retos | |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 2.º de ESO: que é a táboa e como se le

*13–14 anos · 8th grade nos EUA · Year 9 no Reino Unido*

**Saberes básicos.** Bloque B, «A materia»: «Introdución á táboa periódica dos elementos químicos. Números atómicos. Átomos e moléculas: substancias simples e compostas de uso frecuente».

**Proposta (30 min).** Tocar o número atómico dun elemento: o número de protóns é o seu DNI. Percorrer a escaleira de metais e non metais. Tocar o grupo 1 e o 18: parécense moito. En Estado, subir o termómetro ata 37 °C: o galio e o cesio fúndense. Na vida diaria, abrir o móbil por dentro.

### 3.º de ESO: isótopos, masa atómica e propiedades

*14–15 anos · 9th grade nos EUA · Year 10 no Reino Unido*

**Saberes básicos.** Bloque B: «Estrutura atómica da materia. Isótopos. Táboa periódica e propiedades dos elementos. Átomos e ións. Masa atómica e masa molecular».

**Proposta (50 min).** A ficha do elemento: masa atómica e por que non é un número enteiro (media dos isótopos), coa táboa dos isótopos. Os grupos 1, 2 e 17 coas súas fórmulas repetidas: os mesmos electróns na última capa. Descubrimento: 1869 e os ocos de Mendeleiev. A táboa de Moseley e o par telurio–iodo para ver que se ordena por número atómico, non por masa.

### 4.º de ESO: configuración e posición

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

Tocar un período para ver que é o nivel máis alto ocupado, e «Bloques s, p, d, f» para relacionar a posición co último subnivel que se enche. Seguir coa simulación de Configuración electrónica.

### 1.º de Bacharelato: historia da táboa

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Saberes básicos.** Bloque A: «Primeiros intentos de clasificación dos elementos químicos: as tríades de Döbereiner e as oitavas de Newlands, entre outros. Clasificacións periódicas de Mendeleiev e Meyer. A táboa periódica actual».

**Proposta.** Percorrer as seis táboas históricas de Outras táboas, en orde, e discutir que achegou cada unha e que fallou. Comparar Mendeleiev 1869 coa vista Descubrimento en 1869.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «A táboa está ordenada por masa» | Por número atómico | O telurio (127,6) vai antes que o iodo (126,9) e o cobalto antes que o níquel. Táboa de Moseley |
| «Todos os elementos dun grupo se parecen moito» | Moito só nos grupos 1, 2, 17 e 18; pouco no 14 e nos de transición. O que se repite sempre é a fórmula dos seus compostos | O selo de cada tarxeta de grupo e a súa fila de fórmulas |
| «O hidróxeno é un metal alcalino» | Está no grupo 1 polo seu electrón (1s¹), pero é un gas non metálico | Tocar o «1» de arriba |
| «Todos os metais son sólidos» | O mercurio é líquido a 25 °C; a 37 °C, tamén o galio e o cesio | Estado a 37 °C |
| «Un isótopo é outro elemento» | É o mesmo elemento con outro número de neutróns | Táboa dos isótopos: cada fila é un elemento |
| «A masa atómica é o número de protóns máis neutróns» | É a media das masas dos seus isótopos, ponderada pola abundancia | A ficha do cloro: 35,45 |
| «Os electróns xiran en órbitas» | Están repartidos en nubes; as coroas son zonas de probabilidade | Os átomos da tarxeta do período |
| «Os elementos inventáronse todos á vez» | Foron descubríndose durante séculos, e a táboa tiña ocos | Descubrimento, movendo o ano |

## Simplificacións que convén coñecer

1. **Estado a 1 atm.** Os puntos de fusión e ebulición son a presión normal. A escala de temperatura está comprimida.
2. **Partículas en Estado.** As partículas son unha ilustración do modelo cinético con choques elásticos, non as do elemento concreto.
3. **Configuración de Moeller.** A ficha dá a configuración polo diagrama de Moeller e avisa cando o átomo real é unha excepción.
4. **Orixe dos elementos aproximada**, segundo Jennifer Johnson (2019).
5. **Propiedades de grupo simplificadas.** Os titulares de cada grupo son orientativos; os grupos 3 a 12 explícanse xuntos.
6. **Datas de descubrimento.** Tómase o ano en que se descubriu ou illou o elemento, ou en que se identificou o seu composto cando foi antes. Algunhas datas discútense (o vanadio atopouno antes del Río en México en 1801, pero retractouse).

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/tabla-periodica/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º de ESO | Actividades 1 a 4 e Aplica o aprendido (1 a 3) | Unha sesión de 50 minutos |
| 3.º de ESO | Actividades 1 a 6, retos e Aplica o aprendido | Unha sesión de 50 minutos |
| 1.º de Bacharelato | Para ampliar | 20 minutos |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: por número atómico (actividade 6). b) Falsa: o mercurio é líquido (actividade 3). c) Falsa: parécense moito nuns grupos e pouco noutros (actividade 2). d) Verdadeira: é o número de protóns (actividade 1). e) Falsa: é o mesmo elemento con outros neutróns (actividade 5) |
| Actividade 1 | O número atómico é o número de protóns do núcleo. Carbono: 6 protóns; osíxeno: 8; ferro: 26. Se cambiase, sería outro elemento. Nun átomo neutro hai os mesmos electróns ca protóns |
| Actividade 2 | Grupo 1 (metais alcalinos, agás o hidróxeno): 1 electrón na última capa, fórmulas como Li₂O, Na₂O, K₂O; parécense moito. Grupo 17 (halóxenos): 7 electróns na última capa, HF, HCl, HBr, HI; parécense moito. Grupo 14: 4 electróns, CO₂, SiO₂…; parécense pouco (o carbono é non metal e o estaño e o chumbo, metais) |
| Actividade 3 | A 25 °C: líquidos, o bromo e o mercurio; gases, H, He, N, O, F, Ne, Cl, Ar, Kr, Xe, Rn. A 37 °C fúndense ademais o galio e o cesio. A 100 °C o bromo xa é gas (ferve a 59 °C) e o mercurio segue líquido (ferve a 357 °C) |
| Actividade 4 | Usos variables segundo o elemento escollido. Dentro do móbil hai máis de 40 elementos (indio da pantalla, litio e cobalto da batería, neodimio dos imáns…). Un risco de subministración alto indica poucos países produtores ou moita demanda |
| Actividade 5 | O carbono ten isótopos con 6, 7 e 8 neutróns (carbono-12, 13 e 14); o 14 é radioactivo. Son o mesmo elemento porque teñen 6 protóns. A masa atómica (12,011) é a media dos isótopos segundo a súa abundancia |
| Actividade 6 | En 1869 faltaban, entre outros, o escandio, o galio e o xermanio, que Mendeleiev predixo (eka-boro, eka-aluminio, eka-silicio); descubríronse en 1879, 1875 e 1886. O telurio (127,6) vai antes que o iodo (126,9) aínda que pesa máis: a táboa ordénase por número atómico (52 e 53), como mostrou Moseley |
| Aplica o aprendido | 1) 11 protóns, período 3, grupo 1: sodio. 2) Metais: Na, Fe, Hg; non metais: S, Cl, O; o Hg é metal e líquido. 3) Teñen os mesmos electróns na última capa. 4) O argon (39,95) pesa máis ca o potasio (39,10), pero vai antes porque ten menos protóns: 18 fronte a 19 |
| Para ampliar | Döbereiner agrupou elementos de tres en tres (a masa do central é a media); Newlands viu que as propiedades se repetían cada oito, pero fallou cos elementos pesados; Mendeleiev deixou ocos e predixo propiedades; Meyer viuno á vez cos volumes atómicos; Moseley ordenou por número atómico cos raios X |
