# Guia do professor: prática de laboratório “Lei de Ohm com multímetro”

## Ficha rápida

Prática de laboratório simulada em que os alunos leem o código de cores de um resistor, montam um circuito com uma fonte de 0 a 12 V, um porta-resistores e dois multímetros (amperímetro em série e voltímetro em paralelo), medem cinco pares de tensão e corrente, obtêm R da inclinação da reta V–I e a conferem com o ohmímetro. Não há botões na bancada: os cabos são arrastados de borne a borne e os seletores são girados. Os erros deixam marca: o fusível de mA queima se o amperímetro for colocado em paralelo, e o resistor de 1/4 W esquenta e queima acima da sua potência. Seu uso principal é no 9º ano, com aprofundamento no Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-ohm](https://simulaciencia.es/pt/simuladores/practica-ohm/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-ohm](https://simulaciencia.es/pt/roteiros/practica-ohm/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 9º ano (uso principal); Ensino Médio com a incerteza dos multímetros |
| Componente | Ciências (Ensino Fundamental); Física (Ensino Médio) |
| Duração sugerida | Uma aula de 50 minutos |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital, calculadora e papel milimetrado para o nível livre |
| Conhecimentos prévios | Circuito, tensão, corrente e resistência; conversão de mA em A |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada borne e em cada controle) |

## Como a prática funciona

Na bancada há uma fonte de alimentação de 0 a 12 V com seu botão e interruptor, um porta-resistores com garras, dois multímetros com seletor giratório e bornes COM, VΩ e mA, cabos coloridos, uma caixa com os resistores e uma lupa de 5 aumentos para ler o código de cores. No nível livre há também uma lâmpada de lanterna de 6 V para o desafio final.

- Os cabos são arrastados de borne a borne.
- O seletor de cada multímetro é girado até a função e a escala.
- O botão da fonte aumenta a tensão; a fonte é ligada com seu interruptor.
- O resistor esquenta se passar da sua potência (1/4 W) e acaba queimando.
- O multímetro queimado e o resistor queimado são levados à prateleira do técnico, que entrega outros novos.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem sete passos com um caderno. Resistores A (100 Ω), B (220 Ω) e C (470 Ω) | O técnico corrige o caderno e anota no relatório as falhas de montagem (cabos trocados com a fonte ligada, fusível queimado, resistor queimado) |
| Livre (com roteiro) | Seguem o roteiro dos alunos com seu resistor numerado (de 1 a 30); folha sem correção, gráfico e CSV. Desafio final: a lâmpada de 6 V | Nada. O professor corrige com a chave deste guia |

Os sete passos são: ler o código de cores; montar em série com a fonte desligada (fonte, amperímetro em mA e COM, e resistor); ligar o voltímetro em paralelo; revisar seletores e bornes e ligar; fazer cinco medidas de V e I sem passar de 4 V; calcular V / I e fazer o gráfico; comparar com o código de cores e medir R com o ohmímetro, com a fonte desligada.

Com `curso=bach` acrescenta-se a incerteza de cada multímetro (V: 0,5 % + 2 dígitos; I: 1,2 % + 2 dígitos) e a de R.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Amperímetro em paralelo com o resistor | Curto-circuito pelo amperímetro: o fusível de mA queima |
| Voltímetro em série | Quase não passa corrente: o amperímetro marca 0 |
| Cabo no borne errado ou seletor em outra função | O multímetro não mede o que se espera |
| Escala baixa demais | Fora de escala: começa-se pela alta e desce-se |
| Passar de 4 V com resistores pequenos | O resistor de 1/4 W esquenta e queima; com o de 100 Ω, a partir de uns 5 V |
| Trocar cabos com a fonte ligada | Fica anotado no relatório |
| Medir com o ohmímetro dentro do circuito ou com a fonte ligada | A medida não vale |
| I em mA ao calcular R | R sai mil vezes menor |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-ohm/?nivel=libre |
| `resistencia=N` | Resistor: A, B ou C no guiado; de 1 a 30 no livre | …/practica-ohm/?nivel=libre&resistencia=7 |
| `curso=eso` ou `bach` | `bach`: incerteza dos multímetros e de R | …/practica-ohm/?nivel=guiada&curso=bach |

## Chave dos resistores

Para corrigir o nível livre. Todos são de 1/4 W. “Valor real” é o que a peça tem de verdade e o que sai ao medir (com a inclinação ou com o ohmímetro); todos estão dentro da sua tolerância. Também são dadas a corrente com 4,0 V e a tensão máxima antes de passar de 1/4 W (V = √(P · R)).

| Resistor | Faixas | Valor nominal | Valor real (Ω) | I com 4,0 V (mA) | V máxima (V) | Dentro da tolerância? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | marrom, cinza, marrom, ouro | 180 ± 5 % | 176,3 | 22,7 | 6,6 | sim |
| 2 | laranja, branco, marrom, ouro | 390 ± 5 % | 402,1 | 9,9 | 10,0 | sim |
| 3 | marrom, preto, vermelho, ouro | 1000 ± 5 % | 978,0 | 4,1 | 15,6 | sim |
| 4 | marrom, vermelho, marrom, ouro | 120 ± 5 % | 122,9 | 32,5 | 5,5 | sim |
| 5 | azul, cinza, marrom, ouro | 680 ± 5 % | 661,5 | 6,0 | 12,9 | sim |
| 6 | amarelo, violeta, marrom, ouro | 470 ± 5 % | 484,6 | 8,3 | 11,0 | sim |
| 7 | vermelho, violeta, marrom, ouro | 270 ± 5 % | 263,8 | 15,2 | 8,1 | sim |
| 8 | marrom, verde, marrom, ouro | 150 ± 5 % | 147,6 | 27,1 | 6,1 | sim |
| 9 | verde, azul, marrom, ouro | 560 ± 5 % | 571,2 | 7,0 | 11,9 | sim |
| 10 | cinza, vermelho, marrom, ouro | 820 ± 5 % | 796,4 | 5,0 | 14,1 | sim |
| 11 | marrom, preto, marrom, ouro | 100 ± 5 % | 102,7 | 38,9 | 5,1 | sim |
| 12 | laranja, laranja, marrom, prata | 330 ± 10 % | 351,4 | 11,4 | 9,4 | sim |
| 13 | vermelho, vermelho, marrom, ouro | 220 ± 5 % | 214,9 | 18,6 | 7,3 | sim |
| 14 | marrom, preto, vermelho, ouro | 1000 ± 5 % | 1031,0 | 3,9 | 16,1 | sim |
| 15 | marrom, preto, marrom, ouro | 100 ± 5 % | 97,2 | 41,2 | 4,9 | sim |
| 16 | vermelho, vermelho, marrom, ouro | 220 ± 5 % | 226,4 | 17,7 | 7,5 | sim |
| 17 | laranja, laranja, marrom, ouro | 330 ± 5 % | 338,4 | 11,8 | 9,2 | sim |
| 18 | amarelo, violeta, marrom, ouro | 470 ± 5 % | 458,3 | 8,7 | 10,7 | sim |
| 19 | azul, cinza, marrom, ouro | 680 ± 5 % | 702,8 | 5,7 | 13,3 | sim |
| 20 | marrom, vermelho, marrom, ouro | 120 ± 5 % | 117,4 | 34,1 | 5,4 | sim |
| 21 | laranja, branco, marrom, ouro | 390 ± 5 % | 381,7 | 10,5 | 9,8 | sim |
| 22 | marrom, verde, marrom, ouro | 150 ± 5 % | 153,9 | 26,0 | 6,2 | sim |
| 23 | verde, azul, marrom, ouro | 560 ± 5 % | 543,6 | 7,4 | 11,7 | sim |
| 24 | vermelho, violeta, marrom, ouro | 270 ± 5 % | 278,5 | 14,4 | 8,3 | sim |
| 25 | cinza, vermelho, marrom, prata | 820 ± 10 % | 762,0 | 5,2 | 13,8 | sim |
| 26 | marrom, cinza, marrom, ouro | 180 ± 5 % | 184,8 | 21,6 | 6,8 | sim |
| 27 | marrom, preto, vermelho, ouro | 1000 ± 5 % | 1012,0 | 4,0 | 15,9 | sim |
| 28 | azul, cinza, marrom, ouro | 680 ± 5 % | 668,9 | 6,0 | 12,9 | sim |
| 29 | laranja, branco, marrom, ouro | 390 ± 5 % | 395,2 | 10,1 | 9,9 | sim |
| 30 | amarelo, violeta, marrom, ouro | 470 ± 5 % | 476,1 | 8,4 | 10,9 | sim |

Resistores do nível guiado: A (marrom, preto, marrom, ouro; 100 Ω ± 5 %; real 101,3 Ω), B (vermelho, vermelho, marrom, ouro; 220 Ω; real 223,0 Ω) e C (amarelo, violeta, marrom, ouro; 470 Ω; real 462,5 Ω).

**Desafio da lâmpada (nível livre).** A lâmpada de lanterna de 6 V e 100 mA não obedece à lei de Ohm: a resistência do seu filamento de tungstênio aumenta ao esquentar. Fria, mede uns 8 Ω com o ohmímetro; com 1 V passam uns 34 mA (R ≈ 29 Ω) e com 6 V, 100 mA (R = 60 Ω). O gráfico V–I se curva para cima.

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 9º ano: a lei de Ohm

*14–15 anos · Ensino Fundamental*

**Conteúdos.** Bloco E, «A energia»: «Natureza elétrica da matéria: eletrização dos corpos e os circuitos elétricos. […] A eletricidade como movimento de cargas elétricas. Lei de Ohm. Circuitos elétricos básicos».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: «Como se liga um amperímetro? E um voltímetro?». Nível guiado em duplas com o resistor A. Discussão coletiva: por que a inclinação da reta é R? O resistor está dentro da sua tolerância? Em outra aula, o nível livre com um resistor diferente para cada aluno e o desafio da lâmpada.

### 2ª e 3ª séries do Ensino Médio: medidas com sua incerteza

*16–18 anos*

Com `curso=bach`, cada leitura traz a incerteza do multímetro (V: 0,5 % + 2 dígitos; I: 1,2 % + 2 dígitos), R é dado com u(R) e decide-se se o valor medido é compatível com o nominal e sua tolerância. Útil como revisão de circuitos e do tratamento de dados.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Montagem | Amperímetro em série (mA e COM), voltímetro em paralelo (VΩ e COM), trocas com a fonte desligada |
| Medidas | Cinco pares distribuídos sem passar de 4 V, com sua unidade |
| Gráfico | V em função de I com I em ampères, reta pela origem e inclinação bem calculada |
| Resultado | R a menos de 2 % do valor real da chave e comparação com a tolerância |
| Conclusão | Explica o que diz a lei de Ohm e por que a lâmpada não a obedece |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “A corrente se gasta no resistor” | A corrente é a mesma antes e depois | Amperímetro em qualquer ponto da série |
| “O amperímetro se liga como o voltímetro” | Amperímetro em série e voltímetro em paralelo | Amperímetro em paralelo: o fusível queima |
| “Todo condutor obedece à lei de Ohm” | Só os ôhmicos; a lâmpada não | Desafio da lâmpada |
| “Mais tensão é sempre melhor” | Um resistor tem uma potência máxima | O de 1/4 W esquenta e queima |
| “O valor do código é o exato” | É o nominal, com uma tolerância | Valor real medido em comparação com o nominal |

## Simplificações que convém conhecer

1. **Circuito resolvido por análise nodal** com as resistências internas de cada aparelho.
2. **Resistores** de valor fixo que não muda com a temperatura (até queimar).
3. **Lâmpada** com I = K · V<sup>0,6</sup>, um modelo simples do filamento.
4. **Incertezas** dos multímetros segundo suas especificações típicas.
