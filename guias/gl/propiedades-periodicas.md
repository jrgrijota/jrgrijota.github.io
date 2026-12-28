# Guía docente: simulación de propiedades periódicas

## Ficha rápida

A simulación de propiedades periódicas non só ensina como varían o raio atómico, o raio iónico, a enerxía de ionización, a afinidade electrónica e a electronegatividade, senón por que. Debuxa dous átomos cortados pola metade e á mesma escala, cos seus niveis de electróns, e debaixo fai a conta da carga nuclear efectiva coas regras de Slater: cantos protóns hai e cantos tapa cada grupo de electróns. Así vese que ao longo dun período gaña a carga e ao baixar nun grupo gaña o nivel. As enerxías son sempre as medidas (NIST e X-Ray Data Booklet), e pódense arrincar electróns interiores ou un detrás doutro para atopar o gran salto. O seu uso principal é Química de 2.º de Bacharelato, con aplicación en 1.º de Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/propiedades-periodicas](https://simulaciencia.es/gl/simulacions/propiedades-periodicas/) |
| Cursos | Química de 2.º de Bacharelato (uso principal) e Física e Química de 1.º de Bacharelato |
| Materia | Física e Química, Química |
| Duración orientativa | 20–25 minutos de explicación por propiedade coa simulación proxectada; a ficha de actividades dá para unha ou dúas sesións |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada. Para explicar, mellor unha pantalla grande |
| Coñecementos previos | Configuración electrónica co diagrama de Moeller, niveis e subniveis, posición na táboa periódica |
| Accesibilidade | Catro temas visuais na engrenaxe (SimulaCiencia, Escuro, Claro e Alto contraste) e pantalla completa. Os cambios de elemento e os electróns arrincados anúncianse con lector de pantalla. A táboa percórrese co teclado |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

Arriba escóllense as cinco propiedades: **Raio atómico**, **Raio iónico**, **Ionización**, **Afinidade** e **Electronegatividade**. Todas comparten a mesma pantalla:

- **Os átomos.** Á esquerda, dous átomos (A e B) cortados pola metade e á mesma escala. As coroas son os niveis con electróns, coas cores do visor de Configuración electrónica (1 vermello, 2 laranxa, 3 verde, 4 azul, 5 violeta, 6 rosa). Os puntos son os electróns externos, pero non son órbitas: o electrón está repartido nunha nube. As capas internas debúxanse como unha esfera.
- **A conta da carga.** Debaixo de cada átomo, unha barra cos seus protóns e, en fervenza, os tres grupos de Slater: os electróns de niveis máis internos tapan 1 cada un (gris), os do nivel n − 1 tapan 0,85 (amarelo) e os do seu mesmo nivel só 0,35 (raiado; 0,30 no 1s). Á dereita vai a resta escrita, por exemplo «11 − 2 · 1 − 8 · 0,85 = 2,2». O que queda sen tapar é a carga nuclear efectiva, Z<sub>ef</sub> = Z − S.
- **A tarxeta central** cambia co modo: contornos superpostos dos dous raios, a serie isoelectrónica, a escaleira de enerxías, o anión ou a escala de Pauling.
- **O panel** da dereita dá os valores de A e B e explica a diferenza en catro liñas.
- **A táboa periódica** coloreada pola propiedade serve para escoller o elemento (do H ao Rn, sen o bloque f), e a **gráfica** fronte a Z mostra os dentes de serra de cada período. As excepcións levan un punto.

**Comparar con** escolle o átomo B: o seguinte do período (→), o seguinte do grupo (↓) ou ningún. «▶ Percorrer o grupo» ou o período vainos cambiando só.

### Os cinco modos

| Modo | Que se ve | Datos |
| --- | --- | --- |
| Raio atómico | Os dous átomos a escala, a Z<sub>ef</sub> do electrón externo e o raio | Calculado (Clementi e Raimondi, 1967) |
| Raio iónico | O átomo e o seu ión, ou unha serie isoelectrónica (por exemplo N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ e Al³⁺, todos con 10 electróns). «Percorrer a serie» | Shannon (1976), coordinación 6; o átomo co seu raio covalente (Cordero, 2008) |
| Ionización | A escaleira de enerxías de cada nivel. Tócase un nivel para arrincar un electrón interior (selo «N VECES MÁIS!») ou «Seguir arrincando» para as enerxías sucesivas (selo «SALTO!» ao comezar un nivel interior) | NIST; interiores do X-Ray Data Booklet, medidas no sólido |
| Afinidade | «Engadir un electrón»: onde entra e canta enerxía se libera, con ΔH ao lado e o seu signo. Se o anión non é estable (gases nobres, Be, Mg, N, Zn…), márcao | Valores medidos |
| Electronegatividade | O par dun enlace e a escala de Pauling. A axuda cita Mulliken e Allred-Rochow | Pauling, sen unidades |

O modelo de Slater **explica a tendencia**, pero non se usa para calcular enerxías: as enerxías que aparecen son sempre medidas. A escaleira de enerxías non está a escala, porque as dos niveis interiores son enormes; os números si son os medidos.

### Retos

1. Percorre un grupo en Raio atómico e explica por que medra aínda que haxa máis protóns.
2. Arrinca un electrón interior e compara a súa enerxía coa do máis externo.
3. Atopa o gran salto nas enerxías de ionización sucesivas.
4. Atopa unha excepción na enerxía de ionización dun período.
5. Intenta darlle un electrón a un gas nobre.
6. Percorre unha serie isoelectrónica e explica por que os ións non miden o mesmo.

### Repartir a simulación xa preparada

O botón 🔗 copia un enderezo co que hai na pantalla. Tamén se pode escribir a man:

| Parámetro | Efecto | Exemplo |
| --- | --- | --- |
| `modo=` | `radio`, `ionico`, `ionizacion`, `afinidad` ou `electronegatividad` | …/propiedades-periodicas/?modo=ionizacion |
| `z=` ou `elemento=` | Elemento, por número atómico, símbolo ou nome en castelán | `z=11`, `elemento=cl` |
| `comparar=` | `periodo`, `grupo` ou `ninguno`; en Raio iónico, `atomo` ou `iso` | `comparar=grupo` |
| `electron=` | En Ionización, o subnivel do electrón que se arrinca | `electron=2p` |
| `retos=1` | Abre o panel de retos | |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE da Comunidade de Madrid, en tradución propia.

### 1.º de Bacharelato: raio, ionización e afinidade

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Saberes básicos.** Bloque A, «Enlace químico e estrutura da materia»: «A configuración electrónica e o sistema periódico. Propiedades periódicas dos elementos químicos: raio atómico, enerxía de ionización e afinidade electrónica».

**Obxectivos.** Explicar a variación do raio e da enerxía de ionización con dúas ideas: o nivel do electrón e a carga que o atrae. Saber que os electróns do mesmo nivel case non se tapan entre si.

**Proposta (50 min).**

1. **Pregunta inicial (5 min).** «O cloro ten 17 electróns e o sodio 11. Cal é máis grande?». Case todo o mundo di o cloro.
2. **Raio atómico ao longo do período 3 (15 min).** Do sodio ao cloro con «→ período»: a conta mostra que Z<sub>ef</sub> sobe de 2,2 a 6,1 e o nivel 3 encóllese.
3. **Baixar no grupo 1 (10 min).** «↓ grupo» e «Percorrer o grupo»: Z<sub>ef</sub> queda en 2,2, pero o electrón está nun nivel máis.
4. **Ionización (15 min).** A primeira enerxía ao longo do período 2 e as excepcións B e O. Arrincar un electrón 2p do sodio: custa unhas 6 veces máis ca o 3s.
5. **Peche (5 min).** As dúas ideas no encerado: máis protóns co mesmo nivel, máis atracción; un nivel máis, máis lonxe.

### Química de 2.º de Bacharelato: as cinco propiedades

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque A, «Enlace químico e estrutura da materia», apartado 3: «Propiedades periódicas: raio atómico, raio iónico, enerxía de ionización, afinidade electrónica, electronegatividade. Aplicación á predición dos valores das propiedades dos elementos da táboa a partir da súa posición nela».

**Proposta (dúas sesións).** Primeira: raio atómico, raio iónico (átomo → ión e series isoelectrónicas) e enerxías de ionización sucesivas, co gran salto como proba dos niveis. Segunda: afinidade (por que o flúor libera menos ca o cloro e os gases nobres non captan electróns) e electronegatividade, enlazando co tipo de enlace. Os problemas da ABAU que piden «xustifica a orde» resólvense coa conta de Slater.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Máis electróns, átomo máis grande» | Nun período, os electróns van ao mesmo nivel e apenas se tapan; os protóns de máis tiran máis e o átomo encóllese | Sodio fronte a cloro: 190 pm fronte a 79 pm |
| «Máis protóns, sempre átomo máis pequeno» | Ao baixar nun grupo, os protóns de máis quedan tapados por un nivel completo; manda o nivel novo | Potasio fronte a sodio: Z<sub>ef</sub> = 2,2 nos dous, e o K é maior |
| «Todos os electróns tapan o mesmo» | Os internos tapan case 1; os do mesmo nivel, só 0,35 | A fervenza de Slater coas súas cores |
| «Os electróns xiran en órbitas» | O electrón está repartido nunha nube; as coroas son zonas de probabilidade | «Como ler a escena» |
| «A enerxía de ionización medra sempre ao longo do período» | Hai excepcións: B menor ca Be, O menor ca N | O punto na gráfica e o reto 4 |
| «Os ións co mesmo número de electróns miden o mesmo» | Con máis protóns, a mesma nube apértase máis | Serie isoelectrónica: de N³⁻ (146 pm) a Al³⁺ (53,5 pm) |
| «O flúor é o que máis enerxía libera ao captar un electrón» | O cloro libera máis (348,6 fronte a 328,2 kJ/mol): no flúor, tan pequeno, o electrón novo repélese cos demais | Modo Afinidade, F fronte a Cl |
| «Os gases nobres teñen a afinidade máis alta porque son estables» | Non captan electróns: o anión non é estable | Reto 5 co argon |

## Simplificacións que convén coñecer

1. **Slater explica, non calcula.** As regras de Slater dan unha idea da carga efectiva, pero non distinguen un electrón p dun s do mesmo nivel nin a repulsión entre dous electróns no mesmo orbital. Por iso non explican as excepcións B/Be e O/N, e a escena dío.
2. **Raios de distinta orixe.** O raio atómico é calculado (Clementi); en Raio iónico úsanse raios de cristal (Shannon) e o átomo debúxase co seu raio covalente, para non mesturar orixes. Nas enerxías sucesivas, o ión debúxase cun raio estimado («≈»).
3. **Electróns interiores medidos no sólido.** As enerxías do X-Ray Data Booklet son aproximadas para comparar coa do átomo libre.
4. **Escala comprimida** na escaleira de enerxías.
5. **Sen bloque f.** Lantánidos e actínidos non se poden escoller; do H ao Rn.
6. **Afinidade con signo.** Dáse como enerxía liberada (positiva se se libera), con ΔH ao lado co seu signo, que é o convenio de moitos libros de Bacharelato.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/propiedades-periodicas/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 1.º de Bacharelato | Actividades 1 a 4 e Aplica o aprendido (1 e 2) | Unha sesión de 50 minutos |
| 2.º de Bacharelato | Todas, con Aplica o aprendido e Para ampliar | Dúas sesións |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: o cloro é máis pequeno (actividade 1). b) Falsa: o potasio é maior (actividade 2). c) Falsa: B < Be e O < N (actividade 4). d) Falsa: con máis protóns, o ión é máis pequeno (actividade 5). e) Falsa: os gases nobres non captan electróns (actividade 6) |
| Actividade 1 | Na: 11 − 2 · 1 − 8 · 0,85 = 2,2; raio 190 pm. Cl: 17 − 2 · 1 − 8 · 0,85 − 6 · 0,35 = 6,1; raio 79 pm. Os electróns novos van ao mesmo nivel e tapan só 0,35; cada protón novo atrae máis do que tapa o electrón novo, así que Z<sub>ef</sub> sobe e o nivel 3 encóllese |
| Actividade 2 | Li 167 pm, Na 190 pm, K 243 pm. Z<sub>ef</sub> = 1,3 no Li e 2,2 no Na e no K: case igual. O que cambia é o nivel do electrón externo (2, 3 e 4), cada vez máis lonxe |
| Actividade 3 | Na: 3s 495,8 kJ/mol; un 2p custa unhas 6 veces máis (Z<sub>ef</sub> = 6,85 fronte a 2,2 e un nivel máis preto). Mg sucesivas: 737,7; 1450,7; 7732,7 kJ/mol. O gran salto, unhas 5,3 veces, chega na terceira, porque sae dun nivel interior: o magnesio ten 2 electróns de valencia e forma Mg²⁺ |
| Actividade 4 | Li 520,2; Be 899,5; B 800,6; C 1086,5; N 1402,3; O 1313,9; F 1681,0; Ne 2080,7 kJ/mol. Medra pola Z<sub>ef</sub>. Excepcións: o B (o seu electrón 2p está algo máis alto en enerxía ca o 2s) e o O (o cuarto electrón 2p entra nun orbital xa ocupado e repélese). Slater non as explica |
| Actividade 5 | N³⁻ 146, O²⁻ 140, F⁻ 133, Na⁺ 102, Mg²⁺ 72, Al³⁺ 53,5 pm. Todos teñen 10 electróns; o número de protóns sobe de 7 a 13 e aperta a nube. Na 190 pm (covalente 166) → Na⁺ 102: perde o nivel 3 enteiro |
| Actividade 6 | F 328,2; Cl 348,6 kJ/mol liberados. O flúor é tan pequeno que o electrón novo se repele cos outros sete do nivel 2. Argon: o anión non é estable, o electrón tería que ir ao nivel 4, moi tapado |
| Actividade 7 | Medra cara arriba e á dereita: F 3,98 (a maior), Cs 0,79. Diferenza Na–Cl: 3,16 − 0,93 = 2,23, enlace iónico; C–H: 2,55 − 2,20 = 0,35, covalente case apolar |
| Aplica o aprendido | 1) Mg > Si > S: mesmo nivel, Z<sub>ef</sub> crecente. 2) Rb > K > Na: un nivel máis en cada un. 3) O²⁻ > F⁻ > Na⁺ > Mg²⁺: isoelectrónicos, máis protóns. 4) O salto entre a 3.ª e a 4.ª indica 3 electróns de valencia: grupo 13 (é o aluminio). 5) A EI do K é menor ca a do Na: o electrón está no nivel 4, máis lonxe, coa mesma Z<sub>ef</sub> |
| Para ampliar | 1) Mulliken: (EI + AE) / 2; Allred-Rochow: proporcional a Z<sub>ef</sub> / r². As tres dan a mesma tendencia. 2) Na 3s: Z<sub>ef</sub> = 2,2; Na 2p: 11 − 2 · 0,85 − 7 · 0,35 = 6,85. 3) O salto é máis claro nas enerxías sucesivas que nas primeiras enerxías de ionización: é a proba experimental dos niveis |
