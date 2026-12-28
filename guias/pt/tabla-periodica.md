# Guia do professor: a tabela da SimulaCiencia

## Ficha rápida

A tabela da SimulaCiencia é uma tabela periódica interativa pensada para ser projetada na aula: toca-se um grupo, um período ou uma casa e a tabela apaga o resto e explica, em tamanho grande e com desenhos, por que é assim. Tem cinco vistas: **Famílias** (com os blocos s, p, d e f e a escada de metais e não metais), **Estado** a qualquer temperatura, **Descoberta** ano a ano com as lacunas de Mendeleiev, **No dia a dia** (usos, o celular por dentro e o risco de abastecimento) e **Outras tabelas** (a tabela longa, os isótopos, a origem dos elementos e seis tabelas históricas). Não substitui os simuladores de configuração eletrônica ou de propriedades periódicas: é a porta de entrada. O uso principal é no 8º e no 9º ano, e acompanha até o Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/tabla-periodica](https://simulaciencia.es/pt/simuladores/tabla-periodica/) |
| Séries | 8º e 9º ano (uso principal); 1ª e 2ª séries do Ensino Médio |
| Componente | Ciências; Química no Ensino Médio |
| Duração sugerida | Alguns minutos cada vez que for preciso na aula; a ficha de atividades ocupa uma aula |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada. No celular a tabela é dividida em duas metades |
| Conhecimentos prévios | Nenhum para o 8º ano: prótons, nêutrons e elétrons são apresentados ao tocar o número atômico |
| Acessibilidade | Quatro temas visuais na engrenagem (SimulaCiencia, Escuro, Claro e Alto contraste) e tela cheia. Casas grandes, pensadas para serem lidas do fundo da sala. As explicações fecham com ✕ ou Esc. Os giros ao mudar de vista respeitam «reduzir movimento» |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

Os números de cima são os **grupos** e os da esquerda, os **períodos**. Ao tocar um, a tabela apaga o resto e o explica:

- **Um grupo**: o que seus elementos têm em comum. O cartão é honesto: leva um selo que diz se eles se parecem muito (grupos 1, 2, 17 e 18), um pouco ou pouco, uma manchete com suas propriedades e o que sempre se repete: «N elétrons na última camada → a mesma fórmula», com a linha de fórmulas de seus óxidos ou hidretos. Os grupos 3 a 12 são explicados juntos, como bloco d.
- **Um período**: por que os elementos estão colocados assim. Nos períodos 1 a 3 aparece o átomo de cada elemento embaixo da sua casa, com suas camadas; nos demais, um cartão. O período é a camada mais alta ocupada.
- **Uma casa**: a ficha do elemento, em que se toca cada dado. O número atômico («tem N prótons no núcleo; se tivesse outro número, seria outro elemento»), o símbolo, a massa atômica, os elétrons por camada e a configuração (pelo diagrama de Linus Pauling, com aviso quando o átomo real é uma exceção), seu estado, quem o descobriu e seu uso.

### As cinco vistas

| Vista | O que mostra |
| --- | --- |
| Famílias | Cores por famílias. «Blocos s, p, d, f» colore pelo orbital que está sendo preenchido, com as cores de Configuração eletrônica. A linha em escada separa metais e não metais. Disposição da IUPAC: lutécio e laurêncio no grupo 3. Do 104 em diante, borda tracejada: propriedades previstas, não medidas |
| Estado | Sólido, líquido ou gás à temperatura do termômetro (de −273 a 6000 °C) e a 1 atm, com partículas que se movem mais rápido ao aquecer. Atalhos para 25, 37, 100 e 1538 °C. Escala comprimida. O hélio não se solidifica a 1 atm; o carbono e o arsênio sublimam; o astato, o frâncio e os do 100 em diante nunca puderam ser medidos |
| Descoberta | Move-se o ano e os elementos aparecem conforme foram descobertos ou isolados. Em 1869, as lacunas que Mendeleiev deixou (escândio, gálio, germânio e tecnécio). Cada casa traz a bandeira do país atual onde foi descoberto; na Espanha, o tungstênio (irmãos Elhuyar, 1783) e a platina (Antonio de Ulloa, 1748) |
| No dia a dia | Um uso cotidiano de cada elemento (usos), o que há dentro de um celular (celular) e o risco de abastecimento de 1 a 10 (risco, do Serviço Geológico Britânico, reunido pela Royal Society of Chemistry) |
| Outras tabelas | Em miniatura, e ampliam com ⤢: a tabela longa de 32 colunas, a dos isótopos (cerca de 3100 núcleos com sua meia-vida), a origem dos elementos (Big Bang, estrelas, supernovas, colisões de estrelas de nêutrons…) e seis tabelas históricas: tríades de Döbereiner, parafuso telúrico de Chancourtois, oitavas de Newlands, Mendeleiev 1869, Meyer e Moseley |

O botão ? abre «Como usar a tabela» e «Pense e confira», com quatro perguntas: se ela está ordenada por massa, se o hidrogênio é um metal alcalino, se todos os metais são sólidos e se um isótopo é outro elemento.

### Desafios

1. Abra a explicação de um grupo e a de um período.
2. Encontre uma temperatura em que o bromo já é gás e o mercúrio continua líquido.
3. Viaje até 1869 e toque as lacunas que Mendeleiev deixou.

Ficam salvos no navegador, sem enviar nada.

### Compartilhar o simulador já preparado

O botão 🔗 copia um endereço com o que está na tela. Também pode ser escrito à mão:

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `vista=` | `familias`, `estado`, `descubrimiento`, `diaria` ou `otras` | …/tabla-periodica/?vista=estado |
| `grupo=`, `periodo=` | Abre a explicação de um grupo (1–18) ou de um período (1–7) | `grupo=17` |
| `z=` ou `elemento=` | Abre a ficha de um elemento, por número, símbolo ou nome em espanhol | `elemento=w` |
| `dato=` | Na ficha, o dado explicado: `z`, `masa`, `simbolo`, `niveles`, `estado`, `desc` ou `uso` | `z=6&dato=masa` |
| `t=` | Temperatura em °C na vista Estado | `vista=estado&t=37` |
| `anio=` | Ano na vista Descoberta | `vista=descubrimiento&anio=1869` |
| `modo=` | No dia a dia: `usos`, `movil` ou `riesgo` | `vista=diaria&modo=movil` |
| `bloques=1`, `metales=0` | Cores por blocos; tirar a escada de metais | |
| `tabla=` | Abre ampliada outra tabela: `larga`, `isotopos`, `origen`, `triadas`, `tornillo`, `octavas`, `m1869`, `meyer` ou `moseley` | `tabla=moseley` |
| `retos=1` | Abre o painel de desafios | |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 8º ano: o que é a tabela e como se lê

*13–14 anos · Ensino Fundamental*

**Conteúdos.** Bloco B, «A matéria»: «Introdução à tabela periódica dos elementos químicos. Números atômicos. Átomos e moléculas: substâncias simples e compostas de uso frequente».

**Proposta (30 min).** Tocar o número atômico de um elemento: o número de prótons é a sua identidade. Percorrer a escada de metais e não metais. Tocar o grupo 1 e o 18: parecem-se muito. Em Estado, subir o termômetro até 37 °C: o gálio e o césio derretem. No dia a dia, abrir o celular por dentro.

### 9º ano: isótopos, massa atômica e propriedades

*14–15 anos · Ensino Fundamental*

**Conteúdos.** Bloco B: «Estrutura atômica da matéria. Isótopos. Tabela periódica e propriedades dos elementos. Átomos e íons. Massa atômica e massa molecular».

**Proposta (50 min).** A ficha do elemento: massa atômica e por que não é um número inteiro (média dos isótopos), com a tabela dos isótopos. Os grupos 1, 2 e 17 com suas fórmulas repetidas: os mesmos elétrons na última camada. Descoberta: 1869 e as lacunas de Mendeleiev. A tabela de Moseley e o par telúrio–iodo para ver que se ordena por número atômico, não por massa.

### 1ª série do Ensino Médio: configuração e posição

*15–16 anos*

Tocar um período para ver que ele é a camada mais alta ocupada, e «Blocos s, p, d, f» para relacionar a posição com o último subnível preenchido. Continuar com o simulador de Configuração eletrônica.

### 2ª série do Ensino Médio: história da tabela

*16–17 anos*

**Conteúdos.** Bloco A: «Primeiras tentativas de classificação dos elementos químicos: as tríades de Döbereiner e as oitavas de Newlands, entre outras. Classificações periódicas de Mendeleiev e Meyer. A tabela periódica atual».

**Proposta.** Percorrer as seis tabelas históricas de Outras tabelas, em ordem, e discutir o que cada uma trouxe e no que falhou. Comparar Mendeleiev 1869 com a vista Descoberta em 1869.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «A tabela está ordenada por massa» | Por número atômico | O telúrio (127,6) vem antes do iodo (126,9) e o cobalto antes do níquel. Tabela de Moseley |
| «Todos os elementos de um grupo se parecem muito» | Muito só nos grupos 1, 2, 17 e 18; pouco no 14 e nos de transição. O que sempre se repete é a fórmula de seus compostos | O selo de cada cartão de grupo e sua linha de fórmulas |
| «O hidrogênio é um metal alcalino» | Está no grupo 1 por causa do seu elétron (1s¹), mas é um gás não metálico | Tocar o «1» de cima |
| «Todos os metais são sólidos» | O mercúrio é líquido a 25 °C; a 37 °C, também o gálio e o césio | Estado a 37 °C |
| «Um isótopo é outro elemento» | É o mesmo elemento com outro número de nêutrons | Tabela dos isótopos: cada linha é um elemento |
| «A massa atômica é o número de prótons mais nêutrons» | É a média das massas dos seus isótopos, ponderada pela abundância | A ficha do cloro: 35,45 |
| «Os elétrons giram em órbitas» | Estão espalhados em nuvens; as coroas são zonas de probabilidade | Os átomos do cartão do período |
| «Os elementos foram todos inventados ao mesmo tempo» | Foram sendo descobertos ao longo de séculos, e a tabela tinha lacunas | Descoberta, movendo o ano |

## Simplificações que convém conhecer

1. **Estado a 1 atm.** Os pontos de fusão e de ebulição são à pressão normal. A escala de temperatura está comprimida.
2. **Partículas em Estado.** As partículas ilustram o modelo cinético com colisões elásticas; não são as do elemento concreto.
3. **Configuração pelo diagrama de Pauling.** A ficha dá a configuração pelo diagrama e avisa quando o átomo real é uma exceção.
4. **Origem dos elementos aproximada**, segundo Jennifer Johnson (2019).
5. **Propriedades de grupo simplificadas.** As manchetes de cada grupo são orientativas; os grupos 3 a 12 são explicados juntos.
6. **Datas de descoberta.** Toma-se o ano em que o elemento foi descoberto ou isolado, ou em que seu composto foi identificado, quando isso aconteceu antes. Algumas datas são discutidas (o vanádio foi encontrado antes por del Río no México em 1801, mas ele se retratou).

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/tabla-periodica/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 8º ano | Atividades 1 a 4 e Aplique o que aprendeu (1 a 3) | Uma aula de 50 minutos |
| 9º ano | Atividades 1 a 6, desafios e Aplique o que aprendeu | Uma aula de 50 minutos |
| 2ª série do Ensino Médio | Para ir além | 20 minutos |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: por número atômico (atividade 6). b) Falsa: o mercúrio é líquido (atividade 3). c) Falsa: parecem-se muito em alguns grupos e pouco em outros (atividade 2). d) Verdadeira: é o número de prótons (atividade 1). e) Falsa: é o mesmo elemento com outros nêutrons (atividade 5) |
| Atividade 1 | O número atômico é o número de prótons do núcleo. Carbono: 6 prótons; oxigênio: 8; ferro: 26. Se mudasse, seria outro elemento. Num átomo neutro há tantos elétrons quanto prótons |
| Atividade 2 | Grupo 1 (metais alcalinos, exceto o hidrogênio): 1 elétron na última camada, fórmulas como Li₂O, Na₂O, K₂O; parecem-se muito. Grupo 17 (halogênios): 7 elétrons na última camada, HF, HCl, HBr, HI; parecem-se muito. Grupo 14: 4 elétrons, CO₂, SiO₂…; parecem-se pouco (o carbono é não metal e o estanho e o chumbo, metais) |
| Atividade 3 | A 25 °C: líquidos, o bromo e o mercúrio; gases, H, He, N, O, F, Ne, Cl, Ar, Kr, Xe, Rn. A 37 °C derretem também o gálio e o césio. A 100 °C o bromo já é gás (ferve a 59 °C) e o mercúrio continua líquido (ferve a 357 °C) |
| Atividade 4 | Usos variáveis conforme o elemento escolhido. Dentro do celular há mais de 40 elementos (índio da tela, lítio e cobalto da bateria, neodímio dos ímãs…). Um risco de abastecimento alto indica poucos países produtores ou muita demanda |
| Atividade 5 | O carbono tem isótopos com 6, 7 e 8 nêutrons (carbono-12, 13 e 14); o 14 é radioativo. São o mesmo elemento porque têm 6 prótons. A massa atômica (12,011) é a média dos isótopos conforme a abundância |
| Atividade 6 | Em 1869 faltavam, entre outros, o escândio, o gálio e o germânio, que Mendeleiev previu (eka-boro, eka-alumínio, eka-silício); foram descobertos em 1879, 1875 e 1886. O telúrio (127,6) vem antes do iodo (126,9) embora seja mais pesado: a tabela é ordenada por número atômico (52 e 53), como Moseley mostrou |
| Aplique o que aprendeu | 1) 11 prótons, período 3, grupo 1: sódio. 2) Metais: Na, Fe, Hg; não metais: S, Cl, O; o Hg é metal e líquido. 3) Têm os mesmos elétrons na última camada. 4) O argônio (39,95) é mais pesado que o potássio (39,10), mas vem antes porque tem menos prótons: 18 contra 19 |
| Para ir além | Döbereiner agrupou elementos de três em três (a massa do central é a média); Newlands viu que as propriedades se repetiam a cada oito, mas falhou com os elementos pesados; Mendeleiev deixou lacunas e previu propriedades; Meyer viu o mesmo ao mesmo tempo com os volumes atômicos; Moseley ordenou por número atômico com os raios X |
