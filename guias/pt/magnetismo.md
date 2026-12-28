# Guia do professor: simulador de magnetismo

## Ficha rápida

O simulador de magnetismo se passa em uma mesa de física vista de cima, com uma ideia comum: o campo magnético não se vê, mas as limalhas de ferro, as bússolas e as cargas em movimento o denunciam. Tem quatro modos. **Ímãs**: um ímã sobre uma cartolina com limalhas e bússolas, que se arrasta, se gira e se parte; dois ímãs que se atraem ou se repelem, um ímã escondido, a ferradura e a Terra. **A corrente imanta**: o experimento de Ørsted, com um fio com corrente rodeado de bússolas que competem com o campo da Terra; dois fios, uma espira e uma bobina. **Cargas em movimento**: o tubo de feixe filiforme, o espectrômetro de massa e o seletor de velocidades. **Indução**: um ímã que entra e sai de uma bobina com galvanômetro, duas bobinas sobre um núcleo de ferro e um gerador com lâmpada. Seu uso principal é o 9º ano (Ímãs e A corrente imanta, sem fórmulas) e a Física da 3ª série do Ensino Médio (tudo).

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/magnetismo](https://simulaciencia.es/pt/simuladores/magnetismo/) |
| Séries | 9º ano do Ensino Fundamental e 3ª série do Ensino Médio |
| Componente | Ciências; Física (Ciências da Natureza) |
| Duração sugerida | 15–20 minutos por modo com o simulador projetado; a ficha de atividades dá para uma ou duas aulas |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada |
| Conhecimentos prévios | Para o 9º ano, nenhum. Para a 3ª série, produto vetorial, movimento circular e corrente elétrica |
| Acessibilidade | Quatro temas visuais na engrenagem (SimulaCiencia, Escuro, Claro e Alto contraste), tela cheia e «Sem fórmulas (para o 9º ano)». N em vermelho e S em azul, sempre com sua letra |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

Cores: N em vermelho e S em azul (não são cargas + e −), linhas de campo em roxo, corrente em âmbar e forças em amarelo. As **limalhas** muito juntas indicam campo forte; mostram a direção, mas não o sentido: isso é dado pela ponta vermelha das **bússolas** (o seu polo N).

### Ímãs

- Situações: **Um**, **Dois que se atraem**, **Dois que se repelem** e **Escondido** (um ímã sob a cartolina que é preciso encontrar).
- Formas: barra, ferradura, ímã de geladeira e a Terra (com seu modelo: o campo é criado por correntes no ferro líquido do núcleo; perto do norte geográfico há um polo S magnético).
- **✂ Partir o ímã**: cada pedaço sai com o seu N e o seu S.
- Limalhas, bússolas e linhas de campo (fechadas: saem do N, entram pelo S e seguem por dentro de S para N).
- Uma bandeja de objetos para ver o que um ímã atrai e uma lupa com o modelo de **domínios**.

### A corrente imanta

O experimento de Ørsted. ⊙ é corrente que sobe na sua direção e ⊗, que desce para a mesa (sentido convencional). Condutor: um fio, dois fios (com suas forças), uma espira ou uma bobina de 12 espiras. **Intensidade de corrente** de 0 a 20 A (aberto, pilha 1 A, fonte 6 A, alta 20 A). O campo da Terra (26 µT) compete com o do fio e pode ser desligado. As limalhas só se ordenam com corrente alta e **«✊ Dar batidinhas»**. Um quadro «visto de lado» mostra a regra da mão direita. Gráfico B-distância.

### Cargas em movimento

- **Tubo de feixe:** elétrons acelerados (200 V) em um campo de 1 mT descrevem uma circunferência de 4,8 cm de raio. Um elétron parado não sente força.
- **Espectrômetro de massa:** neônio natural (²⁰Ne⁺ e ²²Ne⁺) e um íon negativo (¹⁹F⁻) que se curva ao contrário.
- **Seletor de velocidades:** só passam sem se desviar os íons com v = E / B, com histograma.

A força magnética (amarela) é sempre perpendicular à velocidade (verde): curva a trajetória, mas não muda a rapidez.

### Indução

- **Ímã e bobina:** um ímã entra e sai de uma bobina de 200 espiras com galvanômetro de zero central (mA). Velocidade do ímã de 0 a 0,80 m/s. «Polos da bobina» mostra a lei de Lenz. «Mova a bobina» para ver que só o movimento relativo importa.
- **Duas bobinas** sobre um núcleo de ferro, com pilha (só há corrente ao fechar e abrir o interruptor) ou alternada lenta; espiras da segunda bobina de 50 a 400.
- **Gerador** com lâmpada: a 1,0 volta por segundo brilha pouco; a 2,5, bem; a 3,2, queima. «Quanto mais brilha, mais custa girar». Gráficos da fem e do fluxo.

### Desafios

1. Há um ímã escondido sob a cartolina. Leve a bússola grande bem em cima do seu N.
2. Com dois ímãs que se repelem, encontre o ponto em que a bússola não sabe para onde apontar.
3. Coloque a bússola grande onde o fio e a Terra empatam: a agulha marca 45°.
4. Faça o feixe de elétrons dar voltas de 3,0 cm de raio.
5. Ajuste B para que o neônio-22 caia na fenda do detector.
6. Tire o ímã da bobina com «Polos da bobina» ligado. Que polo a bobina forma?
7. Gire o gerador o suficiente para a lâmpada brilhar bem durante 3 segundos, sem queimar.

### Compartilhar o simulador já preparado

| Parâmetro | Efeito |
| --- | --- |
| `modo=` | `imanes`, `corriente`, `cargas` ou `induccion` |
| `formulas=0` | Sem fórmulas, para o 9º ano |
| Ímãs | `situacion=uno\|atraen\|repelen\|escondido`, `forma=barra\|herradura\|nevera\|tierra`, `giro`, `partido`, `limaduras`, `brujulas`, `lineas` |
| Corrente | `conductor=hilo\|dos\|espira\|bobina`, `corriente=0…20`, `invertida`, `tierra=0`, `limaduras`, `lineas` |
| Cargas | `experimento=tubo\|espectro\|selector`, `B`, `U`, `ion=natural\|ne20\|ne22\|f19`, `invertido`, `canon=0`, `flechas=0` |
| Indução | `experimento=iman\|dos\|gen`, `v`, `mueve=bobina`, `espiras`, `alimentacion=alterna`, `vueltas`, `bombilla=0`, `lineas`, `polos` |
| `retos=1` | Abre o painel de desafios |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE da Comunidade de Madri, em tradução própria.

### 9º ano do Ensino Fundamental: ímãs e eletroímãs

*14–15 anos · Ensino Fundamental*

**Conteúdos.** Bloco D, «A interação»: «Fenômenos gravitacionais, elétricos e magnéticos: experimentos simples que evidenciam a relação com as forças da natureza».

**Proposta de aula (50 min), com `formulas=0`.**

1. **Pergunta inicial (5 min).** «Se eu partir um ímã ao meio, terei um pedaço N e outro S?»
2. **Ímãs (20 min).** Limalhas e bússolas; dois ímãs; partir o ímã; que objetos ele atrai; a Terra como ímã.
3. **O ímã escondido (5 min).** Desafio 1, em duplas.
4. **A corrente imanta (15 min).** Ørsted: ao fechar o circuito, a bússola se move. Inverter a corrente. A bobina como eletroímã.
5. **Indução, qualitativa (5 min).** Colocar e tirar o ímã da bobina: é assim que funciona um dínamo.

### Física da 3ª série do Ensino Médio: campo eletromagnético

*17–18 anos*

**Conteúdos.** Bloco B, «Campo eletromagnético»: «Movimentos de cargas em campos elétricos e/ou magnéticos uniformes», «Campos magnéticos gerados por fios com corrente elétrica em diferentes configurações geométricas: retilíneos, espiras, solenoides […]. Força de Lorentz. […] Interação entre condutores retilíneos e paralelos», «Linhas de campo […] ímãs e fios com corrente», «Fluxo de campo magnético. Geração da força eletromotriz induzida: funcionamento de motores, geradores e transformadores […]. Lei de Faraday-Henry. Lei de Lenz. Geração de corrente alternada».

**Proposta de aula (duas ou três aulas).** Campo de um fio (B = μ₀ · I / (2π · r)) e a distância em que ele empata com a Terra; força entre dois fios. Força de Lorentz com o tubo de feixe (r = m · v / (q · B)), o espectrômetro e o seletor. Faraday e Lenz com a bobina, o transformador com as duas bobinas e o gerador.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Se eu partir um ímã, separo o N do S» | Cada pedaço tem seu N e seu S; não há polos soltos | ✂ Partir o ímã e a lupa com domínios |
| «O polo norte geográfico é um N magnético» | É um polo S magnético: atrai a ponta vermelha | A Terra e seu modelo |
| «Um ímã atrai qualquer metal» | Só o ferro, o níquel, o cobalto e suas ligas | A bandeja de objetos |
| «Um ímã atrai papeizinhos, como um balão esfregado» | Isso é atração elétrica | «Pense e confira» |
| «As linhas de campo começam no N e terminam no S» | São fechadas: por dentro vão de S para N | Linhas de campo tracejadas por dentro |
| «N e S são cargas + e −» | São polos magnéticos; não existem cargas magnéticas | Cores com sua letra e a ajuda |
| «Uma carga parada em um campo magnético sente força» | Só se ela se move | O elétron parado do tubo de feixe |
| «A força magnética acelera as cargas» | É perpendicular à velocidade: muda a direção, não a rapidez | Tubo de feixe com setas v e F |
| «Um ímã parado dentro de uma bobina dá corrente» | Só há corrente se o fluxo muda | Ímã parado: o galvanômetro marca zero |
| «Com pilha, o transformador funciona» | Só ao fechar e abrir o interruptor | Duas bobinas com pilha comparadas com alternada |

## Simplificações que convém conhecer

1. **Vista de cima.** Tudo é visto de cima; o fio do laboratório que sobe um metro é desenhado mais curto.
2. **Limalhas com limiar.** Só se ordenam com campos grandes (mais de uns 260 µT, ou 55 µT com batidinhas), como na realidade; com 6 A quase não se veem círculos.
3. **Campo da Terra** de 26 µT horizontais.
4. **A espira** é calculada de forma exata; a bobina, como soma de espiras.
5. **Gerador e lâmpada** com valores aproximados (lâmpada de 3,5 V que queima acima de 4,4 V eficazes).
6. **Sentido do galvanômetro.** Depende de como os fios são ligados; o importante é que, ao tirar o ímã, ele vai ao contrário de quando o ímã é colocado.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/magnetismo/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 9º ano | Atividades 1 a 3 e Aplique o que aprendeu (1 e 2) | Uma aula de 50 minutos |
| 3ª série do Ensino Médio | Atividades 3 a 5, Aplique o que aprendeu (3 e 4) e Para ir além | Uma ou duas aulas |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: cada pedaço tem N e S (atividade 1). b) Falsa: é um S magnético (atividade 1). c) Falsa: só ferro, níquel, cobalto e suas ligas (atividade 1). d) Verdadeira (atividade 2). e) Falsa: só se o ímã se move (atividade 5) |
| Atividade 1 | Limalhas mais juntas perto dos polos. Ao partir o ímã, cada pedaço tem seu N e seu S. Atrai: prego, clipe, parafuso de aço, níquel; não atrai: alumínio, cobre, plástico, papel. O norte geográfico é um S magnético: atrai a ponta vermelha (N) da bússola |
| Atividade 2 | Com o circuito aberto as bússolas apontam para o norte; ao fechá-lo, as próximas do fio giram e ficam em círculos em volta do fio. Ao inverter a corrente, giram meia volta. As distantes continuam quase para o norte, porque a Terra ganha. Uma corrente cria um campo magnético |
| Atividade 3 | Com 6 A, B = 2 · 10⁻⁷ · 6 / r; empata com 26 µT em r = 4,6 cm; ali a agulha marca 45°. A 2 cm, 60 µT; a 10 cm, 12 µT. B ∝ 1 / r |
| Atividade 4 | 200 V e 1 mT: r = 4,8 cm. Ao aumentar B, o raio diminui; ao aumentar U, aumenta. Para r = 3,0 cm com 200 V, B ≈ 1,6 mT. A força é perpendicular à velocidade: a rapidez não muda. O elétron parado não sente força |
| Atividade 5 | Ao colocar o ímã, o ponteiro vai para um lado; ao tirá-lo, para o outro; parado, zero. Mais rápido, mais corrente. A bobina forma um polo que se opõe ao movimento: N ao aproximar o N (repele) e S ao afastá-lo (atrai). Lei de Lenz |
| Aplique o que aprendeu | 1) Dois N frente a frente: se repelem; N e S: se atraem. 2) Com o circuito aberto não há corrente nem campo do fio. 3) B = 2 · 10⁻⁷ · 10 / 0,05 = 4,0 · 10⁻⁵ T = 40 µT. 4) v = E / B = 2,0 · 10⁴ / 0,10 = 2,0 · 10⁵ m/s |
| Para ir além | 1) v = √(2 · e · U / m) = √(2 · 1,6 · 10⁻¹⁹ · 200 / 9,11 · 10⁻³¹) = 8,4 · 10⁶ m/s; r = m · v / (e · B) = 4,8 cm. 2) r ∝ m: o ²²Ne⁺ descreve um raio 22 / 20 = 1,1 vez maior. 3) Com 400 espiras na segunda bobina, a tensão de saída dobra: V₂ / V₁ = N₂ / N₁ |
