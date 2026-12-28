# Guía docente: práctica de laboratorio «Refracción: a lei de Snell»

## Ficha rápida

Práctica de laboratorio simulada na que un láser vermello de 650 nm atravesa un semicilindro de metacrilato colocado sobre un **disco óptico** graduado (Ø 260 mm, escala de 1°). Xirando o disco, o alumnado mide os ángulos de incidencia e de refracción, descobre que se mantén constante, atopa o ángulo límite e calcula o índice de refracción por dous camiños. Con **«O que non se ve»**, a onda de luz, moi ampliada, cruza a cara plana: as cristas xúntanse dentro do metacrilato e a onda xira. Non é unha explicación proxectada, senón unha práctica que fai cada alumno ou cada parella: a simulación non dá ningún ángulo, hai que lelo na escala. O seu uso principal é 4.º de ESO e Física de 2.º de Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/practica-snell](https://simulaciencia.es/gl/simulacions/practica-snell/) |
| Guión do alumnado | [simulaciencia.es/gl/guions/practica-snell](https://simulaciencia.es/gl/guions/practica-snell/), en Word e LibreOffice para adaptalo, e en PDF |
| Cursos | 4.º de ESO e Física de 2.º de Bacharelato |
| Materia | Física e Química, Física |
| Duración orientativa | Unha sesión de 50 minutos co nivel guiado; outra co nivel libre e o guión |
| Agrupamento | Individual ou por parellas, cun ordenador ou tableta por grupo |
| Material | Navegador, sen instalar nada. O guión impreso ou en dixital e calculadora científica (seno e arco seno) |
| Coñecementos previos | Medir ángulos cun transportador e a función seno |
| Accesibilidade | Manéxase co rato, co dedo ou co teclado (foco en cada obxecto); o disco xira de medio en medio grao |

## Como funciona a práctica

No banco hai un láser vermello coa súa caixa de pilas e interruptor, un disco óptico graduado que xira desde un pomo, un taco co semicilindro A (metacrilato) e outras pezas, e unha **vista ampliada 5 veces** da escala que se leva ao raio que se quere ler. Coa **luz da sala** apagada vense os raios sobre o disco e dentro do metacrilato; no aire o feixe non se ve.

- **Os dous ángulos cóntanse desde a normal** (a liña vermella do 0), non desde a cara plana.
- O raio **reflectido** debúxase co seu brillo real (Fresnel): un 4 % a 30°, que vai medrando ata levar toda a luz pasado o ángulo límite.
- Ao semicilindro pódeselle **dar a volta** para que a luz entre pola cara curva e atopar o ángulo límite.

### Dous niveis

| Nivel | Que fai o alumnado | Que comproba a simulación |
| --- | --- | --- |
| Guiada (paso a paso) | Segue dez pasos cun caderno en pantalla. Semicilindro A (metacrilato, n = 1,49) e, para o reto final, a peza B (vidro, n = 1,52) | Un técnico revisa cada valor e detecta, por exemplo, o ángulo medido desde a superficie (90° − r) |
| Libre (con guión) | Segue o guión do alumnado co metacrilato e a súa peza numerada (do 1 ao 20), de índice descoñecido | Nada. Corrixe o profesorado coa clave desta guía |

Os dez pasos do nivel guiado son:

1. Colocar o semicilindro.
2. Disco a 0°: desvíase a luz?
3. Xirar o disco de 10 en 10° ata 70° e ler o ángulo de refracción.
4. Comparar as medidas: que se mantén igual dunha fila a outra?
5. Mirar a luz que volve: o ángulo do reflectido.
6. Acender «O que non se ve».
7. Calcular o índice de refracción: en ESO, a media dos cocientes sen i / sen r; en Bacharelato, a pendente da recta sen i fronte a sen r.
8. Darlle a volta ao semicilindro e buscar o ángulo límite L.
9. Calcular n = 1 / sen L e comparalo co paso 7.
10. Reto: medir o índice da peza B, co método que se escolla.

### Erros con consecuencias

| Erro | Que pasa |
| --- | --- |
| Medir o ángulo desde a cara plana | Apúntase 90° − r: os cocientes saen absurdos. O técnico detéctao |
| Ler sen a vista ampliada | Erro de ata 1° en cada ángulo |
| Calcular i / r en lugar de sen i / sen r | O cociente medra co ángulo: non é constante |
| Calculadora en radiáns | Os senos saen sen sentido (mesmo negativos) |
| Buscar o ángulo límite coa luz entrando pola cara plana | Non hai reflexión total: hai que darlle a volta ao semicilindro |

### Repartir a práctica xa preparada

| Parámetro | Efecto | Exemplo |
| --- | --- | --- |
| `nivel=libre` ou `guiada` | Abre o nivel libre ou o guiado | simulaciencia.es/gl/simulacions/practica-snell/?nivel=libre |
| `pieza=N` | Peza: `M` (metacrilato) ou do 1 ao 20 no nivel libre | …/practica-snell/?nivel=libre&pieza=7 |
| `fijo=1` | Non deixa cambiar de peza | …/practica-snell/?nivel=libre&pieza=7&fijo=1 |
| `curso=eso` ou `bach` | ESO: media dos cocientes. Bacharelato: pendente da recta sen i–sen r | …/practica-snell/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` ou `contraste` | Tema visual (claro, escuro ou alto contraste) | …/practica-snell/?tema=claro |

## Clave das pezas

Para corrixir o nivel libre. Índices a 650 nm, de 1,41 a 1,72, sen dous iguais. Danse os ángulos de refracción para i = 30° e 60° e o ángulo límite, L = arcsen (1 / n). Como os ángulos se len con ± 0,5°, n debe saír dentro de ± 0,02.

| Peza | n | r con i = 30° | r con i = 60° | Ángulo límite L |
| --- | --- | --- | --- | --- |
| M (metacrilato) | 1,49 | 19,6° | 35,5° | 42,2° |
| 1 | 1,41 | 20,8° | 37,9° | 45,2° |
| 2 | 1,44 | 20,3° | 37,0° | 44,0° |
| 3 | 1,46 | 20,0° | 36,4° | 43,2° |
| 4 | 1,47 | 19,9° | 36,1° | 42,9° |
| 5 | 1,50 | 19,5° | 35,3° | 41,8° |
| 6 | 1,51 | 19,3° | 35,0° | 41,5° |
| 7 | 1,53 | 19,1° | 34,5° | 40,8° |
| 8 | 1,54 | 18,9° | 34,2° | 40,5° |
| 9 | 1,55 | 18,8° | 34,0° | 40,2° |
| 10 | 1,56 | 18,7° | 33,7° | 39,9° |
| 11 | 1,57 | 18,6° | 33,5° | 39,6° |
| 12 | 1,58 | 18,4° | 33,2° | 39,3° |
| 13 | 1,59 | 18,3° | 33,0° | 39,0° |
| 14 | 1,61 | 18,1° | 32,5° | 38,4° |
| 15 | 1,62 | 18,0° | 32,3° | 38,1° |
| 16 | 1,64 | 17,8° | 31,9° | 37,6° |
| 17 | 1,65 | 17,6° | 31,7° | 37,3° |
| 18 | 1,67 | 17,4° | 31,2° | 36,8° |
| 19 | 1,69 | 17,2° | 30,8° | 36,3° |
| 20 | 1,72 | 16,9° | 30,2° | 35,5° |

A peza B do reto do nivel guiado é vidro: n = 1,52, r = 19,2° con i = 30° e L = 41,1°.

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE de Física e Química da Comunidade de Madrid, en tradución propia.

### 4.º de ESO: a refracción da luz

*15–16 anos · 10th grade nos EUA · Year 11 no Reino Unido*

**Saberes básicos.** O currículo de Madrid para 4.º de ESO trata a luz no bloque E («A luz e o son como ondas que transfiren enerxía»); a práctica traballa sobre todo o bloque A, «As destrezas científicas básicas»: «A medida e o seu erro. Análise de datos experimentais».

**Proposta (50 min), con `curso=eso`.** Pregunta inicial: «A luz desvíase sempre que cambia de medio?». Nivel guiado por parellas: a luz a 0° sae recta, a táboa con i / r (que medra) e sen i / sen r (que non), «O que non se ve» e o ángulo límite como fibra óptica.

### Física de 2.º de Bacharelato: leis da refracción

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque C, «Vibracións e ondas»: «Velocidade de propagación da luz. Índice de refracción», «Fenómenos luminosos: reflexión e refracción da luz e as súas leis».

**Proposta.** Con `curso=bach`, a recta sen i fronte a sen r pola orixe con pendente n, o índice por dous camiños (pendente e ángulo límite), a lonxitude de onda dentro do metacrilato (650 / 1,49 = 436 nm) e a velocidade da luz nel (c / n = 2,0 · 10⁸ m/s). Noutra sesión, o nivel libre coa peza numerada.

## Avaliación

| Criterio | Que se mira |
| --- | --- |
| Procedemento | Ángulos medidos desde a normal coa vista ampliada; semicilindro centrado; volta ao semicilindro para o ángulo límite |
| Datos | Ángulos con medio grao, senos con tres cifras |
| Resultado | n dentro de ± 0,02 da clave polos dous camiños |
| Conclusión | Explica que se mantén constante e por que a luz se desvía cara á normal ao entrar no metacrilato |

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «O ángulo mídese desde a superficie» | Mídese desde a normal | O técnico detecta 90° − r |
| «A luz sempre se desvía ao cambiar de medio» | A 0° sae recta | Paso 2 |
| «O ángulo refractado é proporcional ao incidente» | O constante é sen i / sen r | A columna i / r medra; sen i / sen r, non |
| «Ou entra ou se reflicte: todo ou nada» | Sempre hai un reflectido débil, que medra co ángulo | O reflectido co seu brillo real |
| «Nun material denso a luz vai máis rápido» ou «cambia de cor» | Vai máis amodo e a súa lonxitude de onda acúrtase; a cor (a frecuencia) non cambia | «O que non se ve»: as cristas xúntanse |
| «Na reflexión total a luz queda dentro» | Sae enteira pola cara curva | O raio reflectido pasado o ángulo límite |

## Simplificacións que convén coñecer

1. **Luz monocromática** de 650 nm: non hai dispersión.
2. **Semicilindro perfecto e centrado:** a luz cruza a cara curva sen desviarse, sempre pola normal.
3. **Reflectancia de Fresnel** para luz non polarizada.
4. **Disco de medio en medio grao.** As medidas bailan só pola lectura da escala (± 0,5°).
5. **«O que non se ve»** é un debuxo da onda moi ampliado, non a escala.
