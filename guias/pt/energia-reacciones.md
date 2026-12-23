# Guia do professor: simulador da energia das reações

## Ficha rápida

O simulador da energia das reações transforma a termoquímica em níveis e caminhos desenhados em escala: subir absorve energia (laranja) e descer libera (azul). Ele tem quatro modos. Em **Entalpia e ligações** as ligações são rompidas e formadas uma a uma e a escada de entalpia é desenhada em escala até fechar o balanço em ΔH. Em **Lei de Hess** reações dadas são invertidas e multiplicadas até somar a reação desejada. Em **Born-Haber** percorre-se passo a passo o ciclo de formação de um sal para encontrar a energia reticular. Em **Gibbs** um controle de temperatura mostra as setas ΔH, −T · ΔS e ΔG e o ponto em que a espontaneidade muda. Seu uso principal é na 2ª série do Ensino Médio (entalpia e Hess) e na Química da 3ª série (Born-Haber e Gibbs).

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/energia-reacciones](https://simulaciencia.es/pt/simuladores/energia-reacciones/) |
| Séries | 2ª série do Ensino Médio (Entalpia e ligações, Lei de Hess) e Química da 3ª série (todos) |
| Componente | Química |
| Duração sugerida | 15–20 minutos por modo com o simulador projetado; a ficha de atividades ocupa uma ou duas aulas |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada |
| Conhecimentos prévios | Balanceamento de reações, ligação covalente, energia de ionização e afinidade eletrônica (para Born-Haber) |
| Acessibilidade | Botões grandes, um passo de cada vez e diagramas com os números escritos, sem precisar medir a olho. «A conta» e «Pense e comprove» podem ser ocultados para deixar mais espaço para o diagrama |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

Em todos os modos, à direita, **A conta** escreve a soma com seus números e **Pense e comprove** faz perguntas de múltipla escolha com a explicação. Todas as energias são escritas como o ΔH do processo tal como está escrito.

### Entalpia e ligações

Seis reações: H₂ + Cl₂, combustão do metano, formação da água, N₂ + O₂, síntese da amônia e hidrogenação do eteno. Toca-se para romper cada ligação dos reagentes (a escada sobe, laranja) e para formar cada ligação dos produtos (desce, azul). Ao fechar o balanço aparecem o ΔH, um termômetro da vizinhança (que esquenta nas exotérmicas) e a comparação com o dado experimental, com uma nota que explica por que não coincide totalmente. Com a água líquida (botão de condensar), vê-se quanto a mais é liberado.

Energias de ligação (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432, O=O 498, N≡N 945, N=O 631, C–H 413, O–H 463, C=O 799, N–H 391, C–C 348, C=C 614.

### Lei de Hess

Uma reação desejada e duas ou três reações dadas. Cada uma pode ser **invertida** (o sinal de ΔH muda) e **multiplicada** até que, somadas, deem a reação desejada; as espécies que sobram são riscadas. Problemas: C → CO, formar metano, grafite → diamante, queimar metano com entalpias de formação e a termita. O diagrama desenha os dois caminhos e mostra que o ΔH não depende do caminho.

### Born-Haber

O ciclo passo a passo para NaCl, KCl, LiF, MgO e CaCl₂: sublimação do metal, dissociação do não metal, energias de ionização, afinidades eletrônicas e energia reticular, em relação à entalpia de formação. A incógnita pode ser a energia reticular ou a afinidade eletrônica.

### Gibbs

Cinco processos: fusão do gelo, decompor calcário, síntese da amônia, combustão do propano e formação do ozônio. Um controle de temperatura em kelvin e três setas: ΔH, −T · ΔS e sua soma ΔG. O gráfico de ΔG em função de T marca a temperatura em que a espontaneidade muda, com exemplos reais (congelador, forno de cal, reator industrial, chama).

### Compartilhar o simulador já preparado

O botão de link copia um endereço que abre o simulador como está. Parâmetros:

| Parâmetro | Valores |
| --- | --- |
| `modo` | `entalpia`, `hess`, `born`, `gibbs` |
| Entalpia | `r` (`hcl`, `metano`, `agua`, `no`, `nh3`, `eteno`), `paso`, `cond=1`, `comp=1` |
| Hess | `p` (`co`, `ch4`, `diamante`, `fmetano`, `termita`), `c` (coeficientes; negativo = invertida), `o` (ordem de uso) |
| Born-Haber | `sal` (`NaCl`, `KCl`, `LiF`, `MgO`, `CaCl2`), `inc=AE`, `paso` |
| Gibbs | `p` (`hielo`, `caliza`, `nh3`, `propano`, `ozono`), `T` (em K) |
| Comuns | `cuenta=0`, `preguntas=0` |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE da Comunidade de Madri, em tradução própria.

### 2ª série do Ensino Médio: entalpia e lei de Hess

*16–17 anos*

**Conteúdos.** Bloco B, «Reações químicas»: energia das reações químicas, reações exotérmicas e endotérmicas e lei de Hess.

**Proposta (50 min).**

1. **Pergunta inicial (5 min).** «Romper uma ligação absorve ou libera energia?». Muitos dizem que libera.
2. **H₂ + Cl₂ (10 min).** Romper e formar, passo a passo. ΔH = 679 − 864 = −185 kJ, quase o experimental.
3. **Combustão do metano (10 min).** Com a água gasosa e depois líquida. Por que a conta com energias médias não dá o valor exato.
4. **Lei de Hess (20 min).** C → CO e formar metano, em duplas: inverter, multiplicar e somar.
5. **Fechamento (5 min).** O ΔH só depende do início e do fim.

### Química da 3ª série: Born-Haber e espontaneidade

*17–18 anos*

**Conteúdos.** Bloco A, item 4: «Energia envolvida na formação de […] cristais» (ciclo de Born-Haber). Bloco B: termoquímica, entalpia, entropia e energia de Gibbs, e espontaneidade das reações.

**Proposta (duas aulas).** Born-Haber com NaCl e MgO: por que o retículo do MgO é quase cinco vezes mais estável (cargas 2+ e 2−, íons pequenos), e por que compensa pagar a segunda ionização do magnésio e a segunda afinidade do oxigênio, que são positivas. Gibbs: o gelo e o calcário (endotérmicas, espontâneas em temperatura alta), a amônia (exotérmica, espontânea em temperatura baixa) e o ozônio (nunca espontânea).

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Romper ligações libera energia» | Romper sempre absorve; formar libera | A escada sobe (laranja) ao romper |
| «A energia fica guardada nas ligações e é liberada quando elas se rompem» | Ela é liberada ao formar ligações mais fortes que as que se rompem | O balanço da combustão do metano |
| «A conta com energias de ligação dá o valor exato» | Usa valores médios; o dado experimental é outro | A comparação com o experimental e sua nota |
| «Se eu inverto uma reação, o ΔH não muda» | Muda de sinal | Inverter em Lei de Hess |
| «Por um caminho mais longo se libera mais» | O ΔH só depende dos estados inicial e final | Os dois caminhos do diagrama de Hess |
| «ΔH negativo significa que é espontânea» | Quem decide é ΔG = ΔH − T · ΔS | O gelo derrete a 25 °C embora ΔH > 0 |
| «Espontânea é rápida» | Espontânea não diz nada sobre a velocidade | O propano: ΔG < 0 sempre, mas é preciso uma faísca |
| «Todas as afinidades eletrônicas liberam energia» | A segunda afinidade do oxigênio absorve 744 kJ/mol | Born-Haber do MgO |
| «Dá para subtrair ΔH em kJ e ΔS em J/K» | É preciso passar para as mesmas unidades | Pergunta de «Pense e comprove» em Gibbs |

## Simplificações que convém conhecer

1. **Dados arredondados** do CRC Handbook (97ª ed.), a 25 °C e condições-padrão.
2. **Energias de ligação médias**, exceto as das moléculas diatômicas, que vêm das entalpias de formação dos átomos gasosos.
3. **ΔH e ΔS constantes** com a temperatura no modo Gibbs. Por isso o calcário muda a 846 °C e não aos 900 °C de um forno real (que, além disso, trabalha com a pressão do CO₂).
4. **Termômetro da vizinhança** aproximado: 0,1 mol de reação aquecendo 1 kg de água.
5. **Born-Haber por mol de sal**, com valores arredondados; no CaCl₂ a afinidade é a dos dois cloros.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/energia-reacciones/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 2ª série do Ensino Médio | Atividades 1 a 3 e Aplique o que aprendeu (1 a 3) | Uma aula de 50 minutos |
| 3ª série do Ensino Médio | Atividades 3 a 5, Aplique o que aprendeu (4 e 5) e Para ir além | Uma aula de 50 minutos |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: romper absorve (atividade 1). b) Falsa: muda de sinal (atividade 3). c) Falsa: não depende do caminho (atividade 3). d) Falsa: o gelo derrete a 25 °C com ΔH > 0 (atividade 5). e) Falsa: a energia é liberada ao formar ligações (atividade 1) |
| Atividade 1 | Romper H–H e Cl–Cl: +436 + 243 = +679 kJ. Formar 2 H–Cl: −2 · 432 = −864 kJ. ΔH = −185 kJ, exotérmica; experimental −184,6 kJ. Formar libera mais do que custou romper |
| Atividade 2 | Romper: 4 · 413 + 2 · 498 = 2648 kJ. Formar: 2 · 799 + 4 · 463 = 3450 kJ. ΔH = −802 kJ (experimental −802,5). Com água líquida são liberados mais 88 kJ: −890,5 kJ. A conta usa energias médias e em geral não é exata |
| Atividade 3 | C(grafite) + O₂ → CO₂, −393,5 kJ, como está. CO + ½ O₂ → CO₂ invertida: CO₂ → CO + ½ O₂, +283,0 kJ. Soma: C + ½ O₂ → CO, ΔH = −110,5 kJ. Não é possível medir diretamente porque sempre se forma um pouco de CO₂ |
| Atividade 4 | NaCl: −411 = 108 + 121 + 496 − 349 + U; U = −787 kJ/mol. MgO: −602 = 147 + 249 + 738 + 1451 − 141 + 744 + U; U = −3790 kJ/mol. O retículo do MgO é quase cinco vezes mais estável: cargas duplas e íons pequenos. Essa energia compensa a segunda ionização e a segunda afinidade |
| Atividade 5 | Gelo: ΔH = +6,01 kJ, ΔS = +22,0 J/K; muda em T = 6,01 / 0,0220 = 273 K (0 °C). Calcário: 179 / 0,160 = 1119 K (846 °C). Amônia: ΔH = −91,8 kJ, ΔS = −198 J/K; espontânea abaixo de 464 K. Ozônio: ΔH > 0 e ΔS < 0, nunca espontânea |
| Aplique o que aprendeu | 1) Romper 945 + 3 · 436 = 2253 kJ; formar 6 · 391 = 2346 kJ; ΔH = −93 kJ (experimental −91,8). 2) Romper 2 · 436 + 498 = 1370 kJ; formar 4 · 463 = 1852 kJ; ΔH = −482 kJ. 3) ΔH = −393,5 − (−395,4) = +1,9 kJ: grafite → diamante é endotérmica. 4) ΔG = 179 − 298 · 0,160 = +131 kJ: a 25 °C não se decompõe. 5) T = 6,01 / 0,022 = 273 K |
| Para ir além | 1) ΔH = −1675,7 − (−824,2) = −851,5 kJ. 2) ΔG(1300 K) = 179 − 1300 · 0,160 = −29 kJ: espontânea no forno. 3) É espontânea, mas a energia de ativação é alta: é preciso uma faísca |
