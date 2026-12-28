# Guia do professor: prática de laboratório “MRUV com fotossensores”

## Ficha rápida

Prática de laboratório simulada em que um carrinho desce por um trilho inclinado: um eletroímã o solta e um **fotossensor** com contador digital mede quanto tempo ele leva para chegar (t) e quanto tempo sua bandeira de 10,0 mm leva para cruzar o feixe (Δt). Os alunos colocam o fotossensor em várias posições, constroem os gráficos x–t, x–t² e v–t, calculam a aceleração e verificam que o movimento é uniformemente variado. No final, põem seu resultado à prova colocando o fotossensor onde o carrinho leve exatamente 1,500 s. Não é uma explicação projetada, mas uma prática que cada aluno ou cada dupla realiza: o simulador não dá a posição nem a aceleração, e o único ruído é o do eletroímã, como no laboratório. Seu uso principal é na 1ª e na 2ª série do Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-mrua](https://simulaciencia.es/pt/simuladores/practica-mrua/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-mrua](https://simulaciencia.es/pt/roteiros/practica-mrua/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 1ª e 2ª séries do Ensino Médio |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos com o nível guiado; outra com o nível livre e o roteiro |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital, calculadora e papel milimetrado para o nível livre |
| Conhecimentos prévios | Velocidade média, equações do MRUV, isolar uma variável em uma fórmula e gráficos de proporcionalidade direta |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada objeto); SOLTAR também com a barra de espaço |

## Como a prática funciona

Na bancada há um perfil de alumínio de 1 m com escala impressa, apoiado sobre um bloco de madeira que lhe dá a inclinação, um carrinho de dinâmica com uma bandeira de 10,0 mm e um índice vermelho, um eletroímã no alto com o botão **SOLTAR**, um fotossensor em forma de forquilha que desliza pelo trilho com um contador digital (t e Δt), duas massas de 100 g e uma lupa que amplia 6 vezes a escala. No móvel, um botão liga as **fotos a cada 0,1 s** da última descida, como uma foto estroboscópica.

- O fotossensor é arrastado pelo trilho; sua posição é lida com a lupa sobre o seu índice.
- SOLTAR libera o carrinho; ao tocá-lo, ele volta a subir até o eletroímã.
- A luz do fotossensor acende enquanto a bandeira bloqueia o feixe.
- **As distâncias são contadas a partir da saída** (o índice do carrinho preso, em 10,0 cm da escala), não a partir do zero da escala.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem nove passos com um caderno na tela. Rampas A, B e C (blocos de 5,0, 7,0 e 4,0 cm) | Um técnico revisa cada valor (unidades, algarismos, x medido a partir da saída, t repetido) e mostra a fita do contador |
| Livre (com roteiro) | Seguem o roteiro dos alunos com sua rampa numerada (de 1 a 30), fazem os gráficos no papel e calculam a | Nada. O professor corrige com a chave deste guia |

Os nove passos do nível guiado são:

1. Ver de onde o carrinho sai.
2. Fotossensor a uns 20 cm: soltar três vezes.
3. Velocidade ao passar pelo fotossensor: v = 0,0100 m / Δt.
4. Mais quatro posições, até 90 cm da saída.
5. Desce mais rápido com mais massa? As duas massas de 100 g.
6. Representar x em função de t e depois em função de t², e traçar a reta.
7. Calcular a aceleração: a inclinação de x–t² é a / 2.
8. A velocidade em função do tempo, com as fotos a cada 0,1 s.
9. Desafio: fazer com que leve 1,500 s (“Em cheio!”).

Com `curso=eso` a reta é traçada a olho pela origem. Com `curso=bach`, por mínimos quadrados com sua incerteza, v é representada em t + Δt/2 e a é comparada com g · h / L.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Anotar como x a leitura da escala | x sai 10,0 cm maior: a reta x–t² não passa pela origem e a inclinação muda |
| Tomar x / t como a velocidade | Sai a metade da velocidade ao passar pelo fotossensor; no gráfico v–t esses pontos seguem uma reta com metade da inclinação |
| Confundir t e Δt | O técnico detecta; no papel, a velocidade sai absurda |
| Usar Δt em ms sem passá-lo para segundos | v sai mil vezes menor |
| Ler o fotossensor sem a lupa | Erro de alguns milímetros em x |
| Medir uma única vez | O eletroímã solta com 0,6–2,4 ms de atraso: os tempos oscilam nos milésimos e convém repetir |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-mrua/?nivel=libre |
| `rampa=N` | Rampa: de 1 a 30 no nível livre, A, B ou C no guiado | …/practica-mrua/?nivel=libre&rampa=7 |
| `fijo=1` | Não deixa trocar de rampa | …/practica-mrua/?nivel=libre&rampa=7&fijo=1 |
| `curso=eso` ou `bach` | Com `bach`, mínimos quadrados, v em t + Δt/2 e comparação com g · h / L | …/practica-mrua/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-mrua/?tema=claro |

## Chave das rampas

Para corrigir o nível livre. A aceleração é a = g · (h / L − μ) · m / (m + m<sub>rot</sub>), com L = 1,000 m entre apoios, g = 9,80 m/s², m = 250 g e m<sub>rot</sub> = 1,5 g (as rodas); o atrito μ muda um pouco de um trilho para outro (de 0,0020 a 0,0032). Os alunos devem chegar a ± 1 % com uma reta bem traçada. A tabela dá também o tempo até x = 50,0 cm (sem o atraso do eletroímã, que soma de 0,6 a 2,4 ms) e a posição do fotossensor, a partir da saída, para o desafio de 1,500 s.

| Rampa | h (cm) | a (m/s²) | t para x = 50,0 cm (s) | x para t = 1,500 s (cm) |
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

As rampas do nível guiado são A (h = 5,0 cm, a = 0,463 m/s², desafio em x = 52,1 cm), B (7,0 cm, 0,658 m/s², 74,0 cm) e C (4,0 cm, 0,365 m/s², 41,1 cm).

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: o movimento uniformemente variado

*15–16 anos*

**Conteúdos.** Bloco D, «A interação»: «Previsão e verificação, utilizando a experimentação e o raciocínio matemático, das principais grandezas, equações e gráficos que descrevem o movimento de um corpo […]. Movimento retilíneo uniformemente acelerado». Bloco A: «A medida e seu erro. Análise de dados experimentais».

**Proposta de aula (50 min), com `curso=eso`.**

1. **Pergunta inicial (5 min).** “Se o carrinho leva 1 s para percorrer 20 cm, quanto tempo levará para percorrer 40 cm?”. Muitos dizem 2 s.
2. **Nível guiado em duplas (35 min).** Passos 1 a 8, com o gráfico x–t (curva) e o de x–t² (reta).
3. **Desafio e discussão coletiva (10 min).** Quem acertou em cheio o 1,500 s? Por que x / t não é a velocidade ao passar pelo fotossensor?

### 2ª série do Ensino Médio: cinemática com incerteza

*16–17 anos*

**Conteúdos.** Bloco D, «Cinemática»: «Variáveis cinemáticas: posição, deslocamento, velocidade média e instantânea, aceleração», «Estudo e elaboração de gráficos de movimentos a partir de observações experimentais e/ou simulações interativas», «Estudo dos movimentos retilíneo e uniforme, retilíneo uniformemente acelerado […]». Bloco E, «Estática e dinâmica», se a for comparada com g · sen θ.

Com `curso=bach` o ajuste é por mínimos quadrados com a ± u(a), a velocidade instantânea é situada em t + Δt/2 (o instante médio da passagem da bandeira) e a é comparada com g · h / L: a diferença, de 4 a 8 % conforme a rampa, é explicada pelo atrito e pela inércia das rodas. Na segunda aula, o nível livre com o roteiro.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Procedimento | x medido a partir da saída com a lupa, três medidas na primeira posição e posições bem distribuídas |
| Dados | Tempos com milésimos, velocidades com v = 0,0100 m / Δt e unidades em cada coluna |
| Gráficos | x–t curva, x–t² reta pela origem, v–t reta; eixos identificados e escala bem escolhida |
| Resultado | a dentro de 1–2 % da chave e fotossensor do desafio a menos de 1 cm do seu lugar |
| Conclusão | Explica por que é um MRUV e por que a massa não muda a aceleração |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “x / t é a velocidade” | É a velocidade média; ao passar pelo fotossensor vai quase ao dobro | Comparar x / t com 0,0100 m / Δt; em v–t, reta com metade da inclinação |
| “Dobro do tempo, dobro do caminho” | No MRUV, dobro do tempo, quádruplo do caminho | O gráfico x–t se curva; o de x–t² é uma reta |
| “O gráfico é um desenho do caminho” | O trilho é reto e o gráfico x–t é curvo | Os dois ao mesmo tempo na tela |
| “Com mais massa desce mais rápido” | A aceleração quase não muda: com 200 g a mais, o tempo muda em milésimos | Passo 5, com as duas massas |
| “Se v = 0, a = 0” | Na saída v = 0, mas já está acelerando | A reta v–t tem a mesma inclinação desde o início |
| “Em cada décimo de segundo percorre o mesmo” | Em cada décimo percorre mais que no anterior, e sempre a mesma quantidade a mais | Fotos a cada 0,1 s |

## Simplificações que convém conhecer

1. **Atrito de rolamento constante** (μ ≈ 0,0025) e sem resistência do ar.
2. **Inércia das rodas** como uma massa equivalente de 1,5 g.
3. **Eletroímã** com um atraso aleatório de 0,6 a 2,4 ms: é a única coisa que faz os tempos oscilarem. Não há outro ruído oculto.
4. **Fotossensor ideal.** O feixe é uma linha e o contador mede em décimos de milissegundo.
