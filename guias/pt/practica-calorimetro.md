# Guia do professor: prática de laboratório “Calor específico de um metal”

## Ficha rápida

Prática de laboratório simulada em que os alunos aquecem um **cilindro de metal desconhecido** em água fervente, passam-no para um **calorímetro** com água fria, medem a temperatura de equilíbrio e calculam o **calor específico** do metal pelo método das misturas, para descobrir que metal é com a tabela da parede. Não é uma explicação para projetar, mas uma prática que cada aluno ou cada dupla faz: o simulador não dá nenhum valor pronto, os instrumentos começam desligados e cada erro de procedimento tem a consequência que teria no laboratório. Seu uso principal é na 1ª e na 2ª série do Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-calorimetro](https://simulaciencia.es/pt/simuladores/practica-calorimetro/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-calorimetro](https://simulaciencia.es/pt/roteiros/practica-calorimetro/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 1ª e 2ª séries do Ensino Médio |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos: uns 15 de medida e o resto de cálculo e discussão |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e calculadora |
| Conhecimentos prévios | Temperatura e calor, Q = m · c · ΔT, conversão de gramas em quilogramas |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada objeto). Os avisos são lidos por leitor de tela |

## Como a prática funciona

Na bancada há **óculos** pendurados na parede (sem eles não se pode pegar nada), uma balança de 0,1 g, uma pisseta com água destilada, uma chapa aquecedora com um béquer de água, um termômetro de vidro (riscos de 1 °C) com seu suporte, um calorímetro com rolha de cortiça e agitador, um termômetro digital de sonda (0,1 °C) e o cilindro de metal pendurado no seu fio. Na parede, a tabela de calores específicos.

**Tudo é feito com gestos sobre o material:**

- O cilindro é levado pendurado no seu fio; com um balanço rápido (ou a tecla S) solta as gotas.
- A água é pesada por diferença: pisseta no prato, TARA, colocar a água no calorímetro (mantendo a pisseta pressionada sobre a boca) e pesar a pisseta de novo.
- A rolha é tocada para tirá-la e colocá-la; o puxador do agitador sobe e desce.
- O olho é arrastado até o fim da coluna do termômetro do banho (paralaxe).
- O tempo corre **dez vezes mais rápido**, exceto enquanto o cilindro quente está no ar: os 5 minutos de banho são 30 segundos reais.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos com instruções que mudam conforme o estado da bancada. Escrevem cada valor com sua unidade e fazem os cálculos em uma janela: levam cada dado ao seu espaço na fórmula e a prática explica os algarismos significativos do resultado. Cilindros A (alumínio), B (aço) e C (latão) | Um técnico revisa as condições de cada medida, o valor, os algarismos e a unidade (com rigor: «gr», «graus» ou «ºc» não valem) e, no final, diz que erros viu e quanto pesam no resultado |
| Livre (com roteiro) | Seguem o roteiro dos alunos com seu cilindro numerado (de 1 a 30) | Nada. O professor corrige com a chave deste guia |

Os oito passos do nível guiado são: pesar o cilindro seco; pendurá-lo 5 minutos em água fervente; pesar uns 150 g de água no calorímetro e ler sua temperatura; ler a temperatura da água fervente; passar o cilindro para o calorímetro, rápido e sem gotas; tampar, agitar e ler a temperatura mais alta; calcular o calor ganho e o calor específico; identificar o metal com a tabela. O caderno exporta um CSV com as medidas e a curva.

Com `curso=eso`, a sonda desenha sozinha a curva de temperatura. Com `curso=bach`, os pontos são anotados com HOLD e o gráfico ampliado tem uma régua para extrapolar até o instante da mistura.

### Dados fixos da prática

| Dado | Valor |
| --- | --- |
| Equivalente em água do calorímetro | 12 g (gravado no recipiente) |
| Calor específico da água | 4180 J/(kg · K) |
| Pressão da sala | 94,2 kPa |
| Temperatura de ebulição da água | 97,9 °C |
| Diâmetro de todos os cilindros | 25,2 mm |

### Erros com consequências

Nenhum erro é ruído oculto: cada um tem uma causa que se vê na bancada. No Guiado, o técnico os nomeia no final com seu efeito em porcentagem.

| Erro | O que se vê | Efeito em c |
| --- | --- | --- |
| Gotas de água fervente grudadas no cilindro | Gotas no metal e aviso para sacudi-lo | Sobe. No cilindro A, 6,5 % por grama |
| Demorar na transferência | O cronômetro passa para a velocidade real e o metal solta vapor | Desce: uns 8 s no ar, 2 %; 15 s, 3,6 % |
| Tirá-lo antes de 5 minutos | O aviso marca o tempo de banho | Desce |
| Supor 100 °C | O termômetro marca 97,9 °C | Desce uns 3 % |
| Não agitar | Ondas de água morna junto ao metal; a sonda mede embaixo | Desce |
| Deixar a boca sem rolha | Aviso de boca aberta | Desce aos poucos |
| Soltar o cilindro de cima | Respingos sobre a tampa | Sobe: há menos água do que a anotada |
| Paralaxe ao ler o banho | O olho não está na altura da coluna | Sobe ou desce, até 1 °C de leitura |
| Esquecer os 12 g do calorímetro | Só no cálculo | Desce 7 %, com 150 g de água |

Duas falhas não deixam continuar sem corrigi-las. A balança recém-ligada marca alguns décimos de grama com o prato vazio, e é preciso tirá-los com TARA antes de pesar. E pesar o cilindro molhado obriga a começar de novo.

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-calorimetro/?nivel=libre |
| `cilindro=N` | Cilindro: de 1 a 30 no nível livre, A, B ou C no guiado | …/practica-calorimetro/?nivel=libre&cilindro=7 |
| `fijo=1` | Não deixa trocar de cilindro | …/practica-calorimetro/?nivel=libre&cilindro=7&fijo=1 |
| `curso=eso` ou `bach` | Com `bach`, a curva é anotada com HOLD e extrapolada | …/practica-calorimetro/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou contraste) | …/practica-calorimetro/?tema=claro |

No nível livre, os 30 cilindros são desenhados iguais, niquelados, para que a aparência não denuncie o metal.

## Chave dos cilindros

O número não diz o metal: a ordem está embaralhada e é sempre a mesma. A temperatura da sala muda um pouco de um cilindro para outro, e a água da pisseta está nessa mesma temperatura.

| Cilindro | Metal | Massa (g) | Altura (mm) | c da tabela, J/(kg·K) | Sala (°C) |
| --- | --- | --- | --- | --- | --- |
| A | Alumínio | 71,3 | 53 | 897 | 21,3 |
| B | Aço | 156,6 | 40 | 470 | 21,3 |
| C | Latão | 169,6 | 40 | 380 | 21,3 |
| 1 | Latão | 148,4 | 35 | 380 | 20,5 |
| 2 | Zinco | 106,8 | 30 | 388 | 20,9 |
| 3 | Alumínio | 60,6 | 45 | 897 | 21,3 |
| 4 | Zinco | 160,3 | 45 | 388 | 21,7 |
| 5 | Cobre | 134,1 | 30 | 385 | 22,1 |
| 6 | Cobre | 156,4 | 35 | 385 | 20,5 |
| 7 | Zinco | 142,4 | 40 | 388 | 20,9 |
| 8 | Estanho | 145,8 | 40 | 228 | 21,3 |
| 9 | Cobre | 223,4 | 50 | 385 | 21,7 |
| 10 | Alumínio | 72,7 | 54 | 897 | 22,1 |
| 11 | Alumínio | 56,6 | 42 | 897 | 20,5 |
| 12 | Zinco | 124,6 | 35 | 388 | 20,9 |
| 13 | Latão | 212,0 | 50 | 380 | 21,3 |
| 14 | Estanho | 182,3 | 50 | 228 | 21,7 |
| 15 | Cobre | 201,1 | 45 | 385 | 22,1 |
| 16 | Aço | 195,8 | 50 | 470 | 20,5 |
| 17 | Aço | 137,0 | 35 | 470 | 20,9 |
| 18 | Latão | 190,8 | 45 | 380 | 21,3 |
| 19 | Aço | 176,2 | 45 | 470 | 21,7 |
| 20 | Zinco | 178,1 | 50 | 388 | 22,1 |
| 21 | Aço | 156,6 | 40 | 470 | 20,5 |
| 22 | Aço | 117,5 | 30 | 470 | 20,9 |
| 23 | Alumínio | 64,6 | 48 | 897 | 21,3 |
| 24 | Estanho | 200,5 | 55 | 228 | 21,7 |
| 25 | Cobre | 178,8 | 40 | 385 | 22,1 |
| 26 | Estanho | 164,1 | 45 | 228 | 20,5 |
| 27 | Latão | 169,6 | 40 | 380 | 20,9 |
| 28 | Latão | 127,2 | 30 | 380 | 21,3 |
| 29 | Estanho | 127,6 | 35 | 228 | 21,7 |
| 30 | Alumínio | 68,7 | 51 | 897 | 22,1 |

Com 150 g de água e sem nenhum erro, a temperatura de equilíbrio dos cilindros do Guiado seria 27,0 °C (A), 27,9 °C (B) e 27,0 °C (C).

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: o calor como transferência de energia

*15–16 anos*

**Conteúdos.** Bloco E, «A energia»: «Transferências de energia: o trabalho e o calor como formas de transferência de energia entre sistemas relacionados com as forças ou com a diferença de temperatura», «Efeito do calor sobre os corpos». Bloco A: «A medida e seu erro», «Utilização adequada do material de laboratório e dos instrumentos de medida».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: «Se eu colocar um metal a 98 °C em água a 21 °C, a que temperatura a mistura vai ficar?» (muitos dizem a média). Nível guiado com o cilindro A na tela da sala ou em duplas, e depois o nível livre com um cilindro diferente para cada dupla. Discussão coletiva: valores de toda a turma e que metais se distinguem.

### 2ª série do Ensino Médio: balanço de energia e incerteza

*16–17 anos*

**Conteúdos.** Bloco F, «Energia»: «Variáveis termodinâmicas de um sistema em função das condições: determinação das variações de temperatura que ele sofre e das transferências de energia que ocorrem com seu entorno. O calor como mecanismo de transferência de energia entre dois corpos».

Com `curso=bach`, a curva de temperatura é anotada com HOLD a cada 15 s e o trecho de descida é extrapolado até o instante da mistura. Trabalha-se a incerteza do aumento de temperatura (± 0,2 °C, cerca de ± 3 % com 6 ou 7 °C de aumento) e a compatibilidade com os valores da tabela.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Medidas | Massas com um décimo de grama. Temperaturas do digital com um décimo. A do banho, com meio grau no máximo: vale 98,0 °C e não vale 97,9 °C |
| Unidades | Cada valor leva a sua. O calor específico vale em J/(kg · K) ou em J/(g · °C) se o número for coerente |
| Resultado | Com uma técnica limpa e 150 g de água, o aumento de temperatura é de 6 a 8 °C e o resultado fica a menos de 4 % do valor da tabela. Nos testes, o alumínio saiu entre 865 e 880 J/(kg · K) (tabela: 897) |
| Algarismos significativos | O aumento de temperatura da água tem 2 algarismos significativos, por isso o calor específico é dado com 2: por exemplo, 870 J/(kg · K). No calor ganho guarda-se um algarismo a mais porque é um resultado intermediário |

### Respostas às questões do roteiro

1. São compatíveis os metais cujo valor da tabela cai dentro do intervalo do aluno. O alumínio, o aço e o estanho se distinguem sozinhos.
2. O zinco (388), o cobre (385) e o latão (380) não se distinguem com esta medida: diferem menos do que a incerteza. Para decidir, seria preciso outra propriedade, como a densidade: cobre 8,96 g/cm³, latão 8,50 g/cm³ e zinco 7,14 g/cm³.
3. A água precisa de muito mais energia do que o metal para mudar um grau: há mais massa e seu calor específico é de 5 a 18 vezes maior. A média só sairia se os dois tivessem a mesma capacidade térmica.
4. As gotas levam um calor que não é do metal e o resultado sobe. Se demorar, o metal entra mais frio do que o anotado e o resultado desce.
5. Sem agitar, a água morna fica em cima, junto ao metal, e a sonda mede a água fria de baixo: a leitura sai baixa.
6. A extrapolação sobe a temperatura de equilíbrio um ou dois décimos e o calor específico entre 1 e 3 %. Em um teste com o cilindro C, passou de 26,9 para 27,0 °C e de 372 para 378 J/(kg · K).

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “A mistura fica na temperatura média” | Depende da massa e do calor específico de cada um | A água sobe 6 ou 8 °C e o metal desce 70 |
| “A água sempre ferve a 100 °C” | Depende da pressão: aqui, a 94,2 kPa, ferve a 97,9 °C | O termômetro do banho |
| “Calor e temperatura são a mesma coisa” | O calor é energia que passa; a temperatura diz para onde passa | O mesmo ΔT da água com metais diferentes dá calores diferentes |
| “O recipiente não conta” | O recipiente, o agitador e a sonda também esquentam: 12 g de água equivalente | Esquecê-lo baixa o resultado em 7 % |
| “Metais parecidos sempre se distinguem pelo calor específico” | Zinco, cobre e latão diferem menos do que a incerteza | Pergunta final do nível guiado |

## Simplificações que convém conhecer

1. **Calores específicos de tabela.** Cada metal tem exatamente o valor da tabela da parede, sem variar com a temperatura.
2. **Perdas simples.** O metal perde calor no ar enquanto é transferido, e o calorímetro tampado perde muito pouco (constante de tempo de 12 000 s); destampado, mais.
3. **Água estratificada.** A água morna fica em cima até ser agitada: é um modelo de duas camadas, não uma simulação de fluidos.
4. **Tempo acelerado.** Dez vezes mais rápido, exceto durante a transferência do cilindro quente.
