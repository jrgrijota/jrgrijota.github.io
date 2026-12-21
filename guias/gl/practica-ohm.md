# Guía docente: práctica de laboratorio «Lei de Ohm con polímetro»

## Ficha rápida

Práctica de laboratorio simulada na que o alumnado le o código de cores dunha resistencia, monta un circuíto cunha fonte de 0 a 12 V, un portarresistencias e dous polímetros (amperímetro en serie e voltímetro en paralelo), mide cinco pares de tensión e intensidade, obtén R da pendente da recta V–I e compróbaa co ohmímetro. Non hai botóns no banco: os cables arrástranse de borne a borne e os selectores xíranse. Os erros deixan pegada: o fusible de mA fúndese se o amperímetro se pon en paralelo e a resistencia de 1/4 W quéntase e quéimase por riba da súa potencia. O seu uso principal é 3.º de ESO, con ampliación en Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/practica-ohm](https://simulaciencia.es/gl/simulacions/practica-ohm/) |
| Guión do alumnado | [simulaciencia.es/gl/guions/practica-ohm](https://simulaciencia.es/gl/guions/practica-ohm/), en Word e LibreOffice para adaptalo, e en PDF |
| Cursos | 3.º de ESO (uso principal); Bacharelato coa incerteza dos polímetros |
| Materia | Física e Química |
| Duración orientativa | Unha sesión de 50 minutos |
| Agrupamento | Individual ou por parellas, cun ordenador ou tableta por grupo |
| Material | Navegador, sen instalar nada. O guión impreso ou en dixital, calculadora e papel milimetrado para o nivel libre |
| Coñecementos previos | Circuíto, tensión, intensidade e resistencia; paso de mA a A |
| Accesibilidade | Manéxase co rato, co dedo ou co teclado (foco en cada borne e en cada mando) |

## Como funciona a práctica

No banco hai unha fonte de alimentación de 0 a 12 V co seu mando e interruptor, un portarresistencias con pinzas, dous polímetros con selector xiratorio e bornes COM, VΩ e mA, cables de cores, unha caixa coas resistencias e unha lupa de 5 aumentos para ler o código de cores. No nivel libre hai ademais unha lámpada de lanterna de 6 V para o reto final.

- Os cables arrástranse de borne a borne.
- O selector de cada polímetro xírase ata a función e a escala.
- O mando da fonte sobe a tensión; a fonte acéndese co seu interruptor.
- A resistencia quéntase se se pasa da súa potencia (1/4 W) e acaba queimándose.
- O polímetro fundido e a resistencia queimada lévanse ao andel do técnico, que dá outros novos.

### Dous niveis

| Nivel | Que fai o alumnado | Que comproba a simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Segue sete pasos cun caderno. Resistencias A (100 Ω), B (220 Ω) e C (470 Ω) | O técnico corrixe o caderno e anota no informe os fallos de montaxe (cables cambiados coa fonte acesa, fusible fundido, resistencia queimada) |
| Libre (con guión) | Segue o guión do alumnado coa súa resistencia numerada (do 1 ao 30); folla sen corrixir, gráfica e CSV. Reto final: a lámpada de 6 V | Nada. Corrixe o profesorado coa clave desta guía |

Os sete pasos son: ler o código de cores; montar en serie coa fonte apagada (fonte, amperímetro en mA e COM, e resistencia); conectar o voltímetro en paralelo; revisar selectores e bornes e acender; tomar cinco medidas de V e I sen pasar de 4 V; calcular V / I e facer a gráfica; comparar co código de cores e medir R co ohmímetro, coa fonte apagada.

En Bacharelato engádese a incerteza de cada polímetro (V: 0,5 % + 2 díxitos; I: 1,2 % + 2 díxitos) e a de R.

### Erros con consecuencias

| Erro | Que pasa |
| --- | --- |
| Amperímetro en paralelo coa resistencia | Curtocircuíto polo amperímetro: fúndese o fusible de mA |
| Voltímetro en serie | Case non pasa corrente: o amperímetro marca 0 |
| Cable no borne equivocado ou selector noutra función | O polímetro non mide o que se espera |
| Escala demasiado baixa | Fóra de escala: comézase pola alta e báixase |
| Pasar de 4 V con resistencias pequenas | A resistencia de 1/4 W quéntase e quéimase; coa de 100 Ω, a partir duns 5 V |
| Cambiar cables coa fonte acesa | Queda anotado no informe |
| Medir co ohmímetro dentro do circuíto ou coa fonte acesa | A medida non vale |
| I en mA ao calcular R | R sae mil veces menor |

### Repartir a práctica xa preparada

| Parámetro | Efecto | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nivel libre ou o guiado | simulaciencia.es/gl/simulacions/practica-ohm/?nivel=libre |
| `resistencia=N` | Resistencia: A, B ou C no guiado; do 1 ao 30 no libre | …/practica-ohm/?nivel=libre&resistencia=7 |
| `curso=eso` ou `bach` | Bacharelato: incerteza dos polímetros e de R | …/practica-ohm/?nivel=guiada&curso=bach |

## Clave das resistencias

Para corrixir o nivel libre. Todas son de 1/4 W. «Valor real» é o que de verdade ten a peza e o que sae ao medir (coa pendente ou co ohmímetro); todas están dentro da súa tolerancia. Dáse tamén a intensidade con 4,0 V e a tensión máxima antes de pasar de 1/4 W (V = √(P · R)).

| Resistencia | Bandas | Valor nominal | Valor real (Ω) | I con 4,0 V (mA) | V máxima (V) | Dentro da tolerancia? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | marrón, gris, marrón, ouro | 180 ± 5 % | 176,3 | 22,7 | 6,6 | si |
| 2 | laranxa, branco, marrón, ouro | 390 ± 5 % | 402,1 | 9,9 | 10,0 | si |
| 3 | marrón, negro, vermello, ouro | 1000 ± 5 % | 978,0 | 4,1 | 15,6 | si |
| 4 | marrón, vermello, marrón, ouro | 120 ± 5 % | 122,9 | 32,5 | 5,5 | si |
| 5 | azul, gris, marrón, ouro | 680 ± 5 % | 661,5 | 6,0 | 12,9 | si |
| 6 | amarelo, violeta, marrón, ouro | 470 ± 5 % | 484,6 | 8,3 | 11,0 | si |
| 7 | vermello, violeta, marrón, ouro | 270 ± 5 % | 263,8 | 15,2 | 8,1 | si |
| 8 | marrón, verde, marrón, ouro | 150 ± 5 % | 147,6 | 27,1 | 6,1 | si |
| 9 | verde, azul, marrón, ouro | 560 ± 5 % | 571,2 | 7,0 | 11,9 | si |
| 10 | gris, vermello, marrón, ouro | 820 ± 5 % | 796,4 | 5,0 | 14,1 | si |
| 11 | marrón, negro, marrón, ouro | 100 ± 5 % | 102,7 | 38,9 | 5,1 | si |
| 12 | laranxa, laranxa, marrón, prata | 330 ± 10 % | 351,4 | 11,4 | 9,4 | si |
| 13 | vermello, vermello, marrón, ouro | 220 ± 5 % | 214,9 | 18,6 | 7,3 | si |
| 14 | marrón, negro, vermello, ouro | 1000 ± 5 % | 1031,0 | 3,9 | 16,1 | si |
| 15 | marrón, negro, marrón, ouro | 100 ± 5 % | 97,2 | 41,2 | 4,9 | si |
| 16 | vermello, vermello, marrón, ouro | 220 ± 5 % | 226,4 | 17,7 | 7,5 | si |
| 17 | laranxa, laranxa, marrón, ouro | 330 ± 5 % | 338,4 | 11,8 | 9,2 | si |
| 18 | amarelo, violeta, marrón, ouro | 470 ± 5 % | 458,3 | 8,7 | 10,7 | si |
| 19 | azul, gris, marrón, ouro | 680 ± 5 % | 702,8 | 5,7 | 13,3 | si |
| 20 | marrón, vermello, marrón, ouro | 120 ± 5 % | 117,4 | 34,1 | 5,4 | si |
| 21 | laranxa, branco, marrón, ouro | 390 ± 5 % | 381,7 | 10,5 | 9,8 | si |
| 22 | marrón, verde, marrón, ouro | 150 ± 5 % | 153,9 | 26,0 | 6,2 | si |
| 23 | verde, azul, marrón, ouro | 560 ± 5 % | 543,6 | 7,4 | 11,7 | si |
| 24 | vermello, violeta, marrón, ouro | 270 ± 5 % | 278,5 | 14,4 | 8,3 | si |
| 25 | gris, vermello, marrón, prata | 820 ± 10 % | 762,0 | 5,2 | 13,8 | si |
| 26 | marrón, gris, marrón, ouro | 180 ± 5 % | 184,8 | 21,6 | 6,8 | si |
| 27 | marrón, negro, vermello, ouro | 1000 ± 5 % | 1012,0 | 4,0 | 15,9 | si |
| 28 | azul, gris, marrón, ouro | 680 ± 5 % | 668,9 | 6,0 | 12,9 | si |
| 29 | laranxa, branco, marrón, ouro | 390 ± 5 % | 395,2 | 10,1 | 9,9 | si |
| 30 | amarelo, violeta, marrón, ouro | 470 ± 5 % | 476,1 | 8,4 | 10,9 | si |

Resistencias do nivel guiado: A (marrón, negro, marrón, ouro; 100 Ω ± 5 %; real 101,3 Ω), B (vermello, vermello, marrón, ouro; 220 Ω; real 223,0 Ω) e C (amarelo, violeta, marrón, ouro; 470 Ω; real 462,5 Ω).

**Reto da lámpada (nivel libre).** A lámpada de lanterna de 6 V e 100 mA non cumpre a lei de Ohm: o seu filamento de volframio aumenta a súa resistencia ao quentarse. En frío mide uns 8 Ω co ohmímetro; con 1 V pasan uns 34 mA (R ≈ 29 Ω) e con 6 V, 100 mA (R = 60 Ω). A gráfica V–I cúrvase cara arriba.

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 3.º de ESO: a lei de Ohm

*14–15 anos · 9th grade nos EUA · Year 10 no Reino Unido*

**Saberes básicos.** Bloque E, «A enerxía»: «Natureza eléctrica da materia: electrización dos corpos e os circuítos eléctricos. […] A electricidade como movemento de cargas eléctricas. Lei de Ohm. Circuítos eléctricos básicos».

**Proposta (50 min), con `curso=eso`.** Pregunta inicial: «Como se conecta un amperímetro? E un voltímetro?». Nivel guiado por parellas coa resistencia A. Posta en común: por que a pendente da recta é R? Está a resistencia dentro da súa tolerancia? Noutra sesión, o nivel libre cunha resistencia distinta para cada alumno e o reto da lámpada.

### Bacharelato: medidas coa súa incerteza

*16–18 anos · 11th e 12th grade nos EUA · Year 12 e 13 no Reino Unido*

Con `curso=bach`, cada lectura leva a incerteza do polímetro (V: 0,5 % + 2 díxitos; I: 1,2 % + 2 díxitos), R dáse con u(R) e decídese se o valor medido é compatible co nominal e a súa tolerancia. Útil como repaso de circuítos e do tratamento de datos.

## Avaliación

| Criterio | Que se mira |
| --- | --- |
| Montaxe | Amperímetro en serie (mA e COM), voltímetro en paralelo (VΩ e COM), cambios coa fonte apagada |
| Medidas | Cinco pares repartidos sen pasar de 4 V, coa súa unidade |
| Gráfica | V fronte a I con I en amperes, recta pola orixe e pendente ben calculada |
| Resultado | R a menos dun 2 % do valor real da clave e comparación coa tolerancia |
| Conclusión | Explica que di a lei de Ohm e por que a lámpada non a cumpre |

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «A corrente gástase na resistencia» | A intensidade é a mesma antes e despois | Amperímetro en calquera punto da serie |
| «O amperímetro conéctase coma o voltímetro» | Amperímetro en serie e voltímetro en paralelo | Amperímetro en paralelo: fúndese o fusible |
| «Todo condutor cumpre a lei de Ohm» | Só os óhmicos; a lámpada non | Reto da lámpada |
| «Máis tensión sempre é mellor» | Unha resistencia ten unha potencia máxima | A de 1/4 W quéntase e quéimase |
| «O valor do código é o exacto» | É o nominal, cunha tolerancia | Valor real medido fronte ao nominal |

## Simplificacións que convén coñecer

1. **Circuíto resolto por análise nodal** coas resistencias internas de cada aparello.
2. **Resistencias** de valor fixo que non cambia coa temperatura (ata queimarse).
3. **Lámpada** con I = K · V<sup>0,6</sup>, un modelo sinxelo do filamento.
4. **Incertezas** dos polímetros segundo as súas especificacións típicas.
