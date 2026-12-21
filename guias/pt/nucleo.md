# Guia do professor: simulador do núcleo atômico

## Ficha rápida

O simulador do núcleo atômico reúne a radioatividade e a energia nuclear em quatro modos com a mesma tela: o modelo à esquerda, um gráfico em escala no centro e «A conta» e «Pense e comprove» à direita. Em **Desintegrações**, o núcleo emite α, β⁻, β⁺ ou γ, a equação nuclear se completa sozinha e cada emissão é um salto no mapa de nuclídeos, até percorrer a série do urânio-238 ao chumbo-206. Em **Meia-vida**, uma amostra de núcleos que se desintegram ao acaso, de verdade, é comparada com a lei, e amostras são datadas com carbono-14 ou urânio-238. Em **Energia de ligação**, uma balança mostra o defeito de massa e a curva da energia de ligação por núcleon explica por que a fusão e a fissão liberam energia. Em **Reação em cadeia**, o núcleo de um reator com barras de controle e moderador. Os dados são reais (AME2020 e NUBASE2020, 3557 nuclídeos). Seu uso principal é na Física da 3ª série do Ensino Médio, com uma versão para a 1ª série.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/nucleo](https://simulaciencia.es/pt/simuladores/nucleo/) |
| Séries | Física da 3ª série do Ensino Médio (uso principal); 1ª série com o nível ESO |
| Componente | Física |
| Duração sugerida | 15–20 minutos por modo com o simulador projetado; a ficha de atividades ocupa uma ou duas aulas |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada |
| Conhecimentos prévios | Estrutura do átomo, número atômico e de massa, isótopos. Para a 3ª série, E = m · c² e funções exponenciais |
| Acessibilidade | Botões grandes e números escritos no gráfico. «A conta» e «Pense e comprove» podem ser ocultados. A página inteira se ajusta à janela; no celular os painéis se empilham |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

### Desintegrações

Escolhe-se um núcleo e toca-se em α, β⁻, β⁺ ou γ. A equação nuclear se completa sozinha (com as leis de Soddy e Fajans) e o núcleo salta no mapa N–Z: a α desce duas casas em cada eixo, a β⁻ troca um nêutron por um próton. A emissão real do núcleo vem marcada com contorno verde; as demais valem como exercício. «O que faz de verdade» percorre a série do urânio-238 até o chumbo-206. A faixa **«O que a detém?»** coloca lâminas de papel, alumínio e chumbo na frente da fonte. Um desafio, **«Complete a equação»**, pede o número atômico e o de massa do núcleo filho. Com `nivel=eso` a linguagem e as perguntas se adaptam à 1ª série.

### Meia-vida

Uma amostra de 16 a 10 000 núcleos de carbono-14, iodo-131, cobalto-60 ou urânio-238. Cada núcleo é sorteado de verdade: com poucos núcleos a curva se afasta da lei, com muitos ela gruda na lei. É possível repetir tentativas e sobrepô-las, ver a atividade e passar para **«1 µg real»** para ver os becquerels de uma amostra de verdade. **«Datar uma amostra»** propõe madeira de um barco, um osso, uma rocha e um osso de dinossauro (com pegadinha: uma rocha nunca esteve viva e o dinossauro é antigo demais para o carbono-14), e um meteorito com urânio-238.

### Energia de ligação

Uma balança compara a massa dos prótons e nêutrons soltos com a do núcleo: falta massa (defeito de massa), e essa massa é a energia de ligação, E = Δm · c². A curva da energia de ligação por núcleon, desenhada também como um vale, tem o máximo perto do ferro-56 e do níquel-62. **Fusão** (deutério + trítio) e **fissão** (urânio-235) são calculadas por massas e por energias de ligação: os produtos ficam mais abaixo no vale.

### Reação em cadeia

Uma fissão vista de perto (urânio-235 + n → urânio-236 → dois fragmentos + 2 ou 3 nêutrons + energia) e o núcleo de um reator. As **barras de controle** absorvem nêutrons; o **moderador** (água) os freia para que provoquem fissões. O fator k e as fissões por geração dizem se a reação se apaga (k < 1), se mantém (k = 1) ou dispara (k > 1); se dispara, o reator se desliga sozinho. Situações: Ligar, Potência estável, Desligamento e Um núcleo só.

### Compartilhar o simulador já preparado

| Exemplo | O que abre |
| --- | --- |
| `?modo=desint&nuc=C14&nivel=eso` | Desintegrações com o carbono-14, nível ESO |
| `?modo=semivida&iso=C14&n=400&t=1.4` | Meia-vida com 400 núcleos de C-14, em 1,4 meia-vida |
| `?modo=semivida&iso=C14&datar=madera` | Datar a madeira de um barco |
| `?modo=enlace&A=56&ver=fision&valle=1` | Energia de ligação, fissão, curva como vale |
| `?modo=cadena&sit=arrancar&barras=30` | Reator ligando, barras a 30 % |

Outros parâmetros: `laminas`, `fuente`, `reto` (Desintegrações); `sem`, `real` (Meia-vida); `Z` (Energia de ligação); `agua=0` (Reação em cadeia, sem moderador).

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: radioatividade e energia nuclear

*15–16 anos*

O currículo de Madri equivalente não nomeia a energia nuclear de forma explícita; ela se encaixa no bloco E, «A energia no nosso mundo», e na estrutura atômica e nos isótopos. Com `nivel=eso`: o que são as radiações α, β e γ e o que as detém, o que é a meia-vida com o carbono-14 e como funciona uma usina nuclear (fissão, reação em cadeia, barras de controle). Cerca de 30 minutos.

### Física da 3ª série do Ensino Médio: física nuclear

*17–18 anos*

**Conteúdos.** Bloco D, «Física relativística, quântica, nuclear e de partículas»: «Radioatividade natural e outros processos nucleares. Tipos de radiações e desintegração radioativa. Leis de Soddy e Fajans. Núcleos atômicos e estabilidade dos isótopos. O núcleo atômico: forças nucleares e energia de ligação. Reações nucleares. Leis da desintegração radioativa. Atividade de uma amostra radioativa. Efeitos das radiações. Riscos e aplicações no campo da engenharia, da tecnologia e da saúde. Datação de fósseis e medicina nuclear».

**Proposta (duas aulas).**

1. **Desintegrações (20 min).** Leis de Soddy e Fajans com o mapa N–Z; a série do urânio-238 (8 α e 6 β⁻).
2. **Meia-vida (30 min).** O acaso de cada núcleo em comparação com a lei; N = N₀ · e^(−λt), λ = ln 2 / T; atividade; datação.
3. **Energia de ligação (25 min).** Defeito de massa do hélio-4; a curva; por que a fusão de núcleos leves e a fissão de pesados liberam energia.
4. **Reação em cadeia (15 min).** Fator k, barras e moderador.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Depois de uma meia-vida a amostra pesa a metade» | A massa quase não muda: os núcleos se transformam (o C-14 vira N-14) | «Pense e comprove» de Meia-vida |
| «Depois de duas meias-vidas não sobra nada» | Sobra um quarto; a lei é exponencial | A curva em 2 meias-vidas |
| «Dá para saber quando um núcleo vai se desintegrar» | Cada núcleo é obra do acaso; só a amostra grande segue a lei | Amostra de 16 núcleos contra 10 000 |
| «Aquecer uma amostra acelera a desintegração» | A meia-vida não depende da temperatura nem da pressão | «Pense e comprove» |
| «A radiação α é sempre a mais perigosa» | Fora do corpo a pele ou um papel a detém; dentro do corpo é a mais nociva | «O que a detém?» e sua pergunta |
| «O carbono-14 serve para datar dinossauros e rochas» | Só seres que estiveram vivos, e até cerca de 50 000 anos | As pegadinhas de «Datar uma amostra» |
| «Na fissão o núcleo se quebra de uma vez» | O U-235 captura um nêutron, forma-se U-236 e depois ele se parte | A fissão vista de perto |
| «A energia nuclear vem da massa que desaparece totalmente» | Ela é liberada como energia cinética dos fragmentos, que aquece a água | A conta da fissão |
| «O que sai das torres de resfriamento é fumaça radioativa» | É vapor d’água | «Pense e comprove» de Reação em cadeia |
| «A radioatividade é sempre artificial» | Existe radioatividade natural; no corpo há uns 3000 Bq de C-14 | A ajuda |

## Simplificações que convém conhecer

1. **Meias-vidas dos livros.** C-14 5730 anos e U-238 4,47 · 10⁹ anos (a NUBASE dá 5700 e 4,46 · 10⁹), como nos livros didáticos.
2. **Massa nuclear** calculada como massa atômica menos a dos elétrons, sem a pequena energia de ligação dos elétrons.
3. **Reator simples.** O fator k depende só das barras e do moderador; não há venenos, temperatura nem nêutrons atrasados.
4. **Série radioativa resumida.** Percorre-se o ramo principal.
5. **Cores como código.** Prótons e nêutrons são desenhados com cores que eles não têm.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/nucleo/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 1ª série do Ensino Médio | Atividades 1, 2 e 5 e Aplique o que aprendeu (1 e 2) | Uma aula de 50 minutos |
| 3ª série do Ensino Médio | Atividades 1 a 5, Aplique o que aprendeu e Para ir além | Duas aulas |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: a massa quase não muda (atividade 2). b) Falsa: sobra um quarto (atividade 2). c) Falsa: um papel a detém, mas dentro do corpo ela é muito nociva (atividade 1). d) Falsa: o C-14 só serve para restos de seres vivos com menos de cerca de 50 000 anos (atividade 3). e) Verdadeira: os produtos ficam mais abaixo na curva (atividade 4) |
| Atividade 1 | O U-238 emite α: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. O C-14 emite β⁻: ¹⁴₆C → ¹⁴₇N + e⁻ + antineutrino. α: A − 4, Z − 2. β⁻: A igual, Z + 1. O papel detém a α; o alumínio, a β; o chumbo atenua a γ |
| Atividade 2 | Depois de 1 meia-vida sobra a metade; depois de 2, um quarto; depois de 3, um oitavo. Com 16 núcleos a curva se afasta muito da lei; com 10 000 quase coincide. A massa da amostra quase não muda: o C-14 se transforma em N-14 |
| Atividade 3 | Madeira: 25 %, duas meias-vidas, 2 · 5730 = 11 460 anos. Osso: 70 %, cerca de 2950 anos (t = 5730 · log₂(1/0,70)). Rocha: não é possível, nunca esteve viva. Dinossauro: antigo demais, não sobra C-14. Meteorito: 50 % de U-238, 4,47 · 10⁹ anos |
| Atividade 4 | O núcleo de hélio-4 tem menos massa que seus 2 prótons e 2 nêutrons soltos: cerca de 0,030 u, que são cerca de 28 MeV, 7,1 MeV por núcleon. O máximo da curva, cerca de 8,8 MeV por núcleon, está no ferro-56 e no níquel-62. A fusão de núcleos leves e a fissão de pesados levam a núcleos mais estáveis e liberam energia |
| Atividade 5 | Com as barras inseridas k < 1 e a reação se apaga; ao tirá-las k sobe; com k = 1 a potência é estável; com k > 1 ela dispara e o reator se desliga sozinho. Sem moderador os nêutrons vão rápido demais e quase não provocam fissões |
| Aplique o que aprendeu | 1) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. 2) 8 dias são uma meia-vida do I-131: sobram 50 mg; depois de 24 dias (3 meias-vidas), 12,5 mg. 3) Do U-238 ao Pb-206: A cai 32, 8 α; Z cai 16 pelas α e deve cair só 10, então há 6 β⁻. 4) λ = ln 2 / 5730 = 1,21 · 10⁻⁴ ano⁻¹ |
| Para ir além | 1) Δm = 2 · 1,00728 + 2 · 1,00866 − 4,00151 = 0,0304 u; E = 0,0304 · 931,5 = 28,3 MeV. 2) Uma fissão de U-235 libera cerca de 200 MeV, cerca de 0,85 MeV por núcleon; a fusão D + T, 17,6 MeV, cerca de 3,5 MeV por núcleon: a fusão libera mais por unidade de massa. 3) A = λ · N; com 1 µg de C-14 (4,3 · 10¹⁶ núcleos), λ = ln 2 / (5730 · 3,16 · 10⁷ s) = 3,8 · 10⁻¹² s⁻¹ e A ≈ 1,6 · 10⁵ Bq |
