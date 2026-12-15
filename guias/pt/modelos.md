# Guia do professor: simulador de modelos atômicos

## Ficha rápida

O simulador reproduz o experimento de Geiger e Marsden (1909) visto de cima: uma fonte lança partículas α contra uma lâmina de metal e comparam-se as previsões de Thomson e de Rutherford com o que se observa em uma tela que cintila. O uso principal é no 8º ano do Ensino Fundamental, com aplicações no 9º ano, na 1ª série do Ensino Médio e na Física da 3ª série.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/modelos](https://simulaciencia.es/pt/simuladores/modelos/) |
| Séries | 8º ano (uso principal), 9º ano, 1ª série do Ensino Médio, 3ª série (Física); revisão pontual na Química da 3ª série |
| Componente | Ciências (Ensino Fundamental); Física e Química (Ensino Médio) |
| Tempo sugerido | 15–20 minutos de explicação com o simulador projetado |
| Material | Projetor ou lousa digital; funciona no navegador, também em celular e tablet, sem instalar nada |
| Conhecimentos prévios | Átomo formado por prótons, nêutrons e elétrons; cargas de mesmo sinal se repelem; nas séries mais avançadas, lei de Coulomb e energia potencial elétrica |
| Acessibilidade | Quatro temas na engrenagem (“SimulaCiencia”, “Escuro”, “Claro” e “Alto contraste”), tela cheia, teclado (↑ e ↓ movem a mira e Enter lança) e mensagens lidas pelos leitores de tela |

## Como funciona o simulador

A tela é uma cena com três partes: à esquerda, a câmara de vácuo vista de cima, com a fonte de α, a lâmina de metal e a tela verde que cintila cada vez que chega uma α, e embaixo os controles de lançamento; no centro, o círculo do modelo, que é o que imaginamos que acontece dentro da lâmina; à direita, o painel que explica o que acontece. Embaixo há uma tira de papel com o gráfico “Ângulo de desvio · quantas α chegam a cada ângulo”. No cabeçalho, o seletor “Thomson” / “Rutherford” escolhe o modelo; na linha de baixo, “Lâmina de” escolhe o metal. A configuração inicial é Rutherford, “Ouro” (Z = 79), “Ver um átomo”, “Chuva” em andamento, “Rapidez das α” 10,0 e “Ritmo” 20 α/s.

| Controle | O que o professor controla | O que mostra |
| --- | --- | --- |
| Seletor “Thomson” / “Rutherford” (cabeçalho) | O modelo do átomo. Ao mudá-lo, a contagem recomeça | “Thomson”: uma esfera de carga positiva com os elétrons encaixados, em anéis que giram, e o rótulo “CARGA DISTRIBUÍDA”. “Rutherford”: um núcleo minúsculo com os elétrons em camadas ao redor e o rótulo “NÚCLEO MINÚSCULO” |
| “Lâmina de” | “Ouro” (Z = 79), “Prata” (47), “Cobre” (29) e “Alumínio” (13). “Outro elemento” abre o controle deslizante “Número atômico (Z)”, de 1 a 118, que mostra número e nome, por exemplo “79 · Ouro”. Ao mudar de elemento, a contagem recomeça | O núcleo muda de carga. Com Z maior, o átomo isolado é desenhado maior (de 80 a 195 unidades de raio) |
| “Ver a lâmina” / “Ver um átomo” | A ampliação do círculo do modelo | “Ver um átomo”: um só átomo ampliado, com seus elétrons e as trajetórias das α. “Ver a lâmina”: muitos átomos pequenos em 3 colunas, com as α passando entre eles. Mudar de vista recomeça a contagem |
| “Forma de lançar”: “Uma a uma” | “Altura do disparo”, de −1,00 a 1,00 (começa em 0,00, a altura do centro), e o botão “▶ Lançar α”. Também se pode arrastar a mira sobre o círculo do modelo, ou tocar o círculo para levá-la até lá; um toque sobre a mira, sem arrastar, lança. Com a área de desenho selecionada, ↑ e ↓ movem a mira (com Shift, em saltos maiores) e Enter lança | Cada disparo é uma α a essa altura. O painel diz quanto ela se desviou (“Última α”). A altura é a distância ao centro do átomo: −0,30 e 0,30 dão o mesmo resultado, uma por cima e outra por baixo |
| “Forma de lançar”: “Chuva” | O botão “❚❚ Parar” / “▶ Lançar” e o “Ritmo”, de 1 a 60 α/s (começa em 20) | Chuva de α a alturas ao acaso. Em “Ver a lâmina” chegam sobre muitos átomos; em “Ver um átomo”, sobre um só átomo |
| “Rapidez das α” | De 4,0 a 16,0 em passos de 0,5 (começa em 10,0); vale para os dois modos | α mais rápidas, com mais energia cinética (proporcional ao quadrado da rapidez), desviam-se menos |
| “↺ Reiniciar” | Apaga as α, a contagem e o gráfico | O gráfico volta a zero |

Quatro elementos sustentam a explicação:

- **As trajetórias e as cintilações.** As α não se veem no aparelho: só se vê a cintilação que deixam ao chegar à tela verde (até 40 ao mesmo tempo, cada uma dura pouco mais de um segundo e deixa uma marca tênue). No círculo do modelo veem-se as α em voo com seu rastro, e as 8 últimas trajetórias ficam desenhadas uns 9 segundos, cada vez mais fracas. Vê-se que a α se curva antes de chegar ao núcleo, sem tocá-lo.
- **O painel da direita.** Em cima, o rótulo do modelo e uma frase que explica o último acontecimento. Embaixo, “O que as α fazem”, com o total (“n α”) e três linhas com contagem e porcentagem: “Passam quase retas” (menos de 10°), “Desviam-se” (de 10° a 90°) e “Voltam para trás” (mais de 90°). No final, “Última α” dá o ângulo da última partícula (com uma casa decimal se for menor que 10°) e se ela “passa quase reta”, “desvia-se” ou “volta para trás”.
- **O gráfico.** Tem 18 barras de 10° entre 0° e 180°: a primeira é azul-clara, as de até 90° são laranja e as de mais de 90° são vermelhas. A primeira barra é cortada quando sai da escala (“← primeira barra cortada”) e a porcentagem de cima se ajusta sozinha (10, 20, 50 ou 100 %). Ao passar o mouse por uma barra (ou tocá-la) aparece, por exemplo, “0°–10° · 436 α · 87 %”. O botão “⤢” (“Ampliar”) o amplia sobre a cena e escreve a porcentagem sobre cada barra; “✕” ou a tecla Esc o devolvem ao seu lugar. Ao mudar de modelo (com pelo menos 20 α contadas), o resultado do outro modelo fica como um contorno cinza tracejado com a legenda “o que Thomson previa” ou “o que Rutherford previa”, para comparar. Mudar de elemento apaga esse contorno.
- **O momento-chave: “VOLTA!”.** Quando uma α se desvia mais de 90°, aparece um selo vermelho com “VOLTA!” e “desviada 169°, sem tocar o núcleo”, a barra vermelha se ilumina e o painel explica que a repulsão elétrica a freou e a devolveu. Com “Uma a uma” aparece em cada disparo que volta; com “Chuva”, na primeira α que volta e de novo se a energia muda.

O simulador tem ainda um painel de ajuda (“?”, “O que estamos vendo?”) com as ideias-chave e cinco desafios opcionais (“★ Desafios”): “Acerte o núcleo” (com “Uma a uma”, uma α que volte), “Quase de volta” (uma α desviada mais de 170°), “Thomson à prova” (500 α com Thomson sem nenhuma acima de 5°), “Leve e pesado” (o mesmo disparo que volta com ouro não volta com hidrogênio) e “A toda velocidade” (à mesma altura, com mais energia a α se desvia menos). Não há álbum de selos. O progresso fica guardado só naquele navegador, pode ser apagado com “↺ Apagar o progresso”, e os desafios só contam se alguém mexer na cena: um link com parâmetros não os completa. A engrenagem (“Configurações”) oferece “Tela cheia”, “Tema visual” (“SimulaCiencia”, “Escuro”, que é o inicial, “Claro” e “Alto contraste”), as cores de “Trajetória α”, “Prótons”, “Nêutrons” e “Elétrons” e o “Tamanho dos elétrons” (de 1 a 10, inicial 2).

### Valores de referência

Medidos na cena com “Rutherford”, “Ver um átomo” e “Rapidez das α” 10,0, salvo indicação em contrário. Com “Uma a uma” o resultado é sempre o mesmo para a mesma altura. O controle começa em −0,004 (lê-se 0,00): com exatamente 0,00 o ouro devolveria a α a 180°.

| Situação | Desvio |
| --- | --- |
| Ouro, altura 0,00 / 0,05 / 0,10 / 0,20 / 0,30 / 0,50 / 0,80 | 169° / 76° / 41° / 19° / 12° / 5,5° / 2,2° |
| Altura 0,00, Z = 1 / 6 / 13 / 14 / 29 / 47 / 79 / 118 | 6° / 58° / 117° / 122° / 151° / 162° / 169° / 172° |
| Ouro, altura 0,05, “Rapidez das α” 4 / 8 / 10 / 16 | 148° / 98° / 76° / 36° |
| “Thomson”, “Ver um átomo”, qualquer altura | Menos de 2° com ouro a energia 10; no máximo 4,3° (Z = 118, energia 4) |

Com “Chuva” em “Ver a lâmina” e 500 α ou mais (variam alguns pontos de uma vez para outra):

| Modelo e situação | “Passam quase retas” | “Desviam-se” | “Voltam para trás” |
| --- | --- | --- | --- |
| “Thomson”, qualquer metal | 100 % | 0 % | 0 % |
| “Rutherford”, ouro, energia 10 | 88 % | 9 % | 3–4 % |
| “Rutherford”, ouro, energia 4 | 88 % | 0,4 % | 12 % |
| “Rutherford”, ouro, energia 16 | 87 % | 11 % | 1,6 % |
| “Rutherford”, Z = 14, energia 10 | 88 % | 9 % | 3 % |
| “Rutherford”, Z = 1, energia 10 | 100 % | 0 % | 0 % |

Na lâmina de “Rutherford” as α desviadas não se distribuem por todas as barras: com ouro e energia 10 quase todas caem na barra de 70°–80° (8–9 %) e o resto, acima de 150°. Com Z = 14 a barra principal é a de 20°–40°. Com “Ver um átomo” e “Chuva” a maioria também passa reta (80 % com ouro), mas desviam-se mais (16 %).

## Uso em cada série

No 8º ano o simulador serve para apresentar os modelos de Thomson e Rutherford e o experimento que os separa. No 9º ano apoia a estrutura atômica e a força elétrica entre cargas. Na 1ª série do Ensino Médio encaixa-se na evolução histórica dos modelos e na análise de dados. Na Física da 3ª série serve para aplicar Coulomb, Gauss e a conservação da energia. Na 2ª série não há conteúdo em que se encaixe. As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; as habilidades citadas são as da BNCC com que ele se relaciona.

### 8º ano: de Thomson a Rutherford

*13–14 anos · Ensino Fundamental*

**Habilidades da BNCC.** Antecipa EF09CI03 (identificar modelos que descrevem a estrutura da matéria e reconhecer sua evolução histórica). No 8º ano é um aprofundamento centrado em como um experimento pode descartar um modelo, com o laboratório virtual.

**Objetivos.** Descrever os modelos de Thomson e Rutherford. Entender que um experimento pode descartar um modelo. Reconhecer que o átomo é quase vazio e tem um núcleo pequeno com carga positiva.

**Sequência (15–20 min).**

1. Clicar em “Thomson” no cabeçalho e em “Uma a uma”. Ficam “Ouro” (Z = 79) e “Ver um átomo”. Descrever o desenho: uma esfera de carga positiva com elétrons encaixados, o “pudim de passas”. Explicar que a fonte lança partículas α, com carga positiva, e que elas não se veem: só se vê a cintilação quando chegam à tela verde.
2. Perguntar o que vai acontecer com uma α lançada contra este átomo. Mudar a “Altura do disparo” e clicar em “▶ Lançar α” várias vezes: todas atravessam quase retas, com desvios de no máximo 2° (“Última α”). O painel diz “CARGA DISTRIBUÍDA”.
3. Testar com “Prata”, “Cobre” e “Alumínio”, ou com “Outro elemento” e Z = 118: continuam passando quase retas, sempre abaixo de 5°.
4. Clicar em “Ver a lâmina” e em “Chuva”, subir o “Ritmo” para 60 e esperar umas 500 α (n = 500 no gráfico). Com Thomson todas caem na primeira barra (0°–10°) e o painel marca 100 % em “Passam quase retas”.
5. Clicar em “Rutherford” sem mexer em mais nada e esperar outras 500 α. Quase 9 em cada 10 continuam na primeira barra, mas aparecem barras vermelhas e o selo “VOLTA!”: umas poucas α ricocheteiam em direção à fonte. O contorno cinza tracejado lembra o que Thomson previa.
6. Voltar para “Ver um átomo” e “Uma a uma”, com Rutherford e ouro. Lançar com altura 0,00: a α volta para trás. Lançar com altura 0,80: passa quase reta. Concluir que há um núcleo minúsculo e positivo e muito espaço vazio.

### 9º ano: estrutura atômica e força elétrica

*14–15 anos · Ensino Fundamental*

**Habilidades da BNCC.** EF09CI03 (identificar modelos que descrevem a estrutura da matéria, a constituição do átomo, e reconhecer sua evolução histórica). A força elétrica entre cargas e o registro de dados em tabelas e gráficos complementam a habilidade.

**Objetivos.** Situar prótons e nêutrons no núcleo e elétrons na eletrosfera. Explicar o desvio das α como repulsão elétrica a distância. Relacionar a intensidade da repulsão com a carga do núcleo e com a velocidade da partícula.

**Sequência (15–20 min).**

1. “Rutherford”, “Ver um átomo” e “Uma a uma”. Clicar em “Outro elemento” e colocar Z = 14 (“14 · Silício”). Apontar prótons (vermelhos), nêutrons (cinza) e elétrons na legenda embaixo do círculo. Lembrar que a α tem dois prótons e dois nêutrons, como se vê no seu desenho. Avisar que o núcleo está desenhado enorme.
2. Lançar uma α com altura 0,03. Chamar a atenção para a trajetória que se curva antes de chegar ao núcleo: a força elétrica age a distância, sem contato (desvio de uns 28°). Comparar com a gravidade, que só atrai.
3. Baixar Z para 1 (“1 · Hidrogênio”) e lançar com altura 0,00: o desvio não passa de uns 6°. Com Z = 14 desvia-se uns 122°; com “Ouro” (Z = 79), ricocheteia (uns 169°). Mais prótons, mais carga, mais repulsão.
4. Com ouro, lançar com a mesma altura, 0,05, e “Rapidez das α” 4, 10 e 16. O desvio cai de uns 148° para uns 76° e para uns 36°.
5. Passar para “Ver a lâmina” com “Chuva” e comparar Z = 1, Z = 14 e Z = 79 (cada mudança de elemento recomeça a contagem). Com Z = 1 todas caem na primeira barra. Com Z = 14 as desviadas se agrupam perto de 20°–40°; com Z = 79, perto de 70°–80°, e aparecem as vermelhas. Anotar no quadro a porcentagem da primeira barra e a barra principal das desviadas.

### 1ª série do Ensino Médio: evolução dos modelos atômicos

*15–16 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT201 (analisar e discutir modelos e teorias de diferentes épocas e compará-los com as teorias aceitas hoje) e EM13CNT301 (construir hipóteses, interpretar dados e resultados experimentais para justificar conclusões).

**Objetivos.** Explicar o experimento de Geiger e Marsden como teste de uma hipótese. Interpretar uma distribuição de ângulos. Justificar por que o modelo nuclear substitui o de Thomson e que problemas deixa em aberto para Bohr.

**Sequência (15–20 min).**

1. “Thomson”, “Ver a lâmina”, ouro, “Chuva” e “Ritmo” 60. Propor a hipótese: se Thomson tem razão, todas as α vão passar quase retas.
2. Esperar umas 500 α (n = 500, em cima à direita do gráfico). Todas caem na barra de 0°–10° e o painel marca 100 % em “Passam quase retas”. Essa é a previsão do modelo. Com “⤢” amplia-se o gráfico e lê-se a porcentagem de cada barra.
3. Clicar em “Rutherford”. Passar o mouse pelas barras: a primeira tem cerca de 88 % e as vermelhas somam cerca de 4 %. Contar que Geiger e Marsden viram ricochetes que Thomson não podia explicar, embora muito menos: 1 em cada 8000 (o próprio gráfico avisa que aqui voltam mais).
4. Clicar em “Ver um átomo” e em “Uma a uma”. Explicar que o desvio depende de quão perto do núcleo a α passa: com ouro, 169° com altura 0,00, 41° com 0,10 e 2° com 0,80. Foi assim que se deduziu que o núcleo é minúsculo.
5. Com altura 0,05, mover “Rapidez das α” de 4 a 16: o desvio passa de uns 148° a uns 36°. O controle fixa a rapidez; a energia cinética cresce com v², então com 16 ela é 16 vezes maior que com 4 e a α se desvia muito menos.
6. Apontar que o simulador desenha os elétrons em camadas (2, 8, 18, 32, 18 e 1 no ouro). Isso não estava no modelo de Rutherford: é a contribuição posterior de Bohr e Sommerfeld.

### 3ª série do Ensino Médio, Física: campo e potencial elétricos

*17–18 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT301 (interpretar modelos explicativos e resultados experimentais) e EM13CNT103 (usar o conhecimento sobre as radiações e suas origens), pela fonte radioativa de α. O campo elétrico, a lei de Coulomb e a conservação da energia são conteúdos da Física dessa série.

**Objetivos.** Aplicar o teorema de Gauss à esfera de Thomson e a lei de Coulomb ao núcleo. Calcular a distância de máxima aproximação com a conservação da energia. Relacionar ângulo de desvio e parâmetro de impacto.

**Sequência (15–20 min).**

1. “Thomson”, “Ver um átomo”, ouro. Aplicar Gauss à esfera carregada: dentro, o campo cresce com r; fora, cai com 1/r². O campo máximo está na superfície e é fraco. As α quase não se desviam (menos de 2°).
2. Clicar em “Rutherford” com o mesmo Z. Toda a carga está em um raio muito menor, e perto do núcleo o campo é enorme. Lançar com altura 0,00: a α ricocheteia e aparece o selo “VOLTA!”.
3. Colisão frontal: com ½ m v² = k q Q / r_mín, quadruplicar a energia reduz r_mín à quarta parte. Para quadruplicá-la é preciso dobrar a rapidez: “Rapidez das α” 8 e depois 16. Com altura 0,02 o rastro passa a umas 20 unidades do núcleo com 8 e a umas 9 com 16 (a unidade é a do desenho, onde o átomo de ouro mede 177). A redução é um pouco menor que 1/4 porque no simulador a força se anula além de 1,2 raio atômico.
4. Com energia 10, lançar α cada vez mais perto do núcleo, dividindo a altura pela metade a cada vez: 0,20, 0,10 e 0,05. Saem uns 19°, 41° e 76°. A cotangente de θ/2 (5,9, 2,7 e 1,3) cai à metade cada vez que o parâmetro de impacto cai à metade, como prevê Rutherford.
5. Comentar que a fonte α é um emissor radioativo (a ajuda diz “uma fonte de rádio”) e que a α é um núcleo de hélio. Se a α chegasse a tocar o núcleo, agiria a força nuclear, que o simulador não inclui.

### 3ª série do Ensino Médio, Química: revisão pontual

*17–18 anos · Ensino Médio*

Não há conteúdo específico de Thomson e Rutherford. O simulador pode abrir o estudo dos espectros atômicos como motivo para rever o modelo atômico. Basta “Ver a lâmina” e “Rutherford” para lembrar o modelo nuclear. Depois pergunta-se o que ele não explica: a estabilidade do átomo e os espectros.

## Concepções alternativas que ajuda a corrigir

O simulador combate sobretudo a ideia de átomo maciço e a de que as partículas só se desviam ao colidir. Cada linha indica a ideia prévia frequente e como desmontá-la com o simulador.

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “O átomo é uma bolinha maciça, cheia de matéria” | O átomo é quase todo espaço vazio, com um núcleo muito pequeno | “Rutherford”, “Ver a lâmina”, ouro, “Chuva”: quase 9 em cada 10 α atravessam a lâmina sem se desviar mais de 10° (“Passam quase retas”) |
| “A partícula α ricocheteia porque bate no núcleo, como uma bola de bilhar” | A repulsão elétrica age a distância e curva a trajetória antes de chegar | “Rutherford”, “Ver um átomo”, ouro, “Uma a uma”: lançar com altura 0,05 e ver que o rastro se curva longe do núcleo. O painel diz: “Não tocou o núcleo” |
| “As α se desviam ao colidir com os elétrons” | Os elétrons têm muito pouca massa e quase não desviam a α | “Thomson”, “Ver um átomo”, “Outro elemento” com Z = 118: a α atravessa todos os anéis de elétrons e segue quase reta (menos de 5°) |
| “Se o modelo mudou é porque o anterior era uma bobagem” | Um modelo é substituído quando um experimento contradiz sua previsão | “Thomson”, “Ver a lâmina”: tudo na primeira barra. Clicar em “Rutherford”: aparecem barras vermelhas que Thomson não explica, e o contorno tracejado guarda o que Thomson previa |
| “O núcleo ocupa boa parte do átomo” | O núcleo é minúsculo: por isso os ricochetes são raros | “Rutherford”, “Ver um átomo”, ouro: só ricocheteiam as α lançadas quase na altura do núcleo; com altura 0,50 o desvio é de uns 5° e com 0,80, de uns 2° |
| “Todas as partículas α se desviam igual, não importa o átomo ou a velocidade” | O desvio cresce com a carga do núcleo e diminui com a energia da α | “Rutherford”, “Ver um átomo”, altura 0,00: Z = 1 (uns 6°) e ouro (ricocheteia). Depois, com ouro e altura 0,05, “Rapidez das α” 4 e 16 |
| “A partícula α é como um elétron” | A α é um núcleo de hélio, com dois prótons e dois nêutrons e carga positiva | Apontar uma α em voo: é desenhada com dois pontos vermelhos (prótons) e dois cinza (nêutrons). Comparar com os elétrons azuis do átomo |

## Simplificações que convém conhecer

O simulador prioriza o contraste qualitativo entre os dois modelos e, para isso, exagera tamanhos e frequências. Convém conhecer essas licenças para não reforçar ideias incorretas sem querer.

1. **O núcleo está muito aumentado.** No desenho o núcleo é cerca de 15 vezes menor que o átomo de ouro; na realidade, cerca de 100 000 vezes. O próprio círculo do modelo avisa: “Núcleo desenhado enorme: em escala seria invisível”. Convém dizer isso sempre que se falar de tamanhos.
2. **Os ricochetes estão exagerados.** Na lâmina de Rutherford com ouro e energia 10, cerca de 3 ou 4 em cada 100 α se desviam mais de 90°. Geiger e Marsden contaram uma em cada 8000; com essa proporção não se veria nenhum ricochete em aula. O gráfico avisa: “Aqui voltam mais α do que na realidade (lá, 1 em cada 8000) para que se vejam”.
3. **A lâmina tem só 3 átomos de espessura.** O rótulo fala de “mais de mil átomos de espessura”, mas o cálculo usa 3 colunas de átomos, e cada α só sente o átomo mais próximo. Além disso, na lâmina de Rutherford a força só age se a α passa a pouco mais de uma unidade do núcleo, e por isso as desviadas não seguem a curva real de Rutherford (1/sen⁴(θ/2)): amontoam-se em uma barra (70°–80° com ouro) e nas vermelhas.
4. **Cada modelo usa uma constante de força diferente.** Rutherford usa uma constante 5 vezes maior que Thomson (40 000 contra 8000). Thomson tem ainda um teto para a força total, que depende da velocidade da α e garante desvios menores que 5°. Nas séries mais avançadas convém dizer que a comparação é qualitativa.
5. **O teto de Thomson é artificial.** Os desvios são “sempre menores que 5°” com qualquer Z e energia (no máximo 4,3°, com Z = 118 e energia 4) porque a força é limitada de propósito. No modelo de Thomson real os desvios por átomo eram ainda menores, de uma fração de grau.
6. **A tela tem um vão.** Junto à fonte a tela verde fica aberta, cerca de 16° acima e abaixo. Uma α desviada mais de uns 164° não deixa cintilação nem marca, embora seja contada no painel e no gráfico. No experimento real não se media em todas as direções ao mesmo tempo: movia-se o microscópio com que se contavam as cintilações.
7. **O núcleo é “mole” e não há força nuclear.** A força é suavizada perto do centro e se anula além de 1,2 raio atômico, e a energia é medida em unidades do simulador, não em MeV. Uma α lançada exatamente no centro de um átomo com Z baixo e muita energia o atravessa sem se desviar (com Z = 1 e altura exatamente 0,00, 0°).
8. **O núcleo e as camadas não são exatos.** O núcleo é desenhado com no máximo 34 núcleons, misturados ao acaso entre vermelhos e cinza, então não é possível contar Z prótons e Z nêutrons (o ouro real tem 118 nêutrons). Os elétrons se distribuem em camadas segundo a ordem real de preenchimento (2, 8, 18, 32, 18 e 1 no ouro), que é uma ideia de Bohr e da mecânica quântica, não de Rutherford. A partir da 1ª série convém apontar o anacronismo.
9. **Os elétrons quase nunca colidem.** A massa da α é 7350 vezes a do elétron, perto do valor real de cerca de 7300. Mas seu raio de colisão é minúsculo e as colisões praticamente não acontecem. No modelo de Rutherford os elétrons não exercem força sobre a α.
10. **A rapidez das α não tem unidades.** O controle vai de 4 a 16 e fixa a rapidez de lançamento; a energia cinética é proporcional ao seu quadrado. Uma α real de 5 MeV tem cerca de 15 000 km/s, mas isso não é mostrado.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/modelos/) segue o esquema preveja, observe e explique. Cada atividade leva ao simulador já preparado, de modo que funciona na sala de informática, com tablets ou como tarefa de casa. Pode ser baixada em Word e LibreOffice para ser adaptada. Os alunos leem os ângulos em “Última α” e as porcentagens no painel da direita, e fixam a altura do disparo com “Altura do disparo”. Se sobrar tempo, os cinco desafios de “★ Desafios” são um bom fechamento.

| Série | Atividades | Tempo sugerido |
| --- | --- | --- |
| 8º ano | Antes de começar, atividades 1 a 3, perguntas 1 a 3 de Aplique o que aprendeu, Revise suas ideias e Autoavaliação | Uma aula |
| 9º ano | Atividades 3 a 6 e Aplique o que aprendeu | Uma aula |
| 1ª série do Ensino Médio | Antes de começar, atividades 1 a 6, Aplique o que aprendeu, Revise suas ideias e Autoavaliação | Uma aula de 50 minutos |
| 3ª série do Ensino Médio, Física | Atividades 3 e 5 e Para ir além | 30 minutos |

A tabela de “Antes de começar” recolhe cinco das ideias prévias da tabela de concepções alternativas. Convém não corrigi-la no início: os alunos voltam a ela em “Revise suas ideias”.

### Soluções

Os ângulos dependem da altura usada; os de baixo são com 0,00, 0,05 e 0,80 na atividade 3, com 0,00 na 4 e com 0,05 na 5. Se os alunos usarem alturas próximas, os resultados serão parecidos.

| Seção | Resposta |
| --- | --- |
| Antes de começar | Todas falsas. a) O átomo é quase todo vazio (atividades 2 e 3). b) A repulsão elétrica age a distância e curva a trajetória antes de chegar (atividade 3). c) O núcleo é minúsculo (atividade 3). d) Um modelo é trocado quando um experimento contradiz sua previsão (atividade 2). e) O desvio depende da carga do núcleo e da velocidade (atividades 4 e 5) |
| Atividade 1 | Todas atravessam o átomo, com desvios de menos de 2° (no máximo 1,4°); nenhuma volta. A carga positiva está distribuída em uma esfera grande e seu efeito é fraco em toda parte |
| Atividade 2 | Thomson: 100 % em “Passam quase retas” (primeira barra) e 0 % em “Voltam para trás”. Rutherford: cerca de 88 % em “Passam quase retas”, cerca de 9 % em “Desviam-se” e entre 3 % e 4 % em “Voltam para trás” (barras vermelhas). Thomson não pode explicar nenhum ricochete; é preciso uma carga positiva muito concentrada (no experimento real ricocheteava 1 em cada 8000) |
| Atividade 3 | Com altura 0,00 volta para trás (uns 169°); com 0,05 curva-se muito (uns 76°); com 0,80 passa quase reta (uns 2°). Não toca o núcleo: quem a desvia é a repulsão elétrica entre cargas positivas, que age a distância. Quase todas passam retas porque o átomo é quase todo vazio e o núcleo é minúsculo |
| Atividade 4 | Z = 1: desvia-se pouco (uns 6°). Z = 14: desvia-se muito (uns 122°). Z = 79: ricocheteia (uns 169°). Mais prótons, mais carga positiva e mais repulsão |
| Atividade 5 | Energia 4: muito (uns 148°). 10: médio (uns 76°). 16: pouco (uns 36°). Com mais energia cinética, a α passa mais depressa, a repulsão tem menos tempo e menos efeito para curvá-la |
| Atividade 6 | Núcleo: prótons (vermelhos) e nêutrons (cinza), muito juntos; o silício tem 14 prótons e, o mais comum, 14 nêutrons, mas o desenho não permite contá-los. Eletrosfera: 14 elétrons em três camadas de 2, 8 e 4. Bohr (1913): os elétrons só podem estar em certas órbitas ou níveis de energia; assim o átomo é estável e explicam-se os espectros |
| Aplique o que aprendeu | 1) Thomson: esfera positiva com elétrons incrustados. Rutherford: núcleo positivo minúsculo no centro e elétrons ao redor. 2) Cerca de 1000 m (1 km) de raio: como uma bolinha de gude no centro de um círculo de 2 km de largura. 3) O modelo de Thomson explicava o que se sabia então; foi substituído quando um experimento novo o contradisse, que é como a ciência avança. 4) Seriam atraídas pelo núcleo: também se desviariam perto dele, mas curvando-se em sua direção |
| Para ir além | 1) r<sub>mín</sub> cai à quarta parte; para quadruplicar a energia é preciso dobrar a rapidez (de 8 a 16 no controle). No simulador o rastro passa claramente mais perto do núcleo com 16 do que com 8. 2) r<sub>mín</sub> = 9 · 10⁹ · (2 · 1,6 · 10⁻¹⁹) · (79 · 1,6 · 10⁻¹⁹) / (5 · 10⁶ · 1,6 · 10⁻¹⁹ J) ≈ 4,5 · 10⁻¹⁴ m |
