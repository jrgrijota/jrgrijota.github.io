# Guia do professor: simulador de campos (gravidade e eletricidade)

## Ficha rápida

O simulador de campos ensina o campo gravitacional e o elétrico com a mesma linguagem, porque são a mesma ideia com duas fontes diferentes: o campo é verde-menta, a força amarela, as equipotenciais laranja, a carga + vermelha e a − azul, sempre com seu sinal. Tudo é visto de frente, sobre um plano. Tem três modos. **O mapa do campo**: cargas ou massas arrastadas de uma bandeja, linhas de campo calculadas de verdade, grade de vetores, equipotenciais e um ponto de medida que desenha a contribuição de cada fonte e a soma delas. **Potencial e energia**: um mapa de cores do potencial, a Terra e a Lua na sua distância real, o ponto onde g = 0 e o trabalho de ir de A a B por dois caminhos. **Lançar no campo**: um tubo de raios catódicos com placas, no qual se lançam elétrons, prótons ou partículas α. Foi pensado para a Física da 3ª série do Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/campos](https://simulaciencia.es/pt/simuladores/campos/) |
| Séries | 3ª série do Ensino Médio |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | 15–20 minutos por modo com o simulador projetado; a ficha de atividades dá para duas aulas |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada |
| Conhecimentos prévios | Lei da gravitação universal, lei de Coulomb, soma de vetores, energia potencial e cinemática do lançamento horizontal |
| Acessibilidade | Quatro temas visuais na engrenagem (SimulaCiencia, Escuro, Claro e Alto contraste), tela cheia, câmera lenta e passo a passo. As cargas sempre levam o seu sinal, não só a sua cor |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

No alto se escolhe o campo, **Elétrico** ou **Gravitacional**, e os três modos servem para os dois.

### O mapa do campo

- **Cargas ou massas** que se arrastam e se tiram da bandeja (até quatro). Configurações de partida: no elétrico, **Uma carga** (+4 nC), **Opostas** (+4 / −2), **Iguais** (+2 / +2) e **Três cargas**; no gravitacional, só a Terra, a Terra e a Lua, duas massas iguais e três massas. Não há massas negativas na bandeja, porque não se conhece nenhuma.
- **Linhas de campo** calculadas de verdade. O número delas é uma convenção proporcional à carga: 4 por nC (16 saem de +4 nC) e 20 por massa terrestre.
- **Grade de vetores**, ligada ao abrir, para que não pareça que só há campo sobre as linhas. **Equipotenciais** opcionais.
- **Ponto de medida** com cabo: não é uma carga e não altera o campo. Desenha o campo de cada fonte e a soma deles, também no papel da direita como soma de vetores. Se uma seta for longa demais, é cortada com dois risquinhos e o seu valor continua correto.
- **Soltar carga de prova**: uma carga solta em repouso não segue a sua linha de campo quando a linha se curva.
- No gravitacional, abre com só a Terra e o ponto de medida na Estação Espacial Internacional (ISS): 8,7 N/kg, 89 % do valor no chão.
- Unidades: no elétrico, cargas em nC e distâncias em cm, com as contas no SI; no gravitacional, massas em massas terrestres e a quadrícula de 5000 km.

### Potencial e energia

- **Mapa de potencial**: mais escuro quanto mais baixo, com a mesma escala de cores nos dois campos. V = 0 fica muito longe de tudo, por isso o potencial gravitacional é sempre negativo: um poço.
- **Equipotenciais** rotuladas (em MJ/kg no gravitacional) e **gráfico** do corte do mapa pela reta pontilhada.
- No gravitacional, a **Terra e a Lua** na sua distância real (desenhadas 3 vezes maiores). Uma nave pode ser levada à superfície, à ISS (6771 km), à órbita geoestacionária (42 164 km) ou ao **ponto neutro** (346 000 km), onde g = 0 mas V = −1,28 MJ/kg. L1 (uns 326 000 km) também é marcado, para não confundi-lo com o ponto neutro.
- **Comparar caminhos**: leva 1 kg (ou +1 nC) de A a B por dois caminhos diferentes. Da superfície ao ponto neutro, o trabalho que você faz é +61,3 MJ pelos dois caminhos e o da gravidade, −61,3 MJ.

### Lançar no campo

- Tubo de raios catódicos com **placas de 10 cm separadas por 4 cm** (a de cima é a +) e a tela 10 cm adiante. Trajetória em escala.
- **Partícula**: elétron, próton ou partícula α. **Tensão** entre as placas de 0 a 400 V e **velocidade** de entrada.
- Com 200 V, um elétron a 2,0 · 10⁷ m/s se desvia 1,1 cm para cima dentro das placas e 3,3 cm na tela. Com 400 V bate na placa +.
- Vetores E e F, gráfico vᵧ-t e o quadro **«O mesmo com g»**, que compara a parábola com um lançamento horizontal.

### Desafios

1. No gravitacional, meça o campo na Estação Espacial Internacional, a 400 km de altura. É zero?
2. Com duas cargas, encontre um ponto onde o campo elétrico se anule.
3. Solte uma carga de prova e confira que ela não segue a sua linha de campo.
4. Leve a nave ao ponto entre a Terra e a Lua onde g = 0. Quanto vale ali o potencial?
5. Compare o trabalho de ir de A a B por dois caminhos diferentes.
6. Faça a partícula bater em uma das placas.
7. Lance um próton até a tela. Para onde ele se desvia?

### Compartilhar o simulador já preparado

| Parâmetro | Efeito |
| --- | --- |
| `modo=` | `mapa`, `potencial` ou `lanzar` |
| `campo=` | `e` (elétrico) ou `g` (gravitacional) |
| `fuentes=` | No elétrico, `una`, `opuestas`, `iguales` ou `tres`; no gravitacional, `tierra`, `luna`, `dos` ou `tres` |
| `cargas=4,-2` / `masas=1,0.0123` | Cargas em nC ou massas em massas terrestres |
| `lineas=0`, `rejilla=0`, `equi=1` | Linhas de campo, grade de vetores e equipotenciais |
| `mapa=0`, `r=6771` | Em potencial: sem mapa de cores; nave a r km do centro da Terra |
| `particula=` | `electron`, `proton` ou `alfa` |
| `v=0…400`, `vel=` | Tensão entre as placas (V) e velocidade de entrada |
| `g=0` | Sem o quadro «O mesmo com g» |
| `ritmo=0.25`, `pausa=1` | Câmera lenta e começar pausado |
| `retos=1` | Abre o painel de desafios |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE da Comunidade de Madri, em tradução própria.

### Física da 3ª série do Ensino Médio: campo gravitacional e campo elétrico

*17–18 anos*

**Conteúdos.** Bloco A, «Campo gravitacional»: «Intensidade do campo gravitacional criado por uma ou várias massas», «Determinação, por meio do cálculo vetorial, do campo gravitacional produzido por um sistema de massas», «Linhas de campo gravitacional», «Caráter conservativo do campo gravitacional. Trabalho no campo gravitacional. Velocidade de escape», «Potencial gravitacional criado por uma ou várias massas. Superfícies equipotenciais». Bloco B, «Campo eletromagnético»: «Movimentos de cargas em campos elétricos e/ou magnéticos uniformes», «Intensidade do campo elétrico em distribuições de cargas discretas e contínuas. Lei de Coulomb», «Caráter conservativo do campo elétrico. Trabalho no campo elétrico», «Potencial elétrico criado por uma ou várias cargas. Diferença de potencial e movimento de cargas. Superfícies equipotenciais», «Linhas de campo elétrico […] produzido por distribuições de carga simples».

**Objetivos.**

- Calcular o campo de uma ou várias cargas ou massas por superposição e conferir com o ponto de medida.
- Distinguir campo e potencial: um ponto com campo nulo não precisa ter potencial nulo.
- Relacionar linhas de campo e equipotenciais (sempre perpendiculares) e saber que o número de linhas é uma convenção proporcional à carga.
- Aplicar o caráter conservativo: o trabalho de A a B não depende do caminho.
- Descrever o movimento de uma carga entre placas como um lançamento horizontal com outra aceleração.

**Proposta de aula (duas aulas).**

1. **Pergunta inicial (5 min).** «Se eu soltar uma carga em repouso, ela se move pela linha de campo?»
2. **O mapa do campo, elétrico (20 min).** Uma carga: o campo diminui com o quadrado da distância. Opostas: quantas linhas escapam. Iguais: o ponto médio com E = 0 e V ≠ 0. Soltar carga de prova.
3. **O mapa do campo, gravitacional (10 min).** Só a Terra e a ISS: há gravidade; os astronautas flutuam porque estão em queda livre.
4. **Potencial e energia (25 min).** O poço de potencial, o ponto neutro Terra-Lua, comparar caminhos e a velocidade de escape.
5. **Lançar no campo (25 min).** O elétron entre placas, o próton (que precisa ser lançado muito mais devagar), a batida na placa e o quadro «O mesmo com g».
6. **Fechamento (5 min).** Tabela de analogias entre os dois campos: massa e carga, G e k, só atração em comparação com atração e repulsão.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Uma carga solta segue a linha de campo» | A linha dá a direção da força; a carga, por inércia, sai dela assim que ela se curva | Soltar carga de prova entre duas cargas |
| «Só há campo onde há linhas» | O campo está em todo o espaço; as linhas são uma forma de desenhá-lo | Grade de vetores ligada ao abrir |
| «O número de linhas é uma propriedade física» | É uma convenção proporcional à carga (lei de Gauss) | 16 linhas saem de +4 nC e 8 chegam a −2 nC |
| «Se o campo é zero, o potencial também» | O campo depende de como o potencial muda, não do seu valor | Ponto médio de duas cargas iguais; ponto neutro Terra-Lua (V = −1,28 MJ/kg) |
| «Na estação espacial não há gravidade» | Há 8,7 N/kg; os astronautas flutuam porque estão em queda livre | Ponto de medida na ISS |
| «O ponto neutro Terra-Lua é L1» | O ponto neutro fica a 346 000 km; L1, a uns 326 000 km, porque ali a órbita também conta | As duas marcas em Potencial e energia |
| «O trabalho depende do caminho» | Em um campo conservativo só depende dos pontos inicial e final | Comparar caminhos: 61,3 MJ pelos dois |
| «O ponto de medida é mais uma carga» | Mede o campo sem alterá-lo | É desenhado com cabo, diferente de uma carga |
| «O potencial gravitacional negativo é um erro» | É negativo porque V = 0 é tomado muito longe | Mapa de potencial com «0 V (referência)» |
| «Um próton se desvia igual a um elétron» | Vai para o lado contrário e, com a mesma velocidade, muito menos, porque tem 1836 vezes mais massa | Lançar um próton |

## Simplificações que convém conhecer

1. **Plano.** As cargas e as massas são puntiformes e tudo é desenhado em um plano; as linhas e as equipotenciais são cortes das superfícies reais.
2. **Número de linhas.** Convenção de 4 por nC e 20 por massa terrestre; a Lua tem 2, embora lhe coubesse menos de uma.
3. **Terra e Lua, 3 vezes maiores.** As distâncias estão em escala, mas os astros são desenhados 3 vezes maiores; perto da Terra o plano é esticado para caberem a superfície e a ISS.
4. **Placas ideais.** Campo uniforme entre as placas e nulo fora; o efeito das bordas é ignorado. A partícula entra pelo centro.
5. **Sem gravidade no tubo.** O peso do elétron é desprezível em comparação com a força elétrica.
6. **Carga solta.** Para ao sair do plano visível.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/campos/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 3ª série do Ensino Médio | Atividades 1 a 3 (campo elétrico) e Aplique o que aprendeu (1 e 3) | Uma aula de 50 minutos |
| 3ª série do Ensino Médio | Atividades 4 a 6 (gravitacional e lançar), Aplique o que aprendeu (2, 4 e 5) e Para ir além | Uma aula de 50 minutos |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: sai da linha quando ela se curva (atividade 3). b) Falsa: há campo em todo o espaço (atividade 1). c) Falsa: 8,7 N/kg (atividade 4). d) Falsa: entre duas cargas iguais E = 0 e V ≠ 0 (atividade 2). e) Verdadeira: em cada ponto o campo tem uma só direção |
| Atividade 1 | Com +4 nC: a 1 cm, 3,6 · 10⁵ N/C; a 2 cm, 9,0 · 10⁴ N/C; a 4 cm, 2,2 · 10⁴ N/C. E · r² é constante: o campo diminui com o quadrado da distância. Saem 16 linhas. Com +4 e −2, chegam 8 linhas à −2 e as outras 8 escapam: de longe parece uma carga de +2 nC |
| Atividade 2 | Com +2 e +2 nC separadas por 6,8 cm, o campo se anula no ponto médio: os dois campos são iguais e opostos. O potencial não: V = 2 · 8,99 · 10⁹ · 2 · 10⁻⁹ / 0,034 ≈ 1,1 · 10³ V. As linhas cortam as equipotenciais em ângulo reto |
| Atividade 3 | Com uma só carga, a carga de prova segue a linha (é reta). Entre duas cargas, sai da linha: a força tem a direção da linha, mas a velocidade não, por inércia |
| Atividade 4 | Superfície, 9,8 N/kg; ISS, 8,7 N/kg (89 %); geoestacionária, 0,22 N/kg. g · r² constante. Na ISS há gravidade: os astronautas flutuam porque caem sem parar junto com a estação |
| Atividade 5 | Ponto neutro a 346 000 km da Terra: g = 0 e V = −1,28 MJ/kg. Superfície: V = −62,6 MJ/kg. Trabalho que você faz da superfície ao ponto neutro: +61,3 MJ pelos dois caminhos (o da gravidade, −61,3 MJ). O campo é conservativo |
| Atividade 6 | Elétron com 200 V e 2,0 · 10⁷ m/s: 1,1 cm para cima (placa +) dentro e 3,3 cm na tela. Com 400 V se desviaria 2,2 cm e bate na placa +. O próton (4 · 10⁵ m/s, 200 V) se desvia para baixo, 1,5 cm dentro e 4,5 cm na tela. É um lançamento horizontal: x = v · t, y = ½ · a · t² com a = q · E / m |
| Aplique o que aprendeu | 1) F = 8,99 · 10⁹ · 2 · 10⁻⁶ · 3 · 10⁻⁶ / 0,30² = 0,60 N, de atração. 2) A uma altura igual ao raio terrestre, r = 2 · R: g = 9,8 / 4 = 2,45 N/kg. 3) W = q · ΔV = 2 · 10⁻⁹ · (400 − 100) = 6,0 · 10⁻⁷ J (feito por você; o do campo, −6,0 · 10⁻⁷ J). 4) E = 200 / 0,04 = 5,0 · 10³ N/C; F = 1,6 · 10⁻¹⁹ · 5,0 · 10³ = 8,0 · 10⁻¹⁶ N; a = F / m = 8,8 · 10¹⁴ m/s². 5) v = √(2 · 62,6 · 10⁶) = 1,12 · 10⁴ m/s ≈ 11,2 km/s |
| Para ir além | 1) Com 400 V, a = 1,76 · 10¹⁵ m/s²; chega à placa (2 cm) em t = √(2 · 0,02 / a) = 4,8 · 10⁻⁹ s, em x = 2,0 · 10⁷ · 4,8 · 10⁻⁹ = 9,5 cm: bate pouco antes do fim. 2) Com +4 e −2 nC separadas por 8 cm, o campo se anula fora, do lado da −2: 4 / x² = 2 / (x − 8)² dá x = 27,3 cm a partir da +4, fora da cena. 3) De +4 saem 16 linhas e a −2 chegam 8: o fluxo é proporcional à carga interna (lei de Gauss) |
