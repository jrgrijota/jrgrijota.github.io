# Guia do professor: prática de laboratório “Titulação ácido-base”

## Ficha rápida

Prática de laboratório simulada em que os alunos ambientam e enchem uma bureta de 25 mL com NaOH 0,1000 mol/L, medem 10,00 mL de ácido com uma pipeta volumétrica e o titulam com fenolftaleína até o rosa-claro, para calcular a concentração do ácido. Com `curso=bach`, acompanham também a titulação de um vinagre com um pHmetro, desenham a curva de pH e calculam sua acidez. As vistas ampliadas mostram o que no quadro não se vê: o menisco com o olho na sua altura, a bolha sob a torneira, a gota que fica pendurada na ponta e o rastro rosa que some ao agitar. Não é uma explicação projetada, mas uma prática que cada aluno ou cada dupla realiza, com os erros de técnica e suas consequências. Seu uso principal é na 1ª e na 3ª série do Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-valoracion](https://simulaciencia.es/pt/simuladores/practica-valoracion/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-valoracion](https://simulaciencia.es/pt/roteiros/practica-valoracion/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 1ª série, 2ª série (estequiometria) e 3ª série do Ensino Médio |
| Componente | Química (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos por nível |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e calculadora |
| Conhecimentos prévios | Concentração em quantidade de matéria, balanceamento de reações e cálculos com mols. Com `curso=bach`, pH e ácidos fortes e fracos |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada objeto) |

## Como a prática funciona

Na bancada há óculos de proteção, uma bureta de 25 mL no seu suporte com funil e torneira, um frasco de NaOH 0,1000 mol/L, uma pipeta volumétrica de 10 mL com sua pera, o frasco do ácido, erlenmeyers, uma pisseta, um conta-gotas de fenolftaleína e um béquer de descarte. Com `curso=bach`, com o vinagre, um pHmetro com soluções-tampão de pH 7 e 4 e um agitador magnético.

Vistas ampliadas: **menisco, 10 vezes maior** (o número está gravado no vidro e lê-se o fundo da meia-lua), **torneira e ponta, 4 vezes maiores** (a bolha de ar, a gota pendurada e a meia gota) e **erlenmeyer, 3 vezes maior** (o rastro rosa que some ao agitar e que, perto do fim, demora cada vez mais a sumir). A torneira é aberta arrastando-a: o NaOH sai em gotas de 0,05 mL ou em jato.

### Dois níveis e três problemas guiados

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos com um caderno na tela | Um técnico revisa cada valor, a técnica (ambientar, purgar, tirar o funil, não soprar a pipeta) e o cálculo |
| Livre (com roteiro) | Seguem o roteiro dos alunos com seu frasco numerado (de 1 a 30) | Nada. O professor corrige com a chave deste guia |

Problemas do nível guiado:

- **A (`curso=eso`):** HCl 0,1075 mol/L, equivalência em 10,75 mL. Titulação com fenolftaleína: ambientar e encher a bureta, tirar o funil e purgar a ponta, medir 10,00 mL de ácido, acrescentar uns 25 mL de água e três gotas de indicador, titulação preliminar, titulação fina gota a gota e repetir até dois volumes que difiram menos de 0,10 mL.
- **B (`curso=bach`):** vinagre diluído 1:10 pelo técnico (0,1023 mol/L; 6,14 g/100 mL no vinagre sem diluir; equivalência em 10,23 mL) com pHmetro: calibrar com as soluções-tampão, anotar o pH de 1 em 1 mL longe do salto e de 0,10 em 0,10 mL perto dele, procurar o ponto de equivalência na curva (pH ≈ 8,5) e calcular a acidez para compará-la com o rótulo (6 %).
- **C (`curso=bach`):** H₂SO₄ 0,0516 mol/L, diprótico: equivalência em 10,32 mL.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Não ambientar a bureta com NaOH | A água que ficou dilui o NaOH: gasta-se mais volume e a concentração do ácido sai alta |
| Deixar a bolha sob a torneira | O ar que sai é contado como volume gasto: sai alta |
| Esquecer o funil na bureta | Pinga NaOH durante a titulação e a leitura não é confiável |
| Soprar a última gota da pipeta | Há mais de 10,00 mL de ácido |
| Ler o menisco pela borda ou com o olho alto ou baixo | Erro de paralaxe de alguns centésimos de mL |
| Ler a bureta como uma proveta (subtraindo de 25) | O 0 fica em cima; o técnico avisa |
| Passar do rosa-claro | Volume a mais; é preciso repetir |
| Deixar a gota na parede do erlenmeyer | Ela não reagiu: é lavada com a pisseta |
| Uma única medida | Não se sabe quanto confiar: é preciso repetir até duas que difiram menos de 0,10 mL |
| Esquecer que o H₂SO₄ é diprótico | A concentração sai o dobro da real |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-valoracion/?nivel=libre |
| `problema=N` | Problema: A, B ou C no guiado; de 1 a 30 no livre | …/practica-valoracion/?nivel=guiada&curso=bach&problema=B |
| `fijo=1` | Não deixa trocar de problema | …/practica-valoracion/?nivel=libre&problema=7&fijo=1 |
| `curso=eso` ou `bach` | `eso`: problema A. `bach`: problemas B e C | …/practica-valoracion/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-valoracion/?tema=claro |

## Chave dos frascos

Para corrigir o nível livre. Cada frasco traz a fórmula do ácido no rótulo, mas não sua concentração. Com NaOH 0,1000 mol/L e 10,00 mL de ácido, o volume de equivalência é V = nº de H · c · 10,00 / 0,1000. Uma boa titulação deve ficar a menos de 0,10 mL desse volume (com fenolftaleína o rosa aparece uma ou duas gotas depois da equivalência).

| Frasco | Ácido | c (mol/L) | Volume de equivalência (mL) |
| --- | --- | --- | --- |
| 1 | HCl | 0,0600 | 6,00 |
| 2 | CH₃COOH | 0,1337 | 13,37 |
| 3 | H₂SO₄ | 0,0416 | 8,32 |
| 4 | HCl | 0,0768 | 7,68 |
| 5 | CH₃COOH | 0,1183 | 11,83 |
| 6 | H₂SO₄ | 0,0513 | 10,26 |
| 7 | HCl | 0,0863 | 8,63 |
| 8 | CH₃COOH | 0,1202 | 12,02 |
| 9 | H₂SO₄ | 0,0602 | 12,04 |
| 10 | HCl | 0,1034 | 10,34 |
| 11 | CH₃COOH | 0,1148 | 11,48 |
| 12 | H₂SO₄ | 0,0554 | 11,08 |
| 13 | HCl | 0,1253 | 12,53 |
| 14 | CH₃COOH | 0,0794 | 7,94 |
| 15 | H₂SO₄ | 0,0450 | 9,00 |
| 16 | HCl | 0,1166 | 11,66 |
| 17 | CH₃COOH | 0,1158 | 11,58 |
| 18 | H₂SO₄ | 0,0322 | 6,44 |
| 19 | HCl | 0,1147 | 11,47 |
| 20 | CH₃COOH | 0,0974 | 9,74 |
| 21 | H₂SO₄ | 0,0669 | 13,38 |
| 22 | HCl | 0,1246 | 12,46 |
| 23 | CH₃COOH | 0,0698 | 6,98 |
| 24 | H₂SO₄ | 0,0505 | 10,10 |
| 25 | HCl | 0,1339 | 13,39 |
| 26 | CH₃COOH | 0,1151 | 11,51 |
| 27 | H₂SO₄ | 0,0558 | 11,16 |
| 28 | HCl | 0,1062 | 10,62 |
| 29 | CH₃COOH | 0,1330 | 13,30 |
| 30 | H₂SO₄ | 0,0663 | 13,26 |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: a neutralização

*15–16 anos*

**Conteúdos.** Bloco C, «A mudança»: «Cálculos estequiométricos», «Descrição qualitativa de reações químicas de interesse: reações de combustão, neutralização […]». Bloco A: «Uso adequado do material de laboratório e dos instrumentos de medida».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: “Se o erlenmeyer ficar rosa, eu passei do ponto?”. Nível guiado com o problema A em duplas, com a titulação preliminar e duas finas. Fechamento: a água acrescentada ao erlenmeyer muda o resultado?

### 2ª série do Ensino Médio: estequiometria em solução

*16–17 anos*

**Conteúdos.** Bloco B, «Reações químicas»: cálculos estequiométricos com soluções. O problema C (ácido diprótico) obriga a usar a reação balanceada. Em outra aula, o nível livre com um frasco diferente para cada aluno.

### 3ª série do Ensino Médio: volumetrias e curvas de pH

*17–18 anos*

**Conteúdos.** Bloco B, «Reações químicas», 4. Reações ácido-base: «Ácidos e bases fortes e fracos», «Caráter ácido ou básico de soluções em que ocorre a hidrólise de um sal», «Reações entre ácidos e bases. Conceito de neutralização. Volumetrias ácido-base».

**Proposta de aula.** Problema B com o pHmetro: a curva do vinagre, o ponto de equivalência em pH ≈ 8,5 (hidrólise do acetato) e a fenolftaleína, que muda em pH 8,2 dentro do salto. Compara-se com a curva de um ácido forte (equivalência em pH 7). A acidez do vinagre: 1,023 mol/L · 60,05 g/mol = 61,4 g/L = 6,14 g/100 mL, que bate com os 6 % do rótulo.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Técnica | Ambienta a bureta com NaOH, purga a ponta, tira o funil, ambienta a pipeta com o ácido e não a sopra |
| Leituras | Bureta lida pelo fundo do menisco, com duas casas decimais (por exemplo, 10,75 mL) |
| Repetição | Dois volumes que diferem menos de 0,10 mL |
| Cálculo | Reação balanceada, mols de NaOH, proporção molar e concentração com quatro algarismos |
| Resultado | Volume a menos de 0,10 mL do da chave |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “A bureta se lê como uma proveta” | O 0 fica em cima: o gasto é a leitura final menos a inicial | O técnico avisa se subtrair de 25 |
| “A água do erlenmeyer muda o resultado” | Não muda os mols de ácido | Pergunta depois de medir, com os próprios dados |
| “Se ficou rosa, passei do ponto” | A fenolftaleína muda em pH 8,2, dentro do salto: o rosa-claro é o ponto final | A curva de pH com a cor |
| “Na equivalência o pH é 7” | Só com ácido e base fortes; com vinagre, pH ≈ 8,5 | Curva do problema B |
| “Uma medida basta” | É preciso repetir até duas que difiram menos de 0,10 mL | Passo 7 |
| “O ácido sulfúrico gasta o mesmo que o clorídrico” | É diprótico: cada mol gasta dois de NaOH | Problema C |

## Simplificações que convém conhecer

1. **pH por balanço de cargas** resolvido numericamente, com K<sub>a</sub> = 1,75 · 10⁻⁵ para o acético e K<sub>a2</sub> = 1,2 · 10⁻² para o sulfúrico, sem coeficientes de atividade.
2. **Fenolftaleína** com pK aparente 9,3; a cor segue a fração da forma básica e a quantidade de indicador.
3. **NaOH exato** a 0,1000 mol/L, sem carbonatação.
4. **Mistura** mais ou menos rápida conforme se agita; o rastro rosa é um modelo simples.
