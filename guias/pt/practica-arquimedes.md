# Guia do professor: prática de laboratório “Princípio de Arquimedes”

## Ficha rápida

Prática de laboratório simulada em que os alunos penduram um cilindro em um dinamômetro de tubo, mergulham-no em um **vaso de transbordamento** cheio até o bico e comparam o **empuxo** E = P − P′ com o **peso do líquido deslocado** m · g, recolhido em um copinho sobre uma balança. Tudo é feito com gestos: encher o vaso até parar de pingar, tarar, baixar o dinamômetro devagar e ler com o olho na altura do índice. Não é uma explicação para projetar, mas uma prática que cada aluno ou cada dupla faz, sem ruído oculto: cada desvio tem uma causa visível. Seu uso principal é na 1ª série do Ensino Médio, com aprofundamento na 2ª série.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-arquimedes](https://simulaciencia.es/pt/simuladores/practica-arquimedes/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-arquimedes](https://simulaciencia.es/pt/roteiros/practica-arquimedes/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 1ª série do Ensino Médio (uso principal) e 2ª série |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital e calculadora |
| Conhecimentos prévios | Peso (P = m · g), leitura de um dinamômetro, conversão de gramas em quilogramas |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado: o dinamômetro e o olho são controles deslizantes (setas; Shift para passos longos) |

## Como a prática funciona

Na bancada há um suporte com um dinamômetro de tubo (k = 25,0 N/m, divisão de 0,05 N), os cilindros de Ø 36 mm com riscos gravados a cada 10 mm, um vaso de transbordamento de Ø 60 mm com seu bico, um béquer com o líquido, um copinho sobre uma balança com ON e TARA, e um olho que desliza pelo seu trilho para ler o dinamômetro na vista ampliada 5 vezes (o índice fica 3 mm para dentro da faixa: fora da sua altura há paralaxe). No nível livre há também o **líquido-problema** e uma **proveta de 50 mL**.

- O béquer é arrastado sobre o vaso de transbordamento e se inclina sozinho para despejar. É preciso enchê-lo até transbordar e esperar que pare de pingar.
- O cilindro é levado ao gancho; o dinamômetro é arrastado para baixo para mergulhá-lo. **Se for baixado de uma vez, o líquido sai pela borda** e a balança não o recolhe.
- O cilindro oscila (mais amortecido no líquido) e é preciso esperar que pare para ler.
- Se o cilindro flutua, o olhal se solta do gancho e o dinamômetro marca 0.

### Dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos, cada um com seu porquê. Cilindros A (alumínio), B (PVC, mesmo volume), C (alumínio, metade do volume) e D (faia, flutua) | Um caderno revisa cada leitura e cada cálculo (valor, algarismos e unidade) |
| Livre (com roteiro) | Seguem o roteiro dos alunos com seu cilindro numerado (de 1 a 30) e o líquido-problema | Nada. O professor corrige com a chave deste guia |

Com `curso=eso`: P, P′ e m, com E = P − P′ e m · g; previsão prévia e “o empuxo muda se eu afundar mais?”. Com `curso=bach`: tabela por trechos de 10 mm (os riscos do cilindro), gráfico E–h com barras de incerteza em comparação com m · g, “quanto você confia?” e densidade do cilindro ρ = ρ<sub>líquido</sub> · P / (m · g).

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Não encher o vaso de transbordamento até o bico | O primeiro líquido deslocado não sai: m sai baixa |
| Tarar sem o copinho ou enquanto pinga | A balança não marca só o líquido deslocado |
| Mergulhar de uma vez | O líquido sai pela borda e a balança não o recolhe |
| Ler enquanto oscila ou pinga | Leitura que muda |
| Ler com o olho acima ou abaixo do índice | Paralaxe |
| Encostar o cilindro no fundo | O fundo sustenta parte do peso: P′ sai baixa e E alto |
| Subir o cilindro e baixá-lo de novo | O vaso fica abaixo do bico e é preciso enchê-lo de novo |
| Usar a massa em gramas em m · g | O peso do líquido sai mil vezes maior |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-arquimedes/?nivel=libre |
| `cilindro=N` | Cilindro: A, B, C ou D no guiado; de 1 a 30 no livre | …/practica-arquimedes/?nivel=libre&cilindro=7 |
| `liquido=` | `agua` (água), `alcohol` (álcool), `aceite` (óleo), `salada` (água salgada), `glicerina` ou `problema` | …/practica-arquimedes/?nivel=libre&cilindro=7&liquido=problema |
| `curso=eso` ou `bach` | `bach`: tabela por trechos, gráfico E–h e densidade do cilindro | …/practica-arquimedes/?nivel=guiada&curso=bach |

## Chave dos cilindros

Para corrigir o nível livre. Todos os cilindros têm 10,18 cm² de base; V = 10,18 · h. Com g = 9,80 m/s². O dinamômetro tem resolução de 0,05 N, por isso P e P′ são lidos arredondados a 0,05 N; a balança, de 0,05 g. Na água, a massa deslocada em gramas coincide com o volume em cm³. Cada aluno recebe também um líquido-problema diferente: com o seu empuxo calcula-se a sua densidade, ρ = m / V.

| Cilindro | Material | h (mm) | V (cm³) | P (N) | E na água (N) | P′ na água (N) | m de água (g) | ρ do líquido-problema (g/cm³) | E no líquido-problema (N) | m de líquido-problema (g) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Alumínio | 30 | 30,5 | 0,81 | 0,299 | 0,51 | 30,5 | 1,10 | 0,329 | 33,6 |
| 2 | PVC | 40 | 40,7 | 0,55 | 0,399 | 0,16 | 40,7 | 1,06 | 0,423 | 43,2 |
| 3 | Teflon | 35 | 35,6 | 0,77 | 0,349 | 0,42 | 35,6 | 1,14 | 0,398 | 40,6 |
| 4 | Alumínio | 25 | 25,4 | 0,67 | 0,249 | 0,42 | 25,4 | 1,08 | 0,269 | 27,5 |
| 5 | POM | 45 | 45,8 | 0,63 | 0,449 | 0,18 | 45,8 | 1,16 | 0,521 | 53,1 |
| 6 | Latão | 14 | 14,3 | 1,19 | 0,140 | 1,05 | 14,3 | 1,12 | 0,156 | 16,0 |
| 7 | Alumínio | 40 | 40,7 | 1,08 | 0,399 | 0,68 | 40,7 | 1,05 | 0,419 | 42,8 |
| 8 | PVC | 35 | 35,6 | 0,49 | 0,349 | 0,14 | 35,6 | 1,18 | 0,412 | 42,0 |
| 9 | Teflon | 25 | 25,4 | 0,55 | 0,249 | 0,30 | 25,4 | 1,09 | 0,272 | 27,7 |
| 10 | Alumínio | 35 | 35,6 | 0,94 | 0,349 | 0,59 | 35,6 | 1,13 | 0,395 | 40,3 |
| 11 | POM | 40 | 40,7 | 0,56 | 0,399 | 0,16 | 40,7 | 1,07 | 0,427 | 43,6 |
| 12 | Aço | 15 | 15,3 | 1,17 | 0,150 | 1,02 | 15,3 | 1,15 | 0,172 | 17,6 |
| 13 | PVC | 45 | 45,8 | 0,62 | 0,449 | 0,18 | 45,8 | 1,11 | 0,498 | 50,8 |
| 14 | Alumínio | 20 | 20,4 | 0,54 | 0,200 | 0,34 | 20,4 | 1,17 | 0,233 | 23,8 |
| 15 | Teflon | 45 | 45,8 | 0,99 | 0,449 | 0,54 | 45,8 | 1,04 | 0,467 | 47,6 |
| 16 | POM | 30 | 30,5 | 0,42 | 0,299 | 0,12 | 30,5 | 1,12 | 0,335 | 34,2 |
| 17 | Alumínio | 44 | 44,8 | 1,19 | 0,439 | 0,75 | 44,8 | 1,06 | 0,465 | 47,5 |
| 18 | PVC | 25 | 25,4 | 0,35 | 0,249 | 0,10 | 25,4 | 1,14 | 0,284 | 29,0 |
| 19 | Teflon | 40 | 40,7 | 0,88 | 0,399 | 0,48 | 40,7 | 1,08 | 0,431 | 44,0 |
| 20 | Alumínio | 32 | 32,6 | 0,86 | 0,319 | 0,54 | 32,6 | 1,16 | 0,370 | 37,8 |
| 21 | POM | 35 | 35,6 | 0,49 | 0,349 | 0,14 | 35,6 | 1,10 | 0,384 | 39,2 |
| 22 | Latão | 12 | 12,2 | 1,02 | 0,120 | 0,90 | 12,2 | 1,05 | 0,126 | 12,8 |
| 23 | PVC | 30 | 30,5 | 0,42 | 0,299 | 0,12 | 30,5 | 1,13 | 0,338 | 34,5 |
| 24 | Alumínio | 38 | 38,7 | 1,02 | 0,379 | 0,64 | 38,7 | 1,09 | 0,413 | 42,2 |
| 25 | Teflon | 30 | 30,5 | 0,66 | 0,299 | 0,36 | 30,5 | 1,18 | 0,353 | 36,0 |
| 26 | POM | 25 | 25,4 | 0,35 | 0,249 | 0,10 | 25,4 | 1,07 | 0,267 | 27,2 |
| 27 | Alumínio | 28 | 28,5 | 0,75 | 0,279 | 0,47 | 28,5 | 1,15 | 0,321 | 32,8 |
| 28 | PVC | 42 | 42,8 | 0,58 | 0,419 | 0,16 | 42,8 | 1,04 | 0,436 | 44,5 |
| 29 | Aço | 14 | 14,3 | 1,10 | 0,140 | 0,96 | 14,3 | 1,11 | 0,155 | 15,8 |
| 30 | Teflon | 42 | 42,8 | 0,92 | 0,419 | 0,50 | 42,8 | 1,12 | 0,469 | 47,9 |

Densidades dos materiais (g/cm³): alumínio 2,70, PVC 1,39, POM 1,41, teflon 2,20, latão 8,50, aço 7,85 e faia 0,72. Líquidos fixos: água 1,00, álcool 96° 0,81, óleo de girassol 0,92, água salgada saturada 1,20 e glicerina 1,26.

Cilindros do nível guiado, na água: A, alumínio de 40 mm (P = 1,08 N, E = 0,399 N, P′ = 0,68 N, m = 40,7 g); B, PVC do mesmo volume (P = 0,55 N, o mesmo empuxo, P′ = 0,16 N); C, alumínio de 20 mm (P = 0,54 N, E = 0,200 N, P′ = 0,34 N); D, faia de 40 mm (P = 0,29 N): flutua, o dinamômetro marca 0 e o líquido deslocado pesa o mesmo que o cilindro, uns 29 g.

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: o empuxo

*15–16 anos*

**Conteúdos.** Bloco D, «A interação»: «Forças e pressão nos fluidos: efeitos das forças e da pressão sobre os líquidos e os gases, estudando os princípios fundamentais que as descrevem. […] Princípio de Arquimedes e Princípio de Pascal».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial: «A água empurra mais um cilindro de alumínio ou um de plástico do mesmo tamanho?». Nível guiado em duplas com A, B e C: o empuxo depende do volume, não do material. D, que flutua, para fechar. «O empuxo muda se eu afundar mais?», depois de mergulhado por inteiro.

### 2ª série do Ensino Médio: empuxo e incerteza

*16–17 anos*

Com `curso=bach`: E em função da altura mergulhada, trecho a trecho com os riscos do cilindro, com barras de incerteza (± 0,05 N em E) em comparação com m · g; a densidade do cilindro com ρ = ρ<sub>líquido</sub> · P / (m · g); e no nível livre, a densidade do líquido-problema. Conteúdos de Madri do 1.º ano de Bachillerato, bloco E, «Estática e dinâmica» (forças sobre um corpo em equilíbrio).

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Procedimento | Vaso de transbordamento cheio até parar de pingar, balança tarada com o copinho, cilindro baixado devagar sem encostar no fundo |
| Leituras | Dinamômetro com 0,05 N e o olho na altura do índice; balança com sua unidade |
| Cálculo | E = P − P′ e peso do líquido m · g com a massa em quilogramas |
| Resultado | E e m · g coincidem dentro da resolução do dinamômetro; densidade do líquido-problema com ± 0,05 g/cm³ |
| Conclusão | Enuncia o princípio de Arquimedes com seus dados |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “Corpos pesados recebem mais empuxo” | O empuxo depende do volume mergulhado, não do peso | A e B: mesmo volume, mesmo empuxo |
| “Quanto mais fundo, mais empuxo” | Depois de mergulhado por inteiro, o empuxo não muda | Baixar mais o cilindro A |
| “O empuxo só atua sobre o que flutua” | Atua sobre todo corpo mergulhado | O alumínio pesa menos dentro da água |
| “O líquido deslocado é o que sobe” | É o que ocupa o volume mergulhado; aqui sai pelo bico | O copinho sobre a balança |
| “O que flutua não recebe empuxo” ou “flutua porque não pesa” | Flutua porque o empuxo iguala seu peso | Cilindro D: o dinamômetro marca 0 |

## Simplificações que convém conhecer

1. **Mola ideal** de k = 25,0 N/m; o cilindro é um oscilador amortecido, mais no líquido e mais quanto mais viscoso ele for.
2. **Transbordamento** calculado com o volume mergulhado; pelo bico sai mais quanto mais alto estiver o líquido e, abaixo de 0,05 mm, a tensão superficial o retém.
3. **Sem ruído oculto.** Cada desvio tem uma causa visível.
4. **g = 9,80 m/s²** e densidades de tabela.
