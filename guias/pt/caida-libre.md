# Guia do professor: simulador de queda livre e lançamento oblíquo

## Ficha rápida

O simulador de queda livre e lançamento oblíquo lança um objeto perto do chão, na Terra, na Lua, em Marte ou em Júpiter, e deixa um rastro de pontos a intervalos iguais de tempo. Mostra os vetores velocidade e aceleração, duas fitas métricas com as marcas da altura e da distância e, sempre à vista, os gráficos de posição–tempo e de velocidade–tempo. Ensina que a queda livre, o lançamento vertical, o lançamento horizontal e o lançamento oblíquo são o mesmo movimento, com a aceleração da gravidade sempre para baixo, e que só mudam a altura e a velocidade com que começam. Um interruptor tira ou põe o ar para ver por que uma pena e uma bola de aço caem de modo diferente na sala de aula e juntas na Lua. O uso principal é na 1ª e na 2ª série do Ensino Médio.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/caida-libre](https://simulaciencia.es/pt/simuladores/caida-libre/) |
| Séries | 1ª e 2ª série do Ensino Médio |
| Componente | Física |
| Tempo sugerido | 15–20 minutos de explicação com o simulador projetado; o modo “Calcule e verifique” rende outra aula de problemas |
| Material | Projetor ou lousa digital; funciona no navegador, também em celular e tablet, sem instalar nada. Em telas estreitas tudo se empilha em uma coluna (cena, controles, painel de estado e gráficos); para explicar é melhor uma tela grande |
| Conhecimentos prévios | Para a 1ª série, o movimento retilíneo uniforme e a ideia de aceleração. Para a 2ª série, o MRUV, a decomposição de um vetor em componentes e as razões trigonométricas |
| Acessibilidade | Quatro temas visuais no botão de engrenagem “Configurações” (SimulaCiencia, Escuro, Claro e Alto contraste), tela cheia e “Ritmo” ×1, ×0,5 e ×0,25 para ver em câmera lenta. “Instante” com os botões − e + para avançar passo a passo. Os lançamentos, a chegada ao chão e o ponto mais alto são anunciados pelo leitor de tela. Teclas: espaço para lançar ou pausar e R para reiniciar |

## Como funciona o simulador

A tela é uma cena com três zonas. À esquerda, o mundo desenhado (um edifício, o chão e duas fitas métricas) com os controles do lançamento embaixo. À direita, em cima, o painel de estado, que diz o que está acontecendo e dá os dados do instante; embaixo, os dois gráficos, sempre visíveis. No cabeçalho estão o título, o seletor de modo e os botões “?” (O que eles têm em comum?), “Equações”, “Desafios” e a engrenagem “Configurações”. Abaixo do cabeçalho, uma linha de contexto reúne “Lugar”, “Objeto”, o interruptor “Com ar”, o valor de g e os botões “Lançar” e “Reiniciar”. A escala do desenho se ajusta sozinha para caber toda a trajetória.

O simulador distingue velocidade de rapidez. A velocidade v (e vₓ, vᵧ no modo Oblíquo) tem sinal: para cima é positiva e, ao cair, vᵧ e a saem negativas. A rapidez |v| é o seu valor sem sinal. O controle do modo Vertical chama-se “Velocidade inicial” e o do modo Oblíquo, “Rapidez inicial”, porque ali a direção é dada pelo ângulo.

| Modo | Controles e valores iniciais | O que se vê |
| --- | --- | --- |
| Vertical | “Altura inicial h₀” de 0 a 100 m (inicial 45 m). “Velocidade inicial v₀” de 30 m/s para baixo a 30 m/s para cima, de 0,5 em 0,5 m/s; no centro, 0 m/s (“soltar”; inicial). Exemplos: “Queda livre” (45 m, 0 m/s), “Lançar para cima” (0 m, 20 m/s) e “Lançar para baixo” (30 m, 10 m/s). Interruptor “Comparar com outro objeto”, com o seletor “Segundo objeto” (inicial, a pena) | Queda livre e lançamento vertical. O rastro fica em uma só vertical. O painel dá t, y, v e a. Com “Comparar”, o segundo objeto cai à direita, da mesma altura, e o painel diz quanto tempo cada um leva para chegar |
| Oblíquo | “Altura inicial h₀” de 0 a 50 m (inicial 20 m), “Rapidez inicial v₀” de 0 a 30 m/s (inicial 15 m/s) e “Ângulo α” de −30° (para baixo) a 90° (vertical) (inicial 30°). Exemplos: “Lançamento horizontal” (20 m, 10 m/s, 0°), “Do chão” (0 m, 20 m/s, 45°) e “De um terraço” (20 m, 15 m/s, 30°). Interruptor “Soltar outra bola ao mesmo tempo” | Lançamento horizontal e oblíquo. Além da fita vertical há uma fita horizontal no chão. O painel dá t, x, y, vₓ, vᵧ e a rapidez (módulo de v). Com “Soltar outra bola ao mesmo tempo” (só se a altura for maior que 0), uma bola cai do ponto de lançamento no mesmo instante, e linhas pontilhadas unem as duas à mesma altura |
| Calcule e verifique | Quatro problemas com dados sorteados: “Até a sacada” e “Quanto tempo leva?” (1ª série) e “No alvo” e “Dois ângulos” (2ª série). Sempre na Terra e sem ar. Escreve-se a resposta, clica-se em “Verificar” e o simulador lança com esse valor. “Outro problema” dá dados novos | A cena mostra o enunciado no painel de estado. Até a resposta ser verificada, os gráficos dizem “Vai aparecer quando você verificar sua resposta.” |

Linha de contexto:

- **“Lugar”.** “Terra” (g = 9,8 m/s²), “Lua” (1,6 m/s²), “Marte” (3,7 m/s²) ou “Júpiter” (24,8 m/s²).
- **“Objeto”.** Bola de tênis (inicial, 58 g), bola de aço (1 kg), bola de basquete (620 g), bolinha de pingue-pongue (2,7 g), bola de papel (5 g) ou pena (0,1 g). Sem ar, o objeto não muda nada; com ar, cada um é freado de um jeito.
- **“Com ar”.** Só na Terra; nos outros lugares o interruptor aparece desligado e não pode ser ativado, porque o ar só é levado em conta na Terra. Com o interruptor ativado, o painel avisa que o movimento já não é queda livre ou que a trajetória já não é uma parábola, e no modo Oblíquo desenha-se em cinza tracejado a trajetória do mesmo lançamento sem ar.

Engrenagem “Configurações”:

- **“Ritmo”.** ×1 (inicial), ×0,5 e ×0,25: o mesmo lançamento em câmera lenta.
- **“Rastro: um ponto a cada”.** 0,1 s, 0,2 s (inicial) ou 0,5 s.
- **“Vista”.** “Vetores velocidade e aceleração” (ativado): a velocidade, tangente à trajetória, e a aceleração, sempre para baixo; as duas setas estão em escalas diferentes. “Componentes vₓ e vᵧ” (só no Oblíquo, ativado). “Manter as trajetórias anteriores” (só no Oblíquo): deixa até cinco trajetórias em cinza com seu ângulo e sua rapidez inicial, para comparar alcances. “Pausar no ponto mais alto”: a animação para em cima para comentar os vetores. “Ocultar os resultados (para prever)”: ao chegar ao chão, o cronômetro, as posições, as velocidades e o selo são substituídos por “?” até a marca ser retirada; os gráficos só mostram o que já foi percorrido. “Tela cheia”.
- **“Tema visual”.** SimulaCiencia, Escuro (inicial), Claro e Alto contraste.

Elementos que sustentam a explicação:

- **O mundo desenhado.** Uma fita métrica vertical mede a altura, e no modo Oblíquo outra horizontal mede a distância. Cada ponto do rastro deixa uma marca nelas e vê-se “y = …” e “x = …” do objeto. As marcas da fita horizontal ficam igualmente espaçadas (MRU) e as da vertical, cada vez mais separadas ao cair (MRUV). No ponto mais alto aparece um anel com a altura máxima e “v = 0” (no lançamento oblíquo, “vᵧ = 0”). Um cronômetro conta o tempo. Uma faixa em cima diz o lugar, g, se há ar, o rastro e que os objetos são desenhados maiores que em escala.
- **O painel de estado.** Uma etiqueta diz o que acontece (“PRONTO”, “SOBE”, “CAI”, “DESCE”, “PONTO MAIS ALTO”, “CAEM”, “NO CHÃO!”, “AO MESMO TEMPO!”) ao lado do tipo de movimento (“queda livre”, “lançamento vertical para cima”, “lançamento horizontal”, “lançamento oblíquo”…) e, embaixo, uma explicação de uma ou duas frases. Ao chegar ao chão, um selo em forma de cartaz marca “NO CHÃO!” (com o tempo de voo e, no Oblíquo, o alcance) ou “AO MESMO TEMPO!” quando dois objetos chegam juntos.
- **Os gráficos.** “Altura em função do tempo” e “Velocidade em função do tempo” no modo Vertical; “Posição em função do tempo” (x e y) e “Velocidade em função do tempo” (vₓ e vᵧ) no modo Oblíquo; com “Comparar”, uma curva por objeto. O botão ⤢ de cada gráfico o amplia sobre a cena, com uma grade mais fina e a leitura do valor em cada instante; volta-se com ✕ ou com a tecla Esc. A linha vertical marca o instante atual e pode ser arrastada sobre qualquer gráfico.
- **“Instante”.** Fica sobre os gráficos: o tempo atual com os botões − e +, que voltam ou avançam um ponto do rastro.
- **“Equações”.** Abre um painel com as equações do lançamento e os valores substituídos, por exemplo, em “De um terraço”: x = 12,99·t; y = 20 + 7,5·t − 4,9·t²; vᵧ = 7,5 − 9,8·t, e a equação da trajetória y = 20 + 0,58·x − 0,029·x².
- **“O que eles têm em comum?” (“?”).** Resume o movimento (MRU na horizontal e MRUV na vertical) e cinco ideias: sem ar todos os objetos caem igual, a aceleração é sempre g para baixo, no ponto mais alto só se anula a velocidade vertical, os dois movimentos são independentes e o ar rompe a parábola.
- **“Desafios”.** Um painel com cinco desafios que ficam salvos só nesse navegador: soltar a pena e a bola de aço juntas na Lua como na Apollo 15, encontrar o ângulo de maior alcance, conseguir o mesmo alcance com dois ângulos diferentes, lançar na horizontal e soltar outra bola ao mesmo tempo, e acertar os quatro problemas de “Calcule e verifique”. O botão “↺ Apagar o progresso” os apaga.

Sem ar, o simulador usa as equações exatas, então seus números coincidem com os de um problema resolvido no caderno com g = 9,8 m/s².

## Uso em cada série

Na 1ª série do Ensino Médio o simulador trabalha a queda livre e o lançamento vertical como MRUV, a previsão de movimentos a partir de suas equações e a ideia de que todos os corpos caem igual na ausência de ar. Na 2ª série trabalha a composição de movimentos: o lançamento horizontal e o oblíquo como soma de um MRU e um MRUV independentes. As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; as habilidades citadas são as da BNCC com que ele se relaciona.

### 1ª série do Ensino Médio: queda livre e lançamento vertical

*15–16 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT204 (elaborar explicações, previsões e cálculos sobre os movimentos de objetos na Terra e no Sistema Solar com base nas interações gravitacionais, com ou sem o uso de softwares de simulação) e EM13CNT301 (formular hipóteses, previsões e estimativas, usar instrumentos de medida e interpretar modelos, dados e gráficos).

**Objetivos.** Reconhecer a queda livre e o lançamento vertical como movimentos retilíneos uniformemente variados com a = g para baixo. Explicar que, sem ar, todos os corpos caem com a mesma aceleração, qualquer que seja sua massa. Calcular o tempo de queda, a altura máxima e a rapidez ao chegar ao chão. Interpretar os gráficos posição–tempo e velocidade–tempo de um lançamento vertical.

**Sequência (15–20 min).**

1. Modo “Vertical”, exemplo “Queda livre” (45 m, 0 m/s), rastro a cada 0,2 s. Perguntar antes: ele cai sempre com a mesma rapidez? Clicar em “Lançar”. Os pontos do rastro e as marcas da fita ficam cada vez mais separados: a cada 0,2 s percorre mais distância que no intervalo anterior. O painel diz “CAI” e, ao chegar, “NO CHÃO!”: 3,03 s, com rapidez de 29,7 m/s (v = −29,7 m/s: o sinal de menos indica que desce).
2. Escolher a bola de aço como “Objeto”, marcar “Comparar com outro objeto” (o segundo é a pena) e “Com ar”. A bola chega em 3,05 s; a pena, em 56,31 s. Perguntar: por quê? Tirar o ar: “AO MESMO TEMPO!”, juntas em 3,03 s. O que as separava era o ar, não a massa. Mudar o lugar para “Lua”, que não tem ar: caem juntas em 7,50 s, como a pena e o martelo da Apollo 15. É o primeiro desafio do painel “Desafios”.
3. Voltar à “Terra” sem ar e abrir “Equações”. Conferir no quadro que 45 = 4,9 · t² dá t = 3,03 s e que v = −9,8 · 3,03 = −29,7 m/s.
4. Exemplo “Lançar para cima” (0 m, 20 m/s), com “Pausar no ponto mais alto” na engrenagem “Configurações”. Antes de lançar, perguntar quanto valem a velocidade e a aceleração lá no alto. Na pausa, a etiqueta diz “PONTO MAIS ALTO”, um anel marca a altura máxima de 20,4 m com v = 0, a seta da velocidade desapareceu (v = 0) e a da aceleração continua igual, para baixo. Passaram-se 2,04 s.
5. Clicar em “Continuar”. A descida é simétrica à subida: leva outros 2,04 s e chega ao chão, aos 4,08 s, com rapidez de 20,0 m/s, a mesma com que saiu. Enquanto sobe, a velocidade aponta para cima e a aceleração para baixo: por isso freia.
6. Olhar os gráficos, sempre à vista. “Altura em função do tempo” é uma parábola com o máximo em 2,04 s; “Velocidade em função do tempo” é uma reta de inclinação −9,8 m/s² que passa de +20 a −20 m/s e corta o eixo no mesmo instante. Com ⤢ amplia-se um deles, e arrastando a linha do instante lê-se o valor de v em qualquer momento. A inclinação é a mesma subindo e descendo: a aceleração não muda.
7. Modo “Calcule e verifique”, “Até a sacada” e “Quanto tempo leva?”. Os alunos calculam no caderno, escrevem o resultado e clicam em “Verificar”. Vale a resposta com erro de até 3 % ou arredondada a dois algarismos significativos.

### 2ª série do Ensino Médio: composição de movimentos

*16–17 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT204 (previsões e cálculos sobre movimentos de objetos sob a ação da gravidade, com softwares de simulação), EM13CNT301 (construir e interpretar modelos, dados e resultados experimentais) e EM13CNT302 (comunicar resultados interpretando gráficos, tabelas e equações).

**Objetivos.** Decompor a velocidade inicial em suas componentes. Descrever o lançamento horizontal e o oblíquo como a composição de um MRU na horizontal e um MRUV na vertical, independentes entre si. Escrever as equações x(t) e y(t) e obter delas o tempo de voo, a altura máxima e o alcance. Justificar por que dois ângulos complementares dão o mesmo alcance a partir do chão e por que o ar reduz o alcance e o ângulo ótimo.

**Sequência (15–20 min).**

1. Modo “Oblíquo”, exemplo “Lançamento horizontal” (20 m, 10 m/s, 0°). Olhar as duas fitas métricas: as marcas da fita do chão ficam igualmente espaçadas (MRU, 10 m/s, ou seja, 2 m a cada 0,2 s) e as da fita vertical, cada vez mais separadas (MRUV), igual a uma queda livre.
2. Marcar “Soltar outra bola ao mesmo tempo”. Perguntar antes qual vai chegar primeiro. Chegam juntas, em 2,02 s (“AO MESMO TEMPO!”), porque o tempo de queda só depende da altura; as linhas pontilhadas unem as duas bolas à mesma altura a cada instante. A bola lançada cai a 20,2 m do pé do edifício.
3. Com os vetores e as componentes: vₓ não muda durante todo o voo; vᵧ cresce para baixo 9,8 m/s a cada segundo. Ao chegar, vₓ = 10,0 m/s e vᵧ = −19,8 m/s (para baixo), e a rapidez é |v| = √(10² + 19,8²) = 22,2 m/s.
4. Exemplo “Do chão” (0 m, 20 m/s, 45°), com “Pausar no ponto mais alto”. No topo a velocidade não é zero: resta vₓ = 14,1 m/s, horizontal. Só no lançamento vertical ele para completamente. Altura máxima 10,2 m, alcance 40,8 m, tempo de voo 2,89 s.
5. Marcar “Manter as trajetórias anteriores” e lançar a 30°, 45° e 60° com 20 m/s. 30° e 60° caem no mesmo ponto, 35,3 m: são ângulos complementares e sen(2α) é igual para os dois. 45° chega mais longe. Conferir com x = v₀² · sen(2α) / g. É o desafio “Ângulos gêmeos” do painel “Desafios”.
6. Marcar “Com ar” com a bola de tênis. O alcance a 45° cai de 40,8 m para 25,7 m, a trajetória fica assimétrica (desce mais inclinada do que subiu) e a linha tracejada lembra a parábola sem ar. Com ar, o ângulo que chega mais longe cai para uns 40°.
7. Exemplo “De um terraço” (20 m, 15 m/s, 30°) com “Ocultar os resultados (para prever)”. Propor o problema: tempo de voo, altura máxima e alcance. Resolvê-lo, tirar a marca e conferir: 2,93 s, 22,9 m e 38,0 m. Para terminar, os problemas “No alvo” e “Dois ângulos” de “Calcule e verifique”.

## Concepções alternativas que ajuda a corrigir

O simulador combate sobretudo a ideia de que os corpos pesados caem primeiro e a confusão entre velocidade e aceleração no ponto mais alto. Cada linha traz a ideia prévia frequente e como desmontá-la com o simulador.

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “Os objetos pesados caem mais rápido” | Sem ar, todos caem com a mesma aceleração g; o que os separa é o atrito com o ar | Comparar pena e bola de aço a partir de 45 m: com ar, 56 s contra 3 s; sem ar, juntas em 3,03 s (“AO MESMO TEMPO!”). Na Lua, juntas em 7,50 s |
| “No ponto mais alto a aceleração é zero, porque o objeto está parado” | A aceleração é g para baixo durante todo o voo, também lá em cima; o que se anula é a velocidade vertical | “Pausar no ponto mais alto” com os vetores: a seta da aceleração não muda, e no gráfico “Velocidade em função do tempo” a reta tem a mesma inclinação antes e depois |
| “Enquanto sobe, a força do lançamento o empurra para cima” | Depois de solto, a única força (sem ar) é o peso; sobe porque tem velocidade, e freia porque a aceleração é contrária | Vetores em “Lançar para cima”: velocidade para cima cada vez mais curta e aceleração sempre para baixo |
| “No lançamento oblíquo, no ponto mais alto a velocidade é zero” | Só se anula vᵧ; vₓ continua igual | “Do chão” com pausa no topo: fica a seta horizontal e o painel marca vₓ = 14,1 m/s e que a velocidade não é zero |
| “Uma bala disparada na horizontal leva mais tempo para cair que uma que é solta” | Os dois movimentos são independentes: o tempo de queda só depende da altura | “Soltar outra bola ao mesmo tempo”: as duas chegam juntas, e as linhas pontilhadas as unem à mesma altura a cada instante |
| “O objeto vai reto e depois cai de repente” | A trajetória é uma parábola desde o primeiro instante, porque g atua desde o início | Rastro a cada 0,1 s no lançamento horizontal e marcas das fitas: a fita vertical começa a marcar queda desde o lançamento |
| “A 45° sempre se chega mais longe” | Só a partir do chão e sem ar; com altura inicial ou com ar, o ângulo ótimo é menor | “Manter as trajetórias anteriores”: com ar, 40° chega um pouco mais longe que 45°; do terraço, 30° supera 45° |
| “Velocidade e rapidez são a mesma coisa” | A velocidade tem direção e sinal; a rapidez é o seu valor sem sinal | Em uma queda, v sai negativa (−29,7 m/s) e o painel fala de uma rapidez de 29,7 m/s; no Oblíquo, o painel dá a rapidez como “v” entre barras (módulo da velocidade) |

## Simplificações que convém conhecer

O simulador prioriza que os números coincidam com os de um problema de sala de aula e que se veja com clareza a composição de movimentos. Convém conhecer essas licenças para não reforçar ideias erradas sem querer.

1. **g constante e Terra plana.** Toma-se g = 9,8 m/s² em toda a trajetória e o chão é plano. Para alturas de algumas centenas de metros a diferença com a realidade é imperceptível.
2. **O objeto é um ponto e é desenhado grande.** Não gira nem quica: para ao tocar o chão. Não há efeito Magnus (o que curva uma bola com efeito). Os objetos são desenhados maiores que em escala, como avisa a faixa da cena, para que se vejam.
3. **Um modelo de ar simples.** Com ar, o atrito é proporcional ao quadrado da velocidade e cada objeto é definido pela sua velocidade terminal: aço 105 m/s, basquete 20 m/s, tênis 22 m/s, pingue-pongue 9 m/s, papel 5 m/s e pena 0,8 m/s. São valores aproximados; uma pena real além disso plana e balança, e o painel avisa. Com ar, o simulador calcula o movimento passo a passo e as equações do painel “Equações” são as do mesmo lançamento sem ar.
4. **Só há ar na Terra.** A Lua não tem atmosfera, mas Marte tem uma muito tênue, que o simulador não leva em conta. Júpiter não tem superfície sólida: a cena imagina uma plataforma e tira o ar para comparar só o valor de g.
5. **Setas em escalas diferentes.** A velocidade e a aceleração não se medem nas mesmas unidades, então seu comprimento relativo não significa nada. O importante é a direção e como cada uma muda.
6. **As marcas das fitas são uma construção.** Separam os dois movimentos que formam o lançamento, mas não existem na realidade.
7. **Tolerância em “Calcule e verifique”.** Em “Até a sacada” e “Quanto tempo leva?” aceita-se a resposta com erro de até 3 %. Em “No alvo” e “Dois ângulos”, cair a menos de 0,5 m do centro do alvo (que mede 1 m de diâmetro). Em todos vale também a resposta arredondada a dois algarismos significativos.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/caida-libre/) segue o esquema preveja, observe e explique. Cada atividade leva ao simulador já preparado, de modo que funciona na sala de informática, com tablets ou como tarefa de casa. Pode ser baixada em Word e LibreOffice para ser adaptada.

| Série | Atividades | Tempo sugerido |
| --- | --- | --- |
| 1ª série do Ensino Médio | Atividades 1 a 4, Aplique o que aprendeu (1 a 3) e os desafios “Até a sacada” e “Quanto tempo leva?” | Uma aula de 50–55 minutos, ou duas se os problemas forem feitos em sala |
| 2ª série do Ensino Médio | Atividade 1 como revisão, atividades 5 a 7, Aplique o que aprendeu (4 e 5) e Para ir além | Uma ou duas aulas |

A tabela de “Antes de começar” reúne cinco ideias prévias sobre a queda dos corpos. Convém não corrigi-la no início: os alunos voltam a ela em “Revise suas ideias”. Com ar, a pena leva quase um minuto para cair de 45 m: quando já se viu que a bola chega muito antes, pode-se clicar no gráfico, no fim do eixo do tempo, para saltar para o final, ou clicar em “Reiniciar”.

### Soluções

| Seção | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: sem ar caem juntas (atividade 1). b) Falsa: a aceleração é g para baixo também no ponto mais alto (atividade 3). c) Verdadeira: sobe e desce com a mesma rapidez no mesmo nível (atividade 3). d) Falsa: chegam ao mesmo tempo (atividade 5). e) Falsa: no topo só se anula a velocidade vertical (atividade 6) |
| Atividade 1 | Com ar: a bola de aço leva 3,05 s e a pena 56,31 s (quase um minuto). Sem ar: as duas, 3,03 s. Na Lua: 7,50 s as duas. O que faz a pena cair de modo diferente é o ar, não a sua massa: sem ar, todos os objetos caem com a mesma aceleração |
| Atividade 2 | Os pontos do rastro ficam cada vez mais separados: a cada intervalo percorre mais distância, então a rapidez aumenta. Velocidades: 0, −9,8, −19,6 e −29,4 m/s aos 0, 1, 2 e 3 s (o sinal de menos indica que desce). t = 3,03 s e rapidez 29,7 m/s. 45 = ½ · 9,8 · t², t = √(90 / 9,8) = 3,03 s; rapidez = 9,8 · 3,03 = 29,7 m/s. A rapidez aumenta 9,8 m/s a cada segundo: isso é g |
| Atividade 3 | Altura máxima 20,4 m em 2,04 s; volta ao chão em 4,08 s com rapidez de 20,0 m/s. No ponto mais alto v = 0 e a aceleração continua sendo 9,8 m/s² para baixo. Enquanto sobe, a velocidade é para cima e a aceleração para baixo, por isso freia. h = v₀² / (2g) = 400 / 19,6 = 20,4 m; t = v₀ / g = 2,04 s |
| Atividade 4 | “Altura em função do tempo” é uma parábola (curva) com o máximo em 2,04 s. “Velocidade em função do tempo” é uma reta descendente: passa de +20 a −20 m/s e corta o eixo em 2,04 s. A inclinação é −9,8 m/s², a aceleração, e é a mesma ao subir e ao descer |
| Atividade 5 | Chegam ao mesmo tempo, em 2,02 s. As marcas da fita horizontal ficam igualmente espaçadas (MRU) e as da fita vertical, cada vez mais separadas (MRUV). A bola lançada cai a 20,2 m. O movimento horizontal não afeta o vertical: o tempo de queda só depende da altura |
| Atividade 6 | No topo, vᵧ = 0 e vₓ = 14,1 m/s: a velocidade não é zero, é horizontal. vₓ é igual durante todo o voo. A aceleração continua sendo g para baixo. Altura máxima 10,2 m, tempo de voo 2,89 s e alcance 40,8 m |
| Atividade 7 | Sem ar: 15°, 30° e 45° dão 20,4 m, 35,3 m e 40,8 m; 60° e 75°, 35,3 m e 20,4 m. Os ângulos complementares dão o mesmo alcance porque sen(2α) = sen(180° − 2α). O máximo, a 45°. Com ar e a bola de tênis: 35°, 25,4 m; 40°, 25,9 m; 45°, 25,7 m. Os alcances caem muito e o melhor ângulo é menor, uns 40° |
| Aplique o que aprendeu | 1) t = √(2 · 80 / 9,8) = 4,04 s; rapidez 9,8 · 4,04 = 39,6 m/s (v = −39,6 m/s). 2) h = 15² / 19,6 = 11,5 m; t de subida = 15 / 9,8 = 1,53 s; voo 3,06 s. 3) Na Lua, t = √(2 · 45 / 1,6) = 7,5 s, contra 3,03 s na Terra: g é umas seis vezes menor. 4) t = √(2 · 1,25 / 9,8) = 0,505 s; v₀ = 6 / 0,505 = 11,9 m/s. 5) vₓ = 25 · 0,80 = 20 m/s; vᵧ = 25 · 0,60 = 15 m/s; h = 15² / 19,6 = 11,5 m; t = 2 · 15 / 9,8 = 3,06 s; x = 20 · 3,06 = 61,2 m (o simulador, com o ângulo exato de 37°, dá 61,3 m) |
| Para ir além | 1) x = 15 · cos 30° · t = 13,0 · t; y = 20 + 7,5 · t − 4,9 · t². 2) y = 0 → 4,9 t² − 7,5 t − 20 = 0, t = 2,93 s; x = 38,0 m; altura máxima 20 + 7,5² / 19,6 = 22,9 m. 3) Ao chegar, vₓ = 13,0 m/s e vᵧ = 7,5 − 9,8 · 2,93 = −21,2 m/s; rapidez 24,8 m/s, a mesma que dá a conservação da energia: √(15² + 2 · 9,8 · 20) = 24,8 m/s. 4) De 20 m, a 45° o alcance é 35,8 m, menos que a 30°: com altura inicial o ângulo ótimo é menor que 45° |
