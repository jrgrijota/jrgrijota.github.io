# Guia do professor: simulador de pressão em fluidos

## Ficha rápida

O simulador de pressão em fluidos ensina, em corte lateral e com uma única ideia comum, que em um fluido em repouso a pressão depende só da profundidade e empurra igualmente em todas as direções. Tem três modos. **Debaixo da água**: uma sonda percorre uma piscina de mergulho desenhada em escala, com uma parte larga, um poço de 40 m e uma gruta lateral, e mede a pressão em atm e kPa. **A prensa hidráulica**: um elevador de oficina em corte, com pesos no êmbolo pequeno, um carro no grande e um manômetro; o que se ganha em força se perde em percurso. **O ar pesa**: o experimento de Torricelli, com o tubo de mercúrio ao nível do mar, em Madri, no Teide e no Everest. Seu uso principal é a 1ª série do Ensino Médio.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/presion-fluidos](https://simulaciencia.es/pt/simuladores/presion-fluidos/) |
| Séries | 1ª série do Ensino Médio (uso principal); 2ª série como revisão |
| Componente | Física (Ciências da Natureza) |
| Duração sugerida | 15 minutos por modo com o simulador projetado; a ficha de atividades dá para uma aula |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada |
| Conhecimentos prévios | Força, peso (P = m · g), área, densidade e conversão de unidades |
| Acessibilidade | Quatro temas visuais na engrenagem (SimulaCiencia, Escuro, Claro e Alto contraste) e tela cheia. Controles deslizantes com teclado. Os valores medidos são anunciados por leitor de tela |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

Setas **rosa**: a pressão, todas do mesmo tamanho em volta de um ponto, porque o fluido empurra igualmente em todas as direções. Setas **amarelas**: forças, com seu valor.

### Debaixo da água

Uma piscina de mergulho em escala (parte larga de 6 m, plataforma a 14 m, poço de 40 m e gruta lateral a 20 m; a pessoa mede 1,8 m). A sonda é arrastada ou movida com o controle «Profundidade da sonda» (atalhos: superfície, piscina 3 m, gruta 20 m, fundo 39 m).

- **Pressão total · Só a do líquido**: a total soma 1 atm do ar de cima; os manômetros de mergulho costumam marcar só a da água.
- **📌 Deixar marca** para comparar dois pontos na mesma profundidade; **⟳ Girar a sonda** para ver que marca o mesmo em qualquer orientação.
- **Coluna equivalente**: a pressão equivale ao peso de uma coluna de líquido dessa altura, mesmo que logo acima haja rocha, como na gruta.
- **Líquido**: água (1000 kg/m³), água do mar (1025), óleo (920), glicerina (1260) e um líquido mistério.
- Gráfico pressão-profundidade: uma reta.

### A prensa hidráulica

Um esquema sem escala de um elevador. O êmbolo pequeno tem 8 cm de diâmetro; o grande, de 16 a 80 cm. Em cima do grande, uma moto (300 kg), um carro (1200 kg) ou uma van (2400 kg). Os pesos (0 a 96 kg) são colocados no pequeno. O manômetro marca a pressão que os pesos acrescentam. **Bombear** abaixa o pequeno e sobe o grande, por bombeadas com contador; um quadro diz «o que você ganha em força perde em percurso».

### O ar pesa

O tubo de Torricelli, de 90 cm, começa cheio de mercúrio. Ao virá-lo sobre a cuba, a coluna desce até 760 mm. É possível mudar a **altitude** (mar 760 mm, Madri 702 mm, Teide 480 mm, Everest 253 mm medidos em 1981), **inclinar** o tubo, usar um **tubo largo** ou **tirar o ar** com uma campânula de vácuo. Com água ou óleo a vista se afasta: o tubo teria de medir uns 12 m.

### Desafios

1. Na água, encontre a profundidade em que a pressão total é o triplo da que há na superfície.
2. Deixe uma marca no poço e leve a sonda até a gruta, na mesma profundidade. Marcam o mesmo?
3. Com o líquido mistério, encontre em que profundidade há 2 atm. Ele é mais ou menos denso que a água?
4. Sustente a van com apenas 24 kg de pesos.
5. Suba o carro 10 cm bombeando. Quantas bombeadas são necessárias?
6. Vire o tubo e leve-o ao Everest. Quanto mede a coluna de mercúrio?
7. Incline o tubo até que não reste vácuo em cima.

### Compartilhar o simulador já preparado

| Parâmetro | Efeito |
| --- | --- |
| `modo=agua`, `prensa` ou `aire` | Abre um dos três modos |
| `liquido=` | `agua`, `mar`, `aceite`, `glicerina` ou `misterio` |
| `h=` (0 a 39), `x=` | Profundidade e posição horizontal da sonda, em m |
| `presion=liquido` | Só a pressão do líquido |
| `flechas=0`, `columna=1` | Tira as setas ou mostra a coluna equivalente |
| `carga=` | `moto`, `coche` ou `furgoneta` |
| `pesas=` (0 a 120), `d=` (16 a 80) | Pesos em kg e diâmetro do êmbolo grande em cm |
| `tubo=` | `mercurio`, `agua` ou `aceite` |
| `vuelta=1`, `altitud=`, `inclinar=`, `ancho=1`, `vacio=1` | Tubo já virado, altitude em m, inclinação em graus, tubo largo, sem ar |
| `retos=1` | Abre o painel de desafios |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: pressão hidrostática, Pascal e Torricelli

*15–16 anos*

**Conteúdos.** Bloco D, «A interação»: «Forças e pressão nos fluidos: efeitos das forças e da pressão sobre os líquidos e os gases, estudando os princípios fundamentais que as descrevem. Conceito de pressão. Pressão hidrostática. Pressão atmosférica. Princípio de Arquimedes e princípio de Pascal. Física da atmosfera».

**Objetivos.** Calcular a pressão hidrostática com p = d · g · h. Explicar que ela depende só da profundidade e da densidade, não da forma do recipiente nem da quantidade de líquido. Aplicar o princípio de Pascal à prensa. Explicar o experimento de Torricelli e a diminuição da pressão com a altitude.

**Proposta de aula (duas aulas de 50 min ou uma longa).**

1. **Pergunta inicial (5 min).** «Há mais pressão no fundo de uma piscina larga ou no de um poço estreito da mesma profundidade?»
2. **Debaixo da água (20 min).** Profundidade, marca e gruta; girar a sonda; coluna equivalente; o líquido mistério.
3. **A prensa (15 min).** Por que 12 kg sustentam um carro com o êmbolo de 80 cm; as bombeadas e o trabalho.
4. **O ar pesa (15 min).** Virar o tubo, subir ao Everest, inclinar e tirar o ar.

### 2ª série do Ensino Médio

Como revisão rápida ao começar a estática dos fluidos, ou para ligar o trabalho da prensa à conservação da energia.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «A pressão só empurra para baixo» | Empurra em todas as direções | Girar a sonda: marca o mesmo |
| «Quanto mais água, mais pressão» | Só a profundidade conta | Marca no poço e na parte larga na mesma profundidade |
| «Na gruta, com rocha em cima, a pressão é menor» | É a mesma que nessa profundidade em qualquer outro ponto | Desafio 2 |
| «A prensa multiplica a energia» | Multiplica a força em troca de percurso: o trabalho é o mesmo | As bombeadas para subir o carro |
| «O vácuo suga» | O vácuo não puxa nada: o ar de fora empurra | «Tirar o ar»: a coluna desce |
| «Se eu inclinar o tubo, a coluna fica menor» | A altura vertical continua sendo 760 mm | Inclinar o tubo |
| «O ar não pesa» | Uma coluna de ar de toda a atmosfera pesa o mesmo que 760 mm de mercúrio | Torricelli ao nível do mar |

## Simplificações que convém conhecer

1. **g = 9,8 m/s²** e densidades a 20 °C. 1 atm = 101 325 Pa = 760 mmHg.
2. **Líquidos incompressíveis.** A densidade não muda com a profundidade.
3. **Prensa sem escala e sem atrito.** As válvulas e o reservatório que reabastecem o êmbolo pequeno não são desenhados.
4. **Atmosfera média.** A pressão com a altitude segue a atmosfera padrão internacional, exceto no Everest, onde se usa o valor medido (253 mmHg, mais que na atmosfera média).
5. **Coluna de água ideal.** Com água, o simulador dá 10,3 m; na realidade sai um pouco menos, porque em cima não fica vácuo total, e sim vapor de água.
6. **Modelos de partículas** muito ampliados e simplificados.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/presion-fluidos/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 1ª série do Ensino Médio | Atividades 1 a 6, desafios e Aplique o que aprendeu | Uma ou duas aulas de 50 minutos |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: empurra em todas as direções (atividade 1). b) Falsa: só a profundidade conta (atividade 2). c) Falsa: o trabalho é o mesmo (atividade 4). d) Falsa: o ar de fora empurra (atividade 6). e) Verdadeira (atividade 5) |
| Atividade 1 | A 10 m na água: só o líquido, 98 kPa (0,97 atm); total, 199 kPa (1,97 atm). Ao girar a sonda ela marca o mesmo: a pressão empurra igualmente em todas as direções. A 20 m, 196 kPa do líquido: o dobro que a 10 m |
| Atividade 2 | A 20 m, o poço e a gruta marcam o mesmo. A pressão depende só da profundidade, não de quanta água há em volta nem do que há logo acima. Total de 3 atm a 20,7 m (desafio 1) |
| Atividade 3 | O líquido mistério soma 1 atm a cada 6,5 m, em vez de 10,3 m: é 10,3 / 6,5 = 1,6 vez mais denso, uns 1600 kg/m³. 2 atm a uns 6,5 m |
| Atividade 4 | Êmbolo pequeno Ø 8 cm; com o grande de 80 cm a área é 100 vezes maior. O carro (1200 kg) é sustentado com 12 kg e o manômetro marca uns 23 kPa; com o êmbolo de 40 cm (25 vezes) são necessários 48 kg e uns 94 kPa. A van (2400 kg), com 24 kg e o êmbolo de 80 cm. Com o êmbolo de 40 cm (25 vezes), cada bombeada sobe o carro 1 cm: 10 bombeadas para 10 cm e 100 para 1 m; a força é multiplicada por 25 e o percurso é dividido por 25 |
| Atividade 5 | Mar 760 mm, Madri 702 mm, Teide 480 mm, Everest 253 mm. Ao subir, há menos ar em cima e ele pesa menos. Com água, uns 10,3 m: a água é 13,6 vezes menos densa que o mercúrio |
| Atividade 6 | Ao inclinar, o mercúrio avança pelo tubo, mas a altura vertical continua sendo 760 mm; com o tubo largo, também. Ao tirar o ar em volta, a coluna desce até se igualar com a cuba: era o ar de fora que a sustentava |
| Aplique o que aprendeu | 1) p = 1025 · 9,8 · 30 = 301 000 Pa = 301 kPa; total 402 kPa, umas 4 atm. 2) 1 atm = 101 325 Pa; h = 101 325 / (1000 · 9,8) = 10,3 m. 3) F₂ = F₁ · S₂ / S₁ = 200 · 50 = 10 000 N. 4) p = 13 600 · 9,8 · 0,760 = 101 300 Pa |
