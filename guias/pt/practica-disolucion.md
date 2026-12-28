# Guia do professor: prática de laboratório “Preparar uma solução”

## Ficha rápida

Prática de laboratório simulada em que os alunos preparam uma solução de sulfato de cobre(II) de concentração conhecida: calculam a massa, pesam com a espátula sobre um vidro de relógio tarado, dissolvem em um béquer, passam para um **balão volumétrico** com um funil enxaguando três vezes, aferem gota a gota e homogeneízam. Tudo é pego e arrastado, como no laboratório, e os erros não são bloqueados: podem ser cometidos e deixam marcas (cristais no vidro de relógio, gotas azuis no béquer, poça se for vertido sem funil, cor em camadas se o balão não for invertido). Seu uso principal é o 9º ano e a 1ª série do Ensino Médio (concentração em g/L) e a 2ª série (concentração em mol/L).

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-disolucion](https://simulaciencia.es/pt/simuladores/practica-disolucion/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-disolucion](https://simulaciencia.es/pt/roteiros/practica-disolucion/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 9º ano e 1ª série do Ensino Médio; 2ª série com concentração em mol/L e incerteza |
| Componente | Ciências (Ensino Fundamental); Química (Ensino Médio) |
| Duração sugerida | Uma aula de 50 minutos |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e calculadora |
| Conhecimentos prévios | Concentração em g/L; na 2ª série, mol e massa molar |
| Acessibilidade | Funciona com mouse ou com o dedo; com o teclado aparecem botões para cada ação. No celular a bancada é vista por partes (Pesar e Balão) e desliza com o dedo |

## Como a prática funciona

Na bancada há óculos, uma balança de 0,01 g com ON e TARA, o frasco de CuSO₄·5H₂O (249,69 g/mol), uma espátula, um vidro de relógio, um béquer, um bastão de vidro, uma pisseta, um funil na sua prateleira, um balão volumétrico tampado (50, 100 ou 250 mL, classe A), um conta-gotas e um olho que se arrasta para olhar a marca na vista ampliada 5 vezes: uma só linha se o olho está na altura dela e uma elipse se não está.

- A **espátula** pega mais quanto mais é afundada; sobre o vidro de relógio, ela despeja ao ser abaixada e solta cristal por cristal se for movida de um lado para o outro.
- A **pisseta** joga água ao aproximar sua ponta do béquer, do vidro de relógio ou da boca do balão.
- O **béquer** é vertido levando-o até a boca do balão. O **conta-gotas** é deixado sobre a boca e solta uma gota (0,05 mL) cada vez que é tocado.
- Com a tampa colocada, o balão é invertido arrastando-o para um lado.
- Se você passar da marca ao aferir, não há conserto: é preciso recomeçar com ↺.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador confere |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos com o porquê de cada um e um caderno. Encomendas A (100 mL), B (250 mL) e C (50 mL) | O caderno confere cada dado (valor, algarismos e unidade). No final, o técnico mede a solução e diz quanto soluto chegou ao balão, como ficou a aferição e se ela está homogênea |
| Livre (com roteiro) | Seguem o roteiro dos alunos com sua encomenda numerada (de 1 a 30) | Nada durante a prática. O botão «Entregar ao técnico» dá a concentração real da solução preparada |

Os oito passos são: calcular a massa de soluto; óculos, luvas e tarar o vidro de relógio; pesar o soluto aos poucos (vale ficar perto, ± 2 %); despejar no béquer e dissolver com pouca água; passar para o balão e enxaguar três vezes; aferir gota a gota; tampar e inverter dez vezes; calcular a concentração com a massa realmente pesada e rotular.

No Ensino Fundamental e na 1ª série a concentração é em g/L (gramas de cristais por litro). Na 2ª série, em mol/L com a massa molar do sal hidratado, e com sua incerteza.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Volume em mL ao calcular a massa | A massa sai mil vezes maior |
| Usar a massa molar do CuSO₄ anidro (159,6 g/mol) | A concentração sai 36 % mais baixa: o sal contém água de hidratação |
| Não tarar o vidro de relógio | O vidro é pesado junto com o soluto |
| Não lavar o vidro de relógio ao despejar | Fica grudado entre 2 e 4 % do soluto |
| Dissolver no balão | O balão não é para dissolver: mede um único volume a 20 °C |
| Não enxaguar o béquer três vezes | O que fica no béquer não chega ao balão: concentração baixa |
| Verter sem funil | Poça: perde-se solução |
| Aferir com o olho acima ou abaixo | A marca aparece como uma elipse e o volume sai errado |
| Passar da marca | Concentração baixa; não é possível tirar água: é preciso recomeçar |
| Não inverter o balão | Cor em camadas: embaixo está mais concentrada que em cima |
| Calcular c com a massa que se queria pesar | É preciso usar a que foi realmente pesada |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-disolucion/?nivel=libre |
| `encargo=N` | Encomenda: A, B ou C no guiado; de 1 a 30 no livre | …/practica-disolucion/?nivel=libre&encargo=7 |
| `curso=eso` ou `bach` | `eso`: g/L. `bach`: mol/L com incerteza | …/practica-disolucion/?nivel=guiada&curso=bach |

## Chave das encomendas

Para corrigir o nível livre. A massa a pesar é m = c · V em g/L e m = c · V · 249,69 g/mol em mol/L, com V em litros. A pesagem vale se ficar a ± 2 % e a concentração é calculada com a massa realmente pesada. Também é dada a massa do vidro de relógio, caso o aluno esqueça de tarar.

| Encomenda | Balão (mL) | `eso`: c (g/L) | `eso`: massa (g) | `bach`: c (mol/L) | `bach`: massa (g) | Vidro de relógio (g) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 100 | 30 | 3,00 | 0,120 | 3,00 | 27,60 |
| 2 | 250 | 16 | 4,00 | 0,0600 | 3,75 | 28,30 |
| 3 | 50 | 36 | 1,80 | 0,160 | 2,00 | 27,85 |
| 4 | 100 | 22 | 2,20 | 0,0800 | 2,00 | 28,55 |
| 5 | 250 | 24 | 6,00 | 0,0800 | 4,99 | 28,10 |
| 6 | 100 | 35 | 3,50 | 0,150 | 3,75 | 27,65 |
| 7 | 50 | 44 | 2,20 | 0,180 | 2,25 | 28,35 |
| 8 | 250 | 12 | 3,00 | 0,0400 | 2,50 | 27,90 |
| 9 | 100 | 18 | 1,80 | 0,0900 | 2,25 | 28,60 |
| 10 | 100 | 28 | 2,80 | 0,110 | 2,75 | 28,15 |
| 11 | 250 | 18 | 4,50 | 0,0700 | 4,37 | 27,70 |
| 12 | 50 | 32 | 1,60 | 0,140 | 1,75 | 28,40 |
| 13 | 100 | 32 | 3,20 | 0,130 | 3,25 | 27,95 |
| 14 | 250 | 14 | 3,50 | 0,0900 | 5,62 | 28,65 |
| 15 | 100 | 26 | 2,60 | 0,140 | 3,50 | 28,20 |
| 16 | 50 | 48 | 2,40 | 0,220 | 2,75 | 27,75 |
| 17 | 100 | 38 | 3,80 | 0,0700 | 1,75 | 28,45 |
| 18 | 250 | 22 | 5,50 | 0,110 | 6,87 | 28,00 |
| 19 | 100 | 24 | 2,40 | 0,160 | 4,00 | 28,70 |
| 20 | 50 | 52 | 2,60 | 0,240 | 3,00 | 28,25 |
| 21 | 250 | 26 | 6,50 | 0,100 | 6,24 | 27,80 |
| 22 | 100 | 34 | 3,40 | 0,170 | 4,24 | 28,50 |
| 23 | 100 | 16 | 1,60 | 0,0600 | 1,50 | 28,05 |
| 24 | 250 | 28 | 7,00 | 0,120 | 7,49 | 27,60 |
| 25 | 50 | 56 | 2,80 | 0,260 | 3,25 | 28,30 |
| 26 | 100 | 42 | 4,20 | 0,180 | 4,49 | 27,85 |
| 27 | 250 | 32 | 8,00 | 0,130 | 8,11 | 28,55 |
| 28 | 100 | 36 | 3,60 | 0,190 | 4,74 | 28,10 |
| 29 | 50 | 60 | 3,00 | 0,280 | 3,50 | 27,65 |
| 30 | 100 | 44 | 4,40 | 0,210 | 5,24 | 28,35 |

Encomendas do nível guiado: A (100 mL; 25,0 g/L ou 0,100 mol/L; 2,50 g nos dois casos), B (250 mL; 20,0 g/L → 5,00 g ou 0,0500 mol/L → 3,12 g) e C (50 mL; 40,0 g/L → 2,00 g ou 0,200 mol/L → 2,50 g).

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE da Comunidade de Madri, em tradução própria.

### 9º ano do Ensino Fundamental: misturas e soluções

*14–15 anos · Ensino Fundamental*

**Conteúdos.** Bloco B, «A matéria»: «Realização de experimentos de forma guiada relacionados com os sistemas materiais […]. Misturas e soluções. Concentração».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: «Se quero 100 mL de solução com 25 g/L, coloco 2,5 g de sal em 100 mL de água?» Nível guiado com a encomenda A, em duplas. Fechamento com a pergunta da metade da solução: se metade for colocada em outro béquer, qual é a sua concentração?

### 1ª série do Ensino Médio: preparar soluções com precisão

*15–16 anos*

**Conteúdos.** Bloco B, «A matéria»: «Sistemas materiais: resolução de problemas e situações de aprendizagem diversas sobre as soluções […]. Soluções». Nível livre com o roteiro e uma encomenda diferente para cada aluno.

### 2ª série do Ensino Médio: concentração em mol/L

*16–17 anos*

**Conteúdos.** Bloco B, «Reações químicas»: «Conceito de mol. […] Massa molar», «Concentração de uma solução: concentração em massa, concentração em quantidade de matéria e fração molar».

Com `curso=bach`, a massa sai de m = c · V · M com a massa molar do sal hidratado (249,69 g/mol) e a concentração é dada com sua incerteza, que combina a da balança (± 0,01 g) e a do balão (± 0,10 mL no de 100 mL). Por exemplo, 2,50 g em 100 mL dão 0,1001 ± 0,0004 mol/L.

## Avaliação

| Critério | O que observar |
| --- | --- |
| Cálculo prévio | Massa com o volume em litros e, em mol/L, com a massa molar do sal hidratado |
| Pesagem | Vidro de relógio tarado e massa a ± 2 % da calculada |
| Transferência | Dissolve no béquer, usa o funil e enxágua três vezes |
| Aferição | Gota a gota, com o olho na altura da marca e sem passar dela |
| Homogeneização | Tampa e inverte o balão |
| Resultado | Concentração calculada com a massa pesada, com sua unidade, e coerente com a que o técnico dá |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Dissolve-se a massa no volume de água pedido» | Dissolve-se e completa-se até o volume de solução, no balão volumétrico | A aferição |
| «O balão serve para dissolver» | É calibrado para medir um único volume a 20 °C | Passo 4 |
| «O que fica no béquer não importa» | Não está na solução: a concentração diminui | O técnico diz quanto soluto chegou |
| «Recém-aferida, já está homogênea» | Embaixo está mais concentrada | Cor em camadas até inverter |
| «A massa molar é a do CuSO₄» | O sal tem cinco águas de hidratação: 249,69 g/mol | O rótulo do frasco |
| «Se eu pegar a metade, a concentração cai pela metade» | A concentração não muda | Pergunta de fechamento |

## Simplificações que convém conhecer

1. **Sem ruído oculto.** A concentração final é a massa de soluto que chegou ao balão dividida pelo volume que há nele.
2. **Perdas modeladas.** Ao despejar, fica entre 2 e 4 % do soluto grudado no vidro de relógio; ao verter, 1,2 mL de líquido molham o béquer, e cada enxágue arrasta a maior parte.
3. **Balões de classe A** com suas medidas reais; o nível sai de integrar o volume do bulbo e do gargalo. Uma gota são 0,05 mL.
4. **Temperatura constante** de 20 °C e volumes aditivos.
