# Guía docente: simulación de campos (gravidade e electricidade)

## Ficha rápida

A simulación de campos ensina o campo gravitatorio e o eléctrico coa mesma linguaxe, porque son a mesma idea con dúas fontes distintas: o campo vai en verde menta, a forza en amarelo, as equipotenciais en laranxa, a carga + en vermello e a − en azul, sempre co seu signo. Todo se ve de fronte, sobre un plano. Ten tres modos. **O mapa do campo**: cargas ou masas que se arrastran desde unha bandexa, liñas de campo calculadas de verdade, reixa de vectores, equipotenciais e un punto de medida que debuxa a achega de cada fonte e a súa suma. **Potencial e enerxía**: un mapa de cor do potencial, a Terra e a Lúa á súa distancia real, o punto onde g = 0 e o traballo de ir de A a B por dous camiños. **Lanzar no campo**: un tubo de raios catódicos con placas, no que se lanzan electróns, protóns ou partículas α. Está pensada para Física de 2.º de Bacharelato.

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/campos](https://simulaciencia.es/gl/simulacions/campos/) |
| Cursos | Física de 2.º de Bacharelato |
| Materia | Física |
| Duración orientativa | 15–20 minutos por modo coa simulación proxectada; a ficha de actividades dá para dúas sesións |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Lei da gravitación universal, lei de Coulomb, suma de vectores, enerxía potencial e cinemática do tiro horizontal |
| Accesibilidade | Catro temas visuais na engrenaxe (SimulaCiencia, Escuro, Claro e Alto contraste), pantalla completa, cámara lenta e paso a paso. As cargas levan sempre o seu signo, non só a súa cor |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

Arriba elíxese o campo, **Eléctrico** ou **Gravitatorio**, e os tres modos serven para os dous.

### O mapa do campo

- **Cargas ou masas** que se arrastran e se sacan da bandexa (ata catro). Configuracións de partida: en eléctrico, **Unha carga** (+4 nC), **Opostas** (+4 / −2), **Iguais** (+2 / +2) e **Tres cargas**; en gravitatorio, a Terra soa, a Terra e a Lúa, dúas masas iguais e tres masas. Non hai masas negativas na bandexa, porque non se coñece ningunha.
- **Liñas de campo** calculadas de verdade. O seu número é un convenio proporcional á carga: 4 por cada nC (16 saen de +4 nC) e 20 por cada masa terrestre.
- **Reixa de vectores**, acesa ao abrir, para que non pareza que só hai campo sobre as liñas. **Equipotenciais** opcionais.
- **Punto de medida** con mango: non é unha carga e non cambia o campo. Debuxa o campo de cada fonte e a súa suma, tamén no papel da dereita como suma de vectores. Se unha frecha é longa de máis, córtase con dúas raiñas e o seu valor segue sendo o correcto.
- **Soltar carga de proba**: unha carga soltada en repouso non segue a súa liña de campo cando a liña se curva.
- En gravitatorio abre coa Terra soa e o punto de medida na Estación Espacial Internacional (EEI): 8,7 N/kg, o 89 % que no chan.
- Unidades: en eléctrico, cargas en nC e distancias en cm, coas contas en SI; en gravitatorio, masas en masas terrestres e a cuadrícula de 5000 km.

### Potencial e enerxía

- **Mapa de potencial**: máis escuro canto máis baixo, coa mesma escala de cor nos dous campos. V = 0 está moi lonxe de todo, así que o potencial gravitatorio é sempre negativo: un pozo.
- **Equipotenciais** rotuladas (en MJ/kg en gravitatorio) e **gráfica** do corte do mapa pola recta punteada.
- En gravitatorio, a **Terra e a Lúa** á súa distancia real (debuxadas 3 veces máis grandes). Unha nave lévase á superficie, á EEI (6771 km), á órbita xeoestacionaria (42 164 km) ou ao **punto neutro** (346 000 km), onde g = 0 pero V = −1,28 MJ/kg. Márcase tamén L1 (uns 326 000 km) para non confundilo co punto neutro.
- **Comparar camiños**: leva 1 kg (ou +1 nC) de A a B por dous camiños distintos. Da superficie ao punto neutro, o traballo que fas ti é +61,3 MJ polos dous camiños e o da gravidade, −61,3 MJ.

### Lanzar no campo

- Tubo de raios catódicos con **placas de 10 cm separadas 4 cm** (a de arriba é a +) e a pantalla 10 cm máis alá. Traxectoria a escala.
- **Partícula**: electrón, protón ou partícula α. **Tensión** entre as placas de 0 a 400 V e **velocidade** de entrada.
- Con 200 V, un electrón a 2,0 · 10⁷ m/s desvíase 1,1 cm cara arriba dentro das placas e 3,3 cm na pantalla. Con 400 V choca coa placa +.
- Vectores E e F, gráfica vᵧ-t e o recadro **«O mesmo con g»**, que compara a parábola cun tiro horizontal.

### Retos

1. En gravitatorio, mide o campo na Estación Espacial Internacional, a 400 km de altura. É cero?
2. Con dúas cargas, atopa un punto onde o campo eléctrico se anule.
3. Solta unha carga de proba e comproba que non segue a súa liña de campo.
4. Leva a nave ao punto entre a Terra e a Lúa onde g = 0. Canto vale alí o potencial?
5. Compara o traballo de ir de A a B por dous camiños distintos.
6. Fai que a partícula choque cunha das placas.
7. Lanza un protón ata a pantalla. Cara a onde se desvía?

### Repartir a simulación xa preparada

| Parámetro | Efecto |
| --- | --- |
| `modo=` | `mapa`, `potencial` ou `lanzar` |
| `campo=` | `e` (eléctrico) ou `g` (gravitatorio) |
| `fuentes=` | En eléctrico, `una`, `opuestas`, `iguales` ou `tres`; en gravitatorio, `tierra`, `luna`, `dos` ou `tres` |
| `cargas=4,-2` / `masas=1,0.0123` | Cargas en nC ou masas en masas terrestres |
| `lineas=0`, `rejilla=0`, `equi=1` | Liñas de campo, reixa de vectores e equipotenciais |
| `mapa=0`, `r=6771` | En potencial: sen mapa de cor; nave a r km do centro da Terra |
| `particula=` | `electron`, `proton` ou `alfa` |
| `v=0…400`, `vel=` | Tensión entre as placas (V) e velocidade de entrada |
| `g=0` | Sen o recadro «O mesmo con g» |
| `ritmo=0.25`, `pausa=1` | Cámara lenta e comezar en pausa |
| `retos=1` | Abre o panel de retos |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE da Comunidade de Madrid, en tradución propia.

### Física de 2.º de Bacharelato: campo gravitatorio e campo eléctrico

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque A, «Campo gravitatorio»: «Intensidade do campo gravitatorio creado por unha ou varias masas», «Determinación, a través do cálculo vectorial, do campo gravitatorio producido por un sistema de masas», «Liñas de campo gravitatorio», «Carácter conservativo do campo gravitatorio. Traballo no campo gravitatorio. Velocidade de escape», «Potencial gravitatorio creado por unha ou varias masas. Superficies equipotenciais». Bloque B, «Campo electromagnético»: «Movementos de cargas en campos eléctricos e/ou magnéticos uniformes», «Intensidade do campo eléctrico en distribucións de cargas discretas e continuas. Lei de Coulomb», «Carácter conservativo do campo eléctrico. Traballo no campo eléctrico», «Potencial eléctrico creado por unha ou varias cargas. Diferenza de potencial e movemento de cargas. Superficies equipotenciais», «Liñas de campo eléctrico […] producido por distribucións de carga sinxelas».

**Obxectivos.**

- Calcular o campo dunha ou varias cargas ou masas por superposición e comprobalo co punto de medida.
- Distinguir campo e potencial: un punto con campo nulo non ten por que ter potencial nulo.
- Relacionar liñas de campo e equipotenciais (sempre perpendiculares) e saber que o número de liñas é un convenio proporcional á carga.
- Aplicar o carácter conservativo: o traballo de A a B non depende do camiño.
- Describir o movemento dunha carga entre placas como un tiro horizontal con outra aceleración.

**Proposta (dúas sesións).**

1. **Pregunta inicial (5 min).** «Se solto unha carga en repouso, móvese pola liña de campo?».
2. **O mapa do campo, eléctrico (20 min).** Unha carga: o campo baixa co cadrado da distancia. Opostas: cantas liñas escapan. Iguais: o punto medio con E = 0 e V ≠ 0. Soltar carga de proba.
3. **O mapa do campo, gravitatorio (10 min).** A Terra soa e a EEI: hai gravidade, os astronautas flotan porque están en caída libre.
4. **Potencial e enerxía (25 min).** O pozo de potencial, o punto neutro Terra-Lúa, comparar camiños e a velocidade de escape.
5. **Lanzar no campo (25 min).** O electrón entre placas, o protón (que hai que lanzar moito máis amodo), o choque coa placa e o recadro «O mesmo con g».
6. **Peche (5 min).** Táboa de analoxías entre os dous campos: masa e carga, G e k, só atracción fronte a atracción e repulsión.

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Unha carga soltada segue a liña de campo» | A liña dá a dirección da forza; a carga, por inercia, sáese dela en canto se curva | Soltar carga de proba entre dúas cargas |
| «Só hai campo onde hai liñas» | O campo está en todo o espazo; as liñas son unha forma de debuxalo | Reixa de vectores acesa ao abrir |
| «O número de liñas é unha propiedade física» | É un convenio proporcional á carga (lei de Gauss) | 16 liñas saen de +4 nC e 8 chegan a −2 nC |
| «Se o campo é cero, o potencial tamén» | O campo depende de como cambia o potencial, non do seu valor | Punto medio de dúas cargas iguais; punto neutro Terra-Lúa (V = −1,28 MJ/kg) |
| «Na estación espacial non hai gravidade» | Hai 8,7 N/kg; os astronautas flotan porque están en caída libre | Punto de medida na EEI |
| «O punto neutro Terra-Lúa é L1» | O punto neutro está a 346 000 km; L1, a uns 326 000 km, porque alí conta tamén a órbita | As dúas marcas en Potencial e enerxía |
| «O traballo depende do camiño» | Nun campo conservativo só depende dos puntos inicial e final | Comparar camiños: 61,3 MJ polos dous |
| «O punto de medida é unha carga máis» | Mide o campo sen cambialo | Debúxase con mango, distinto dunha carga |
| «O potencial gravitatorio negativo é un erro» | É negativo porque se toma V = 0 moi lonxe | Mapa de potencial con «0 V (referencia)» |
| «Un protón desvíase igual ca un electrón» | Vai cara ao lado contrario e, coa mesma velocidade, moito menos, porque ten 1836 veces máis masa | Lanzar un protón |

## Simplificacións que convén coñecer

1. **Plano.** As cargas e as masas son puntuais e todo se debuxa nun plano; as liñas e as equipotenciais son os cortes das superficies reais.
2. **Número de liñas.** Convenio de 4 por nC e 20 por masa terrestre; a Lúa leva 2 aínda que lle tocaría menos dunha.
3. **Terra e Lúa, 3 veces máis grandes.** As distancias van a escala, pero os astros debúxanse 3 veces máis grandes; preto da Terra o plano estírase para que caiban a superficie e a EEI.
4. **Placas ideais.** Campo uniforme entre as placas e nulo fóra; ignórase o efecto dos bordos. A partícula entra polo centro.
5. **Sen gravidade no tubo.** O peso do electrón é desprezable fronte á forza eléctrica.
6. **Carga soltada.** Párase ao saír do plano visible.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/campos/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 2.º de Bacharelato | Actividades 1 a 3 (campo eléctrico) e Aplica o aprendido (1 e 3) | Unha sesión de 50 minutos |
| 2.º de Bacharelato | Actividades 4 a 6 (gravitatorio e lanzar), Aplica o aprendido (2, 4 e 5) e Para ampliar | Unha sesión de 50 minutos |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: sáese da liña cando se curva (actividade 3). b) Falsa: hai campo en todo o espazo (actividade 1). c) Falsa: 8,7 N/kg (actividade 4). d) Falsa: entre dúas cargas iguais E = 0 e V ≠ 0 (actividade 2). e) Verdadeira: en cada punto o campo ten unha soa dirección |
| Actividade 1 | Con +4 nC: a 1 cm, 3,6 · 10⁵ N/C; a 2 cm, 9,0 · 10⁴ N/C; a 4 cm, 2,2 · 10⁴ N/C. E · r² é constante: o campo baixa co cadrado da distancia. Saen 16 liñas. Con +4 e −2, chegan 8 liñas á −2 e outras 8 escapan: de lonxe vese coma unha carga de +2 nC |
| Actividade 2 | Con +2 e +2 nC separadas 6,8 cm, o campo anúlase no punto medio: os dous campos son iguais e opostos. O potencial non: V = 2 · 8,99 · 10⁹ · 2 · 10⁻⁹ / 0,034 ≈ 1,1 · 10³ V. As liñas cortan as equipotenciais en ángulo recto |
| Actividade 3 | Cunha soa carga, a carga de proba segue a liña (é recta). Entre dúas cargas sáese da liña: a forza ten a dirección da liña, pero a velocidade non, por inercia |
| Actividade 4 | Superficie, 9,8 N/kg; EEI, 8,7 N/kg (89 %); xeoestacionaria, 0,22 N/kg. g · r² constante. Na EEI hai gravidade: flotan porque caen sen parar xunto coa estación |
| Actividade 5 | Punto neutro a 346 000 km da Terra: g = 0 e V = −1,28 MJ/kg. Superficie: V = −62,6 MJ/kg. Traballo que fas ti da superficie ao punto neutro: +61,3 MJ polos dous camiños (o da gravidade, −61,3 MJ). O campo é conservativo |
| Actividade 6 | Electrón con 200 V e 2,0 · 10⁷ m/s: 1,1 cm cara arriba (placa +) dentro e 3,3 cm na pantalla. Con 400 V desviaríase 2,2 cm e choca coa placa +. O protón (4 · 10⁵ m/s, 200 V) desvíase cara abaixo, 1,5 cm dentro e 4,5 cm na pantalla. É un tiro horizontal: x = v · t, y = ½ · a · t² con a = q · E / m |
| Aplica o aprendido | 1) F = 8,99 · 10⁹ · 2 · 10⁻⁶ · 3 · 10⁻⁶ / 0,30² = 0,60 N, de atracción. 2) A unha altura igual ao raio terrestre, r = 2 · R: g = 9,8 / 4 = 2,45 N/kg. 3) W = q · ΔV = 2 · 10⁻⁹ · (400 − 100) = 6,0 · 10⁻⁷ J (faino ti; o do campo, −6,0 · 10⁻⁷ J). 4) E = 200 / 0,04 = 5,0 · 10³ N/C; F = 1,6 · 10⁻¹⁹ · 5,0 · 10³ = 8,0 · 10⁻¹⁶ N; a = F / m = 8,8 · 10¹⁴ m/s². 5) v = √(2 · 62,6 · 10⁶) = 1,12 · 10⁴ m/s ≈ 11,2 km/s |
| Para ampliar | 1) Con 400 V, a = 1,76 · 10¹⁵ m/s²; chega á placa (2 cm) en t = √(2 · 0,02 / a) = 4,8 · 10⁻⁹ s, a x = 2,0 · 10⁷ · 4,8 · 10⁻⁹ = 9,5 cm: choca xusto antes do final. 2) Con +4 e −2 nC separadas 8 cm, o campo anúlase fóra, polo lado da −2: 4 / x² = 2 / (x − 8)² dá x = 27,3 cm desde a +4, fóra da escena. 3) De +4 saen 16 liñas e a −2 chegan 8: o fluxo é proporcional á carga encerrada (lei de Gauss) |
