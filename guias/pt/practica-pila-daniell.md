# Guia do professor: prática de laboratório “Pilha de Daniell”

## Ficha rápida

Prática de laboratório simulada em que os alunos lixam as placas, enchem os béqueres, montam a pilha de Daniell (Zn | ZnSO₄ ‖ CuSO₄ | Cu) com uma ponte salina de KNO₃ e a medem com um multímetro: tensão sem ponte e com ponte, com os cabos trocados de lado, e corrente com um resistor de 100 Ω. Com `curso=bach`, montam também as pilhas Cu | Ag e Zn | Ag e as comparam com os potenciais de redução. Com **“O que não se vê”** aparecem os elétrons avançando (devagar) pelos cabos, os íons K⁺ e NO₃⁻ atravessando o gel da ponte e, com uma lupa sobre cada placa, o átomo de zinco que sai como íon e o íon de cobre que chega e recebe seus elétrons. Seu uso principal é na 1ª série do Ensino Médio (qualitativa) e na 3ª série.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/practica-pila-daniell](https://simulaciencia.es/pt/simuladores/practica-pila-daniell/) |
| Roteiro dos alunos | [simulaciencia.es/pt/roteiros/practica-pila-daniell](https://simulaciencia.es/pt/roteiros/practica-pila-daniell/), em Word e LibreOffice para adaptá-lo, e em PDF |
| Séries | 1ª e 3ª séries do Ensino Médio |
| Componente | Química (Ciências da Natureza) |
| Duração sugerida | Uma aula de 50 minutos |
| Organização | Individual ou em duplas, com um computador ou tablet por grupo |
| Material | Navegador, sem instalar nada. O roteiro impresso ou digital |
| Conhecimentos prévios | Íons e corrente elétrica; para `curso=bach`, oxidação, redução e potenciais-padrão |
| Acessibilidade | Funciona com mouse, com o dedo ou com o teclado (foco em cada objeto) |

## Como a prática funciona

Na bancada há óculos e luvas, placas de zinco, cobre e prata com uma lixa, béqueres de 250 mL, frascos de ZnSO₄, CuSO₄ e AgNO₃ a 0,1 mol/L (com seus pictogramas de perigo), uma ponte salina em U com gel de KNO₃, cabos com garras jacaré, um suporte de resistor de 100 Ω e um multímetro com escalas de tensão (20 V) e corrente (20 mA) e bornes COM, VΩ e mA. Na parede, a tabela de potenciais de redução. Ao terminar, as soluções vão para o recipiente de descarte de metais, não para a pia.

### Duas séries e dois níveis

| Nível | O que os alunos fazem | O que o simulador verifica |
| --- | --- | --- |
| Guiado (passo a passo) | Seguem oito passos com um caderno na tela | O técnico revisa cada valor em relação às leituras estáveis que o multímetro deu e com qual montagem |
| Livre (com roteiro) | Seguem o roteiro dos alunos com todo o material | Nada. O professor corrige com os valores deste guia |

**`curso=eso` (qualitativa):** lixar as placas; encher os béqueres (cada metal na solução dos seus íons); voltímetro sem ponte (0,00 V); colocar a ponte e medir; trocar os cabos de lado; fechar com 100 Ω e medir a corrente; “O que não se vê”; testar com uma placa menor e recolher.

**`curso=bach`:** montar a pilha Zn | Cu e medir sua força eletromotriz (fem); compará-la com E = E°(cátodo) − E°(ânodo); escrever as semirreações e a reação global; “O que não se vê” com o resistor; montar a pilha Cu | Ag (quem é agora o polo −?); prever e medir a Zn | Ag; explicar as diferenças com a tabela.

### Valores que a prática dá

| Montagem | Leitura |
| --- | --- |
| Zn e Cu sem ponte salina | 0,00 V |
| Zn \| Cu com ponte, COM no zinco | 1,09 V (tabela: 1,10 V) |
| Zn \| Cu com os cabos trocados | −1,09 V |
| Zn \| Cu com 100 Ω e amperímetro em série | 2,61 mA |
| O mesmo com a placa pequena de zinco | 1,09 V em circuito aberto e uns 2,1 mA |
| Cu \| Ag (o cobre é o polo −) | 0,42 V (tabela: 0,46 V) |
| Zn \| Ag | 1,51 V (tabela: 1,56 V), a soma das duas anteriores |
| Massa em 10 min com 2,61 mA | +0,52 mg de cobre na placa de cobre e −0,53 mg de zinco |

A diferença com a tabela se deve a que aqui as soluções são 0,1 mol/L e não 1 mol/L; na pilha Zn | Cu as duas concentrações iguais se compensam, mas não nas de prata (Ag⁺ leva um elétron e Cu²⁺ e Zn²⁺, dois).

### Erros com consequências

| Erro | O que acontece |
| --- | --- |
| Não lixar as placas | Leitura baixa que não estabiliza: o óxido falseia a medida |
| Medir sem ponte salina | 0,00 V: o circuito não está fechado |
| Colocar o amperímetro sem resistor | Curto-circuito: a pilha se descarrega com toda a corrente que pode dar |
| Cabos invertidos | A leitura sai negativa: o sinal diz qual é o polo + |
| Escala ou borne errados | O multímetro marca 0, “1” de fora de escala ou nada |
| Ponte de KCl com a prata | Precipitaria AgCl: por isso a ponte é de KNO₃ |
| Jogar as soluções na pia | O técnico pede para levá-las ao recipiente de descarte de metais |

### Distribuir a prática já preparada

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nível livre ou o guiado | simulaciencia.es/pt/simuladores/practica-pila-daniell/?nivel=libre |
| `curso=eso` ou `bach` | `eso`: a pilha de Daniell, qualitativa. `bach`: também Cu \| Ag e Zn \| Ag com os potenciais | …/practica-pila-daniell/?nivel=guiada&curso=bach |
| `fijo=1` | Não deixa mudar o nível nem a série | …/practica-pila-daniell/?nivel=guiada&curso=eso&fijo=1 |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-pila-daniell/?tema=claro |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE de Física e Química da Comunidade de Madri, em tradução própria.

### 1ª série do Ensino Médio: uma pilha por dentro

*15–16 anos*

**Conteúdos.** Bloco C, «A mudança»: «Descrição qualitativa de reações químicas de interesse: reações de combustão, neutralização e processos eletroquímicos simples, avaliando as implicações que têm na tecnologia, na sociedade ou no meio ambiente».

**Proposta de aula (50 min), com `curso=eso`.** Pergunta inicial antes de colocar a ponte: “O que você acha que atravessa a ponte salina: elétrons, íons ou nada?”. Nível guiado em duplas. Fechamento com “O que não se vê”: pelo fio passam elétrons, pela ponte passam íons, e em cada placa um metal se dissolve e o outro cresce.

### 3ª série do Ensino Médio: pilhas galvânicas

*17–18 anos*

**Conteúdos.** Bloco B, «Reações químicas», 5. Reações redox: «Eletrodos. Potencial-padrão de um par redox. Espontaneidade de processos químicos e eletroquímicos que envolvam dois pares redox. Pilhas galvânicas e células eletroquímicas», «Leis de Faraday: quantidade de carga elétrica e quantidades de substância em um processo».

**Proposta de aula.** Com `curso=bach`: fem da pilha Zn | Cu e E = E°(cátodo) − E°(ânodo); semirreações Zn → Zn²⁺ + 2 e⁻ e Cu²⁺ + 2 e⁻ → Cu; a pilha Cu | Ag, em que o cobre passa a ser o polo −; a pilha Zn | Ag como soma das duas. A massa depositada em 10 min serve para aplicar a lei de Faraday: m = I · t · M / (z · F) = 2,61 · 10⁻³ · 600 · 63,55 / (2 · 96 485) = 0,52 mg de cobre. A prática não usa a equação de Nernst, que não está no currículo de Madri.

## Avaliação

| Critério | O que se observa |
| --- | --- |
| Montagem | Lixa as placas, cada metal na solução dos seus íons, ponte salina e resistor em série com o amperímetro |
| Medidas | Tensões com duas casas decimais e sinal, corrente em mA com a escala adequada |
| Interpretação | Identifica o ânodo (−, oxidação) e o cátodo (+, redução) e explica o que atravessa a ponte |
| `curso=bach` | Semirreações balanceadas, fem calculada com a tabela e comparada com a medida |
| Segurança e resíduos | Óculos e luvas; soluções no recipiente de descarte de metais |

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “Os elétrons atravessam a ponte” | Pela ponte passam íons; os elétrons passam pelos cabos | Previsão antes de colocar a ponte e “O que não se vê” |
| “A ponte não é necessária” | Sem ela não há circuito fechado: 0,00 V | Medir sem ponte |
| “O cobre é sempre o polo +” | Depende do metal com que forma o par: diante da prata é o polo − | Pilha Cu \| Ag |
| “A tensão depende do tamanho da placa” | A fem não; a corrente, um pouco | Placa pequena: mesma tensão, menos corrente |
| “Os elétrons correm pelo cabo em alta velocidade” | Avançam cerca de 1 mm por hora | “O que não se vê” com a legenda |
| “Os íons da ponte reagem” | Só compensam a carga dos béqueres | Os K⁺ e NO₃⁻ não mudam |

## Simplificações que convém conhecer

1. **Potenciais ajustados** ao que se mede em uma escola a 0,1 mol/L: Zn | Cu 1,09 V, Cu | Ag 0,42 V e Zn | Ag 1,51 V.
2. **Resistência interna** fixa de 316 Ω (420 Ω com a placa pequena); a pilha não se esgota durante a prática.
3. **Circuito resolvido por nós:** o voltímetro tem 10 MΩ entre VΩ e COM, e o borne mA, 1 Ω.
4. **“O que não se vê”** desenha só algumas partículas; sua velocidade é proporcional à corrente, não em escala.
