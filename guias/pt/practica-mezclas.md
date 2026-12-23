# Guia do professor: prática de laboratório “Misturas: dissolver, saturar e separar”

## Ficha rápida

Prática de laboratório simulada em que os alunos recebem uma mistura numerada de **areia, sal e limalha de ferro** e precisam separá-la e fazer as massas fecharem: ímã dentro de um saquinho, dissolver o sal na quantidade certa de água, filtrar, verificar o filtrado com um laser (efeito Tyndall), evaporar em uma cápsula e secar a areia. Todo o material é pego e arrastado, como no laboratório. Os erros não são impedidos: deixam marca (cristais não dissolvidos, filtrado turvo, sal que espirra, areia úmida que pesa a mais) e o relatório final os explica. Seu uso principal é no 8º e no 9º ano.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-mezclas](https://simulaciencia.es/pt/simuladores/practica-mezclas/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-mezclas](https://simulaciencia.es/pt/roteiros/practica-mezclas/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 8º ano e 9º ano (com a água necessária e as porcentagens em massa) |
| Componente | Ciências (Ensino Fundamental) |
| Duração sugerida | Uma aula de 50 minutos |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e calculadora |
| Conhecimentos prévios | Mistura e substância pura; para o 9º ano, solubilidade e porcentagem |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada objeto) |

## Como a prática funciona

Na bancada há um frasco com a mistura, uma balança com ON e TARA, um vidro de relógio, um ímã e um saquinho, um béquer, um bastão de vidro, uma pisseta, um funil com papel de filtro sobre um erlenmeyer, um laser e um tubo de comparação com água e umas gotas de leite, uma cápsula de porcelana sobre uma chapa de aquecimento com botão CALOR e uma lupa (o quadro azul) que amplia o que está embaixo. Na parede, a tabela de solubilidade: o sal de cozinha se dissolve 36 g para cada 100 g de água a 20 °C.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos com um caderno corrigido. Misturas P1, P2 e P3 | O caderno revisa cada massa e, no final, um relatório do técnico explica as diferenças |
| Livre (com roteiro) | Seguem o roteiro dos alunos com sua mistura numerada (de 1 a 30) | Nada. Os campos do caderno servem só para exportar. O professor corrige com a chave deste guia |

Os oito passos são: olhar a mistura com a lupa; pesar a mistura (TARA com o vidro de relógio); tirar o ferro com o ímã dentro do saquinho e pesá-lo; dissolver o sal em água; filtrar a areia; verificar o filtrado com o laser; evaporar a água e pesar o sal; secar e pesar a areia e fechar as massas.

Com `curso=2`, o roteiro dá a água que é preciso colocar. Com `curso=3`, é preciso calculá-la com a tabela de solubilidade para o pior caso (como se tudo o que não é ferro fosse sal) e dar o resultado em porcentagem em massa.

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Passar o ímã sem o saquinho | A limalha fica grudada no ímã e não pode ser pesada |
| Colocar pouca água | O sal não se dissolve todo: fica com a areia, o sal pesa a menos e a areia a mais |
| Despejar acima da borda do papel | Passa areia para o filtrado: o laser denuncia e o sal sai com areia |
| Não enxaguar o béquer | Fica sal no béquer |
| Aquecer forte no final | O sal quase seco espirra e se perde |
| Pesar a areia úmida | Pesa a mais |
| Não tarar a cápsula ou o vidro | O recipiente é pesado junto com a substância |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-mezclas/?nivel=libre |
| `mezcla=N` | Mistura: P1, P2 ou P3 no guiado; de 1 a 30 no livre | …/practica-mezclas/?nivel=libre&mezcla=7 |
| `curso=2` ou `3` | Com `curso=3`, a água é calculada e o resultado vai em % em massa | …/practica-mezclas/?nivel=guiada&curso=3 |
| `fijo=1` | Oculta os seletores | …/practica-mezclas/?nivel=libre&mezcla=7&fijo=1 |

## Chave das misturas

Para corrigir o nível livre. Massas em gramas. “Água mínima” é a que dissolve exatamente o sal (sal / 0,36); “pior caso” é a que seria necessária se toda a areia fosse sal, que é o que se pede para calcular com `curso=3`; a última coluna é a água que o roteiro de `curso=2` dá (o pior caso arredondado para a dezena). Com uma técnica limpa, cada massa sai a uns décimos de grama da chave e a soma fecha com a massa total.

| Mistura | Total | Ferro | Areia | Sal | % ferro | % areia | % sal | Água mínima (mL) | Água, pior caso (mL) | Água do roteiro de `curso=2` (mL) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 18,60 | 2,40 | 8,60 | 7,60 | 12,9 | 46,2 | 40,9 | 21,1 | 45,0 | 50 |
| 2 | 20,80 | 2,20 | 9,20 | 9,40 | 10,6 | 44,2 | 45,2 | 26,1 | 51,7 | 60 |
| 3 | 22,90 | 5,10 | 9,00 | 8,80 | 22,3 | 39,3 | 38,4 | 24,4 | 49,4 | 50 |
| 4 | 17,60 | 3,00 | 6,60 | 8,00 | 17,0 | 37,5 | 45,5 | 22,2 | 40,6 | 50 |
| 5 | 18,00 | 2,60 | 10,40 | 5,00 | 14,4 | 57,8 | 27,8 | 13,9 | 42,8 | 50 |
| 6 | 18,60 | 5,40 | 7,20 | 6,00 | 29,0 | 38,7 | 32,3 | 16,7 | 36,7 | 40 |
| 7 | 23,20 | 4,60 | 8,60 | 10,00 | 19,8 | 37,1 | 43,1 | 27,8 | 51,7 | 60 |
| 8 | 16,40 | 2,40 | 8,60 | 5,40 | 14,6 | 52,4 | 32,9 | 15,0 | 38,9 | 40 |
| 9 | 19,10 | 4,10 | 9,20 | 5,80 | 21,5 | 48,2 | 30,4 | 16,1 | 41,7 | 50 |
| 10 | 20,50 | 3,50 | 7,80 | 9,20 | 17,1 | 38,0 | 44,9 | 25,6 | 47,2 | 50 |
| 11 | 21,40 | 5,60 | 10,40 | 5,40 | 26,2 | 48,6 | 25,2 | 15,0 | 43,9 | 50 |
| 12 | 22,20 | 5,00 | 10,00 | 7,20 | 22,5 | 45,0 | 32,4 | 20,0 | 47,8 | 50 |
| 13 | 22,40 | 5,60 | 7,20 | 9,60 | 25,0 | 32,1 | 42,9 | 26,7 | 46,7 | 50 |
| 14 | 22,70 | 5,10 | 10,00 | 7,60 | 22,5 | 44,1 | 33,5 | 21,1 | 48,9 | 50 |
| 15 | 23,00 | 3,20 | 10,80 | 9,00 | 13,9 | 47,0 | 39,1 | 25,0 | 55,0 | 60 |
| 16 | 18,40 | 2,60 | 8,40 | 7,40 | 14,1 | 45,7 | 40,2 | 20,6 | 43,9 | 50 |
| 17 | 19,40 | 3,00 | 8,20 | 8,20 | 15,5 | 42,3 | 42,3 | 22,8 | 45,6 | 50 |
| 18 | 22,60 | 5,40 | 9,40 | 7,80 | 23,9 | 41,6 | 34,5 | 21,7 | 47,8 | 50 |
| 19 | 21,10 | 4,10 | 8,00 | 9,00 | 19,4 | 37,9 | 42,7 | 25,0 | 47,2 | 50 |
| 20 | 18,60 | 3,40 | 6,00 | 9,20 | 18,3 | 32,3 | 49,5 | 25,6 | 42,2 | 50 |
| 21 | 22,70 | 3,10 | 10,60 | 9,00 | 13,7 | 46,7 | 39,6 | 25,0 | 54,4 | 60 |
| 22 | 19,00 | 4,20 | 8,40 | 6,40 | 22,1 | 44,2 | 33,7 | 17,8 | 41,1 | 50 |
| 23 | 24,00 | 5,60 | 10,60 | 7,80 | 23,3 | 44,2 | 32,5 | 21,7 | 51,1 | 60 |
| 24 | 21,10 | 3,90 | 10,00 | 7,20 | 18,5 | 47,4 | 34,1 | 20,0 | 47,8 | 50 |
| 25 | 23,40 | 5,40 | 10,80 | 7,20 | 23,1 | 46,2 | 30,8 | 20,0 | 50,0 | 50 |
| 26 | 24,10 | 5,10 | 9,20 | 9,80 | 21,2 | 38,2 | 40,7 | 27,2 | 52,8 | 60 |
| 27 | 20,60 | 5,40 | 9,80 | 5,40 | 26,2 | 47,6 | 26,2 | 15,0 | 42,2 | 50 |
| 28 | 17,90 | 4,70 | 6,00 | 7,20 | 26,3 | 33,5 | 40,2 | 20,0 | 36,7 | 40 |
| 29 | 20,70 | 2,10 | 10,60 | 8,00 | 10,1 | 51,2 | 38,6 | 22,2 | 51,7 | 60 |
| 30 | 17,60 | 2,20 | 9,20 | 6,20 | 12,5 | 52,3 | 35,2 | 17,2 | 42,8 | 50 |

Misturas do nível guiado: P1 (20,00 g: 3,00 de ferro, 8,60 de areia e 8,40 de sal), P2 (25,00 g: 4,50, 12,30 e 8,20) e P3 (18,00 g: 1,80, 6,90 e 9,30).

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 8º ano: separar misturas

*13–14 anos · Ensino Fundamental*

**Conteúdos.** Bloco B, «A matéria»: «Substâncias puras e misturas. Misturas de especial interesse: soluções aquosas, ligas e coloides. Métodos de separação de misturas».

**Proposta de aula (50 min), com `curso=2`.** Pergunta inicial: «Como você separaria areia, sal e ferro?». Nível guiado em duplas. Fechamento: por que a soma das massas não dá exatamente o total?

### 9º ano: solubilidade e composição

*14–15 anos · Ensino Fundamental*

**Conteúdos.** Bloco B, «A matéria»: «Realização de experimentos de forma guiada relacionados com os sistemas materiais: conhecimento e descrição de suas propriedades, sua composição e sua classificação. Misturas e soluções. Concentração».

Com `curso=3`: a água é calculada com a solubilidade, para o pior caso, e a composição é dada em porcentagem em massa. Em outra aula, o nível livre com uma mistura diferente para cada aluno.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Procedimento | Tara, ímã no saquinho, água suficiente, filtragem sem passar da borda, enxágue, calor suave no final e areia seca |
| Massas | Com sua unidade e duas casas decimais |
| Cálculos | Água necessária (`curso=3`) e porcentagens em massa que somam 100 % |
| Resultado | Cada massa a uns décimos de grama da chave |
| Conclusão | Explica que propriedade cada método de separação aproveita |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “O sal desaparece ao se dissolver” | Continua ali: é recuperado ao evaporar | Pesar o sal da cápsula |
| “Qualquer quantidade de água dissolve todo o sal” | Há um limite: 36 g para cada 100 g de água a 20 °C | Pouca água deixa cristais não dissolvidos |
| “Um líquido transparente não tem nada” | O laser denuncia partículas em suspensão (efeito Tyndall) | Filtrado com areia fina em comparação com o bom |
| “O filtro separa o sal” | O sal dissolvido passa pelo filtro; só a areia fica | Ao evaporar o filtrado, o sal aparece |
| “As massas sempre fecham” | Há perdas e erros: cada um tem uma causa | Relatório do técnico |

## Simplificações que convém conhecer

1. **Solubilidade** fixa do sal de cozinha, 36 g por 100 g de água a 20 °C; 1 mL de água = 1 g.
2. **Sem ruído oculto.** As diferenças nas massas vêm dos erros de procedimento.
3. **Laser** qualitativo: o feixe aparece ou não aparece.
4. **Evaporação acelerada** na cápsula.
