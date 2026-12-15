# Guia do professor: simulador de espectros atômicos

## Ficha rápida

O simulador mostra que um átomo só absorve e emite fótons de energias determinadas, ao receber luz ou colisões de elétrons, e constrói seu espectro. O uso principal é na 2ª série do Ensino Médio, com aplicações na 1ª série e na Química da 3ª série.

| Dado | Detalhe |
| --- | --- |
| Link | [simulaciencia.es/pt/simuladores/espectros](https://simulaciencia.es/pt/simuladores/espectros/) |
| Séries | 2ª série do Ensino Médio (uso principal), 1ª série, 3ª série (Química); revisão pontual na Física da 3ª série |
| Componente | Química e Física (Ensino Médio) |
| Tempo sugerido | 15–20 minutos de explicação com o simulador projetado |
| Material | Projetor ou lousa digital; funciona no navegador, também em celular e tablet, sem instalar nada |
| Conhecimentos prévios | Ideia de átomo com elétrons em níveis, espectro visível e cores; nas séries mais avançadas, E = h·f e o elétron-volt |
| Acessibilidade | Quatro temas em “Configurações” (SimulaCiencia, Escuro, Claro e Alto contraste), tela cheia, teclado (barra de espaço para pausar, L para limpar, D para disparar) e mensagens lidas pelos leitores de tela |
| Versão anterior | A versão clássica continua disponível pelo aviso “Versão renovada · abrir a anterior” até 1º de março de 2027; as fichas de atividades usam a cena nova |

## Como funciona o simulador

A tela é uma cena com três partes. À esquerda, o experimento do modo escolhido (lâmpada, canhão de elétrons ou tubo de descarga, com sua ampola de gás e o prisma) e, embaixo, seus controles. No centro, o modelo de Bohr: um átomo ou, no tubo, os átomos do gás. À direita, o painel de estado. Embaixo, o espectroscópio. No cabeçalho, o seletor de modos “Fótons”, “Colisão” e “Gás ionizado” (em telas estreitas, “Gás”); abaixo dele, o seletor “Elemento” com “Hidrogênio” (4 níveis), “Hélio” (3), “Sódio” (3) e “Neônio” (5) e os botões “⏸ Pausar” e “Limpar”. “Limpar” apaga os espectros e os contadores e deixa o átomo no seu nível inferior; mudar de modo ou de elemento também faz isso.

| Modo | O que o professor controla | O que mostra |
| --- | --- | --- |
| Fótons | Fonte: “Luz branca” (inicial) ou “Uma só cor”. Com “Uma só cor”, “Comprimento de onda” de 380 a 780 nm, em passos de 2 nm (inicial 550 nm). Depois, “Um fóton” ou “Contínua” (inicial). Com “Um fóton”, “▸ Disparar” (também clicando na lâmpada ou com a tecla D). Com “Contínua”, “Fluxo de fótons”: “Lento” (inicial), “Pausado”, “Médio”, “Rápido” ou “Máximo” | Uma lâmpada envia fótons ao átomo. Com luz branca chegam fótons de qualquer comprimento de onda entre 380 e 780 nm e absorvem-se os que caem a menos de 18 nm de uma linha; com uma só cor só se absorve o que coincide com o salto. Se é absorvido, o rótulo diz “ABSORVE 656 nm” e o elétron sobe de órbita; se não, “PASSA DIRETO” |
| Colisão | “Energia do elétron” de 0,5 a 6,0 eV, em passos de 0,1 (inicial 3,0 eV). “Um elétron” (inicial) ou “Feixe contínuo”. Com “Um elétron”, “▸ Disparar” (também clicando no canhão ou com D). Com “Feixe contínuo”, “Frequência de disparo” de “Lenta” a “Máxima” (inicial “Média”) | Um elétron do canhão colide com o átomo. Se tem pelo menos a energia de um salto, “EXCITADO”: cede essa energia e segue com a que sobra. Se não, “COLISÃO SEM SALTO” e ricocheteia. Em “Níveis de energia”, cada nível marca “✓ alcança” ou “✗ não alcança” |
| Gás ionizado | “Energia dos elétrons” de 1 a 8 eV, em passos de 0,2 (inicial 5,0 eV). “Quantidade de gás” de “Muito diluído” a “Muito denso” (de 4 a 20 átomos; inicial “Médio”, 10 átomos) | Um tubo de descarga atravessado por elétrons. Eles excitam átomos, que brilham e emitem. O rótulo diz “BRILHA” ou, se a energia não chega ao primeiro salto, “SEM LUZ”. Um contador indica “Excitados: 4 de 10 · fótons: 12” e, sobre cada linha visível do espectroscópio, o número de fótons emitidos |

Cinco elementos sustentam a explicação:

- **O experimento.** Lâmpada de luz branca ou de uma só cor, canhão de elétrons ou tubo de descarga; depois, uma ampola com o gás (que na realidade seria invisível, e a cena o indica) e um prisma que abre a luz em cores. Com uma só cor, a leitura da lâmpada marca o comprimento de onda; no canhão e no tubo, a leitura marca a energia dos elétrons.
- **O modelo de Bohr.** Núcleo e órbitas rotuladas com o nome de cada nível (n=2, 3s, E₁…). O fóton é desenhado como um pacote de onda da cor do seu comprimento de onda (cinza se for infravermelho), o elétron é azul e um círculo tracejado rodeia o que acabou de saltar.
- **O painel de estado.** Um rótulo colorido (“ABSORVE 656 nm”, “EMITE 1879 nm · IV”, “EXCITADO”, “PASSA DIRETO”, “COLISÃO SEM SALTO”, “EM REPOUSO”, “BRILHA”, “SEM LUZ”) e uma ou duas frases que o explicam com níveis e energias. Embaixo, “Níveis de energia” (“a altura é energia, não distância”): cada nível com sua energia em eV, um ponto para o elétron e uma seta com o “ΔE” e o “λ” do último salto. No pé, “Absorvidos: 3 · emitidos: 2” ou, no gás, “Excitados: 4 de 10 · fótons: 12”.
- **Ver saltos.** O botão, embaixo à direita do painel, abre “Saltos do hidrogênio” (ou do elemento escolhido): uma tabela com cada salto (n=2 ↔ n=3), seu ΔE em eV, seu comprimento de onda e seu tipo (visível, UV ou IV), mais uma nota sobre o elemento.
- **O espectroscópio.** Em “Fótons” tem duas faixas: em cima, “absorção · de frente”, a luz que atravessa o gás, com linhas escuras onde o átomo ficou com fótons; embaixo, “emissão · de lado”, a luz que o átomo emite em qualquer direção, com linhas brilhantes. Em “Colisão” e “Gás ionizado” só há “emissão”. Dos lados, as caixas “UV” e “IR” (infravermelho, até 3000 nm) recolhem as linhas que não se veem; em telas estreitas são escritas embaixo da régua. As linhas se apagam devagar (perdem metade do brilho em uns 77 s), exceto em pausa.

O botão “?” abre “Por que cada átomo tem suas cores?”, com as fórmulas E = h · f = h · c / λ, ΔE = E_sup − E_inf e E (eV) = 1240 / λ (nm) e as ideias-chave (absorção, emissão, colisões, o prisma e o modelo de Bohr). A engrenagem de “Configurações” dá a tela cheia e os quatro temas.

### Selos, desafios e álbum de impressões digitais

Três selos aparecem na cena quando acontece algo que merece uma pausa. Cada um sai uma só vez por elemento e visita: ao recarregar a página voltam a ficar disponíveis.

| Selo | Quando aparece | O que mostra |
| --- | --- | --- |
| “COINCIDEM!” | Em “Fótons” com luz branca, um átomo emite uma linha visível exatamente onde o espectroscópio tem uma linha escura de absorção | O átomo absorve e emite as mesmas cores. De frente falta essa luz; de lado, sobra. Com o fluxo “Máximo” sai quase sempre em 5–15 s |
| “SALTA!” | Em “Colisão”, um elétron excita o átomo e sobram 0,3 eV ou menos | O que custa o salto: a um elétron basta ter pelo menos essa energia; um fóton teria que trazê-la exata. Com hidrogênio sai a 2,0 eV; com sódio, a 2,1 eV |
| “IMPRESSÃO DIGITAL DO HIDROGÊNIO!” (ou do hélio, do sódio ou do neônio) | Em “Gás ionizado”, já saíram todas as linhas visíveis do elemento: 3 no hidrogênio, 2 no hélio, 1 no sódio e 4 no neônio | Cada elemento tem sua impressão digital. A 5,0 eV demora de 5 a 15 s no hidrogênio, no hélio e no sódio, e de 8 a 45 s no neônio |

O botão “★ Desafios” abre cinco desafios com um anel de progresso e um “Álbum de impressões digitais”. O progresso fica guardado só no navegador do computador; “↺ Apagar o progresso” o esvazia, com confirmação.

| Desafio | Como se consegue |
| --- | --- |
| “Com luz de uma só cor, faça o hidrogênio absorver suas três linhas visíveis” | Fótons, hidrogênio, “Uma só cor”: 656, 486 e 434 nm, em qualquer ordem |
| “Dispare 100 fótons seguidos de uma cor que o hidrogênio não absorva nenhuma vez” | Fótons, hidrogênio, “Uma só cor” e “Contínua” com um comprimento de onda que não coincida com nenhum salto (por exemplo, 550 nm). Se o comprimento de onda muda ou o átomo absorve um fóton, a contagem volta a 0 |
| “Acenda o sódio com o elétron de menor energia possível” | Colisão, sódio, 2,1 eV (o primeiro salto custa 2,10 eV) |
| “Faça o sódio emitir uma luz que não se vê (infravermelho)” | O sódio emite 819 nm: em Colisão a partir de 3,7 eV ou em Gás ionizado a partir de 3,8 eV |
| “Gás misterioso: acerte três seguidos pela impressão digital” | “? Testar um gás misterioso” passa para Gás ionizado (com pelo menos 4 eV) e oculta o nome do gás, a cor do núcleo, a escada de níveis e a tabela de saltos. Os alunos olham as linhas e clicam no elemento que acham que é. Acertar aumenta a sequência (“Sequência: 1 de 3”); errar a zera. “✕ Sair do desafio” o abandona |

O “Álbum de impressões digitais” (botão “Ver o álbum”) tem uma faixa por elemento com suas 10 linhas visíveis (3 do hidrogênio, 2 do hélio, 1 do sódio e 4 do neônio). Cada linha é colada na primeira vez que um átomo a emite, em qualquer modo.

## Uso em cada série

Na 1ª série do Ensino Médio o simulador serve para dar conteúdo ao modelo de Bohr e à luz como transporte de energia. Na 2ª série é a ferramenta central para relacionar espectros e estrutura eletrônica. Na Química da 3ª série apoia os postulados de Bohr e o espectro do hidrogênio. No 8º e no 9º ano não há conteúdo em que se encaixe. As séries seguem a equivalência por idade com o currículo espanhol para o qual o simulador foi pensado; as habilidades citadas são as da BNCC (Ciências da Natureza e suas Tecnologias) com que ele se relaciona.

### 1ª série do Ensino Médio: níveis de energia e cor da luz

*15–16 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT201 (analisar e discutir modelos e teorias de diferentes épocas, como o modelo de Bohr, e compará-los com as teorias aceitas hoje), EM13CNT103 (usar o conhecimento sobre as radiações e suas origens) e EM13CNT301 (representar e interpretar modelos explicativos). O simulador também serve como laboratório virtual.

**Objetivos.** Reconhecer que o elétron só ocupa níveis de energia determinados. Associar absorver com subir de nível e emitir com descer. Relacionar a cor da luz com a energia do salto. Entender o espectro como impressão digital de cada elemento.

**Sequência (15–20 min).**

1. Fótons com hidrogênio. Clicar em “Uma só cor” e “Um fóton” (a cena começa com “Luz branca” e “Contínua”) e deixar 550 nm. Disparar com “▸ Disparar” ou clicando na lâmpada. O fóton passa direto: o rótulo diz “PASSA DIRETO” e explica que ele leva 2,25 eV e que nenhum salto do átomo custa isso. Perguntar por que o átomo não o aproveita.
2. Subir o comprimento de onda para 656 nm e disparar. O rótulo diz “ABSORVE 656 nm”, explica que é o salto de n=2 para n=3 (1,89 eV) e o elétron sobe para a órbita seguinte. Em “Níveis de energia”, uma seta marca “ΔE = 1,89 eV”.
3. Esperar uns 3–5 s: o rótulo diz “EMITE 656 nm” e o átomo emite um fóton em qualquer direção. A linha vermelha aparece em “emissão · de lado” no espectroscópio. Concluir que o átomo devolve a energia como luz da mesma cor.
4. Repetir com 486 nm (2,55 eV) e 434 nm (2,86 eV), esperando o átomo descer antes de cada disparo (ou com “Limpar”). Destacar que a luz mais azul ou violeta corresponde a saltos maiores. Às vezes a descida acontece em vários passos: “EMITE 1879 nm · IV” e depois “EMITE 656 nm”; o fóton infravermelho não se vê, mas é marcado na caixa “IR”.
5. Passar para “Gás ionizado” a 5,0 eV. Aparecem as três linhas visíveis do hidrogênio e, em alguns segundos, o selo “IMPRESSÃO DIGITAL DO HIDROGÊNIO!”. Mudar o elemento para sódio (linha amarela de 589 nm, das lâmpadas de rua antigas) e para neônio (vermelhos e laranjas dos letreiros). Cada elemento dá um espectro diferente.

### 2ª série do Ensino Médio: espectros e estrutura eletrônica

*16–17 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT209 (analisar a evolução estelar e a distribuição dos elementos químicos no Universo, que se conhece pelos espectros), EM13CNT201 e EM13CNT301. A relação entre espectros e estrutura eletrônica aprofunda o modelo atômico da 1ª série.

**Objetivos.** Calcular a energia de um fóton com E = h·c / λ. Relacionar cada linha com uma diferença de energia entre níveis. Distinguir a excitação por fótons (energia exata) da excitação por colisão (energia mínima). Aplicar a conservação da energia às cascatas.

**Sequência (15–20 min).**

1. Fótons com hidrogênio e “Uma só cor” a 656 nm. Abrir “Ver saltos” e conferir o ΔE de n=2 ↔ n=3. Calcular no quadro a energia de um fóton de 656 nm: E = 6,63·10⁻³⁴ · 3,00·10⁸ / 656·10⁻⁹ = 3,03·10⁻¹⁹ J = 1,89 eV. Conferir que coincide com a tabela.
2. Colocar 600 nm (com as setas do teclado sobre o controle deslizante) e disparar: o rótulo diz “PASSA DIRETO” e que ele leva 2,07 eV, que não corresponde a nenhum salto. Colocar 486 nm: é absorvido e o elétron sobe para o nível de 2,55 eV.
3. Observar a desexcitação a partir de 2,55 eV. Se descer em dois passos, emite 1879 nm (0,66 eV) e 656 nm (1,89 eV). Somar: 0,66 + 1,89 = 2,55 eV. A energia se conserva.
4. Modo “Colisão” com hidrogênio e “Um elétron”. Com 1,5 eV sai “COLISÃO SEM SALTO”: não chega ao primeiro salto (1,89 eV) e os três níveis marcam “✗ não alcança”. Com 2,0 eV, “EXCITADO” e o selo “SALTA!”: cede 1,89 eV e segue com 0,1 eV. Com 3,0 eV alcança os três níveis, excita o de 2,86 eV e segue com 0,1 eV. Comparar com o fóton, que precisa da energia exata.
5. “Gás ionizado” com sódio a 3,0 eV: só aparece a linha de 589 nm (2,10 eV) e, por ser a única visível, o selo “IMPRESSÃO DIGITAL DO SÓDIO!”. A 3,6 eV ainda não há mais: são necessários 3,62 eV. A 3,8 eV as colisões chegam ao nível 3d e aparece também 819 nm na caixa “IR”. Conferir que 2,10 + 1,52 = 3,62 eV. Não há linha direta 3d → 3s: esse salto é proibido e o átomo desce sempre por 3p.
6. Fechar com o espectro de absorção. Voltar para “Fótons” com hidrogênio, “Luz branca”, “Contínua” e “Fluxo de fótons” em “Máximo”. O átomo retira do feixe exatamente os fótons de 434, 486 e 656 nm: em poucos segundos aparecem linhas escuras nessas posições em “absorção · de frente” e, logo abaixo, as linhas brilhantes de “emissão · de lado”, com o selo “COINCIDEM!”. Perguntar por que de lado sobra a luz que de frente falta. Relacionar com a análise da luz das estrelas.

### 3ª série do Ensino Médio, Química: modelo de Bohr e espectro do hidrogênio

*17–18 anos · Ensino Médio*

**Habilidades da BNCC.** EM13CNT201 (comparar o modelo de Bohr com o modelo atual: acertos e limites) e EM13CNT301. A quantização da energia, os postulados de Bohr e os espectros de emissão e absorção são um aprofundamento para turmas que preparam vestibulares e o ENEM.

**Objetivos.** Interpretar o espectro visível do hidrogênio como a série de Balmer. Ligar os postulados de Bohr com o que se vê. Mostrar a quantização com limiares de energia. Reconhecer as limitações do modelo em átomos com vários elétrons.

**Sequência (15–20 min).**

1. Apontar os rótulos do hidrogênio: os níveis do simulador são n = 2, 3, 4 e 5, com energias medidas a partir de n = 2. O fundamental, n = 1, fica fora do modelo.
2. Conferir com E_n = −13,6 / n² eV: E₃ − E₂ = 1,89 eV, E₄ − E₂ = 2,55 eV e E₅ − E₂ = 2,86 eV. Coincidem com “Níveis de energia”. Com a fórmula de Balmer saem 656, 486 e 434 nm.
3. “Gás ionizado” com hidrogênio a 2,0 eV: só aparece a linha de 656 nm. Subir para 2,6 eV: aparece também 486 nm. A 3,0 eV aparece 434 nm. Clicar em “Limpar” antes de cada mudança e esperar uns 30 s: cada linha tem um limiar, a energia é quantizada.
4. Apontar as linhas IV de 1879 e 1278 nm na caixa “IR”. Correspondem a saltos que terminam em n = 3, a série de Paschen.
5. Voltar para “Fótons” com “Luz branca”, “Contínua” e “Máximo”. As linhas escuras de “absorção · de frente” ficam exatamente em cima das linhas de “emissão · de lado” e aparece “COINCIDEM!”: os comprimentos de onda absorvidos são os mesmos emitidos. Relacionar os dois espectros do mesmo elemento.
6. Mudar para sódio. Os rótulos 3s e 3p remetem a subníveis que Bohr não explica. Usá-lo para apresentar as limitações do modelo e a necessidade dos números quânticos.

### 3ª série do Ensino Médio, Física: revisão pontual

*17–18 anos · Ensino Médio*

O simulador pode apoiar a introdução à física moderna, junto com a radiação do corpo negro e o efeito fotoelétrico. Com hidrogênio, “Uma só cor” a 550 nm e “Contínua” com o “Fluxo de fótons” em “Máximo”, nenhum fóton é absorvido (e completa-se o desafio dos 100 fótons). A analogia com o efeito fotoelétrico é direta: importa a energia de cada fóton, não quantos chegam.

## Concepções alternativas que ajuda a corrigir

O simulador combate sobretudo a ideia de que a energia da luz é contínua e depende só da sua intensidade. Cada linha indica a ideia prévia frequente e como desmontá-la com o simulador.

| Ideia dos alunos | Ideia correta | Como mostrar |
| --- | --- | --- |
| “Se chega muita luz, o átomo acaba absorvendo” | Cada fóton só é absorvido se sua energia coincide com um salto | Hidrogênio, “Uma só cor” a 550 nm, “Contínua” e “Fluxo de fótons” “Máximo”: todos passam direto. A 656 nm, são absorvidos |
| “O elétron pode ter qualquer energia” | A energia do átomo é quantizada | “Níveis de energia” com hidrogênio: só 0; 1,89; 2,55 e 2,86 eV. A 600 nm o fóton passa direto |
| “A luz vermelha tem mais energia que a azul” | A energia do fóton cresce quando λ diminui | Hidrogênio: 656 nm corresponde a 1,89 eV e 434 nm a 2,86 eV. Ver em “Ver saltos” |
| “O átomo devolve o mesmo fóton na hora, como um espelho” | Fica excitado por um tempo e emite em qualquer direção, às vezes em vários passos | Hidrogênio a 486 nm: depois de alguns segundos pode emitir 1879 nm e depois 656 nm, em direções diferentes |
| “Se um átomo absorve uma cor, não pode mais emiti-la” ou “absorve umas cores e emite outras” | Absorve e emite as mesmas cores; de frente falta essa luz e de lado sobra | Hidrogênio, “Luz branca”, “Contínua” e “Máximo”: linhas escuras em “absorção · de frente” e brilhantes em “emissão · de lado” nas mesmas posições (“COINCIDEM!”) |
| “Um elétron precisa da energia exata, igual a um fóton” | Por colisão basta uma energia igual ou maior que o salto; o elétron segue com a que sobra | Colisão com hidrogênio a 2,0 eV: “EXCITADO” e “SALTA!”; a 3,0 eV alcança três níveis. A 1,5 eV, “COLISÃO SEM SALTO” |
| “A lâmpada brilha porque o gás esquenta ou queima” | As colisões de elétrons excitam os átomos e eles emitem ao se desexcitar | “Gás ionizado” com hidrogênio a 1,0 eV: “SEM LUZ”, há elétrons mas nenhum átomo se excita. Subir para 2,0 eV: “BRILHA” com a luz de 656 nm |
| “Todos os gases dão a mesma luz” | Cada elemento tem seu espectro, como uma impressão digital | “Gás ionizado” a 5,0 eV: alternar entre hidrogênio, hélio, sódio e neônio. Cada um termina com seu selo “IMPRESSÃO DIGITAL DO …!”. Depois, “? Testar um gás misterioso” |
| “Só existe a luz que vemos” | Há emissões ultravioleta e infravermelhas | “Gás ionizado” com sódio a 3,8 eV: aparece 819 nm na caixa “IR”. Com hidrogênio a 5,0 eV, 1879 e 1278 nm |

## Simplificações que convém conhecer

O simulador prioriza a ideia “níveis discretos, saltos com energia determinada” e, para isso, simplifica os átomos e os tempos. Convém conhecer essas licenças para não reforçar ideias incorretas sem querer.

1. **O hidrogênio começa em n = 2.** Os níveis vão de n = 2 a n = 5 e valem 0; 1,89; 2,55 e 2,86 eV, medidos a partir de n = 2: as linhas são as de Balmer. O fundamental, n = 1, fica de fora, e a nota de “Ver saltos” avisa. Na 1ª série basta falar de “nível inferior”.
2. **Energias positivas e poucos níveis.** Todas as energias são medidas a partir do nível inferior, com valor 0, e não há energias negativas nem ionização. Cada átomo tem entre 3 e 5 níveis. Na 3ª série convém lembrar que E_n = −13,6 / n² eV.
3. **O nível inferior nem sempre é o fundamental.** No hélio e no neônio, o nível E₁ já é um estado excitado. A partir do fundamental real seriam necessários uns 20 eV. No sódio os níveis são 3s, 3p e 3d, com energias reais; o salto 3s ↔ 3d é proibido e não aparece. Nas séries mais avançadas, apresentá-los como modelos de níveis, não como dados exatos.
4. **Margem de absorção.** Com “Luz branca” absorve-se qualquer fóton a menos de 18 nm de uma linha: com hidrogênio, 640 nm também é absorvido como se fosse 656 nm. Com “Uma só cor” a margem é de só 2 nm, então é preciso colocar o comprimento de onda exato (o controle avança de 2 em 2 nm). As linhas reais são muito mais estreitas. Além disso, só se absorvem fótons visíveis e só a partir do nível inferior: um átomo já excitado deixa passar os fótons até descer.
5. **Cascata ao acaso e tempos lentos.** O átomo passa 1,3–2,7 s excitado e depois 2 s em cada nível antes de emitir (no tubo, 0,7–1,7 s excitado e 2 s por nível; depois de emitir, cada átomo descansa 2 s). O salto do elétron entre órbitas, por outro lado, dura um décimo de segundo. De cada nível desce para qualquer nível inferior com transição permitida, com igual probabilidade (no sódio, a partir de 3d só para 3p). Na realidade a vida média é da ordem de nanossegundos e umas transições são muito mais prováveis que outras.
6. **Colisões simplificadas.** Em “Colisão”, o elétron excita o nível mais alto que alcança, cede exatamente essa energia e segue mais devagar com a que sobra; se não chega a nenhum salto, ricocheteia com a mesma energia. Só colide com o átomo se ele estiver livre, no nível inferior. Em “Gás ionizado” cada colisão possível excita com probabilidade de 40 % e o elétron freia, mas segue para o ânodo. A “Energia dos elétrons” é a de cada elétron, não a tensão real de uma lâmpada.
7. **Órbitas como planetas.** O elétron gira em órbitas circulares desenhadas sem escala (os raios do hidrogênio vão de 68 a 168 unidades do desenho). Em Bohr os raios crescem com n². Na 3ª série convém contrastar com a ideia de orbital.
8. **Espectros que se apagam sozinhos.** As linhas dos espectros e das caixas UV e IR perdem metade do brilho em uns 77 s; em pausa ficam congeladas. O espectro de absorção só aparece em “Fótons” e só recolhe linhas visíveis. Em “Gás ionizado”, os contadores de fótons sobre cada linha não se apagam: só voltam a zero com “Limpar” ou ao mudar a “Quantidade de gás”.
9. **Caixa IR limitada a 3000 nm.** As linhas de 4003 nm do hidrogênio e de 3444 e 6889 nm do neônio são emitidas, mas não desenhadas. Só aparecem em “Ver saltos”.
10. **Selos e desafios.** Os selos saem uma vez por elemento e visita. O progresso nos desafios e no álbum fica guardado no navegador do computador, então em um computador compartilhado mistura-se o progresso de vários alunos: “↺ Apagar o progresso” o reinicia.

## Ficha de atividades dos alunos

A [ficha de atividades](https://simulaciencia.es/pt/fichas/espectros/) segue o esquema preveja, observe e explique. Cada atividade leva ao simulador já preparado, de modo que funciona na sala de informática, com tablets ou como tarefa de casa. Pode ser baixada em Word e LibreOffice para ser adaptada.

| Série | Atividades | Tempo sugerido |
| --- | --- | --- |
| 1ª série do Ensino Médio | Antes de começar, atividades 1 a 4, perguntas 3 e 4 de Aplique o que aprendeu, Revise suas ideias e Autoavaliação | Uma aula |
| 2ª série do Ensino Médio | Antes de começar, atividades 1 a 6 (a 7 é opcional), Aplique o que aprendeu, Revise suas ideias e Autoavaliação | Uma aula de 50 minutos, ou duas |
| 3ª série do Ensino Médio, Química | Atividades 3, 5 e 6 e Para ir além | Uma aula |

A tabela de “Antes de começar” recolhe cinco ideias prévias sobre a luz e os átomos. Convém não corrigi-la no início: os alunos voltam a ela em “Revise suas ideias”. A atividade 7 (o gás misterioso) serve de fechamento ou de tarefa de casa, depois da atividade 4. Algumas atividades têm tempos de espera (o átomo demora uns 5 s para voltar para baixo e as linhas do gás, de 10 a 40 s para aparecer): convém avisar os alunos.

### Soluções

| Seção | Resposta |
| --- | --- |
| Antes de começar | Todas falsas. a) Só absorve os comprimentos de onda dos seus saltos (atividade 1). b) Só ocupa certos níveis (atividade 1). c) Importa a energia de cada fóton, não quantos chegam (atividade 1). d) Cada elemento tem seu espectro (atividade 4). e) A azul transporta mais (atividade 3) |
| Atividade 1 | 550 nm (verde): não, “PASSA DIRETO”. 600 nm (laranja): não. 656 nm (vermelho): sim, n = 2 → 3, 1,89 eV. 486 nm (azul-esverdeado): sim, n = 2 → 4, 2,55 eV. 434 nm (violeta): sim, n = 2 → 5, 2,86 eV. O elétron só pode passar para níveis determinados; o fóton tem que levar exatamente essa diferença de energia |
| Atividade 2 | Não: depois de 3–5 s ele desce e emite um fóton. 656: emite 656 nm em qualquer direção; linha vermelha em “emissão · de lado”. 486: emite 486 nm ou, em dois passos, 1879 nm (IV, caixa “IR”) e 656 nm. 0,66 + 1,89 = 2,55 eV: a energia se conserva |
| Atividade 3 | 656 nm, vermelho, n = 2 ↔ 3, 1,89 eV. 486 nm, azul-esverdeado, n = 2 ↔ 4, 2,55 eV. 434 nm, violeta, n = 2 ↔ 5, 2,86 eV. Quanto menor o comprimento de onda, mais energia, como diz E = h · c / λ |
| Atividade 4 | Hidrogênio: 656, 486 e 434 nm (vermelho dominante). Hélio: 588 e 447 nm (amarelo e azul). Sódio: 589 nm (amarelo). Neônio: 703, 639, 585 e 454 nm (vermelhos e laranjas). Cada elemento tem níveis diferentes e emite linhas diferentes: identificando-as, sabe-se que elementos há na luz de uma estrela |
| Atividade 5 | 1,5 eV: “COLISÃO SEM SALTO”, nenhum nível (“✗ não alcança”), o elétron ricocheteia com 1,5 eV. 2,0 eV: “EXCITADO” e “SALTA!”; alcança o nível de 1,89 eV e segue com 0,1 eV. 3,0 eV: alcança os níveis de 1,89, 2,55 e 2,86 eV, excita o mais alto e segue com 0,1 eV. O elétron não precisa da energia exata: basta ter pelo menos a do salto, e leva o resto |
| Atividade 6 | Linhas escuras em 656, 486 e 434 nm, exatamente em cima das linhas brilhantes; selo “COINCIDEM!”. O átomo absorve e emite nos mesmos saltos entre os mesmos níveis: de frente falta essa luz, e de lado sobra |
| Atividade 7 | Resposta aberta. Pistas: 656, 486 e 434 nm, hidrogênio; 588 e 447 nm, hélio; só 589 nm, sódio; 703, 639, 585 e 454 nm, neônio. Hélio e sódio têm uma linha amarela quase igual (588 e 589 nm): distinguem-se pela de 447 nm do hélio e pelo infravermelho (1851 nm no hélio, 819 nm no sódio). Não é preciso esperar todas as linhas |
| Aplique o que aprendeu | 1) E = 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / 656 · 10⁻⁹ = 3,03 · 10⁻¹⁹ J = 1,89 eV. 2) λ = h · c / E = 1,99 · 10⁻²⁵ / (2,10 · 1,60 · 10⁻¹⁹) ≈ 592 nm, amarelo: o sódio (589 nm). 3) O sódio emite quase só em 589 nm (amarelo) e o neônio tem suas linhas visíveis mais intensas no vermelho e no laranja. 4) Sua energia (2,07 eV) não coincide com nenhum salto: não importa quantos cheguem |
| Para ir além | 1) E₃ − E₂ = 13,6 · (1/4 − 1/9) = 1,89 eV; E₄ − E₂ = 2,55 eV; E₅ − E₂ = 2,86 eV. Coincidem. 2) 656 nm aparece com 2,0 eV (o primeiro valor do controle acima de 1,89 eV), 486 nm com 2,6 eV (2,55 eV) e 434 nm com 3,0 eV (2,86 eV): cada linha tem um limiar porque a energia é quantizada |
