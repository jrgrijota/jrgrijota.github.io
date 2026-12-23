# Guia do professor: simulador do plano inclinado

## Ficha rápida

O simulador do plano inclinado coloca a trigonometria no centro: uma rampa de laboratório de 1 m com um bloco, e o peso dividido em suas duas componentes, Px = P · sen α ao longo da rampa e Py = P · cos α contra ela. Ao arrastar a ponta alta da rampa, as forças (em escala) e o gráfico das componentes em função do ângulo mudam ao vivo, e dois triângulos semelhantes, o da rampa e o do peso, explicam por que entra um seno e não um cosseno. Tem três modos: **Decompor o peso**, **Quando desliza?** (o ângulo-limite, tg α = μe, também com uma superfície misteriosa) e **Subir e descer** (lançar o bloco ou puxá-lo com um dinamômetro, com o gráfico velocidade-tempo). Seu uso principal é a 2ª série do Ensino Médio, com aplicação na 1ª série.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/plano-inclinado](https://simulaciencia.es/pt/simuladores/plano-inclinado/) |
| Séries | 2ª série do Ensino Médio (uso principal) e 1ª série |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | 15–20 minutos por modo com o simulador projetado; a ficha de atividades dá para uma aula |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada |
| Conhecimentos prévios | Peso, normal e atrito; seno, cosseno e tangente; segunda lei de Newton |
| Acessibilidade | Quatro temas visuais na engrenagem (SimulaCiencia, Escuro, Claro e Alto contraste) e tela cheia. Pausa, avanço passo a passo e ritmo para ver em câmera lenta. Teclas: ← → o ângulo e ↑ ↓ a massa |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

Uma rampa de 1 m com um bloco. A **ponta alta** (círculo ciano) é arrastada para incliná-la; ela trava em 30°, 45° e 60°, e o ângulo também pode ser digitado. As forças são desenhadas em escala (a escala fica ao lado do título): peso P (salmão), normal N (lilás) e atrito Fat (laranja). As **componentes do peso** são tracejadas: não são forças novas, e sim o mesmo peso dividido em dois. P, N e as componentes saem do centro do bloco, para que se veja que N e Py são iguais e opostas; o atrito, na face de contato.

- **Superfície**: sem atrito (lisa), madeira (μe = 0,40, μd = 0,30), borracha (μe = 0,80, μd = 0,60) ou misteriosa (muda cada vez que a página é aberta).
- **Massa do bloco** de 0,5 a 10 kg.
- **Eixos**: nenhum, inclinados ou horizontais.
- **Dois triângulos semelhantes**: o da rampa (altura h, base b, comprimento L) e o do peso (Px, Py, P), com os lados correspondentes da mesma cor. **«Ver por que é α»** gira o ângulo da rampa em 90° para mostrar que o ângulo entre P e Py também é α.

### Os três modos

| Modo | O que se faz |
| --- | --- |
| Decompor o peso | Inclinar e ver Px, Py, N e o atrito, com o gráfico das componentes em função do ângulo. Casos-limite: a 0°, Px = 0 e N = P; a 90°, Px = P, N = 0 e o bloco cai livre |
| Quando desliza? | Inclinar devagar. Enquanto o bloco está parado, o atrito estático vale o que for preciso, até μe · N (o painel dá o valor real e o máximo entre parênteses). Ao passar do ângulo-limite, tg α = μe, o bloco treme e desce ao tocar em «▶ Soltar o bloco»; o atrito cai para μd · N e ele sai «de repente». A massa não conta |
| Subir e descer | Lançar o bloco rampa acima com uma velocidade inicial (0 a 6 m/s) ou puxá-lo com um dinamômetro paralelo à rampa (0 a 60 N). Gráfico v-t com a aceleração de subida e a de descida; o eixo x é positivo rampa acima |

### Desafios

1. Confira os dois casos-limite: em que ângulo Px vale 0 e em qual vale o peso todo.
2. Encontre o ângulo em que a normal vale metade do peso.
3. Veja por que o ângulo do triângulo do peso também é α.
4. Meça o ângulo-limite da madeira inclinando a rampa devagar.
5. Meça o μe da superfície misteriosa.
6. Lance o bloco de borracha rampa acima a 30°: ele volta a descer?
7. Suba o bloco de madeira com velocidade constante usando o dinamômetro.
8. Lance o bloco para que ele pare bem no fim da rampa, a menos de 3 cm.

### Compartilhar o simulador já preparado

| Parâmetro | Efeito |
| --- | --- |
| `modo=` | `descomponer`, `desliza` ou `subir` |
| `a=` | Ângulo em graus |
| `sup=` | `lisa`, `madera`, `goma` ou `misteriosa` |
| `m=` | Massa em kg (0,5 a 10) |
| `v=`, `f=` | Velocidade inicial em m/s e força do dinamômetro em N |
| `ejes=` | `ninguno`, `inclinados` ou `horizontales` |
| `descomponer=1` | Desenha as componentes do peso |
| `ritmo=0.5`, `pausa=1`, `retos=1` | Câmera lenta, começar pausado, abrir os desafios |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: forças e sua decomposição

*15–16 anos*

**Conteúdos.** Bloco D: «Caráter vetorial das forças: uso da álgebra vetorial básica para a realização gráfica e numérica de operações com forças […]» e «Principais forças do cotidiano: reconhecimento do peso, da normal, do atrito, da tração ou do empuxo».

Só **Decompor o peso** e os casos-limite, sem atrito e depois com madeira. Por que um caminhão sobe devagar uma ladeira e por que é mais fácil empurrar uma carga por uma rampa do que levantá-la. Uns 25 minutos.

### 2ª série do Ensino Médio: dinâmica no plano inclinado

*16–17 anos*

**Conteúdos.** Bloco E, «Estática e dinâmica»: leis de Newton, forças de atrito e sua aplicação a planos inclinados.

**Proposta de aula (50 min).**

1. **Pergunta inicial (5 min).** «Na componente ao longo da rampa, entra seno ou cosseno?»
2. **Decompor o peso (15 min).** Os dois triângulos semelhantes e «Ver por que é α». Casos-limite.
3. **Quando desliza? (15 min).** Ângulo-limite da madeira (21,8°); um bloco de 5 kg e outro de 1 kg deslizam ao mesmo tempo; μe da superfície misteriosa em duplas.
4. **Subir e descer (15 min).** Aceleração de subida e de descida com atrito; ele volta a descer? Força para subir com velocidade constante.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Ao inclinar a rampa, o peso diminui» | O peso não muda; muda como ele se divide | A seta P não muda ao inclinar |
| «As componentes são forças que se somam ao peso» | São o mesmo peso dividido em dois | As setas tracejadas e a ajuda |
| «Px sempre vai com cosseno» | Depende de qual ângulo se mede; com α o da rampa, Px = P · sen α | Casos-limite e «Ver por que é α» |
| «A normal sempre vale m · g» | Na rampa, N = P · cos α | A 60°, N é metade do peso |
| «A normal é a reação do peso» | As duas atuam sobre o bloco; a reação do peso é a força com que o bloco atrai a Terra | A ajuda |
| «O atrito estático sempre vale μe · N» | Vale o que for preciso, até esse máximo | O painel com o valor real e o máximo entre parênteses |
| «Um bloco mais pesado desliza antes» | Desliza no mesmo ângulo: tg α = μe, a massa se cancela | Mudar a massa em «Quando desliza?» |
| «Se eu lançar o bloco para cima, ele sempre volta a descer» | Só se tg α > μe | Desafio 6 com a borracha a 30° |

## Simplificações que convém conhecer

1. **Bloco que não gira.** Para o seu movimento tanto faz onde as forças são desenhadas.
2. **Coeficientes aproximados.** Dependem do acabamento das superfícies. g = 9,8 m/s².
3. **Atrito de Coulomb.** O dinâmico é constante e não depende da velocidade. Ao passar do ângulo-limite, o bloco só desce ao tocar em «Soltar o bloco», para que os valores possam ser lidos.
4. **Rampa de 1 m.** Os lançamentos ficam limitados ao comprimento da rampa.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/plano-inclinado/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 1ª série do Ensino Médio | Atividades 1 e 2 e Aplique o que aprendeu (1) | Meia aula |
| 2ª série do Ensino Médio | Atividades 1 a 5, desafios e Aplique o que aprendeu | Uma aula de 50 minutos |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: o peso não muda (atividade 1). b) Falsa: N = P · cos α (atividade 2). c) Falsa: deslizam ao mesmo tempo (atividade 3). d) Falsa: vale o que for preciso, até μe · N (atividade 3). e) Falsa: só se tg α > μe (atividade 4) |
| Atividade 1 | Com 2 kg, P = 19,6 N sempre. A 0°: Px = 0, Py = 19,6 N. A 30°: Px = 9,8 N, Py = 17,0 N. A 60°: Px = 17,0 N, Py = 9,8 N. A 90°: Px = 19,6 N, Py = 0. Px cresce como o seno e Py diminui como o cosseno. sen α = h / L = Px / P |
| Atividade 2 | A 60° a normal vale metade do peso: N = P · cos 60° = 0,5 · P. N e Py são iguais e opostas; por isso o bloco não afunda nem se separa da rampa |
| Atividade 3 | Madeira: começa a deslizar a 21,8°, tg 21,8° = 0,40 = μe. Com 1 kg e com 5 kg, no mesmo ângulo: Px e o atrito máximo crescem igual com a massa. Antes de deslizar o atrito vale Px, não μe · N. A superfície misteriosa: μe = tg do ângulo medido |
| Atividade 4 | Borracha a 30°: sobe, para e fica, porque tg 30° = 0,58 < 0,80 (com 2 kg, Px = 9,8 N contra um atrito máximo de 13,6 N). Madeira a 30° com 2,5 m/s: sobe com a = −9,8 · (0,5 + 0,30 · 0,866) = −7,4 m/s², percorre 0,42 m e volta a descer com a = 9,8 · (0,5 − 0,30 · 0,866) = 2,4 m/s², porque tg 30° > 0,40 |
| Atividade 5 | Madeira, 30°, 2 kg: F = P · sen α + μd · P · cos α = 9,8 + 5,1 = 14,9 N. Com essa força a resultante é zero e o bloco sobe com velocidade constante |
| Aplique o que aprendeu | 1) P = 98 N; Px = 98 · sen 20° = 33,5 N; N = 98 · cos 20° = 92,1 N. 2) μe = tg 35° = 0,70. 3) a = 9,8 · (sen 40° − 0,2 · cos 40°) = 9,8 · (0,643 − 0,153) = 4,8 m/s². 4) Sem atrito, a = −g · sen 30° = −4,9 m/s²; d = 3² / (2 · 4,9) = 0,92 m |
