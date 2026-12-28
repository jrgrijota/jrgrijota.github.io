# Guía docente: práctica de laboratorio «Banco óptico: a lente converxente»

## Ficha rápida

Práctica de laboratorio simulada na que, nun banco óptico dun metro, o alumnado busca cunha pantalla a imaxe que unha lente converxente forma dunha letra R iluminada, mide as distancias na regra do banco e obtén a **distancia focal** e a **potencia** da lente coa recta dos inversos das distancias. Coa luz da sala apagada e **néboa**, vese por onde vai a luz: a que sae de cada punto da R ábrese, a lente vólvea xuntar nun punto (a imaxe) e, pasado ese punto, ábrese outra vez. Iso non se ve nun banco real sen fume nin nun debuxo de tres raios. O seu uso principal é Física de 2.º de Bacharelato, cunha versión para 4.º de ESO.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/practica-banco-optico](https://simulaciencia.es/gl/simulacions/practica-banco-optico/) |
| Guión do alumnado | [simulaciencia.es/gl/guions/practica-banco-optico](https://simulaciencia.es/gl/guions/practica-banco-optico/), en Word e LibreOffice para adaptalo, e en PDF |
| Cursos | Física de 2.º de Bacharelato (uso principal) e 4.º de ESO |
| Materia | Física e Química, Física |
| Duración orientativa | Unha sesión de 50 minutos co nivel guiado; outra co nivel libre e o guión |
| Agrupamento | Individual ou por parellas, cun ordenador ou tableta por grupo |
| Material | Navegador, sen instalar nada. O guión impreso ou en dixital, calculadora e papel milimetrado para o nivel libre |
| Coñecementos previos | Para ESO, que a luz viaxa en liña recta e se desvía ao cambiar de medio. Para Bacharelato, a ecuación das lentes delgadas e o convenio de signos DIN |
| Accesibilidade | Manéxase co rato, co dedo ou co teclado: co foco nun soporte, as frechas móveno 1 mm (con Maiús, 1 cm) |

## Como funciona a práctica

No banco hai unha lámpada cunha diapositiva coa letra **R**, unha lente converxente e unha pantalla, cada unha sobre o seu **soporte** cun índice vermello, e unha regra milimetrada ao longo do perfil. A diapositiva e a lámpada están fixas; a lente e a pantalla arrástranse. Ao tocar un soporte, a **vista ampliada 6 veces** ensina o seu índice sobre a regra. O recadro **«A pantalla, mirando cara á lámpada»** ensina a imaxe de fronte.

Botóns: **Luz da sala**, **Néboa**, **Cartolina** (tapa a metade de arriba da lente), **Raios dos libros** (Bacharelato) e **Mirar pola lente** (imaxe virtual). Unha vista **«O vidro, de canto»** ensina que a luz se desvía nas dúas caras do vidro.

**A imaxe non salta de borrosa a nítida.** Hai uns milímetros nos que se ve igual de ben, máis canto máis lonxe se forma. Por iso apúntase a primeira e a última marca en que se ve nítida e tómase o punto medio. É o único que fai bailar as medidas: non hai ruído oculto.

### Dous niveis

| Nivel | Que fai o alumnado | Que comproba a simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Segue dez pasos cun caderno en pantalla. Lentes A, B e C | Un técnico revisa cada valor: se o apuntado é o que marca o índice do soporte, se a pantalla está de verdade no bordo da zona nítida e se se confundiu a marca da regra cunha distancia |
| Libre (con guión) | Segue o guión do alumnado coa súa lente numerada (do 1 ao 30) | Nada. Corrixe o profesorado coa clave desta guía |

Os dez pasos do nivel guiado son:

1. Ler en que marca da regra está a R.
2. Poñer a lente a 20,0 cm da R.
3. Buscar a imaxe nítida coa pantalla: primeira e última marca nítidas.
4. Mirar como é a imaxe; despois, luz apagada e néboa.
5. Repetir con catro distancias máis, entre 14 e 36 cm.
6. Tapar a metade de arriba da lente coa cartolina.
7. Achegar a lente a 7 cm da R e mirar pola lente.
8. Representar 1/d<sub>i</sub> fronte a 1/d<sub>o</sub> (en Bacharelato, 1/s′ fronte a 1/s) e trazar a recta.
9. Calcular a distancia focal e a potencia.
10. Reto. ESO: predicir onde sairá a imaxe coa lente a 18,0 cm. Bacharelato: método de Bessel coa pantalla fixa a 50,0 cm.

En ESO as distancias apúntanse en positivo (d<sub>o</sub>, d<sub>i</sub>) e a recta de pendente −1 colócase a ollo: 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/f. En Bacharelato úsase o convenio DIN (s negativa), 1/s′ − 1/s = 1/f′, e a recta axústase por mínimos cadrados.

### Erros con consecuencias

| Erro | Que pasa |
| --- | --- |
| Apuntar a marca da regra coma se fose a distancia | Todas as distancias saen mal salvo que a R estea no cero. O técnico detéctao; en papel, a recta non dá pendente −1 |
| Tomar a primeira posición nítida en vez do punto medio | d<sub>i</sub> sae curta uns milímetros, máis coa lente preto da R |
| Ler o soporte sen a vista ampliada | Erro duns milímetros |
| Buscar imaxe coa lente máis preto ca f | Non hai imaxe na pantalla: é virtual, vese mirando pola lente |
| Usar as distancias en cm ao calcular a potencia | P sae cen veces menor: a potencia en dioptrías pide f en metros |

### Repartir a práctica xa preparada

| Parámetro | Efecto | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nivel libre ou o guiado | simulaciencia.es/gl/simulacions/practica-banco-optico/?nivel=libre |
| `lente=N` | Lente: do 1 ao 30 no nivel libre, A, B ou C no guiado | …/practica-banco-optico/?nivel=libre&lente=7 |
| `fijo=1` | Non deixa cambiar de lente | …/practica-banco-optico/?nivel=libre&lente=7&fijo=1 |
| `curso=eso` ou `bach` | ESO: distancias positivas e recta a ollo. Bacharelato: convenio DIN, mínimos cadrados e Bessel | …/practica-banco-optico/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-banco-optico/?tema=claro |

## Clave das lentes

Para corrixir o nivel libre. As 30 focais van de 7,5 a 10,4 cm, de milímetro en milímetro, e non hai dúas iguais; todas as lentes van na mesma montura, sen a focal escrita. Dáse tamén onde sae a imaxe coa lente a 18,0 cm da R (reto de ESO) e as dúas posicións da lente, medidas desde a R, que dan imaxe nítida coa pantalla a 50,0 cm (método de Bessel). Cunha boa recta, f sae dentro duns 2 mm.

| Lente | f (cm) | P (D) | d<sub>i</sub> con d<sub>o</sub> = 18,0 cm (cm) | Lente, para Bessel (cm desde a R) |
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

As lentes do nivel guiado son A (f = 9,6 cm, 10,4 D), B (9,0 cm, 11,1 D) e C (8,4 cm, 11,9 D).

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 4.º de ESO: como forma imaxes unha lente

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Saberes básicos.** O currículo de Madrid para 4.º de ESO non nomea as lentes; a práctica encaixa no bloque A, «As destrezas científicas básicas» («A medida e o seu erro. Análise de datos experimentais», «Utilización axeitada do material de laboratorio e instrumentos de medida»), e no bloque E, «A luz e o son como ondas que transfiren enerxía».

**Proposta (50 min), con `curso=eso`.** Pregunta inicial: «Se tapo media lente, que lle pasa á imaxe?». Nivel guiado por parellas coa néboa e a cartolina; a recta de pendente −1 a ollo e o reto de predicir onde sairá a imaxe.

### Física de 2.º de Bacharelato: lentes delgadas

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque C, «Vibracións e ondas»: «Formación de imaxes en medios e obxectos con distinto índice de refracción. Sistemas ópticos: lentes delgadas, espellos planos e curvos. Aplicacións tecnolóxicas: o microscopio e o telescopio».

**Proposta.** Nivel guiado con `curso=bach`: convenio DIN, axuste por mínimos cadrados de 1/s′ fronte a 1/s, a ordenada na orixe como 1/f′ e a potencia en dioptrías. Os «raios dos libros» superpostos á luz real e a cartolina que para algún: a imaxe segue aí. O método de Bessel como segunda medida independente de f′. Noutra sesión, o nivel libre co guión.

## Avaliación

| Criterio | Que se mira |
| --- | --- |
| Procedemento | Le a R, a lente e a pantalla co índice do soporte; apunta a primeira e a última posición nítidas |
| Datos | Distancias con milímetros, calculadas restando marcas, e os seus inversos en m⁻¹ |
| Gráfica | Recta de pendente −1 (ESO) ou axustada (Bacharelato), con eixes rotulados |
| Resultado | f dentro duns 2 mm da clave e potencia en dioptrías ben calculada |
| Conclusión | Describe a imaxe (real, invertida, maior ou menor) e explica que pasa ao tapar media lente |

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Se tapo media lente, sae media imaxe» | A imaxe segue enteira, con menos luz: cada parte da lente forma a imaxe completa | Cartolina sobre a metade de arriba |
| «Sen pantalla non hai imaxe» | A luz xúntase no mesmo sitio aínda que non haxa pantalla | Néboa coa pantalla apartada |
| «A imaxe fórmana tres raios» | Os tres raios son unha forma de debuxala; chega luz por toda a lente | Raios dos libros e cartolina que tapa algún |
| «A imaxe só está invertida de arriba abaixo» | Está xirada media volta: tamén de esquerda a dereita | A R non é simétrica; o recadro di desde onde se mira |
| «Canto máis lonxe a pantalla, máis grande e nítida» | Pasado o cruzamento, a pantalla recolle manchas | Afastar a pantalla con néboa |
| «Tan preto non hai imaxe» | Hai imaxe virtual, que se ve mirando pola lente | Lente a 7 cm e «Mirar pola lente» |

## Simplificacións que convén coñecer

1. **Lente delgada** sen aberracións: todos os puntos da R enfócanse á vez.
2. **Zona nítida.** Considérase nítida mentres a mancha de luz de cada punto mide menos de 1,6 mm.
3. **Diapositiva fixa** no banco; só se moven a lente e a pantalla.
4. **Vista de tres cuartos.** Unha soa proxección para toda a escena; as distancias lense na regra, non na pantalla do ordenador.
