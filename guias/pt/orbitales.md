# Guia do professor: visualizador “Orbitais atômicos”

## Ficha rápida

“Orbitais atômicos” é um visualizador de laboratório para ver a forma, o tamanho e a estrutura interna dos orbitais. Na vista **Orbital** desenha a solução exata da equação de Schrödinger para um elétron e um núcleo de carga Z (H, He⁺, Li²⁺…), de 1s a 6f, sem malhas nem desenhos prontos: a função é calculada em cada pixel. Pode ser vista como **isossuperfície** com o sinal de ψ em cor, como **densidade** ou como **pontos** que aparecem um a um em posições sorteadas com a probabilidade real. Um **corte** abre o orbital para ver seus nós, e os gráficos de probabilidade radial são lidos sobre o próprio visualizador. Na vista **Átomo** escolhe-se um elemento de H a Kr e veem-se seus orbitais ocupados com a carga nuclear efetiva, para entender por que o 4s define o tamanho do potássio. Tem dois níveis: **Ensino Médio** e **Universidade**, que acrescenta as fórmulas de R(r) e Y(θ, φ), a função radial e o raio médio. O uso principal é na Química da 3ª série do Ensino Médio.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/orbitales](https://simulaciencia.es/pt/simuladores/orbitales/) |
| Séries | 3ª série do Ensino Médio, Química (aplicação na 2ª série e nos primeiros semestres da universidade) |
| Componente | Química |
| Tempo sugerido | 15–20 minutos de explicação com o visualizador projetado; a ficha de atividades rende uma aula |
| Material | Projetor ou lousa digital; funciona no navegador, também em celular e tablet, sem instalar nada. “Modo projeção” deixa o visualizador na largura toda e guarda os controles em uma gaveta “Controles” |
| Conhecimentos prévios | Modelo de Bohr e espectros, números quânticos e distribuição eletrônica |
| Acessibilidade | O orbital gira arrastando ou com as setas do teclado e se aproxima com a roda do mouse ou com + e −; todos os controles funcionam pelo teclado. Letra grande pensada para ser lida do fundo da sala. O botão “Link” copia um endereço que abre o visualizador tal como está, para colocá-lo na ficha ou no ambiente virtual |

## Como funciona o simulador

Em cima escolhe-se a vista (**Orbital** ou **Átomo**) e o nível (**Ensino Médio** ou **Universidade**). À esquerda ficam os controles, no centro o visualizador e à direita a explicação, os gráficos e os dados.

**Vista Orbital.** Quatro controles definem o orbital: *n* (nível, de 1 a 6), *l* (forma: s, p, d, f), *m* (orientação) e Z (carga nuclear, de 1 a 10). No nível Universidade os rótulos passam a “principal”, “secundário” e “real”. Usam-se os orbitais reais que aparecem nos livros (pₓ, d_xy, d_z²…). Na orientação, o valor **“todos”** mostra ao mesmo tempo as 2l + 1 orientações do subnível, como se ele estivesse cheio.

| Representação | O que mostra |
| --- | --- |
| Isossuperfície | A superfície que contém uma porcentagem da probabilidade de encontrar o elétron (90 % por padrão; vai de 10 a 99 %). Com “Fase”, a cor é o sinal de ψ: laranja positivo e azul negativo. Não é a carga |
| Densidade | ψ² como uma nuvem: mais intensa onde é mais provável encontrar o elétron |
| Pontos | Cada ponto é uma posição sorteada com probabilidade ψ², como uma medida de onde está o elétron. Os pontos aparecem e se apagam; com “Acumular posições” eles ficam e um contador diz quantos já são. Não são uma trajetória |

**Corte.** “Metade” tira a metade do orbital voltada para a câmera pelo plano xy, xz ou yz, e “Cunha” tira um quarto. Sobre o plano desenha-se ψ com curvas de nível: as linhas escuras são nós. “Nós radiais” desenha as esferas em que ψ se anula.

**Painel direito.** O gráfico de **probabilidade radial** (r²R² no nível Universidade) diz a que distância do núcleo é mais provável encontrar o elétron. Ao passar o dedo ou o mouse pelo gráfico, o raio é marcado no visualizador. Abaixo ficam a energia Eₙ, os nós radiais e angulares (com sua posição) e o raio mais provável em a₀ e em pm. No nível Universidade acrescentam-se as fórmulas de R(r) e de Y(θ, φ), o gráfico de R(r), o raio médio ⟨r⟩ e a degenerescência. ⤢ amplia cada gráfico.

**Vista Átomo.** Escolhe-se um elemento de H a Kr. O painel esquerdo dá sua distribuição eletrônica e a lista de orbitais ocupados com sua carga nuclear efetiva Z_ef, calculada com as regras de Slater ou com os valores de Clementi-Raimondi. Ao escolher um subnível, seu orbital aparece no visualizador. A “Escala” o compara com o tamanho do átomo (círculo do raio atômico) ou com o mesmo orbital no hidrogênio. À direita, a **distribuição radial do átomo** mostra um máximo por camada (K, L, M, N) e o subnível escolhido em cor.

**Para a aula.** “Fundo” branco para projetar em salas muito claras. “Exportar” salva a vista em PNG ou as curvas radiais em CSV (com ponto ou com vírgula decimal para o Excel) e copia uma citação da ferramenta. **“Link”** copia um endereço que abre o visualizador como está. Também pode ser escrito à mão: `?n=2&l=1`, `?n=3&l=2&k=-1` (os cinco d de uma vez), `?rep=puntos&acum=1`, `?corte=mitad&plano=xz`, `?vista=atomo&el=K&sub=4s`, `?nivel=uni` ou `?fondo=blanco`.

## Uso em cada série

As séries seguem a equivalência por idade com o currículo espanhol para o qual o visualizador foi pensado (2.º e 1.º de Bachillerato correspondem à 3ª e à 2ª série do Ensino Médio); as habilidades citadas são as da BNCC (Ciências da Natureza e suas Tecnologias) com que ele se relaciona. O modelo quântico do átomo com orbitais, números quânticos e nós é um aprofundamento em relação à BNCC, habitual na Química do Ensino Médio e nos vestibulares.

### 3ª série do Ensino Médio, Química: o modelo quântico do átomo

*17–18 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT201 (analisar e discutir modelos e teorias de diferentes épocas e compará-los com as teorias aceitas hoje), EM13CNT205 (interpretar resultados e fazer previsões com base em noções de probabilidade e incerteza), que sustenta a ideia de orbital como região de probabilidade, e EM13CNT301 (representar e interpretar modelos explicativos).

**Objetivos.** Explicar o que é um orbital como região de probabilidade e não como trajetória. Relacionar n com o tamanho e a energia, l com a forma e m com a orientação. Contar os nós radiais (n − l − 1) e angulares (l) de um orbital. Ler um gráfico de probabilidade radial. Explicar o efeito da carga nuclear e da blindagem no tamanho dos orbitais.

**Sequência (15–20 min).**

1. Começar com o 1s em **Pontos** e sem dizer nada. Os pontos aparecem um a um: cada um é uma medida da posição do elétron. Perguntar onde caem mais. Clicar em “Acumular posições” e ver como surge a nuvem. Um orbital é isso: onde é provável encontrar o elétron.
2. Passar para **Isossuperfície**: a esfera contém 90 % desses pontos. Levar “Probabilidade contida” a 99 %: ela cresce, porque o orbital não tem borda. Ler o gráfico radial: o máximo está em 1 a₀ = 52,9 pm, o raio de Bohr.
3. Subir *n* para 2 e 3 com *l* = 0. O orbital cresce, a energia sobe em direção a 0 (−13,6; −3,40; −1,51 eV) e aparecem nós radiais. Com “Corte · Metade” veem-se as camadas internas do 3s, e com “Nós radiais”, suas esferas.
4. Com *n* = 2, passar para *l* = 1: o 2p tem um plano nodal e dois lóbulos de sinais contrários. Mudar *m*: pₓ, p_y, p_z. Insistir que a cor é o sinal de ψ, não a carga.
5. Com *n* = 3, *l* = 2, percorrer os cinco d e colocar “todos”. Depois passar para **Densidade**: a soma dos cinco é esférica. Um subnível cheio não tem direção preferencial.
6. Subir Z para 2 (He⁺): o 1s encolhe pela metade e a energia é multiplicada por quatro (−54,4 eV). O núcleo atrai mais.
7. Fechar com a vista **Átomo** no potássio: o 4s, com Z_ef baixa, estende-se muito mais que os orbitais internos e define o tamanho do átomo. Com “Escala · H” compara-se com o 4s do hidrogênio.

### 2ª série do Ensino Médio: do modelo de Bohr ao orbital

*16–17 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT201 (comparar modelos atômicos de diferentes épocas) e EM13CNT301 (interpretar modelos explicativos). Nesta série o visualizador é um aprofundamento.

Na 2ª série basta a vista Orbital no nível Ensino Médio e as representações Pontos e Isossuperfície. Serve para passar da órbita de Bohr ao orbital: o raio de Bohr do hidrogênio aparece como o raio mais provável do 1s, mas o elétron não está em uma circunferência. E para dar forma às letras s, p e d da distribuição eletrônica: quantas orientações cada subnível tem e, por isso, quantos elétrons cabem (2, 6 e 10).

### Universidade: química geral e físico-química

No nível Universidade é possível conferir as fórmulas de R(r) e Y(θ, φ) com o gráfico, comparar o raio mais provável com o raio médio ⟨r⟩ (no 1s, 1 a₀ e 1,5 a₀), localizar os cones nodais do 3d_z² (54,7° e 125,3°) e exportar as curvas em CSV para trabalhá-las em uma planilha. A vista Átomo permite discutir o modelo de orbitais de Slater e comparar suas Z_ef com as de Clementi-Raimondi.

## Concepções alternativas que ajuda a corrigir

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “O elétron dá voltas pela superfície do orbital” | O orbital diz onde é provável encontrar o elétron; não há trajetória | **Pontos**: cada ponto é uma posição medida, sem caminho entre um e outro |
| “O orbital tem uma borda: fora dela não há elétron” | A probabilidade cai aos poucos e não chega a zero; a superfície é desenhada em uma porcentagem escolhida | Levar “Probabilidade contida” de 90 a 99 %: a superfície cresce |
| “As duas cores de um orbital p são cargas + e −” | A cor é o sinal de ψ (a fase); a probabilidade ψ² é positiva nos dois lóbulos | Passar de Isossuperfície para Densidade: os dois lóbulos são iguais |
| “O elétron de um orbital p salta de um lóbulo para o outro passando pelo núcleo” | No plano nodal a probabilidade é zero, mas o elétron não é uma bolinha que viaja | **Pontos** no 2p: não há pontos no plano nodal e eles aparecem nos dois lóbulos |
| “O raio de Bohr é a distância fixa do elétron ao núcleo” | É a distância mais provável no 1s; o elétron pode estar mais perto ou mais longe | Gráfico radial do 1s: máximo em 1 a₀ e curva larga |
| “O 2s é um 1s maior” | O 2s tem um nó radial e uma parte interna de sinal contrário | “Corte · Metade” e “Nós radiais” no 2s |
| “Um subnível d cheio tem forma de flor” | A soma das cinco orientações é esférica | m “todos” em Densidade |
| “Os orbitais de um átomo pesado são como os do hidrogênio” | O núcleo atrai mais e os elétrons internos blindam: cada orbital tem seu tamanho | Vista Átomo, “Escala · H”, e a lista de Z_ef |

## Simplificações que convém conhecer

1. **Um elétron, sem relatividade.** A vista Orbital é a solução exata de um elétron e um núcleo fixo de carga Z, sem spin-órbita nem correções relativísticas. Por isso a energia só depende de *n*.
2. **Orbitais reais, não complexos.** Desenham-se as combinações reais (pₓ, d_xy…) dos harmônicos esféricos com +m e −m. Os orbitais com m definido (complexos) não têm esses lóbulos: aparecerão em uma versão posterior.
3. **A vista Átomo é aproximada.** Cada elétron é descrito com um orbital do tipo Slater: a parte angular do hidrogênio e uma parte radial com uma carga efetiva. Reproduz bem o tamanho e as camadas, mas um orbital de Slater não tem nós radiais. O painel o marca como “aproximado”.
4. **Dois conjuntos de Z_ef.** As regras de Slater são empíricas e simples; os valores de Clementi-Raimondi saem de cálculos mais precisos. O raio atômico desenhado é o calculado por Clementi, Raimondi e Reinhardt, que não coincide com os raios de ligação das tabelas.
5. **Isossuperfície de uma porcentagem.** Os 90 % são uma convenção. Com outro valor o orbital parece maior ou menor, mas sua forma é a mesma.
6. **Pontos com vida limitada.** Se não forem acumulados, cada ponto dura alguns segundos para que a nuvem não sature. São posições sorteadas uma a uma, não um filme do elétron.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/orbitales/) segue o esquema preveja, observe e explique. Cada atividade leva ao visualizador já preparado, de modo que funciona na sala de informática, com tablets ou como tarefa de casa. Pode ser baixada em Word e LibreOffice para ser adaptada.

| Série | Atividades | Tempo sugerido |
| --- | --- | --- |
| 3ª série do Ensino Médio | Atividades 1 a 6 e Aplique o que aprendeu | Uma aula de 50 minutos |
| 2ª série do Ensino Médio | Atividades 1, 2 e 4, e Aplique o que aprendeu (1 e 2) | Meia aula |

A tabela de “Antes de começar” reúne seis ideias prévias. Convém não corrigi-la no início: os alunos voltam a ela em “Revise suas ideias”.

### Soluções

| Seção | Resposta |
| --- | --- |
| Antes de começar | a) Falsa: não há trajetória; cada ponto é uma posição medida (atividade 1). b) Falsa: a superfície contém uma porcentagem e a probabilidade não chega a zero fora dela (atividade 1). c) Falsa: a cor é o sinal de ψ (atividade 3). d) Falsa: é a distância mais provável, não a única (atividade 2). e) Falsa: o 2s tem um nó radial e uma parte interna (atividade 2). f) Falsa: com mais carga nuclear o orbital encolhe (atividade 5) |
| Atividade 1 | Os pontos aparecem ao acaso, mais juntos perto do núcleo, sem caminho entre um e outro. Ao acumular surge uma nuvem esférica, densa no centro. A superfície de 90 % cresce ao passar para 99 %: o orbital não tem borda, a superfície é uma escolha |
| Atividade 2 | 1s: máximo em 1,00 a₀ (52,9 pm), sem nós, −13,6 eV. 2s: máximo em 5,24 a₀, um nó radial em 2,00 a₀, −3,40 eV. 3s: máximo em 13,1 a₀, dois nós (1,90 e 7,10 a₀), −1,51 eV. Ao subir n o orbital cresce, a energia se aproxima de 0 e há n − 1 nós radiais. O máximo do 1s coincide com o raio de Bohr, mas a curva é larga |
| Atividade 3 | 2p: um plano nodal e dois lóbulos de sinais contrários; 0 nós radiais e 1 angular (total 1). 3p: 1 radial e 1 angular (total 2). 3d: dois planos (ou dois cones no 3d_z²); 0 radiais e 2 angulares (total 2). Nós radiais n − l − 1 e angulares l; no total, n − 1. Em Densidade os dois lóbulos do p são iguais: a cor era o sinal de ψ, não uma carga |
| Atividade 4 | Três orientações p, cinco d e sete f (2l + 1). Com “todos” em Densidade a soma é esférica. Por isso cabem 6, 10 e 14 elétrons: dois por orbital (Pauli) |
| Atividade 5 | H: 1 a₀ e −13,6 eV. He⁺: 0,500 a₀ e −54,4 eV. Li²⁺: 0,333 a₀ e −122 eV. O raio é dividido por Z e a energia é multiplicada por Z²: o núcleo atrai mais o elétron |
| Atividade 6 | No potássio o 4s tem Z_ef = 2,20 (Slater) e o 1s, 18,7: os elétrons internos blindam o núcleo. A distribuição radial tem quatro máximos, um por camada (K, L, M, N). O 4s vai muito mais longe que os demais e define o tamanho do átomo (raio calculado 243 pm). No hidrogênio o 4s teria seu máximo em 24,6 a₀ (1303 pm): no potássio está em 6,22 a₀ com Slater e em 4,58 a₀ com Clementi-Raimondi |
| Aplique o que aprendeu | 1) 4f: n = 4, l = 3; 0 nós radiais e 3 angulares; 7 orientações. 2) 3p: 1 nó radial e 1 angular; −1,51 eV no hidrogênio. 3) O 2s do Li²⁺ (Z = 3): raio mais provável 5,24/3 ≈ 1,75 a₀ e energia −3,40 · 9 ≈ −30,6 eV. 4) Porque os elétrons internos blindam: o elétron 3s do sódio sente uma carga efetiva de 2,20, não de 11 |
