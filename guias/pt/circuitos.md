# Guia do professor: simulador de circuitos elétricos

## Ficha rápida

O simulador de circuitos elétricos é uma cena com uma bancada de madeira: uma fonte de alimentação, lâmpadas (ou resistores), amperímetros, um voltímetro e uma chave-faca, ligados com fios por onde se veem os elétrons se mover. Mostra a tensão, a corrente e a potência de cada receptor e, ao lado, o fio “por dentro”, um gráfico ou uma tabela, selos e desafios. Tem três modos: lei de Ohm com um receptor e aparelhos de medida, receptores em série e receptores em paralelo. O uso principal é no 8º e no 9º ano do Ensino Fundamental, com uso pontual na 1ª série do Ensino Médio.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/circuitos](https://simulaciencia.es/pt/simuladores/circuitos/) |
| Séries | 8º e 9º ano (uso principal); uso pontual na 1ª série do Ensino Médio |
| Componente | Ciências (Ensino Fundamental); Física (Ensino Médio) |
| Tempo sugerido | 15–20 minutos de explicação com o simulador projetado |
| Material | Projetor ou lousa digital; funciona no navegador, também em celular e tablet, sem instalar nada. Em telas estreitas a cena passa para uma só coluna (bancada, controles, painel, fio por dentro e gráfico, de cima para baixo); para explicar é melhor uma tela grande |
| Conhecimentos prévios | A matéria é formada por átomos com elétrons. Para o 9º ano, isolar uma variável em uma fórmula de três grandezas e ler um gráfico |
| Acessibilidade | Quatro temas na engrenagem “Configurações” (SimulaCiencia, Escuro, Claro e Alto contraste), tela cheia, interruptor “Elétrons” para ocultar a animação, teclado (barra de espaço, Enter, 1, 2, 3, R e Esc) e mensagens lidas pelos leitores de tela. As lâmpadas e a chave da bancada também funcionam com o teclado |

## Como funciona o simulador

A tela é uma cena com três zonas. À esquerda está a bancada com os aparelhos e, embaixo, os controles. À direita, de cima para baixo, estão o painel de estado, o modelo do fio por dentro e o gráfico (ou a tabela). No cabeçalho, o seletor de modos “Lei de Ohm”, “Série” e “Paralelo”, e logo abaixo “Receptor” (“Lâmpadas” ou “Resistores”), “Vista” (“Montagem” ou “Esquema”), uma frase que resume a ideia do modo, “Link para a aula” e “Reiniciar”. As mudanças aparecem na hora: não é preciso clicar em nada para o circuito “funcionar”.

| Modo | O que o professor controla | O que mostra |
| --- | --- | --- |
| Lei de Ohm | “Tensão da fonte”, de 0 a 12 V em passos de 0,5 (começa em 6,0 V). “Resistência R”, de 5 a 100 Ω em passos de 5 (começa em 20 Ω). “Anotar medida” e “Apagar medidas” | Fonte de alimentação, amperímetro em série, uma lâmpada (ou um resistor) com o voltímetro ligado aos seus dois lados, e chave. No painel, V, I, R, V / I e P. Embaixo, o gráfico “Corrente I (A)” em função da tensão V ou a tabela “Medidas anotadas” |
| Série | “Tensão” (0–12 V), “R₁”, “R₂” e “R₃” (5–100 Ω; começam em 10, 20 e 30 Ω), “Receptores” (2 ou 3; começa em 3) e os botões R₁, R₂ e R₃ de “Ligados” | Os receptores um depois do outro, com um amperímetro na entrada (“A₁ · entra”) e outro na saída (“A₂ · sai”). Ao lado de cada receptor, seu V, sua I e sua P. Embaixo, as barras “Tensões (V)” e “Correntes (A)” ou a tabela “Receptores” |
| Paralelo | Os mesmos controles que em série | Cada receptor no seu ramo, entre o fio de cima e o de baixo, com seus valores ao lado e um único amperímetro “A · total” na linha principal. As mesmas barras ou a mesma tabela |
| Nos três modos | “Abrir interruptor” e “Fechar interruptor”. Interruptor “Elétrons” (ativado no início). “Receptor”: “Lâmpadas” ou “Resistores”. “Vista”: “Montagem” ou “Esquema” | As lâmpadas brilham mais quanto maior a sua potência; os resistores têm suas faixas de cores e o rótulo “esquenta”, com sua potência. “Esquema” desenha o mesmo circuito com os símbolos do livro |

A chave abre e fecha com seu botão, clicando na faca na bancada ou com a barra de espaço. Em “Série” e “Paralelo”, um receptor é retirado e colocado de novo com os botões R₁, R₂ e R₃ de “Ligados”, clicando nele na bancada ou com as teclas 1, 2 e 3; no seu lugar ficam os dois bornes vazios e o rótulo “R₂ fora · 0 A”. Em “Lei de Ohm”, Enter anota uma medida. A tecla R reinicia. Ao reiniciar conserva-se o modo, mas voltam os valores de partida, e ao mudar de modo a tensão e as resistências se conservam.

### Cinco elementos sustentam a explicação

- **A bancada.** A fonte de alimentação tem um botão de tensão e dois bornes: o vermelho é o polo + e o preto o polo −. Os fios vermelho e preto são só uma convenção para não errar o borne: por dentro são iguais. Os elétrons são pontos azuis muito ampliados que percorrem os fios de − para + (ao abrir a chave ficam parados, não desaparecem). As setas laranja marcam o sentido convencional da corrente, de + para −. Na parte de baixo da bancada há uma legenda com os dois sentidos. Os aparelhos de medida têm tela com sua leitura e seu rótulo (“amperímetro”, “voltímetro”).
- **O painel de estado.** Um rótulo diz o que está acontecendo, uma frase explica e embaixo vêm os dados com seu símbolo. Em “Lei de Ohm”: “CIRCUITO FECHADO” (“a lâmpada brilha” ou “o resistor esquenta”), “ACENDE” por alguns segundos depois de fechar, “CIRCUITO ABERTO”, “SEM TENSÃO” (com 0 V) e “UMA RETA”. Em “Série”: “UM SÓ CAMINHO”, “ACENDEM”, “TODAS SE APAGAM” e “CIRCUITO ABERTO”. Em “Paralelo”: “EM PARALELO”, “ACENDEM”, “OS OUTROS CONTINUAM”, “SEM CAMINHO” (todos retirados) e “CIRCUITO ABERTO”. Os dados são “tensão V”, “corrente I”, “resistência R”, V / I, “potência P” e o número de medidas (Lei de Ohm); em série, “corrente I”, a soma V₁ + V₂ + V₃, “R equivalente”, “entra (A₁)”, “sai (A₂)” e “potência total”; em paralelo, “V em cada uma”, a soma I₁ + I₂ + I₃, “R equivalente”, cada I e a “potência total”.
- **“Modelo: assim imaginamos o fio por dentro”.** Um círculo pontilhado numerado “1” marca na bancada o trecho de fio que é ampliado aqui: íons de cobre que “vibram no lugar” e elétrons livres que avançam muito devagar. Embaixo, a “velocidade real” dos elétrons em um fio de cobre de 1 mm² e quantos passam “a cada segundo”: com 0,300 A são uns 0,02 mm/s e 1,9 · 10¹⁸ elétrons por segundo. Sem corrente diz “parados: não há corrente”.
- **O gráfico e a tabela.** O seletor “Gráfico” · “Tabela” escolhe como ver os dados, e o botão ⤢ amplia cada gráfico sobre a bancada (✕ ou Esc para voltar). Em “Lei de Ohm”, cada medida anotada é um ponto do gráfico e a reta I = V / R de cada resistência usada fica desenhada; um círculo marca o ponto de funcionamento atual. A escala de corrente muda por faixas (até 0,15, 0,3, 0,6, 1,2 ou 2,5 A) e está sempre indicada. A tabela “Medidas anotadas” (N.º, R, V, I e V / I) guarda até 12 linhas e no painel pequeno só cabem as últimas quatro: para ver todas, é preciso ampliar com ⤢. Em “Série” e “Paralelo” as barras “Tensões (V)” e “Correntes (A)” têm uma barra por receptor e mais uma: “fonte” nas tensões e “total” nas correntes. Quando a última é a soma das outras, é desenhada empilhada. Um receptor retirado deixa um espaço pontilhado. A tabela “Receptores” dá R, V, I e P de cada um e, na última linha, “fonte” com os totais.
- **Selos e desafios.** Quatro selos aparecem sobre a bancada por alguns segundos: “UMA RETA!” (em “Lei de Ohm”, ao anotar cinco medidas com a mesma R e cinco tensões diferentes), “TODAS AO MESMO TEMPO!” (em “Série” ou “Paralelo”, ao fechar a chave com duas ou mais lâmpadas), “TODAS SE APAGAM!” (ao retirar um receptor em série) e “OS OUTROS CONTINUAM!” (ao retirar um em paralelo). Além disso, “★ Desafios” abre cinco desafios opcionais, que ficam salvos só nesse navegador: “Exatamente 0,5 A” (em “Lei de Ohm”, de duas maneiras diferentes), “Duas retas” (cinco medidas com uma R e outras cinco com outra), “A de trás brilha mais” (em “Série”, R₃ a que mais brilha), “Ao contrário” (em “Paralelo”, R₃ a que mais brilha) e “R equivalente de 10 Ω” (em “Paralelo”, com dois receptores). Os dois desafios com R₃ obrigam a mudar a ordem das resistências; com 10, 20 e 30 Ω em série R₃ já brilha mais, então é preciso trocá-las e voltar a ordená-las.

Tem ainda um painel de ajuda (“?”, intitulado “O que se vê?”) com a ideia de cada modo, as fórmulas e sete ideias que costumam confundir, e “Link para a aula”: copia um link que abre o simulador tal como está naquele momento (modo, tensão, resistências, receptores retirados, chave e vista), para colá-lo no ambiente virtual ou em uma ficha.

### Valores de referência

Com 6,0 V e receptores “Lâmpadas”. A cena mostra a R equivalente com uma casa decimal e as correntes com três.

| Situação | R equivalente | Corrente total | Potência total |
| --- | --- | --- | --- |
| “Lei de Ohm”, 20 Ω | 20 Ω | 0,300 A | 1,80 W |
| “Série”, 10, 20 e 30 Ω | 60 Ω | 0,100 A | 0,60 W |
| “Série”, 10, 20 e 30 Ω, sem R₂ | ∞ (cortado) | 0,000 A | 0,00 W |
| “Paralelo”, 10, 20 e 30 Ω | 5,5 Ω (5,45 Ω) | 1,100 A | 6,60 W |
| “Paralelo”, 10, 20 e 30 Ω, sem R₂ | 7,5 Ω | 0,800 A | 4,80 W |
| “Paralelo”, 2 receptores de 10 e 20 Ω | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |
| “Série”, 3 lâmpadas de 20 Ω | 60 Ω | 0,100 A | 0,60 W |
| “Paralelo”, 3 lâmpadas de 20 Ω | 6,7 Ω (6,67 Ω) | 0,900 A | 5,40 W |

## Uso em cada série

No 8º ano o simulador serve para apresentar o circuito elétrico, seus elementos e as grandezas elétricas fundamentais com suas unidades e aparelhos de medida. No 9º ano trabalha a lei de Ohm, os circuitos básicos e a associação de resistores em série e em paralelo. Na 1ª série do Ensino Médio o uso é pontual, para a potência e a energia consumida. As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; as habilidades citadas são as da BNCC com que ele se relaciona.

### 8º ano: o circuito e as grandezas elétricas

*13–14 anos · Ensino Fundamental*

**Habilidades da BNCC.** EF08CI02 (construir circuitos elétricos com pilha ou bateria, fios e lâmpada ou outros dispositivos e compará-los a circuitos elétricos residenciais), EF08CI03 (classificar equipamentos elétricos pelo tipo de transformação de energia) e EF08CI04 (calcular o consumo de eletrodomésticos a partir da potência e do tempo de uso).

**Objetivos.** Reconhecer os elementos de um circuito e seus símbolos. Distinguir tensão, corrente e resistência, com suas unidades. Saber como se ligam o amperímetro e o voltímetro. Explicar a corrente contínua como um movimento de elétrons em um só sentido.

**Sequência (15–20 min).**

1. Modo “Lei de Ohm” com os valores iniciais. Apontar a fonte de alimentação (borne vermelho +, borne preto −), a chave-faca, os fios e a lâmpada. Clicar em “Esquema” em “Vista” e desenhar no quadro os símbolos do livro; no da fonte, a placa longa é o polo +. Voltar a “Montagem”.
2. Clicar em “Abrir interruptor”. A lâmpada apaga, o painel diz “CIRCUITO ABERTO” e os elétrons ficam parados, mas continuam nos fios: não saem da fonte, já estavam ali. O amperímetro marca 0,000 A. Clicar em “Fechar interruptor”: aparece “ACENDE” e todos os elétrons partem ao mesmo tempo.
3. Ler os aparelhos. O amperímetro, em série, mede a corrente: 0,300 A. Explicar que a corrente é a carga que passa a cada segundo (I = q / t): 0,3 C a cada segundo, 18 C em um minuto. O voltímetro, ligado aos dois lados da lâmpada, mede a tensão: 6,00 V. Escrever as unidades: volt (V), ampère (A) e ohm (Ω).
4. Subir a “Tensão da fonte” para 12 V. A corrente dobra (0,600 A), os elétrons vão duas vezes mais rápido e a lâmpada brilha mais. Baixá-la para 0 V: aparece “SEM TENSÃO”, a fonte não empurra os elétrons e não há corrente.
5. Explicar a corrente contínua: os elétrons se movem sempre no mesmo sentido, de − para +. Por convenção, o sentido da corrente é o contrário, de + para −, como marcam as setas laranja. Olhar o modelo do fio por dentro: os elétrons livres avançam de verdade a uns 0,02 mm/s, muito devagar, e mesmo assim a lâmpada acende na hora porque todos partem ao mesmo tempo.
6. Passar a “Série” e depois a “Paralelo” e retirar em cada um a lâmpada R₂ (botão R₂ de “Ligados” ou clicando na lâmpada). Em série aparece “TODAS SE APAGAM!” e todas se apagam; em paralelo, “OS OUTROS CONTINUAM!”. Perguntar como estão ligadas as luzes de casa (EF08CI02).

### 9º ano: lei de Ohm e associação de resistores

*14–15 anos · Ensino Fundamental*

**Habilidades da BNCC.** Aprofunda EF08CI02 e EF08CI04 com a lei de Ohm e a associação de resistores, e prepara EM13CNT107 (previsões qualitativas e quantitativas sobre o funcionamento de circuitos, pilhas e dispositivos elétricos). Mobiliza a proporcionalidade e a leitura de gráficos de Matemática.

**Objetivos.** Verificar experimentalmente a lei de Ohm e representá-la em um gráfico. Resolver problemas com V = I · R. Calcular a resistência equivalente de dois ou três resistores em série e em paralelo. Explicar como se distribuem a tensão e a corrente em cada associação.

**Sequência (15–20 min).**

1. Modo “Lei de Ohm” com R = 20 Ω. Formular a pergunta: como muda a corrente ao mudar a tensão? Levar a “Tensão da fonte” a 2, 4, 6, 8, 10 e 12 V e clicar em “Anotar medida” em cada uma. Ao anotar a quinta medida aparece o selo “UMA RETA!”. Clicar em “Tabela” e ampliar com ⤢: dá 0,100, 0,200, 0,300, 0,400, 0,500 e 0,600 A, e a coluna V / I vale sempre 20 Ω.
2. Voltar a “Gráfico”: os pontos formam uma reta que passa pela origem. Tensão e corrente são proporcionais e a constante é a resistência: V = I · R.
3. Mudar “Resistência R” para 40 Ω e anotar 4, 8 e 12 V: 0,100, 0,200 e 0,300 A. A nova reta tem metade da inclinação (0,025 A/V contra 0,050 A/V): com mais resistência passa menos corrente para a mesma tensão. Com cinco medidas diferentes a 40 Ω (por exemplo, além das três, 2 e 6 V) cumpre-se o desafio “Duas retas”.
4. Propor um problema: que resistência faz passar 0,240 A com uma fonte de 12 V? R = 12 / 0,24 = 50 Ω. Conferir com o controle deslizante.
5. Modo “Série” com os valores iniciais (6,0 V; 10, 20 e 30 Ω). A corrente é a mesma nos três, 0,100 A, e as tensões, 1,00, 2,00 e 3,00 V, somam os 6,0 V da fonte: a barra “fonte” está empilhada. R equivalente = 10 + 20 + 30 = 60 Ω e I = 6 / 60 = 0,100 A. Retirar R₂: corta-se o único caminho e não circula corrente por nenhum; o painel diz que entre os extremos do espaço vazio há 6,0 V.
6. Modo “Paralelo” com os mesmos valores. Todos têm 6,0 V e as correntes, 0,600, 0,300 e 0,200 A, somam 1,100 A. 1 / R equivalente = 1/10 + 1/20 + 1/30, logo R equivalente = 5,45 Ω (a cena mostra 5,5 Ω), menor que a menor delas. Retirar R₂: os outros ramos não mudam e a corrente total cai para 0,800 A (R equivalente = 7,5 Ω).
7. Opcional, com “★ Desafios”: “R equivalente de 10 Ω” em “Paralelo” com dois receptores (dois de 20 Ω, ou um de 15 Ω e outro de 30 Ω) e “Exatamente 0,5 A” em “Lei de Ohm”.

### 1ª série do Ensino Médio: uso pontual

*15–16 anos · Ensino Médio*

Ao tratar a potência e a energia consumida no dia a dia (EM13CNT106, EM13CNT107), o simulador dá a potência de cada receptor (P = V · I) e serve para estimar a energia consumida com E = P · t. Por exemplo, a lâmpada do modo “Lei de Ohm” com 6 V e 20 Ω consome 1,80 W; em uma hora são 1,80 W · 3600 s = 6480 J. Com três lâmpadas iguais de 20 Ω a 6 V, em paralelo cada uma consome 1,80 W e em série só 0,20 W: nove vezes menos, por isso em série brilham muito menos. Não trata a energia em kWh nem o valor da conta de luz.

## Concepções alternativas que ajuda a corrigir

O simulador combate sobretudo a ideia de que a corrente “se gasta” ao passar pelos receptores e a de que a fonte dá sempre a mesma corrente. Cada linha traz a ideia prévia frequente e como desmontá-la com o simulador.

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “A corrente se gasta nas lâmpadas: chega menos à última” | Em série a corrente é a mesma em todos os pontos do circuito; o que se transforma é a energia | Modo “Série”: A₁ e A₂ marcam o mesmo, 0,100 A, e a corrente é 0,100 A nas três lâmpadas |
| “Os elétrons saem da fonte e demoram a chegar à lâmpada” | Os elétrons já estão em todos os fios; ao fechar a chave todos se põem em movimento ao mesmo tempo | “Abrir interruptor” e “Fechar interruptor”: os elétrons param e partem ao mesmo tempo em todo o circuito; o selo “TODAS AO MESMO TEMPO!” lembra isso em série e em paralelo |
| “Os elétrons correm pelo fio” | Avançam muito devagar, alguns centésimos de milímetro por segundo; o sinal não é um elétron que viaja | No modelo do fio por dentro, “velocidade real”: 0,02 mm/s com 0,300 A |
| “O fio está carregado” | O cobre tem tantas cargas positivas (os íons) quanto negativas (os elétrons livres): é neutro | No modelo do fio veem-se íons e elétrons; os elétrons só se põem em movimento |
| “A fonte dá sempre a mesma corrente” | A fonte mantém a tensão; a corrente depende da resistência do circuito | Com 6 V: 0,300 A com um receptor de 20 Ω, 0,100 A com três em série e 1,100 A com três em paralelo |
| “Com mais lâmpadas, mais resistência” | Em série a resistência equivalente aumenta; em paralelo diminui | “Paralelo” com 2 receptores: 6,7 Ω e 0,900 A; com 3: 5,5 Ω e 1,100 A |
| “Se uma lâmpada queima, todas se apagam” | Só em série; em paralelo cada ramo é independente | Retirar R₂ em “Série” (“TODAS SE APAGAM!”) e em “Paralelo” (“OS OUTROS CONTINUAM!”) |
| “Tensão e corrente são a mesma coisa” | Pode haver tensão sem corrente | “Lei de Ohm” com a chave aberta: o amperímetro marca 0,000 A e o painel diz que a fonte continua marcando 6,0 V |
| “A lâmpada com mais resistência brilha sempre menos” | Em série brilha mais a de maior resistência (P = I² · R); em paralelo, a de menor | Valores iniciais: em série brilha mais R₃ (0,30 W); em paralelo, R₁ (3,60 W). São os desafios “A de trás brilha mais” e “Ao contrário” |
| “Os elétrons vão de + para −, como a corrente” | O sentido convencional é de + para −; os elétrons vão de − para + | As setas laranja e os elétrons azuis vão em sentidos opostos; a legenda da bancada diz isso |

## Simplificações que convém conhecer

O simulador prioriza que se vejam as regras da série e do paralelo e, para isso, trata todos os elementos como ideais. Convém conhecer essas licenças para não reforçar ideias erradas sem querer.

1. **Fonte ideal.** Funciona como pilha e não tem resistência interna: dá sempre sua tensão, passe a corrente que passar. Com três receptores de 5 Ω em paralelo a 12 V circulam 7,2 A, algo que uma fonte real não conseguiria manter. Não se simulam curtos-circuitos nem fusíveis.
2. **Receptores ôhmicos.** As lâmpadas têm uma resistência constante (“lâmpada ideal”). Em uma lâmpada real de filamento a resistência cresce muito ao esquentar, então seu gráfico I–V não é uma reta. A lei de Ohm se cumpre bem em resistores a temperatura constante.
3. **Fios, chave e aparelhos ideais.** Os fios e a chave não têm resistência; o amperímetro também não e o voltímetro não deixa passar corrente. As cores vermelha e preta dos fios não mudam nada.
4. **Elétrons desenhados.** São pontos muito ampliados. Sua velocidade na bancada é proporcional à corrente (100 px/s por ampère) com um limite: se a maior corrente do circuito o ultrapassar, todas se reduzem igualmente, de modo que a corrente se conserva também nos nós. A velocidade real aparece à parte, no modelo do fio, calculada para um fio de cobre de 1 mm². No modelo do fio os elétrons avançam sempre devagar, sem escala.
5. **Brilho aproximado.** O brilho cresce com a potência, mas satura (P / (P + 0,5 W)), para que se distingam tanto 0,1 W como 3 W. Não é uma medida da luz emitida. O resistor só fica “em brasa” de forma aproximada.
6. **Tensão nos espaços vazios.** Com um único espaço vazio em série (um receptor retirado ou a chave aberta), entre seus extremos está toda a tensão da fonte; o painel diz isso com palavras. Com dois espaços vazios ao mesmo tempo essa tensão não está definida em um circuito ideal e a cena não a dá.
7. **Só corrente contínua e valores em degraus.** Não há corrente alternada, nem rede doméstica de 127 ou 220 V, nem consumo em kWh. As resistências vão de 5 em 5 Ω, a tensão de 0,5 em 0,5 V e há dois ou três receptores no máximo. Em “Lei de Ohm” há um só receptor.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/circuitos/) segue o esquema preveja, observe e explique. Cada atividade leva ao simulador já preparado, de modo que funciona na sala de informática, com tablets ou como tarefa de casa. Pode ser baixada em Word e LibreOffice para ser adaptada.

| Série | Atividades | Tempo sugerido |
| --- | --- | --- |
| 8º ano | Antes de começar, atividades 1, 2 (sem a última coluna) e 6, Revise suas ideias e Autoavaliação | Uma aula de 50–55 minutos |
| 9º ano | Ficha completa, exceto Para ir além | Duas aulas, ou uma se os problemas forem feitos como tarefa |
| 1ª série do Ensino Médio | Atividades 4 a 6 e Para ir além, como revisão com potência e energia | Uma aula |

A tabela de “Antes de começar” reúne seis ideias prévias sobre a corrente elétrica. Convém não corrigi-la no início: os alunos voltam a ela em “Revise suas ideias”. Os valores do simulador são exatos, então as soluções também; a cena arredonda a R equivalente a uma casa decimal.

### Soluções

| Seção | Resposta |
| --- | --- |
| Antes de começar | Todas falsas. a) Em série a corrente é a mesma em todas as lâmpadas (atividade 4). b) Os elétrons já estão em todos os fios e se põem em movimento ao mesmo tempo (atividade 1). c) A corrente depende da resistência (atividade 3). d) Em paralelo a resistência equivalente diminui (atividade 5). e) Só em série; em paralelo as outras continuam acesas (atividades 4 e 5). f) Com a chave aberta há tensão, mas não corrente (atividade 1) |
| Atividade 1 | Fonte de alimentação: dá a energia que move os elétrons; marca 6,0 V com a chave fechada e aberta. Amperímetro: mede a corrente, em série; 0,300 A fechada e 0,000 A aberta. Voltímetro: mede a tensão da lâmpada, ligado aos seus dois lados, em paralelo; 6,00 V fechada e 0,00 V aberta. Os elétrons param, mas continuam nos fios. O amperímetro tem de deixar passar por ele toda a corrente; o voltímetro compara dois pontos do circuito. Os elétrons vão de − para +; por convenção, a corrente vai de + para −. Os íons de cobre vibram no lugar e os elétrons livres avançam muito devagar: uns 0,02 mm/s, e apesar disso a lâmpada acende na hora porque todos partem ao mesmo tempo |
| Atividade 2 | 0,100, 0,200, 0,300, 0,400, 0,500 e 0,600 A; V / I = 20 Ω sempre. O gráfico é uma reta que passa pela origem: V e I são diretamente proporcionais. A constante é a resistência: V = I · R. Ao anotar a quinta medida aparece o selo “UMA RETA!” |
| Atividade 3 | 10 Ω: 0,600 A e 3,60 W. 20 Ω: 0,300 A e 1,80 W. 30 Ω: 0,200 A e 1,20 W. 60 Ω: 0,100 A e 0,60 W. Ao aumentar R, a corrente e o brilho diminuem. A fonte mantém a tensão; a corrente depende da resistência: I = V / R. Desafio “Exatamente 0,5 A”: por exemplo 20 Ω com 10 V e 10 Ω com 5 V (também valem 5 Ω com 2,5 V e 15 Ω com 7,5 V) |
| Atividade 4 | R₁: 10 Ω, 1,00 V, 0,100 A, 0,10 W. R₂: 20 Ω, 2,00 V, 0,100 A, 0,20 W. R₃: 30 Ω, 3,00 V, 0,100 A, 0,30 W. Total (“fonte”): 60 Ω, 6,00 V, 0,100 A, 0,60 W. Ao retirar R₂ todas se apagam (“TODAS SE APAGAM!”): corta-se o único caminho e o painel diz que entre os extremos do espaço vazio há 6,0 V. A corrente é a mesma em todas: a corrente não se gasta, o que se transforma é a energia. V = V₁ + V₂ + V₃ e R equivalente = R₁ + R₂ + R₃ |
| Atividade 5 | R₁: 10 Ω, 6,00 V, 0,600 A, 3,60 W. R₂: 20 Ω, 6,00 V, 0,300 A, 1,80 W. R₃: 30 Ω, 6,00 V, 0,200 A, 1,20 W. Total (“fonte”): 5,5 Ω (5,45 Ω), 6,00 V, 1,100 A, 6,60 W. Ao retirar R₂ (“OS OUTROS CONTINUAM!”) os outros continuam iguais e a corrente total cai para 0,800 A (7,5 Ω). Todos têm a tensão da fonte; I = I₁ + I₂ + I₃. A R equivalente é menor que a menor delas: cada ramo novo é mais um caminho para a corrente |
| Atividade 6 | Série: 2,00 V, 0,100 A e 0,20 W cada uma; total 0,100 A; ao retirar uma, todas se apagam. Paralelo: 6,00 V, 0,300 A e 1,80 W cada uma; total 0,900 A; as outras continuam acesas. Nas casas os aparelhos são ligados em paralelo: cada um recebe toda a tensão da rede e funciona mesmo que outro se desligue ou quebre |
| Aplique o que aprendeu | 1) I = 9 V / 30 Ω = 0,300 A. 2) R = 12 V / 0,240 A = 50 Ω. 3) R = 15 + 45 = 60 Ω; I = 12 / 60 = 0,200 A; V₁ = 0,2 · 15 = 3 V e V₂ = 0,2 · 45 = 9 V (somam 12 V). 4) I₁ = 12 / 15 = 0,800 A; I₂ = 12 / 45 ≈ 0,267 A; I = 1,067 A; R = 12 / 1,067 ≈ 11,25 Ω (ou 1/R = 1/15 + 1/45); a cena arredonda para 11,3 Ω |
| Para ir além | 1) E = 1,80 W · 3600 s = 6480 J. 2) Nove vezes: em paralelo cada uma tem o triplo de tensão e o triplo de corrente que em série (1,80 W contra 0,20 W). 3) Em série brilha mais R₃ (0,30 W), a de maior resistência, porque P = I² · R com a mesma I; em paralelo brilha mais R₁ (3,60 W), a de menor resistência, porque P = V² / R com a mesma V. Não é verdade em série. 4) Desafio “R equivalente de 10 Ω”: dois de 20 Ω, ou um de 15 Ω e outro de 30 Ω (1 / R = 1/15 + 1/30 = 1/10) |
