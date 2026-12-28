# Guia do professor: simulador de propriedades periódicas

## Ficha rápida

O simulador de propriedades periódicas não mostra só como variam o raio atômico, o raio iônico, a energia de ionização, a afinidade eletrônica e a eletronegatividade, mas por quê. Desenha dois átomos cortados ao meio e na mesma escala, com suas camadas de elétrons, e embaixo faz a conta da carga nuclear efetiva com as regras de Slater: quantos prótons há e quantos cada grupo de elétrons blinda. Assim se vê que ao longo de um período a carga vence e ao descer num grupo a camada vence. As energias são sempre as medidas (NIST e X-Ray Data Booklet), e é possível arrancar elétrons internos ou um atrás do outro para encontrar o grande salto. O uso principal é na Química da 3ª série do Ensino Médio, com aplicação na 2ª série.

| Item | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/propiedades-periodicas](https://simulaciencia.es/pt/simuladores/propiedades-periodicas/) |
| Séries | Química da 3ª série do Ensino Médio (uso principal) e 2ª série |
| Componente | Química |
| Duração sugerida | 20–25 minutos de explicação por propriedade com o simulador projetado; a ficha de atividades ocupa uma ou duas aulas |
| Material | Projetor ou lousa digital; funciona no navegador, também no celular e no tablet, sem instalar nada. Para explicar, melhor uma tela grande |
| Conhecimentos prévios | Distribuição eletrônica com o diagrama de Linus Pauling, camadas e subníveis, posição na tabela periódica |
| Acessibilidade | Quatro temas visuais na engrenagem (SimulaCiencia, Escuro, Claro e Alto contraste) e tela cheia. As mudanças de elemento e os elétrons arrancados são anunciados pelo leitor de tela. A tabela pode ser percorrida com o teclado |

Incorpore no seu ambiente virtual: [passos para Moodle, Google Sites, Teams e mais](https://simulaciencia.es/pt/incorporar/)

## Como o simulador funciona

Em cima escolhem-se as cinco propriedades: **Raio atômico**, **Raio iônico**, **Ionização**, **Afinidade** e **Eletronegatividade**. Todas compartilham a mesma tela:

- **Os átomos.** À esquerda, dois átomos (A e B) cortados ao meio e na mesma escala. As coroas são as camadas com elétrons, com as cores do visualizador de Configuração eletrônica (1 vermelho, 2 laranja, 3 verde, 4 azul, 5 violeta, 6 rosa). Os pontos são os elétrons externos, mas não são órbitas: o elétron está espalhado numa nuvem. As camadas internas são desenhadas como uma esfera.
- **A conta da carga.** Embaixo de cada átomo, uma barra com seus prótons e, em cascata, os três grupos de Slater: os elétrons de camadas mais internas blindam 1 cada (cinza), os da camada n − 1 blindam 0,85 (amarelo) e os da mesma camada só 0,35 (listrado; 0,30 no 1s). À direita vai a subtração escrita, por exemplo «11 − 2 · 1 − 8 · 0,85 = 2,2». O que sobra sem blindar é a carga nuclear efetiva, Z<sub>ef</sub> = Z − S.
- **O cartão central** muda com o modo: contornos sobrepostos dos dois raios, a série isoeletrônica, a escada de energias, o ânion ou a escala de Pauling.
- **O painel** da direita dá os valores de A e B e explica a diferença em quatro linhas.
- **A tabela periódica** colorida pela propriedade serve para escolher o elemento (do H ao Rn, sem o bloco f), e o **gráfico** em função de Z mostra os dentes de serra de cada período. As exceções levam um ponto.

**Comparar com** escolhe o átomo B: o seguinte do período (→), o seguinte do grupo (↓) ou nenhum. «▶ Percorrer o grupo» ou o período vai trocando sozinho.

### Os cinco modos

| Modo | O que se vê | Dados |
| --- | --- | --- |
| Raio atômico | Os dois átomos em escala, a Z<sub>ef</sub> do elétron externo e o raio | Calculado (Clementi e Raimondi, 1967) |
| Raio iônico | O átomo e seu íon, ou uma série isoeletrônica (por exemplo N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ e Al³⁺, todos com 10 elétrons). «Percorrer a série» | Shannon (1976), coordenação 6; o átomo com seu raio covalente (Cordero, 2008) |
| Ionização | A escada de energias de cada camada. Toca-se um nível para arrancar um elétron interno (selo «N VEZES MAIS!») ou «Continuar arrancando» para as energias sucessivas (selo «SALTO!» ao começar uma camada interna) | NIST; internos do X-Ray Data Booklet, medidos no sólido |
| Afinidade | «Adicionar um elétron»: onde ele entra e quanta energia é liberada, com ΔH ao lado e seu sinal. Se o ânion não for estável (gases nobres, Be, Mg, N, Zn…), o simulador indica | Valores medidos |
| Eletronegatividade | O par de uma ligação e a escala de Pauling. A ajuda cita Mulliken e Allred-Rochow | Pauling, sem unidades |

O modelo de Slater **explica a tendência**, mas não é usado para calcular energias: as energias que aparecem são sempre medidas. A escada de energias não está em escala, porque as das camadas internas são enormes; os números, porém, são os medidos.

### Desafios

1. Percorra um grupo em Raio atômico e explique por que ele cresce mesmo havendo mais prótons.
2. Arranque um elétron interno e compare sua energia com a do mais externo.
3. Encontre o grande salto nas energias de ionização sucessivas.
4. Encontre uma exceção na energia de ionização de um período.
5. Tente dar um elétron a um gás nobre.
6. Percorra uma série isoeletrônica e explique por que os íons não têm o mesmo tamanho.

### Compartilhar o simulador já preparado

O botão 🔗 copia um endereço com o que está na tela. Também pode ser escrito à mão:

| Parâmetro | Efeito | Exemplo |
| --- | --- | --- |
| `modo=` | `radio`, `ionico`, `ionizacion`, `afinidad` ou `electronegatividad` | …/propiedades-periodicas/?modo=ionizacion |
| `z=` ou `elemento=` | Elemento, por número atômico, símbolo ou nome em espanhol | `z=11`, `elemento=cl` |
| `comparar=` | `periodo`, `grupo` ou `ninguno`; em Raio iônico, `atomo` ou `iso` | `comparar=grupo` |
| `electron=` | Em Ionização, o subnível do elétron que é arrancado | `electron=2p` |
| `retos=1` | Abre o painel de desafios | |

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; os conteúdos citados são os do currículo LOMLOE da Comunidade de Madri, em tradução própria.

### 2ª série do Ensino Médio: raio, ionização e afinidade

*16–17 anos*

**Conteúdos.** Bloco A, «Ligação química e estrutura da matéria»: «A configuração eletrônica e o sistema periódico. Propriedades periódicas dos elementos químicos: raio atômico, energia de ionização e afinidade eletrônica».

**Objetivos.** Explicar a variação do raio e da energia de ionização com duas ideias: a camada do elétron e a carga que o atrai. Saber que os elétrons da mesma camada quase não se blindam entre si.

**Proposta (50 min).**

1. **Pergunta inicial (5 min).** «O cloro tem 17 elétrons e o sódio 11. Qual é maior?». Quase todo mundo diz o cloro.
2. **Raio atômico ao longo do período 3 (15 min).** Do sódio ao cloro com «→ período»: a conta mostra que Z<sub>ef</sub> sobe de 2,2 para 6,1 e a camada 3 encolhe.
3. **Descer no grupo 1 (10 min).** «↓ grupo» e «Percorrer o grupo»: Z<sub>ef</sub> fica em 2,2, mas o elétron está numa camada a mais.
4. **Ionização (15 min).** A primeira energia ao longo do período 2 e as exceções B e O. Arrancar um elétron 2p do sódio: custa cerca de 6 vezes mais que o 3s.
5. **Fechamento (5 min).** As duas ideias na lousa: mais prótons com a mesma camada, mais atração; uma camada a mais, mais longe.

### Química da 3ª série do Ensino Médio: as cinco propriedades

*17–18 anos*

**Conteúdos.** Bloco A, «Ligação química e estrutura da matéria», item 3: «Propriedades periódicas: raio atômico, raio iônico, energia de ionização, afinidade eletrônica, eletronegatividade. Aplicação à previsão dos valores das propriedades dos elementos da tabela a partir da sua posição nela».

**Proposta (duas aulas).** Primeira: raio atômico, raio iônico (átomo → íon e séries isoeletrônicas) e energias de ionização sucessivas, com o grande salto como prova das camadas. Segunda: afinidade (por que o flúor libera menos que o cloro e os gases nobres não captam elétrons) e eletronegatividade, ligando com o tipo de ligação. As questões de vestibular e do Enem que pedem «justifique a ordem» se resolvem com a conta de Slater.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| «Mais elétrons, átomo maior» | Num período, os elétrons vão para a mesma camada e quase não se blindam; os prótons a mais puxam mais e o átomo encolhe | Sódio contra cloro: 190 pm contra 79 pm |
| «Mais prótons, sempre átomo menor» | Ao descer num grupo, os prótons a mais ficam blindados por uma camada completa; a camada nova manda | Potássio contra sódio: Z<sub>ef</sub> = 2,2 nos dois, e o K é maior |
| «Todos os elétrons blindam igual» | Os internos blindam quase 1; os da mesma camada, só 0,35 | A cascata de Slater com suas cores |
| «Os elétrons giram em órbitas» | O elétron está espalhado numa nuvem; as coroas são zonas de probabilidade | «Como ler a cena» |
| «A energia de ionização sempre cresce ao longo do período» | Há exceções: B menor que Be, O menor que N | O ponto no gráfico e o desafio 4 |
| «Íons com o mesmo número de elétrons têm o mesmo tamanho» | Com mais prótons, a mesma nuvem é mais apertada | Série isoeletrônica: de N³⁻ (146 pm) a Al³⁺ (53,5 pm) |
| «O flúor é o que mais libera energia ao captar um elétron» | O cloro libera mais (348,6 contra 328,2 kJ/mol): no flúor, tão pequeno, o elétron novo é repelido pelos outros | Modo Afinidade, F contra Cl |
| «Os gases nobres têm a afinidade mais alta porque são estáveis» | Não captam elétrons: o ânion não é estável | Desafio 5 com o argônio |

## Simplificações que convém conhecer

1. **Slater explica, não calcula.** As regras de Slater dão uma ideia da carga efetiva, mas não distinguem um elétron p de um s da mesma camada nem a repulsão entre dois elétrons no mesmo orbital. Por isso não explicam as exceções B/Be e O/N, e a cena diz isso.
2. **Raios de origens diferentes.** O raio atômico é calculado (Clementi); em Raio iônico usam-se raios cristalinos (Shannon) e o átomo é desenhado com seu raio covalente, para não misturar origens. Nas energias sucessivas, o íon é desenhado com um raio estimado («≈»).
3. **Elétrons internos medidos no sólido.** As energias do X-Ray Data Booklet são aproximadas para comparar com a do átomo livre.
4. **Escala comprimida** na escada de energias.
5. **Sem bloco f.** Lantanídeos e actinídeos não podem ser escolhidos; do H ao Rn.
6. **Afinidade com sinal.** É dada como energia liberada (positiva se liberada), com ΔH ao lado com seu sinal, que é a convenção de muitos livros.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/propiedades-periodicas/) segue o esquema prever, observar e explicar. Cada atividade tem um link para o simulador já preparado. Pode ser baixada em Word e LibreOffice para adaptá-la.

| Série | Atividades | Duração sugerida |
| --- | --- | --- |
| 2ª série do Ensino Médio | Atividades 1 a 4 e Aplique o que aprendeu (1 e 2) | Uma aula de 50 minutos |
| 3ª série do Ensino Médio | Todas, com Aplique o que aprendeu e Para ir além | Duas aulas |

### Respostas

| Item | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: o cloro é menor (atividade 1). b) Falsa: o potássio é maior (atividade 2). c) Falsa: B < Be e O < N (atividade 4). d) Falsa: com mais prótons, o íon é menor (atividade 5). e) Falsa: os gases nobres não captam elétrons (atividade 6) |
| Atividade 1 | Na: 11 − 2 · 1 − 8 · 0,85 = 2,2; raio 190 pm. Cl: 17 − 2 · 1 − 8 · 0,85 − 6 · 0,35 = 6,1; raio 79 pm. Os elétrons novos vão para a mesma camada e blindam só 0,35; cada próton novo atrai mais do que o elétron novo blinda, então Z<sub>ef</sub> sobe e a camada 3 encolhe |
| Atividade 2 | Li 167 pm, Na 190 pm, K 243 pm. Z<sub>ef</sub> = 1,3 no Li e 2,2 no Na e no K: quase igual. O que muda é a camada do elétron externo (2, 3 e 4), cada vez mais longe |
| Atividade 3 | Na: 3s 495,8 kJ/mol; um 2p custa cerca de 6 vezes mais (Z<sub>ef</sub> = 6,85 contra 2,2 e uma camada mais perto). Mg sucessivas: 737,7; 1450,7; 7732,7 kJ/mol. O grande salto, cerca de 5,3 vezes, chega na terceira, porque sai de uma camada interna: o magnésio tem 2 elétrons de valência e forma Mg²⁺ |
| Atividade 4 | Li 520,2; Be 899,5; B 800,6; C 1086,5; N 1402,3; O 1313,9; F 1681,0; Ne 2080,7 kJ/mol. Cresce por causa da Z<sub>ef</sub>. Exceções: o B (seu elétron 2p está um pouco mais alto em energia que o 2s) e o O (o quarto elétron 2p entra num orbital já ocupado e é repelido). Slater não as explica |
| Atividade 5 | N³⁻ 146, O²⁻ 140, F⁻ 133, Na⁺ 102, Mg²⁺ 72, Al³⁺ 53,5 pm. Todos têm 10 elétrons; o número de prótons sobe de 7 para 13 e aperta a nuvem. Na 190 pm (covalente 166) → Na⁺ 102: perde a camada 3 inteira |
| Atividade 6 | F 328,2; Cl 348,6 kJ/mol liberados. O flúor é tão pequeno que o elétron novo é repelido pelos outros sete da camada 2. Argônio: o ânion não é estável; o elétron teria que ir para a camada 4, muito blindada |
| Atividade 7 | Cresce para cima e para a direita: F 3,98 (a maior), Cs 0,79. Diferença Na–Cl: 3,16 − 0,93 = 2,23, ligação iônica; C–H: 2,55 − 2,20 = 0,35, covalente quase apolar |
| Aplique o que aprendeu | 1) Mg > Si > S: mesma camada, Z<sub>ef</sub> crescente. 2) Rb > K > Na: uma camada a mais em cada um. 3) O²⁻ > F⁻ > Na⁺ > Mg²⁺: isoeletrônicos, mais prótons. 4) O salto entre a 3ª e a 4ª indica 3 elétrons de valência: grupo 13 (é o alumínio). 5) A EI do K é menor que a do Na: o elétron está na camada 4, mais longe, com a mesma Z<sub>ef</sub> |
| Para ir além | 1) Mulliken: (EI + AE) / 2; Allred-Rochow: proporcional a Z<sub>ef</sub> / r². As três dão a mesma tendência. 2) Na 3s: Z<sub>ef</sub> = 2,2; Na 2p: 11 − 2 · 0,85 − 7 · 0,35 = 6,85. 3) O salto é mais claro nas energias sucessivas do que nas primeiras energias de ionização: é a prova experimental das camadas |
