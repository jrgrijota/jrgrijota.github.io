# Guia do professor: prática de laboratório “Refração: a lei de Snell”

## Ficha rápida

Prática de laboratório simulada em que um laser vermelho de 650 nm atravessa um semicilindro de acrílico colocado sobre um **disco óptico** graduado (Ø 260 mm, escala de 1°). Girando o disco, os alunos medem os ângulos de incidência e de refração, descobrem o que se mantém constante, encontram o ângulo-limite e calculam o índice de refração por dois caminhos. Com **“O que não se vê”**, a onda de luz, muito ampliada, atravessa a face plana: as cristas se aproximam dentro do acrílico e a onda gira. Não é uma explicação projetada, mas uma prática que cada aluno ou cada dupla realiza: o simulador não dá nenhum ângulo, é preciso lê-lo na escala. Seu uso principal é na 1ª e na 3ª série do Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-snell](https://simulaciencia.es/pt/simuladores/practica-snell/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-snell](https://simulaciencia.es/pt/roteiros/practica-snell/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 1ª e 3ª séries do Ensino Médio |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos com o nível guiado; outra com o nível livre e o roteiro |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e calculadora científica (seno e arco-seno) |
| Conhecimentos prévios | Medir ângulos com um transferidor e a função seno |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada objeto); o disco gira de meio em meio grau |

## Como a prática funciona

Na bancada há um laser vermelho com sua caixa de pilhas e interruptor, um disco óptico graduado que gira por um botão, um suporte com o semicilindro A (acrílico) e outras peças, e uma **vista ampliada 5 vezes** da escala, que é levada até o raio que se quer ler. Com a **luz da sala** apagada, veem-se os raios sobre o disco e dentro do acrílico; no ar o feixe não se vê.

- **Os dois ângulos são contados a partir da normal** (a linha vermelha do 0), não a partir da face plana.
- O raio **refletido** é desenhado com seu brilho real (Fresnel): 4 % a 30°, que vai crescendo até levar toda a luz depois do ângulo-limite.
- O semicilindro pode ser **virado** para que a luz entre pela face curva e se encontre o ângulo-limite.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem dez passos com um caderno na tela. Semicilindro A (acrílico, n = 1,49) e, para o desafio final, a peça B (vidro, n = 1,52) | Um técnico revisa cada valor e detecta, por exemplo, o ângulo medido a partir da superfície (90° − r) |
| Livre (com roteiro) | Seguem o roteiro dos alunos com o acrílico e sua peça numerada (de 1 a 20), de índice desconhecido | Nada. O professor corrige com a chave deste guia |

Os dez passos do nível guiado são:

1. Colocar o semicilindro.
2. Disco a 0°: a luz se desvia?
3. Girar o disco de 10 em 10° até 70° e ler o ângulo de refração.
4. Comparar as medidas: o que se mantém igual de uma linha para outra?
5. Observar a luz que volta: o ângulo do refletido.
6. Ligar “O que não se vê”.
7. Calcular o índice de refração: com `curso=eso`, a média dos quocientes sen i / sen r; com `curso=bach`, a inclinação da reta sen i em função de sen r.
8. Virar o semicilindro e procurar o ângulo-limite L.
9. Calcular n = 1 / sen L e compará-lo com o passo 7.
10. Desafio: medir o índice da peça B, com o método que se escolher.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Medir o ângulo a partir da face plana | Anota-se 90° − r: os quocientes saem absurdos. O técnico detecta |
| Ler sem a vista ampliada | Erro de até 1° em cada ângulo |
| Calcular i / r em vez de sen i / sen r | O quociente cresce com o ângulo: não é constante |
| Calculadora em radianos | Os senos saem sem sentido (até negativos) |
| Procurar o ângulo-limite com a luz entrando pela face plana | Não há reflexão total: é preciso virar o semicilindro |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-snell/?nivel=libre |
| `pieza=N` | Peça: `M` (acrílico) ou de 1 a 20 no nível livre | …/practica-snell/?nivel=libre&pieza=7 |
| `fijo=1` | Não deixa trocar de peça | …/practica-snell/?nivel=libre&pieza=7&fijo=1 |
| `curso=eso` ou `bach` | `eso`: média dos quocientes. `bach`: inclinação da reta sen i–sen r | …/practica-snell/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-snell/?tema=claro |

## Chave das peças

Para corrigir o nível livre. Índices a 650 nm, de 1,41 a 1,72, sem dois iguais. Dão-se os ângulos de refração para i = 30° e 60° e o ângulo-limite, L = arcsen (1 / n). Como os ângulos são lidos com ± 0,5°, n deve sair dentro de ± 0,02.

| Peça | n | r com i = 30° | r com i = 60° | Ângulo-limite L |
| --- | --- | --- | --- | --- |
| M (acrílico) | 1,49 | 19,6° | 35,5° | 42,2° |
| 1 | 1,41 | 20,8° | 37,9° | 45,2° |
| 2 | 1,44 | 20,3° | 37,0° | 44,0° |
| 3 | 1,46 | 20,0° | 36,4° | 43,2° |
| 4 | 1,47 | 19,9° | 36,1° | 42,9° |
| 5 | 1,50 | 19,5° | 35,3° | 41,8° |
| 6 | 1,51 | 19,3° | 35,0° | 41,5° |
| 7 | 1,53 | 19,1° | 34,5° | 40,8° |
| 8 | 1,54 | 18,9° | 34,2° | 40,5° |
| 9 | 1,55 | 18,8° | 34,0° | 40,2° |
| 10 | 1,56 | 18,7° | 33,7° | 39,9° |
| 11 | 1,57 | 18,6° | 33,5° | 39,6° |
| 12 | 1,58 | 18,4° | 33,2° | 39,3° |
| 13 | 1,59 | 18,3° | 33,0° | 39,0° |
| 14 | 1,61 | 18,1° | 32,5° | 38,4° |
| 15 | 1,62 | 18,0° | 32,3° | 38,1° |
| 16 | 1,64 | 17,8° | 31,9° | 37,6° |
| 17 | 1,65 | 17,6° | 31,7° | 37,3° |
| 18 | 1,67 | 17,4° | 31,2° | 36,8° |
| 19 | 1,69 | 17,2° | 30,8° | 36,3° |
| 20 | 1,72 | 16,9° | 30,2° | 35,5° |

A peça B do desafio do nível guiado é vidro: n = 1,52, r = 19,2° com i = 30° e L = 41,1°.

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: a refração da luz

*15–16 anos*

**Conteúdos.** O currículo de Madri para esse curso trata a luz no bloco E («A luz e o som como ondas que transferem energia»); a prática trabalha sobretudo o bloco A, «As habilidades científicas básicas»: «A medida e seu erro. Análise de dados experimentais».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: “A luz sempre se desvia quando muda de meio?”. Nível guiado em duplas: a luz a 0° sai reta, a tabela com i / r (que cresce) e sen i / sen r (que não), “O que não se vê” e o ângulo-limite como fibra óptica.

### 3ª série do Ensino Médio: leis da refração

*17–18 anos*

**Conteúdos.** Bloco C, «Vibrações e ondas»: «Velocidade de propagação da luz. Índice de refração», «Fenômenos luminosos: reflexão e refração da luz e suas leis».

**Proposta de aula.** Com `curso=bach`, a reta sen i em função de sen r pela origem com inclinação n, o índice por dois caminhos (inclinação e ângulo-limite), o comprimento de onda dentro do acrílico (650 / 1,49 = 436 nm) e a velocidade da luz nele (c / n = 2,0 · 10⁸ m/s). Em outra aula, o nível livre com a peça numerada.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Procedimento | Ângulos medidos a partir da normal com a vista ampliada; semicilindro centralizado; semicilindro virado para o ângulo-limite |
| Dados | Ângulos com meio grau, senos com três algarismos |
| Resultado | n dentro de ± 0,02 da chave pelos dois caminhos |
| Conclusão | Explica o que se mantém constante e por que a luz se desvia em direção à normal ao entrar no acrílico |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “O ângulo é medido a partir da superfície” | É medido a partir da normal | O técnico detecta 90° − r |
| “A luz sempre se desvia ao mudar de meio” | A 0° sai reta | Passo 2 |
| “O ângulo refratado é proporcional ao incidente” | O que é constante é sen i / sen r | A coluna i / r cresce; sen i / sen r, não |
| “Ou entra ou reflete: tudo ou nada” | Sempre há um refletido fraco, que cresce com o ângulo | O refletido com seu brilho real |
| “Em um material denso a luz vai mais rápido” ou “muda de cor” | Vai mais devagar e seu comprimento de onda diminui; a cor (a frequência) não muda | “O que não se vê”: as cristas se aproximam |
| “Na reflexão total a luz fica dentro” | Sai inteira pela face curva | O raio refletido depois do ângulo-limite |

## Simplificações que convém conhecer

1. **Luz monocromática** de 650 nm: não há dispersão.
2. **Semicilindro perfeito e centralizado:** a luz atravessa a face curva sem se desviar, sempre pela normal.
3. **Refletância de Fresnel** para luz não polarizada.
4. **Disco de meio em meio grau.** As medidas oscilam só pela leitura da escala (± 0,5°).
5. **“O que não se vê”** é um desenho da onda muito ampliado, não em escala.
