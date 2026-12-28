# Guia do professor: prática de laboratório “Banco óptico: a lente convergente”

## Ficha rápida

Prática de laboratório simulada em que, em um banco óptico de um metro, os alunos procuram com um anteparo a imagem que uma lente convergente forma de uma letra R iluminada, medem as distâncias na régua do banco e obtêm a **distância focal** e a **vergência** (potência) da lente com a reta dos inversos das distâncias. Com a luz da sala apagada e **névoa**, vê-se por onde a luz passa: a que sai de cada ponto do R se abre, a lente a junta de novo em um ponto (a imagem) e, passado esse ponto, ela se abre outra vez. Isso não se vê em um banco real sem fumaça nem em um desenho de três raios. Seu uso principal é na 3ª série do Ensino Médio, com uma versão para a 1ª série.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-banco-optico](https://simulaciencia.es/pt/simuladores/practica-banco-optico/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-banco-optico](https://simulaciencia.es/pt/roteiros/practica-banco-optico/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 3ª série do Ensino Médio (uso principal) e 1ª série |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos com o nível guiado; outra com o nível livre e o roteiro |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital, calculadora e papel milimetrado para o nível livre |
| Conhecimentos prévios | Para `curso=eso`, que a luz se propaga em linha reta e se desvia ao mudar de meio. Para `curso=bach`, a equação das lentes delgadas e a convenção de sinais DIN |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado: com o foco em um cavaleiro, as setas o movem 1 mm (com Shift, 1 cm) |

## Como a prática funciona

No banco há uma lâmpada com um diapositivo com a letra **R**, uma lente convergente e um anteparo, cada um sobre seu **cavaleiro** com um índice vermelho, e uma régua milimetrada ao longo do perfil. O diapositivo e a lâmpada são fixos; a lente e o anteparo são arrastados. Ao tocar um cavaleiro, a **vista ampliada 6 vezes** mostra seu índice sobre a régua. O quadro **“O anteparo, olhando em direção à lâmpada”** mostra a imagem de frente.

Botões: **Luz da sala**, **Névoa**, **Cartolina** (cobre a metade de cima da lente), **Raios dos livros** (`curso=bach`) e **Olhar pela lente** (imagem virtual). Uma vista **“O vidro, de perfil”** mostra que a luz se desvia nas duas faces do vidro.

**A imagem não salta de borrada a nítida.** Há alguns milímetros em que ela se vê igualmente bem, mais quanto mais longe se forma. Por isso anotam-se a primeira e a última marca em que se vê nítida e toma-se o ponto médio. É a única coisa que faz as medidas oscilarem: não há ruído oculto.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem dez passos com um caderno na tela. Lentes A, B e C | Um técnico revisa cada valor: se o anotado é o que marca o índice do cavaleiro, se o anteparo está de verdade na borda da zona nítida e se a marca da régua foi confundida com uma distância |
| Livre (com roteiro) | Seguem o roteiro dos alunos com sua lente numerada (de 1 a 30) | Nada. O professor corrige com a chave deste guia |

Os dez passos do nível guiado são:

1. Ler em que marca da régua está o R.
2. Colocar a lente a 20,0 cm do R.
3. Procurar a imagem nítida com o anteparo: primeira e última marca nítidas.
4. Observar como é a imagem; depois, luz apagada e névoa.
5. Repetir com mais quatro distâncias, entre 14 e 36 cm.
6. Cobrir a metade de cima da lente com a cartolina.
7. Aproximar a lente a 7 cm do R e olhar pela lente.
8. Representar 1/d<sub>i</sub> em função de 1/d<sub>o</sub> (com `curso=bach`, 1/s′ em função de 1/s) e traçar a reta.
9. Calcular a distância focal e a vergência.
10. Desafio. `curso=eso`: prever onde a imagem vai se formar com a lente a 18,0 cm. `curso=bach`: método de Bessel com o anteparo fixo a 50,0 cm.

Com `curso=eso` as distâncias são anotadas como positivas (d<sub>o</sub>, d<sub>i</sub>) e a reta de inclinação −1 é colocada a olho: 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/f. Com `curso=bach` usa-se a convenção DIN (s negativa), 1/s′ − 1/s = 1/f′, e a reta é ajustada por mínimos quadrados.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Anotar a marca da régua como se fosse a distância | Todas as distâncias saem erradas, a não ser que o R esteja no zero. O técnico detecta; no papel, a reta não dá inclinação −1 |
| Tomar a primeira posição nítida em vez do ponto médio | d<sub>i</sub> sai alguns milímetros menor, mais com a lente perto do R |
| Ler o cavaleiro sem a vista ampliada | Erro de alguns milímetros |
| Procurar imagem com a lente mais perto que f | Não há imagem no anteparo: ela é virtual e se vê olhando pela lente |
| Usar as distâncias em cm ao calcular a vergência | P sai cem vezes menor: a vergência em dioptrias exige f em metros |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-banco-optico/?nivel=libre |
| `lente=N` | Lente: de 1 a 30 no nível livre, A, B ou C no guiado | …/practica-banco-optico/?nivel=libre&lente=7 |
| `fijo=1` | Não deixa trocar de lente | …/practica-banco-optico/?nivel=libre&lente=7&fijo=1 |
| `curso=eso` ou `bach` | `eso`: distâncias positivas e reta a olho. `bach`: convenção DIN, mínimos quadrados e Bessel | …/practica-banco-optico/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-banco-optico/?tema=claro |

## Chave das lentes

Para corrigir o nível livre. As 30 distâncias focais vão de 7,5 a 10,4 cm, de milímetro em milímetro, e não há duas iguais; todas as lentes estão na mesma armação, sem a distância focal escrita. A tabela dá também onde a imagem se forma com a lente a 18,0 cm do R (desafio de `curso=eso`) e as duas posições da lente, medidas a partir do R, que dão imagem nítida com o anteparo a 50,0 cm (método de Bessel). Com uma boa reta, f sai com erro de uns 2 mm.

| Lente | f (cm) | P (D) | d<sub>i</sub> com d<sub>o</sub> = 18,0 cm (cm) | Lente, para Bessel (cm a partir do R) |
| --- | --- | --- | --- | --- |
| 1 | 8,9 | 11,2 | 17,6 | 11,6 e 38,4 |
| 2 | 7,8 | 12,8 | 13,8 | 9,7 e 40,3 |
| 3 | 10,2 | 9,8 | 23,5 | 14,3 e 35,7 |
| 4 | 8,4 | 11,9 | 15,8 | 10,7 e 39,3 |
| 5 | 9,6 | 10,4 | 20,6 | 13,0 e 37,0 |
| 6 | 7,5 | 13,3 | 12,9 | 9,2 e 40,8 |
| 7 | 9,2 | 10,9 | 18,8 | 12,2 e 37,8 |
| 8 | 10,0 | 10,0 | 22,5 | 13,8 e 36,2 |
| 9 | 8,1 | 12,3 | 14,7 | 10,2 e 39,8 |
| 10 | 8,7 | 11,5 | 16,8 | 11,2 e 38,8 |
| 11 | 10,4 | 9,6 | 24,6 | 14,8 e 35,2 |
| 12 | 7,9 | 12,7 | 14,1 | 9,8 e 40,2 |
| 13 | 9,4 | 10,6 | 19,7 | 12,6 e 37,4 |
| 14 | 8,5 | 11,8 | 16,1 | 10,9 e 39,1 |
| 15 | 9,8 | 10,2 | 21,5 | 13,4 e 36,6 |
| 16 | 7,6 | 13,2 | 13,2 | 9,3 e 40,7 |
| 17 | 9,1 | 11,0 | 18,4 | 12,0 e 38,0 |
| 18 | 10,3 | 9,7 | 24,1 | 14,5 e 35,5 |
| 19 | 8,2 | 12,2 | 15,1 | 10,3 e 39,7 |
| 20 | 8,8 | 11,4 | 17,2 | 11,4 e 38,6 |
| 21 | 9,7 | 10,3 | 21,0 | 13,2 e 36,8 |
| 22 | 7,7 | 13,0 | 13,5 | 9,5 e 40,5 |
| 23 | 10,1 | 9,9 | 23,0 | 14,0 e 36,0 |
| 24 | 8,6 | 11,6 | 16,5 | 11,0 e 39,0 |
| 25 | 9,3 | 10,8 | 19,2 | 12,4 e 37,6 |
| 26 | 8,0 | 12,5 | 14,4 | 10,0 e 40,0 |
| 27 | 9,9 | 10,1 | 22,0 | 13,6 e 36,4 |
| 28 | 8,3 | 12,0 | 15,4 | 10,5 e 39,5 |
| 29 | 9,5 | 10,5 | 20,1 | 12,8 e 37,2 |
| 30 | 9,0 | 11,1 | 18,0 | 11,8 e 38,2 |

As lentes do nível guiado são A (f = 9,6 cm, 10,4 D), B (9,0 cm, 11,1 D) e C (8,4 cm, 11,9 D).

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: como uma lente forma imagens

*15–16 anos*

**Conteúdos.** O currículo de Madri para esse curso não menciona as lentes; a prática se encaixa no bloco A, «As habilidades científicas básicas» («A medida e seu erro. Análise de dados experimentais», «Uso adequado do material de laboratório e dos instrumentos de medida»), e no bloco E, «A luz e o som como ondas que transferem energia».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: “Se eu cobrir metade da lente, o que acontece com a imagem?”. Nível guiado em duplas com a névoa e a cartolina; a reta de inclinação −1 a olho e o desafio de prever onde a imagem vai se formar.

### 3ª série do Ensino Médio: lentes delgadas

*17–18 anos*

**Conteúdos.** Bloco C, «Vibrações e ondas»: «Formação de imagens em meios e objetos com diferente índice de refração. Sistemas ópticos: lentes delgadas, espelhos planos e curvos. Aplicações tecnológicas: o microscópio e o telescópio».

**Proposta de aula.** Nível guiado com `curso=bach`: convenção DIN, ajuste por mínimos quadrados de 1/s′ em função de 1/s, o coeficiente linear como 1/f′ e a vergência em dioptrias. Os “raios dos livros” sobrepostos à luz real e a cartolina que bloqueia algum deles: a imagem continua lá. O método de Bessel como segunda medida independente de f′. Em outra aula, o nível livre com o roteiro.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Procedimento | Lê o R, a lente e o anteparo com o índice do cavaleiro; anota a primeira e a última posição nítidas |
| Dados | Distâncias com milímetros, calculadas subtraindo marcas, e seus inversos em m⁻¹ |
| Gráfico | Reta de inclinação −1 (`eso`) ou ajustada (`bach`), com eixos identificados |
| Resultado | f a uns 2 mm da chave e vergência em dioptrias bem calculada |
| Conclusão | Descreve a imagem (real, invertida, maior ou menor) e explica o que acontece ao cobrir metade da lente |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “Se eu cobrir metade da lente, sai metade da imagem” | A imagem continua inteira, com menos luz: cada parte da lente forma a imagem completa | Cartolina sobre a metade de cima |
| “Sem anteparo não há imagem” | A luz se junta no mesmo lugar mesmo que não haja anteparo | Névoa com o anteparo afastado |
| “A imagem é formada por três raios” | Os três raios são uma forma de desenhá-la; chega luz por toda a lente | Raios dos livros e cartolina que bloqueia algum |
| “A imagem só está invertida de cima para baixo” | Está girada meia volta: também da esquerda para a direita | O R não é simétrico; o quadro diz de onde se olha |
| “Quanto mais longe o anteparo, maior e mais nítida” | Passado o cruzamento, o anteparo recolhe manchas | Afastar o anteparo com névoa |
| “Tão perto não há imagem” | Há imagem virtual, que se vê olhando pela lente | Lente a 7 cm e “Olhar pela lente” |

## Simplificações que convém conhecer

1. **Lente delgada** sem aberrações: todos os pontos do R entram em foco ao mesmo tempo.
2. **Zona nítida.** Considera-se nítida enquanto a mancha de luz de cada ponto mede menos de 1,6 mm.
3. **Diapositivo fixo** no banco; só a lente e o anteparo se movem.
4. **Vista de três quartos.** Uma única projeção para toda a cena; as distâncias são lidas na régua, não na tela do computador.
