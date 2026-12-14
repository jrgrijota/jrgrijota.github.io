# Guia do professor: prática de laboratório “Lei de Hooke”

## Ficha rápida

Prática de laboratório simulada em que os alunos penduram massas em uma mola, leem seu alongamento em uma régua milimetrada, representam a força em função do alongamento e encontram a constante elástica k de sua mola. No final usam a mola já calibrada como dinamômetro para descobrir a massa de um objeto misterioso. Não é uma explicação projetada, mas uma prática feita por cada aluno ou cada dupla: o simulador nunca dá o comprimento nem a constante, e os erros de procedimento têm as mesmas consequências que no laboratório. O uso principal é no 9º ano, com aplicação no 8º ano, na 1ª série do Ensino Médio e na 2ª série.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-hooke](https://simulaciencia.es/pt/simuladores/practica-hooke/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-hooke](https://simulaciencia.es/pt/roteiros/practica-hooke/), em Word e LibreOffice para ser adaptado, e em PDF |
| Séries | 9º ano (uso principal), 8º ano e 1ª série do Ensino Médio; 2ª série com a incerteza e o ajuste por mínimos quadrados |
| Componente | Ciências (Ensino Fundamental); Física (Ensino Médio) |
| Tempo sugerido | Uma aula de 50 minutos: 20 com o nível guiado e 25 com o nível livre e o roteiro |
| Organização | Individual ou em duplas, com um computador, tablet ou celular por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e papel milimetrado para o nível livre |
| Conhecimentos prévios | Peso (F = m · g), conversão de gramas para quilogramas e de milímetros para metros, gráficos de proporcionalidade direta |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado: com o foco do teclado aparecem os botões “+ Massa”, “− Massa”, “Segurar” e “Pendurar objeto”, e o olho se move com as setas. Os avisos são lidos pelo leitor de tela |

## Como funciona a prática

Na bancada há um suporte com uma mola pendurada, uma régua de 1 mm com um índice preso à ponta da mola, uma caixa de madeira com o porta-massas (10 g) e nove discos de 10 g, e o objeto misterioso. À direita da régua, uma lupa amplia ×5 o que se vê da altura do olho, que se arrasta por seu trilho. No nível livre há também uma régua de molas na parede com outras molas para comparar. No celular a bancada, o roteiro e o caderno ficam em abas.

**Na bancada não há botões: tudo se faz com as mãos, como no laboratório.**

- A carga é levada arrastando até o gancho e fica na mão. É preciso baixá-la devagar até que a mola a sustente: o indicador “Sua mão sente” se esvazia.
- Os discos são colocados e retirados um a um, também arrastando.
- Se a carga oscilar, toca-se nela com o dedo para freá-la.
- Para retirar, sobe-se a carga e afasta-se do gancho.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos, cada um com seu porquê. Escrevem cada leitura e cada cálculo em um caderno na tela, colocam os pontos em papel milimetrado, traçam a reta e tiram k de sua inclinação. Terminam com o desafio do objeto misterioso | Como um técnico de laboratório: o valor, os algarismos e a unidade de cada número escrito, se a carga estava parada na leitura, se o olho estava na altura do índice, os pontos, a reta e k |
| Livre (com roteiro) | Seguem o roteiro dos alunos com sua mola numerada, anotam as medidas, fazem o gráfico em papel e calculam k. Podem comparar sua mola com as da régua de molas | Nada. Só põe os instrumentos e o número da mola. O professor corrige com a chave deste guia |

Os oito passos do nível guiado são:

1. Anotar a posição inicial l₀.
2. Pendurar o porta-massas com suavidade.
3. Esperar que pare de oscilar.
4. Ler com o olho na altura do índice.
5. Acrescentar massas de 20 em 20 g, até 100 g.
6. Descarregar e verificar que a mola volta a l₀.
7. Calcular F e Δl e desenhar o gráfico.
8. Encontrar k com a inclinação.

A tabela do caderno tem sete linhas: sem carga, 20, 40, 60, 80 e 100 g, e de novo sem carga ao descarregar. Os dados podem ser exportados em CSV e o gráfico se amplia com ⤢.

### O que é preciso saber sobre a medida

- **O comprimento nunca aparece escrito.** É preciso ler a posição do índice na régua, com o olho na sua altura. O índice está 3 mm à frente da régua, então com o olho mais alto ou mais baixo lê-se outro traço (paralaxe). A lupa mostra isso e o caderno avisa.
- **Aprecia-se meio milímetro.** As leituras terminam em ,0 ou em ,5. No nível Ensino Fundamental toma-se Δl ± 1 mm (duas leituras de ± 0,5) e no Ensino Médio ± 0,7 mm (as duas incertezas combinadas em quadratura).
- **O porta-massas conta.** Tem 10 g, então com ele e um disco a carga é de 20 g. Esquecê-lo desloca todos os pontos e a reta deixa de passar pela origem.
- **Soltar de uma vez tem consequências.** Se a carga for solta antes de a mola sustentá-la, ela cai, desce até o dobro do que lhe corresponde e oscila. Com muita carga passa do limite elástico: a mola fica deformada, não volta mais a l₀ e é preciso pedir uma nova. Isso não sai de um botão, mas do gesto.
- **No nível guiado usam-se as molas de prática A, B e C,** diferentes das 30 numeradas, que só aparecem no nível livre. Assim, ensaiar no guiado não revela a constante de nenhuma mola que será avaliada.

### Erros com consequências

Os erros de procedimento não são punidos de forma arbitrária: cada um estraga a medida por uma razão física que pode ser explicada em aula.

| Erro | O que acontece no simulador |
| --- | --- |
| Soltar a carga de uma vez | Desce até o dobro e oscila. Com muita carga passa do limite elástico: a mola fica mais comprida e o técnico pede uma mola nova |
| Ler enquanto oscila | O índice não está parado. No nível guiado, a leitura não é aceita até que a carga pare; é possível freá-la tocando nela |
| Ler com o olho acima ou abaixo do índice | Erro de paralaxe: lê-se a mais ou a menos. A lupa mostra isso e o caderno avisa |
| Esquecer que o porta-massas tem 10 g | Todas as forças saem 0,098 N mais baixas e a reta não passa pela origem. O técnico lembra na linha errada |
| Usar a massa em gramas em F = m · g | F sai mil vezes maior. O técnico pede para passá-la a quilogramas |
| Deixar Δl em milímetros ao calcular k | k sai em N/mm, mil vezes menor. O técnico pede para passá-la a N/m |
| Dividir ao contrário, Δl / F | O técnico detecta e lembra que k = F / Δl |
| Não verificar a descarga | Se a mola se deformou sem que se percebesse, todas as medidas estão erradas. A última linha, sem carga, revela isso |

### Distribuir a prática já preparada

O botão da engrenagem dá um endereço que abre a prática com o nível, a etapa e a mola que estão na tela. Pode ser colado no Google Sala de Aula, no Moodle ou no Teams. Também pode ser escrito à mão com estes parâmetros:

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-hooke/?nivel=libre |
| `muelle=N` | Começa com a mola N: de 1 a 30 no nível livre, A, B ou C no guiado | …/practica-hooke/?nivel=libre&muelle=7 |
| `curso=eso` ou `bach` | Com `bach` (botão “Ensino Médio”), o caderno guiado acrescenta barras de incerteza, mínimos quadrados e k ± u(k) | …/practica-hooke/?nivel=guiada&curso=bach |

## Chave das molas

Para corrigir o nível livre. l₀ é a posição do índice sem carga; com 100 g é a posição com o porta-massas e nove discos. As leituras dos alunos devem coincidir com estas a ± 0,5 mm se leem bem; k deve sair dentro de sua incerteza (uns ± 3 % com a reta bem traçada). O objeto misterioso é para o desafio final: com sua posição e o k do aluno calcula-se sua massa.

| Mola | k (N/m) | l₀ (mm) | l com 100 g (mm) | Objeto misterioso (g) | l com o objeto (mm) |
| --- | --- | --- | --- | --- | --- |
| 1 | 10,0 | 51,5 | 149,5 | 41 | 91,7 |
| 2 | 31,0 | 51,0 | 82,6 | 61 | 70,3 |
| 3 | 22,5 | 45,0 | 88,6 | 69 | 75,1 |
| 4 | 36,5 | 43,5 | 70,3 | 56 | 58,5 |
| 5 | 19,0 | 52,5 | 104,1 | 75 | 91,2 |
| 6 | 37,0 | 53,0 | 79,5 | 67 | 70,7 |
| 7 | 38,5 | 41,0 | 66,5 | 78 | 60,9 |
| 8 | 30,5 | 51,0 | 83,1 | 55 | 68,7 |
| 9 | 18,5 | 48,5 | 101,5 | 55 | 77,6 |
| 10 | 19,5 | 46,5 | 96,8 | 48 | 70,6 |
| 11 | 35,5 | 43,0 | 70,6 | 51 | 57,1 |
| 12 | 38,0 | 43,0 | 68,8 | 55 | 57,2 |
| 13 | 37,5 | 51,5 | 77,6 | 55 | 65,9 |
| 14 | 17,0 | 52,0 | 109,6 | 55 | 83,7 |
| 15 | 27,0 | 44,0 | 80,3 | 68 | 68,7 |
| 16 | 9,5 | 40,5 | 143,7 | 55 | 97,2 |
| 17 | 10,5 | 47,0 | 140,3 | 77 | 118,9 |
| 18 | 34,0 | 47,5 | 76,3 | 80 | 70,6 |
| 19 | 26,0 | 50,5 | 88,2 | 53 | 70,5 |
| 20 | 35,0 | 46,5 | 74,5 | 55 | 61,9 |
| 21 | 39,5 | 54,0 | 78,8 | 45 | 65,2 |
| 22 | 20,0 | 44,5 | 93,5 | 52 | 70,0 |
| 23 | 20,5 | 47,0 | 94,8 | 81 | 85,7 |
| 24 | 13,5 | 51,5 | 124,1 | 76 | 106,7 |
| 25 | 16,5 | 44,0 | 103,4 | 35 | 64,8 |
| 26 | 18,0 | 49,5 | 103,9 | 72 | 88,7 |
| 27 | 33,5 | 47,5 | 76,8 | 84 | 72,1 |
| 28 | 17,5 | 42,5 | 98,5 | 56 | 73,9 |
| 29 | 33,0 | 48,5 | 78,2 | 63 | 67,2 |
| 30 | 39,0 | 43,0 | 68,1 | 83 | 63,9 |

As constantes vão de 9,5 a 39,5 N/m e não há duas iguais, então cada aluno de uma turma de 30 tem a sua. Com g = 9,80 m/s². As molas mais rígidas se esticam pouco (uns 25 mm com 100 g): nelas o erro de leitura pesa mais e convém comentar isso na discussão final.

As molas de prática do nível guiado são A (k = 24,0 N/m, l₀ = 46,0 mm, objeto de 73 g), B (15,0 N/m, 52,0 mm, 58 g) e C (32,0 N/m, 41,0 mm, 84 g).

## Uso em cada série

No 8º ano a prática serve para relacionar força e deformação; no 9º ano, para enunciar e aplicar a lei de Hooke com um gráfico; na 2ª série do Ensino Médio, para tratar a incerteza e o ajuste. As séries seguem a equivalência por idade com o currículo espanhol para o qual a prática foi pensada; as habilidades citadas são as da BNCC com que ela se relaciona. A BNCC do Ensino Fundamental não nomeia a lei de Hooke: ali a prática é um aprofundamento que trabalha sobretudo a investigação (medir, registrar em tabelas e gráficos, concluir).

### 8º ano: forças e deformações

*13–14 anos · Ensino Fundamental*

**Objetivos.** Ver que uma força deforma uma mola e que com o dobro de força há o dobro de alongamento. Distinguir comprimento e alongamento. Entender como funciona um dinamômetro.

**Proposta.** Só o nível guiado com a mola A, sem entrar na inclinação: basta completar a tabela e ver no gráfico que os pontos estão alinhados com a origem. O desafio do objeto misterioso fecha a ideia de que uma mola serve para medir forças.

### 9º ano: a lei de Hooke

*14–15 anos · Ensino Fundamental*

**Objetivos.** Medir alongamentos com a precisão da régua e sem paralaxe. Representar F em função de Δl e traçar a reta que melhor se ajusta. Obter k da inclinação com suas unidades. Usar a lei para calcular uma força desconhecida.

**Proposta de aula (50 min).**

1. **Pergunta inicial (5 min).** “Se eu pendurar o dobro de peso, a mola fica com o dobro do comprimento?”. Recolher ideias: muitos confundem o comprimento com o alongamento.
2. **Nível guiado, em duplas (20 min).** Com a mola A, B ou C. Serve para aprender o gesto de pendurar com suavidade, a leitura sem paralaxe e o gráfico. Convém deixar que alguma dupla solte a carga de uma vez para ver o que acontece.
3. **Nível livre com o roteiro (20 min).** Dar a cada aluno uma mola diferente com `muelle=N`. Fazem a tabela, o gráfico em papel milimetrado, k e o desafio do objeto misterioso.
4. **Discussão (5 min).** Qual mola é mais rígida? Qual tem o maior k? No nível livre é possível pendurar uma mola da régua de molas com a mesma carga para conferir.

### 1ª série do Ensino Médio: revisão antes das leis de Newton

*15–16 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT301 (construir questões, elaborar hipóteses, usar instrumentos de medida e representar e interpretar dados e gráficos).

Como atividade curta (20 minutos) no nível livre: calibrar a mola e usá-la como dinamômetro com o objeto misterioso. Serve para revisar que o peso é uma força e que a mola o equilibra, antes de estudar as leis de Newton.

### 2ª série do Ensino Médio: incerteza e mínimos quadrados

*16–17 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT301 (usar instrumentos de medida e interpretar dados experimentais) e EM13CNT205 (interpretar resultados com base em noções de probabilidade e incerteza).

Com `curso=bach` o caderno do nível guiado:

- Toma Δl ± 0,7 mm e desenha barras de incerteza no gráfico.
- Faz o ajuste por mínimos quadrados e pede k ± u(k), com k arredondado ao algarismo de sua incerteza.
- Pergunta se o coeficiente linear é compatível com zero: é, se seu valor absoluto for menor que duas vezes sua incerteza.

A pergunta “quanto você confia?” mostra que a incerteza relativa de Δl é muito maior com pouca carga: por isso a reta confia mais nos pontos de maior carga.

## Avaliação

No nível livre cada mola tem um k diferente, então a chave dá o valor esperado e o resto se corrige com os dados de cada aluno. Uma rubrica simples:

| Critério | O que se observa |
| --- | --- |
| Procedimento | Pendura com suavidade, espera parar, lê com o olho na altura do índice e verifica a descarga. Se precisou pedir uma mola nova, que explique por quê |
| Medida | Leituras terminadas em ,0 ou ,5, com sua unidade, e coincidentes com a chave a ± 0,5 mm |
| Cálculo | F = m · g com m em quilogramas (porta-massas incluído), Δl = l − l₀ e k com Δl em metros |
| Gráfico | Eixos com grandeza e unidade, escala bem escolhida, pontos bem colocados e uma reta pela origem que deixa pontos dos dois lados |
| Resultado | k dentro de 3 % da chave e massa do objeto misterioso bem calculada com seu próprio k |
| Conclusão | Explica qual medida é a menos confiável e por que a reta deve passar pela origem |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “O comprimento da mola é proporcional à força” | O proporcional é o alongamento, Δl = l − l₀ | Com o dobro de carga a mola não fica com o dobro do comprimento. O técnico avisa se l for escrito na coluna de Δl |
| “Uma mola mais dura tem o k menor” | Quanto mais rígida, maior o k: é preciso mais força para o mesmo alongamento | No nível livre, pendurar com a mesma carga uma mola da régua de molas e comparar |
| “A mola sempre volta ao lugar” | Só dentro do limite elástico; além dele fica deformada | Soltar a carga de uma vez: desce o dobro e, com muita carga, a mola não volta a l₀ |
| “Tanto faz soltar a massa ou baixá-la” | Ao soltá-la, a carga ganha velocidade e estica a mola até o dobro antes de parar | Comparar o gesto suave e o de soltar com a mesma carga |
| “O porta-massas não conta, é só o suporte” | Tudo o que está pendurado na mola a puxa | Se for esquecido, os pontos se deslocam e a reta não passa pela origem |
| “O peso é a massa” | O peso é uma força, F = m · g, em newtons | O caderno pede F em newtons e detecta a massa escrita em quilogramas |
| “Dá para ler a régua de qualquer lugar” | Lê-se com o olho na altura do índice | A lupa e o olho arrastável: vê-se como muda o traço lido |

## Simplificações que convém conhecer

1. **Mola ideal dentro do limite.** A força é exatamente proporcional ao alongamento até o limite elástico. As molas reais de espiras juntas têm uma tensão inicial que aqui não se trata.
2. **Deformação plástica simples.** Passado o limite, a mola mantém seu k e só ganha comprimento em repouso. Em uma mola real o k também muda.
3. **Oscilação amortecida.** A mola tem uma massa efetiva pequena e um atrito que para a oscilação em alguns segundos. O período não é medido.
4. **Massas exatas.** Os discos e o porta-massas têm 10,0 g cada um, com ± 0,1 g, sem balança. g = 9,80 m/s².
5. **Sem ruído oculto.** Todo desvio tem uma causa visível: paralaxe, ler enquanto oscila, soltar de uma vez, mola deformada ou esquecer o porta-massas. Uma prática bem feita dá o k da chave dentro da precisão da régua.
6. **Paralaxe simplificada.** O índice está 3 mm à frente da régua e o olho se move só na vertical. No nível guiado aceitam-se as leituras do traço ou meio traço mais próximo.
