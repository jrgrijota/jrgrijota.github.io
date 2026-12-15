# Guia do professor: simulador do princípio de Arquimedes

## Ficha rápida

O simulador do princípio de Arquimedes solta um bloco (ou o próprio Arquimedes) em um tanque de vidro e calcula a cada instante seu peso, o empuxo e a força resultante. Ao lado do tanque desenha as forças em escala e o líquido que o bloco desloca. O uso principal é na 1ª série do Ensino Médio, com aplicação no 9º ano ao estudo das forças e da resultante.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/arquimedes](https://simulaciencia.es/pt/simuladores/arquimedes/) |
| Séries | 1ª série do Ensino Médio (uso principal), 9º ano; uso pontual no 8º ano e na 2ª série do Ensino Médio |
| Componente | Ciências (Ensino Fundamental); Física (Ensino Médio) |
| Tempo sugerido | 15–20 minutos de explicação com o simulador projetado |
| Material | Projetor ou lousa digital; funciona no navegador, também em celular e tablet, sem instalar nada |
| Conhecimentos prévios | Densidade (ρ = m / V), peso (P = m · g), força como grandeza com direção e sentido |
| Acessibilidade | Quatro temas em “⚙” (SimulaCiencia, Escuro, Claro e Alto contraste), tela cheia, teclado (S para soltar de novo, F para as forças, setas para cima e para baixo para segurar o bloco) e mensagens lidas pelos leitores de tela |

## Como funciona o simulador

A tela é uma cena com três partes: à esquerda, o tanque de vidro com o bloco e, embaixo, os controles; no centro, o papel com as forças em escala; à direita, o painel de estado com as contas. Embaixo há uma faixa com a régua de densidades. No cabeçalho, o seletor escolhe entre “Valores livres”, o modo inicial, e “Materiais reais”. Ao lado ficam “Soltar de novo”, o interruptor “Forças”, o botão “?”, “★ Desafios” e “⚙”.

| Modo | O que o professor controla | O que mostra |
| --- | --- | --- |
| Valores livres | “Massa do bloco” (10–200 kg, inicial 50 kg), “Volume do bloco” (50–150 L, inicial 100 L) e “Densidade do líquido” (0,50–13,60 kg/L, em passos de 0,01, inicial 1,00 kg/L) | Um cubo maciço que cai no líquido. Sua densidade resulta de m / V e vai de 0,07 a 4,00 kg/L. Com os valores iniciais o bloco flutua |
| Materiais reais | Fila de blocos: “Cortiça” (0,24 kg/L), “Madeira” (0,60), “Gelo” (0,917), “Plástico” (0,95), “Alumínio” (2,70), “Ferro” (7,87), “Chumbo” (11,34), “Ouro” (19,30) e “Arquimedes” (0,98). “Líquido do tanque”: “Gasolina” (0,740), “Etanol” (0,789), “Óleo” (0,920), “Água doce” (1,000), “Água do mar” (1,025), “Glicerina” (1,261) e “Mercúrio” (13,534 kg/L) | O mesmo com o aspecto de cada material e de cada líquido. Os blocos medem sempre 100 L e a massa sai de m = ρ · V. Começa com madeira em água doce. Ao mudar de material o bloco é solto de novo; ao mudar de líquido, move-se a partir de onde está |
| “Arquimedes” (em Materiais reais) | “↑ Tirar da água” ou “↓ Colocar na água”, e “↺ Encher até a borda” | Uma figura de 70 L e 0,98 kg/L (68,6 kg) que salta em um tanque cheio até a borda. A água que transborda é o volume do seu corpo que fica debaixo d’água. Aqui “Soltar de novo” é substituído por esses botões |
| Interruptor “Forças” (nos dois modos) | Ligado ao abrir; também com a tecla F | Ligado: o papel, as setas e os newtons. Desligado: o tanque cresce, o papel e os newtons desaparecem e o painel fala de densidades e de litros deslocados. Pensado para o 8º ano e para começar sem contas |

Cinco elementos sustentam a explicação:

- **O painel de estado.** Um rótulo diz o que acontece (“CAI”, “SUBMERGE”, “EMERGE”, “FLUTUA”, “AFUNDA”, “NO FUNDO”, “NEM FLUTUA NEM AFUNDA”, “VOCÊ O SEGURA”; com Arquimedes, também “FORA” e “PARA A ÁGUA!”) ao lado da porcentagem submersa e de uma explicação em linguagem simples. Embaixo, “Peso”, “Empuxo” (com suas contas, por exemplo E = Vsub · ρlíq · g = 50,0 · 1,000 · 9,8), “Normal (fundo)” ou “Mão” quando existem e “Força resultante” com seu comentário (“P − E = 0 → parado”). Quando o bloco para, aparece um selo no tanque: “FLUTUA!”, “AFUNDA!” ou “NEM FLUTUA NEM AFUNDA!”.
- **O papel.** Com a aba “Forças” veem-se, em escala, as setas de peso (vermelha), empuxo (azul) e normal (violeta) “sobre o bloco” e, ao lado, “o líquido deslocado”: um bloco de líquido com seus litros e seu peso (“50 L de líquido pesam 490 N”). Embaixo, “Empuxo = peso do líquido deslocado” e a força resultante. Com a aba “De onde vem o empuxo?” veem-se as forças do líquido sobre as faces do bloco: “em cima”, “embaixo” e “lados: anulam-se”.
- **A régua de densidades.** Uma escala de 0 a 20 kg/L, comprimida a partir de 2 (rótulo “escala comprimida”), com os oito materiais, a densidade do bloco em um balão e a do líquido em uma marca. O que fica à esquerda do líquido flutua (verde) e o que fica à direita afunda (laranja).
- **O nível do líquido.** O tanque mede 12 · 6,5 · 11 dm. Uma linha contínua “com bloco” e outra tracejada “sem bloco” mostram quanto o nível sobe quando o bloco entra: é o volume deslocado distribuído sobre a base.
- **A mão.** É possível pegar o bloco com o mouse, o dedo ou as setas do teclado (com o foco no bloco; Espaço o solta). Enquanto ele é segurado, o painel diz “VOCÊ O SEGURA” e acrescenta “Mão (para cima)” ou “Mão (para baixo)” com a força necessária. O botão “?” abre “O que diz o princípio de Arquimedes?”, com as três fórmulas (empuxo, peso e “Flutua parado”) e cinco ideias-chave.

A queda é em câmera lenta para que se veja. Com “Soltar de novo” (ou a tecla S) o bloco volta a cair de cima.

### Desafios e álbum

O botão “★ Desafios” abre cinco desafios: fazer um bloco flutuar com mais da metade fora do líquido; conseguir um bloco que nem flutue nem afunde; fazer flutuar um bloco de ferro; encontrar um líquido em que o gelo afunde; e submergir um bloco que afunda para ver se o empuxo muda com a profundidade. Embaixo está o álbum “Álbum: algo que flutue em…”, com sete selos, um por líquido, conquistados ao ver um bloco flutuar parado nesse líquido. Há ainda um selo secreto, “Eureca!”, que os alunos descobrem ao testar o bloco “Arquimedes” (se não quiser revelá-lo, não o mencione). O progresso fica salvo só nesse navegador, sem cookies, e “↺ Apagar o progresso” o apaga.

### Arquimedes e o transbordamento

Com “Materiais reais” e “Arquimedes”, o tanque começa cheio até a borda e a figura salta na água. Flutua com 98 % do corpo submerso (E = P = 672 N), e transbordam uns 69–70 L de água doce, o volume do seu corpo debaixo d’água (68,6 L). Com “↑ Tirar da água”, o painel diz quantos litros faltam para encher o tanque; “↺ Encher até a borda” o completa. Na água do mar transbordam uns 69 L e o corpo fica 96 % submerso. Na gasolina, que é menos densa que ele, afunda e transbordam seus 70 L inteiros.

## Uso em cada série

Na 1ª série do Ensino Médio o simulador serve para apresentar o princípio de Arquimedes e calcular o empuxo; no 9º ano, para trabalhar o empuxo como mais uma força e a resultante de forças opostas. No 8º ano e na 2ª série do Ensino Médio o uso é pontual. Não se encaixa na 3ª série. As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; as habilidades citadas são as da BNCC com que ele se relaciona, e onde a série não prevê o conteúdo o uso é indicado como aprofundamento.

### 1ª série do Ensino Médio: princípio de Arquimedes e flutuação

*15–16 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT101 (analisar e representar, também com aplicativos digitais, transformações e conservações de quantidade de matéria, energia e movimento para fazer previsões), EM13CNT301 (formular hipóteses e previsões, usar instrumentos de medida e interpretar modelos e resultados experimentais) e EM13CNT307 (analisar as propriedades dos materiais para avaliar seu uso, como na flutuação de embarcações).

**Objetivos.** Enunciar o princípio de Arquimedes. Calcular o empuxo com E = ρlíquido · g · Vsubmerso. Prever se um corpo flutua comparando sua densidade com a do líquido. Explicar que fração fica submersa quando ele flutua. Entender de onde vem o empuxo.

**Sequência (15–20 min).**

1. Valores livres com os valores iniciais: 50 kg, 100 L e 1,00 kg/L. Perguntar por que o bloco para a meia altura. Ler “50 % submerso” e os 50 L de líquido deslocados. Esses 50 L de água têm 50 kg e pesam 490 N, igual ao empuxo. Enunciar o princípio com o botão “?”.
2. Olhar o papel: “Peso” e “Empuxo” valem 490 N, as setas são iguais e a força resultante é “P − E = 0 → parado”. Flutuar é equilíbrio de forças, não ausência de peso.
3. Pedir uma previsão e subir “Massa do bloco” para 80 kg. O bloco desce até deslocar 80 L e E = P = 784 N. Na régua, o balão do bloco (0,80) fica abaixo do líquido (1,000): Vsub / V = ρbloco / ρlíq = 0,80 / 1,00 = 80 %.
4. Subir a massa para 150 kg (ρ = 1,50 kg/L). O bloco afunda. Com todo o volume dentro, o empuxo atinge o máximo: 100 · 1,00 · 9,8 = 980 N, menor que P = 1470 N. Ao chegar ao fundo aparece “Normal (fundo)”: N = 1470 − 980 = 490 N. O rótulo passa a “NO FUNDO” e a força resultante é “P − E − N = 0 → parado no fundo”.
5. Abrir a aba “De onde vem o empuxo?”. Com o bloco no fundo, o líquido empurra para baixo na face de cima com uns 346 N e para cima na de baixo com uns 1326 N. A diferença é o empuxo: 1326 − 346 = 980 N. Os lados se anulam. Mais fundo, as duas forças crescem igualmente e a diferença não muda.
6. Sem mexer na massa, levar “Densidade do líquido” a 2,00 kg/L. O bloco sobe e flutua com 75 L deslocados: 75 · 2,00 · 9,8 = 1470 N. O empuxo depende do líquido, não do bloco.
7. Passar a “Materiais reais”. O ferro afunda em água doce e flutua no mercúrio com uns 58 L deslocados (7,87 / 13,534). Fechar com o gelo: 92 L submersos em água doce e 89 L em água do mar (o painel arredonda os litros a unidades a partir de 10 L). Relacionar com os icebergs e a linha-d’água dos navios.

### 9º ano: o empuxo como força e a resultante

*14–15 anos · Ensino Fundamental*

**Habilidades da BNCC.** A BNCC do Ensino Fundamental não traz as forças em fluidos; o uso é um aprofundamento que prepara EM13CNT101 e EM13CNT301 e retoma a ideia de força das máquinas simples (EF07CI01). Encaixa-se no trabalho com grandezas, unidades e proporções de EF09CI02.

**Objetivos.** Reconhecer o empuxo como uma força exercida pelo líquido. Somar duas forças de mesma direção e sentidos opostos. Relacionar resultante nula com repouso e resultante não nula com mudança de velocidade. Expressar a densidade em kg/L e em kg/m³.

**Sequência (15–20 min).**

1. Valores livres com os valores iniciais e “Forças” ligado. Apresentar as duas forças: peso para baixo e empuxo para cima. Com o bloco parado, “Peso” e “Empuxo” valem 490 N e a força resultante é 0 N.
2. Calcular o peso no quadro: P = m · g = 50 · 9,8 = 490 N. Conferir no painel (“P = m · g = 50,0 · 9,8”).
3. Subir a massa para 150 kg. Enquanto desce, o painel diz “AFUNDA” e a força resultante é “P − E: para baixo → submerge mais”. Com o bloco já coberto, Fr = 1470 − 980 = 490 N para baixo. Há resultante e por isso a velocidade muda.
4. Com o bloco parado no fundo, apontar a terceira força: o fundo empurra para cima com “Normal (fundo)” N = 490 N e a resultante volta a ser 0 (P − E − N = 0). Pegar o bloco com o mouse ou o dedo e subi-lo um pouco sem tirá-lo da água: o painel mostra “Mão (para cima)” 490 N, exatamente o que falta, porque E = 980 N e P = 1470 N.
5. Baixar a massa para 30 kg. Ao soltar o bloco, o painel indica “E − P: para cima → sobe” e uma força resultante para cima de até 980 − 294 = 686 N. Enquanto sobe, o rótulo diz “EMERGE”: o volume submerso diminui e o empuxo cai até igualar o peso.
6. O bloco fica flutuando com 30 L deslocados e E = P = 294 N. Resultante nula de novo: primeira lei de Newton.
7. Com “Forças” desligado, o painel mostra “Densidade do bloco” (0,30 kg/L). Mudança de unidades: 30 kg / 100 L = 0,30 kg/L = 300 kg/m³. Lembrar que 1 kg/L = 1 g/cm³ = 1000 kg/m³.

### 8º ano: uso pontual

*13–14 anos · Ensino Fundamental*

Não há habilidade específica de flutuação. O simulador serve de apoio qualitativo para a composição simples de forças e para a densidade como medida indireta. Basta o modo “Materiais reais” com “Forças” desligado e água doce: o painel compara “Densidade do bloco” e “Densidade do líquido”, e os materiais menos densos que 1,000 kg/L flutuam e os mais densos afundam. O bloco “Arquimedes” permite medir um volume de forma indireta: o que transborda é o que seu corpo ocupa debaixo d’água. Para apresentar a densidade é melhor o [simulador de densidade](https://simulaciencia.es/pt/simuladores/densidad/).

### 2ª série do Ensino Médio: revisão pontual

*16–17 anos · Ensino Médio*

Ao tratar a composição vetorial de forças, a força resultante, as leis de Newton e as condições de equilíbrio de translação (EM13CNT204, EM13CNT301), o simulador serve para revisar o equilíbrio de um corpo que flutua. Também permite trabalhar a força peso e a força normal. Com 150 kg e 100 L o bloco repousa no fundo e o painel dá “Normal (fundo)”: N = P − E = 1470 − 980 = 490 N. Pode-se pedir aos alunos que a calculem com “Forças” desligado e conferi-la depois ao ligá-lo.

## Concepções alternativas que ajuda a corrigir

O simulador combate sobretudo a ideia de que flutuar depende do peso ou do tamanho do objeto. Cada linha traz a ideia prévia frequente e como desmontá-la com o simulador.

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “O que pesa muito afunda e o que é leve flutua” | Flutuar depende da densidade do corpo comparada com a do líquido | Valores livres com 140 kg e 150 L: P = 1372 N, ρ = 0,93 kg/L e flutua. Depois 60 kg e 50 L: P = 588 N, ρ = 1,20 kg/L e afunda |
| “Os objetos grandes flutuam e os pequenos afundam” | Com o mesmo tamanho, uns flutuam e outros não | Materiais reais em água doce: todos os blocos medem 100 L. A madeira flutua e o alumínio afunda |
| “Se um objeto afunda, a água não o empurra” | Todo corpo submerso recebe empuxo, flutue ou não | Materiais reais, ferro em água doce: o bloco afunda com “Empuxo” 980 N diante de “Peso” 7713 N |
| “Quanto mais fundo, mais empuxo” | O empuxo depende do volume submerso, não da profundidade | Valores livres com 150 kg e 100 L: enquanto o bloco desce totalmente submerso, “Empuxo” se mantém em 980 N. Com o bloco seguro a alturas diferentes, também |
| “Um corpo mais pesado recebe mais empuxo” | Com o mesmo volume submerso e o mesmo líquido, o empuxo é o mesmo | Materiais reais em água doce: alumínio, chumbo e ouro recebem os três 980 N |
| “Se flutua, o empuxo é maior que o peso” | Em um corpo que flutua em repouso, E = P | Valores iniciais: “Peso” e “Empuxo” valem 490 N e a força resultante é “P − E = 0 → parado” |
| “Um objeto flutua ou afunda por si mesmo, seja qual for o líquido” | Depende da densidade do líquido | Materiais reais: o plástico flutua em água doce (0,95 < 1,000) e afunda no óleo (0,95 > 0,920). O ferro flutua no mercúrio |
| “O gelo sempre flutua” | Flutua na água porque é menos denso que ela, não por ser gelo | Materiais reais: o gelo (0,917) afunda na gasolina (0,740) e no etanol (0,789) |

## Simplificações que convém conhecer

O simulador prioriza a comparação entre peso e empuxo e, para isso, simplifica o movimento, o tanque e algumas forças. Convém conhecer essas licenças para não reforçar ideias erradas sem querer.

1. **A normal só aparece no fundo.** O fundo é a única superfície de apoio (e a mesa, quando Arquimedes sai da água): não há paredes laterais nem tampa que empurrem. Com o bloco no fundo a normal é N = P − E e a força resultante, 0.
2. **“NEM FLUTUA NEM AFUNDA” exige densidades iguais.** Só aparece se a do bloco e a do líquido coincidem (com uma tolerância de 0,001 kg/L). É um caso limite: o bloco fica parado onde estiver. Qualquer diferença apreciável o faz subir ou descer.
3. **O nível sobe de verdade em 3D.** O nível do líquido sobe conforme o volume deslocado distribuído sobre a base do tanque (12 · 6,5 dm). Os blocos são cubos maciços e sua aresta cresce com a raiz cúbica do volume: com 100 L medem uns 4,6 dm.
4. **As pressões são uma explicação, não uma medida.** Em “De onde vem o empuxo?” as forças de cima e de baixo são calculadas com a profundidade de cada face e o empuxo sai da sua diferença. No painel, o empuxo é calculado diretamente como E = ρlíquido · g · Vsub. Os dois caminhos dão o mesmo valor. Os lados se anulam por simetria e não são calculados.
5. **Unidades práticas, não SI.** As densidades estão em kg/L e os volumes em L; assim L · kg/L · 9,8 dá newtons diretamente. Usa-se g = 9,8 N/kg. Os litros são arredondados a unidades a partir de 10 L (91,7 L lê-se 92 L) e os números de cinco algarismos levam um espaço (11 113 N). A partir do 9º ano convém passar para kg/m³ e m³.
6. **Faixas limitadas.** Com os controles deslizantes a densidade do bloco só vai de 0,07 a 4,00 kg/L e a do líquido vai de 0,01 em 0,01: não é possível colocar 1,025, mas 1,02 ou 1,03. Para densidades maiores é preciso usar Materiais reais, onde o volume é sempre 100 L e a massa chega a 1930 kg com o ouro.
7. **Movimento só qualitativo.** A queda é em câmera lenta e o líquido freia o bloco com um atrito inventado. O bloco oscila um pouco e para de forma aproximada. Não serve para medir tempos nem acelerações. Até que pare, os valores de “Empuxo” e “Força resultante” mudam: convém esperar o selo.
8. **Bloco ideal.** O bloco é sempre um cubo que não gira nem tomba. Não se trata a estabilidade dos navios nem a forma do casco. As ondas e as bolhas que sobem quando o bloco afunda são apenas decorativas.
9. **Arquimedes é um corpo de brinquedo.** É desenhado como uma caixa de flutuação de 70 L com 0,98 kg/L. O que transborda (uns 69–70 L) é um pouco maior que o volume que acaba debaixo d’água (68,6 L) porque o corpo oscila ao entrar. Com outros líquidos comporta-se como qualquer bloco.
10. **Densidades fixas.** Cada material e cada líquido tem um valor único, sem efeito da temperatura.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/arquimedes/) segue o esquema preveja, observe e explique. Cada atividade leva ao simulador já preparado, de modo que funciona na sala de informática, com tablets ou como tarefa de casa. Pode ser baixada em Word e LibreOffice para ser adaptada.

| Série | Atividades | Tempo sugerido |
| --- | --- | --- |
| 1ª série do Ensino Médio | Antes de começar, atividades 1 a 6, Aplique o que aprendeu, Revise suas ideias e Autoavaliação | Uma aula de 50–55 minutos, ou duas se os problemas forem feitos em sala |
| 9º ano | Atividades 1, 2 e 3, centradas no peso, no empuxo, na normal, na mão e na resultante | Uma aula |
| 2ª série do Ensino Médio | Atividade 2 e Para ir além, como revisão do equilíbrio de translação | 20–25 minutos |

A tabela de “Antes de começar” reúne cinco das ideias prévias da tabela de concepções alternativas. Convém não corrigi-la no início: os alunos voltam a ela em “Revise suas ideias”. Com o bloco já parado, os valores coincidem com os das soluções; se ainda estiver se movendo, diferem alguns newtons.

### Soluções

| Seção | Resposta |
| --- | --- |
| Antes de começar | Todas falsas. a) Depende da densidade, não do peso (atividades 2 e 5). b) Todo corpo submerso recebe empuxo (atividades 3 e 5). c) O empuxo depende do volume submerso, não da profundidade (atividade 3). d) Se flutua em repouso, E = P (atividade 1). e) Depende do líquido (atividades 4 e 6) |
| Atividade 1 | P = 490 N, E = 490 N, 50 L deslocados, “FLUTUA”. Está parado porque a força resultante é nula. 50 L de água têm 50 kg e pesam 490 N, igual ao empuxo. Princípio de Arquimedes: todo corpo imerso em um fluido recebe um empuxo vertical para cima igual ao peso do fluido que desloca |
| Atividade 2 | 50 kg: 0,50 kg/L, 50 L, 490 N, flutua. 80 kg: 0,80 kg/L, 80 L, 784 N, flutua. 100 kg: 1,00 kg/L, 100 L, 980 N, “NEM FLUTUA NEM AFUNDA”. 150 kg: 1,50 kg/L, 100 L, 980 N, afunda (“NO FUNDO”). A fração submersa é ρbloco / ρlíquido. Com 150 kg o bloco já está inteiro dentro e o empuxo máximo é 980 N; no fundo aparece “Normal (fundo)”, N = 1470 − 980 = 490 N |
| Atividade 3 | Empuxo enquanto desce coberto: 980 N. No fundo: 980 N. Face de cima: uns 346 N para baixo. Face de baixo: uns 1326 N para cima. 1326 − 346 = 980 N. Com o bloco seguro e coberto, a qualquer altura: “Empuxo” 980 N e “Mão (para cima)” 490 N (1470 − 980). O empuxo depende do volume submerso e do líquido, não da profundidade: ao descer, as duas forças de pressão crescem igualmente e sua diferença não muda |
| Atividade 4 | 1,00 kg/L: afunda, 100 L, 980 N. 1,50 kg/L: “NEM FLUTUA NEM AFUNDA”, 100 L, 1470 N. 2,00 kg/L: flutua, 75 L, 1470 N. 3,00 kg/L: flutua, 50 L, 1470 N. Quanto mais denso é o líquido, mais pesa cada litro deslocado e menos volume basta para igualar o peso |
| Atividade 5 | Cortiça 0,24 kg/L, P = E = 235 N, flutua. Madeira 0,60, P = E = 588 N, flutua. Alumínio 2,70, P = 2646 N, E = 980 N, afunda. Chumbo 11,34, P = 11 113 N, E = 980 N. Ouro 19,30, P = 18 914 N, E = 980 N. Flutuam os menos densos que a água. Os três metais deslocam os mesmos 100 L de água, então recebem o mesmo empuxo |
| Atividade 6 | Gelo: flutua com 92 L em água doce e 89 L em água do mar (aparece mais no mar), e afunda na gasolina. Plástico: flutua em água doce com 95 L e afunda no óleo. Ferro: afunda em água doce e flutua no mercúrio com uns 58 L. Flutuar depende da densidade do corpo comparada com a do líquido |
| Aplique o que aprendeu | 1) E = 40 L · 1,00 kg/L · 9,8 N/kg = 392 N. 2) V<sub>sub</sub> = 10 · 0,24 / 1,00 = 2,4 L; fica de fora 76 %. 3) P = 29,4 N; E = 1,2 · 1,00 · 9,8 = 11,76 N; afunda; P − E = 17,64 N. 4) V = 2 000 000 kg / 1,025 kg/L ≈ 1 951 000 L ≈ 1951 m³ |
| Para ir além | 1) N = P − E = 1470 − 980 = 490 N. 2) Com 1,03 kg/L afunda se m > 120 L · 1,03 kg/L = 123,6 kg, ou seja, a partir de 124 kg (com 1,025 kg/L, a partir de 123 kg) |
