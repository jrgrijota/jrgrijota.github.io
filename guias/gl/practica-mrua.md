# Guía docente: práctica de laboratorio «MRUA con fotoportas»

## Ficha rápida

Práctica de laboratorio simulada na que un carriño baixa por un carril inclinado: sóltao un electroimán e unha **fotoporta** con contador dixital mide canto tarda en chegar (t) e canto tarda a súa bandeira de 10,0 mm en cruzar o feixe (Δt). O alumnado coloca a fotoporta en varias posicións, constrúe as gráficas x–t, x–t² e v–t, calcula a aceleración e comproba que o movemento é uniformemente acelerado. Ao final pon a proba o seu resultado colocando a fotoporta onde o carriño tarde exactamente 1,500 s. Non é unha explicación proxectada, senón unha práctica que fai cada alumno ou cada parella: a simulación non dá a posición nin a aceleración, e o único ruído é o do electroimán, como no laboratorio. O seu uso principal é 4.º de ESO e 1.º de Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/practica-mrua](https://simulaciencia.es/gl/simulacions/practica-mrua/) |
| Guión do alumnado | [simulaciencia.es/gl/guions/practica-mrua](https://simulaciencia.es/gl/guions/practica-mrua/), en Word e LibreOffice para adaptalo, e en PDF |
| Cursos | 4.º de ESO e 1.º de Bacharelato |
| Materia | Física e Química |
| Duración orientativa | Unha sesión de 50 minutos co nivel guiado; outra co nivel libre e o guión |
| Agrupamento | Individual ou por parellas, cun ordenador ou tableta por grupo |
| Material | Navegador, sen instalar nada. O guión impreso ou en dixital, calculadora e papel milimetrado para o nivel libre |
| Coñecementos previos | Velocidade media, ecuacións do MRUA, despexar nunha fórmula e gráficas de proporcionalidade directa |
| Accesibilidade | Manéxase co rato, co dedo ou co teclado (foco en cada obxecto); SOLTAR tamén coa barra espazadora |

## Como funciona a práctica

No banco hai un perfil de aluminio de 1 m con escala impresa, apoiado sobre un taco de madeira que lle dá a inclinación, un carriño de dinámica cunha bandeira de 10,0 mm e un índice vermello, un electroimán no alto co botón **SOLTAR**, unha fotoporta de forquita que se despraza polo carril cun contador dixital (t e Δt), dúas pesas de 100 g e unha lupa que amplía 6 veces a escala. No moble, un botón acende as **fotos cada 0,1 s** da última baixada, como unha foto estroboscópica.

- A fotoporta arrástrase polo carril; a súa posición lese coa lupa sobre o seu índice.
- SOLTAR solta o carriño; tocándoo, volve subir ao electroimán.
- O piloto da fotoporta acéndese mentres a bandeira tapa o feixe.
- **As distancias cóntanse desde a saída** (o índice do carriño suxeito, en 10,0 cm da escala), non desde o cero da escala.

### Dous niveis

| Nivel | Que fai o alumnado | Que comproba a simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Segue nove pasos cun caderno en pantalla. Ramplas A, B e C (tacos de 5,0, 7,0 e 4,0 cm) | Un técnico revisa cada valor (unidades, cifras, x medida desde a saída, t repetido) e ensina a tira do contador |
| Libre (con guión) | Segue o guión do alumnado coa súa rampla numerada (do 1 ao 30), fai as gráficas en papel e calcula a | Nada. Corrixe o profesorado coa clave desta guía |

Os nove pasos do nivel guiado son:

1. Ver onde sae o carriño.
2. Fotoporta a uns 20 cm: soltar tres veces.
3. Velocidade ao pasar pola fotoporta: v = 0,0100 m / Δt.
4. Catro posicións máis, ata 90 cm da saída.
5. Baixa máis rápido con máis masa? As dúas pesas de 100 g.
6. Representar x fronte a t e despois fronte a t², e trazar a recta.
7. Calcular a aceleración: a pendente de x–t² é a / 2.
8. A velocidade fronte ao tempo, coas fotos cada 0,1 s.
9. Reto: que tarde 1,500 s («Cravado!»).

En ESO a recta trázase a ollo pola orixe. En Bacharelato, por mínimos cadrados coa súa incerteza, v represéntase en t + Δt/2 e compárase a con g · h / L.

### Erros con consecuencias

| Erro | Que pasa |
| --- | --- |
| Apuntar como x a lectura da escala | x sae 10,0 cm longa: a recta x–t² non pasa pola orixe e a pendente cambia |
| Tomar x / t como a velocidade | Sae a metade da velocidade ao pasar pola fotoporta; na gráfica v–t eses puntos seguen unha recta coa metade de pendente |
| Confundir t e Δt | O técnico detéctao; en papel, a velocidade sae absurda |
| Usar Δt en ms sen pasalo a segundos | v sae mil veces menor |
| Ler a fotoporta sen a lupa | Erro duns milímetros en x |
| Medir unha soa vez | O electroimán solta con 0,6–2,4 ms de atraso: os tempos bailan nas milésimas e convén repetir |

### Repartir a práctica xa preparada

| Parámetro | Efecto | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nivel libre ou o guiado | simulaciencia.es/gl/simulacions/practica-mrua/?nivel=libre |
| `rampa=N` | Rampla: do 1 ao 30 no nivel libre, A, B ou C no guiado | …/practica-mrua/?nivel=libre&rampa=7 |
| `fijo=1` | Non deixa cambiar de rampla | …/practica-mrua/?nivel=libre&rampa=7&fijo=1 |
| `curso=eso` ou `bach` | En Bacharelato, mínimos cadrados, v en t + Δt/2 e comparación con g · h / L | …/practica-mrua/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-mrua/?tema=claro |

## Clave das ramplas

Para corrixir o nivel libre. A aceleración é a = g · (h / L − μ) · m / (m + m<sub>rot</sub>), con L = 1,000 m entre apoios, g = 9,80 m/s², m = 250 g e m<sub>rot</sub> = 1,5 g (as rodas); o rozamento μ cambia un pouco dun carril a outro (de 0,0020 a 0,0032). O alumnado debe achegarse a ± 1 % cunha recta ben trazada. Dáse tamén o tempo ata x = 50,0 cm (sen o atraso do electroimán, que suma de 0,6 a 2,4 ms) e a posición da fotoporta, desde a saída, para o reto de 1,500 s.

| Rampla | h (cm) | a (m/s²) | t para x = 50,0 cm (s) | x para t = 1,500 s (cm) |
| --- | --- | --- | --- | --- |
| 1 | 4,4 | 0,401 | 1,579 | 45,1 |
| 2 | 5,8 | 0,544 | 1,356 | 61,2 |
| 3 | 7,2 | 0,672 | 1,220 | 75,6 |
| 4 | 8,6 | 0,814 | 1,108 | 91,6 |
| 5 | 4,0 | 0,359 | 1,669 | 40,4 |
| 6 | 5,4 | 0,501 | 1,413 | 56,4 |
| 7 | 6,8 | 0,643 | 1,247 | 72,3 |
| 8 | 8,2 | 0,772 | 1,138 | 86,9 |
| 9 | 3,6 | 0,329 | 1,743 | 37,0 |
| 10 | 5,0 | 0,458 | 1,478 | 51,5 |
| 11 | 6,4 | 0,600 | 1,291 | 67,5 |
| 12 | 7,8 | 0,729 | 1,171 | 82,0 |
| 13 | 3,2 | 0,286 | 1,870 | 32,2 |
| 14 | 4,6 | 0,429 | 1,527 | 48,3 |
| 15 | 6,0 | 0,557 | 1,340 | 62,7 |
| 16 | 7,4 | 0,700 | 1,195 | 78,8 |
| 17 | 8,8 | 0,828 | 1,099 | 93,2 |
| 18 | 4,2 | 0,386 | 1,610 | 43,4 |
| 19 | 5,6 | 0,514 | 1,395 | 57,8 |
| 20 | 7,0 | 0,657 | 1,234 | 73,9 |
| 21 | 8,4 | 0,799 | 1,119 | 89,9 |
| 22 | 3,8 | 0,343 | 1,707 | 38,6 |
| 23 | 5,2 | 0,485 | 1,436 | 54,6 |
| 24 | 6,6 | 0,614 | 1,276 | 69,1 |
| 25 | 8,0 | 0,756 | 1,150 | 85,0 |
| 26 | 3,4 | 0,300 | 1,826 | 33,8 |
| 27 | 4,8 | 0,442 | 1,504 | 49,7 |
| 28 | 6,2 | 0,585 | 1,307 | 65,8 |
| 29 | 7,6 | 0,713 | 1,184 | 80,2 |
| 30 | 3,0 | 0,271 | 1,921 | 30,5 |

As ramplas do nivel guiado son A (h = 5,0 cm, a = 0,463 m/s², reto en x = 52,1 cm), B (7,0 cm, 0,658 m/s², 74,0 cm) e C (4,0 cm, 0,365 m/s², 41,1 cm).

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 4.º de ESO: o movemento uniformemente acelerado

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Saberes básicos.** Bloque D, «A interacción»: «Predición e comprobación, utilizando a experimentación e o razoamento matemático, das principais magnitudes, ecuacións e gráficas que describen o movemento dun corpo […]. Movemento rectilíneo uniformemente acelerado». Bloque A: «A medida e o seu erro. Análise de datos experimentais».

**Proposta (50 min), con `curso=eso`.**

1. **Pregunta inicial (5 min).** «Se o carriño tarda 1 s en percorrer 20 cm, canto tardará en percorrer 40 cm?». Moitos din 2 s.
2. **Nivel guiado por parellas (35 min).** Pasos 1 a 8, coa gráfica x–t (curva) e a de x–t² (recta).
3. **Reto e posta en común (10 min).** Quen cravou o 1,500 s? Por que x / t non é a velocidade ao pasar pola fotoporta?

### 1.º de Bacharelato: cinemática con incerteza

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Saberes básicos.** Bloque D, «Cinemática»: «Variables cinemáticas: posición, desprazamento, velocidade media e instantánea, aceleración», «Estudo e elaboración de gráficas de movementos a partir de observacións experimentais e/ou simulacións interactivas», «Estudo dos movementos rectilíneo e uniforme, rectilíneo uniformemente acelerado […]». Bloque E, «Estática e dinámica», se se compara a con g · sen θ.

Con `curso=bach` o axuste é por mínimos cadrados con a ± u(a), a velocidade instantánea sitúase en t + Δt/2 (o instante medio do paso da bandeira) e compárase a con g · h / L: a diferenza, dun 4 a un 8 % segundo a rampla, explícase co rozamento e a inercia das rodas. Na segunda sesión, o nivel libre co guión.

## Avaliación

| Criterio | Que se mira |
| --- | --- |
| Procedemento | x medida desde a saída coa lupa, tres medidas na primeira posición e posicións ben repartidas |
| Datos | Tempos con milésimas, velocidades con v = 0,0100 m / Δt e unidades en cada columna |
| Gráficas | x–t curva, x–t² recta pola orixe, v–t recta; eixes rotulados e escala ben escollida |
| Resultado | a dentro dun 1–2 % da clave e fotoporta do reto a menos de 1 cm do seu sitio |
| Conclusión | Explica por que é un MRUA e por que a masa non cambia a aceleración |

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «x / t é a velocidade» | É a velocidade media; ao pasar pola fotoporta vai case ao dobre | Comparar x / t con 0,0100 m / Δt; en v–t, recta coa metade de pendente |
| «Dobre tempo, dobre camiño» | No MRUA, dobre tempo, camiño cuádruplo | A gráfica x–t cúrvase; a de x–t² é unha recta |
| «A gráfica é un debuxo do camiño» | O carril é recto e a gráfica x–t é curva | As dúas á vez na pantalla |
| «Con máis masa baixa máis rápido» | A aceleración case non cambia: con 200 g máis, o tempo cambia en milésimas | Paso 5, coas dúas pesas |
| «Se v = 0, a = 0» | Ao saír v = 0, pero xa acelera | A recta v–t ten a mesma pendente desde o principio |
| «En cada décima percorre o mesmo» | Cada décima percorre máis ca a anterior, e sempre o mesmo de máis | Fotos cada 0,1 s |

## Simplificacións que convén coñecer

1. **Rozamento de rodadura constante** (μ ≈ 0,0025) e sen rozamento co aire.
2. **Inercia das rodas** como unha masa equivalente de 1,5 g.
3. **Electroimán** cun atraso ao chou de 0,6 a 2,4 ms: é o único que fai bailar os tempos. Non hai máis ruído oculto.
4. **Fotoporta ideal.** O feixe é unha liña e o contador mide en décimas de milisegundo.
