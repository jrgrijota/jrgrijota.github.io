# Guía docente: simulación da enerxía das reaccións

## Ficha rápida

A simulación da enerxía das reaccións converte a termoquímica en niveis e camiños debuxados a escala: subir absorbe enerxía (laranxa) e baixar despréndea (azul). Ten catro modos. En **Entalpía e enlaces** rómpense e fórmanse os enlaces un a un e a escaleira de entalpía debúxase a escala ata pechar o balance en ΔH. En **Lei de Hess** invértense e multiplícanse reaccións dato ata sumar a reacción obxectivo. En **Born-Haber** percórrese o ciclo de formación dun sal paso a paso para achar a enerxía reticular. En **Gibbs** un mando de temperatura mostra as frechas ΔH, −T · ΔS e ΔG e o punto no que cambia a espontaneidade. O seu uso principal é 1.º de Bacharelato (entalpía e Hess) e Química de 2.º de Bacharelato (Born-Haber e Gibbs).

| Dato | Detalle |
| --- | --- |
| Ligazón | [simulaciencia.es/gl/simulacions/energia-reacciones](https://simulaciencia.es/gl/simulacions/energia-reacciones/) |
| Cursos | 1.º de Bacharelato (Entalpía e enlaces, Lei de Hess) e Química de 2.º de Bacharelato (todos) |
| Materia | Física e Química, Química |
| Duración orientativa | 15–20 minutos por modo coa simulación proxectada; a ficha de actividades dá para unha ou dúas sesións |
| Material | Proxector ou encerado dixital; funciona no navegador, tamén no móbil e na tableta, sen instalar nada |
| Coñecementos previos | Axuste de reaccións, enlace covalente, enerxía de ionización e afinidade electrónica (para Born-Haber) |
| Accesibilidade | Botóns grandes, pasos dun en un e diagramas cos números escritos, sen ter que medir a ollo. «A conta» e «Pensa e comproba» pódense ocultar para deixar máis sitio ao diagrama |

Insírea na túa aula virtual: [pasos para Moodle, Google Sites, Teams e máis](https://simulaciencia.es/gl/inserir/)

## Como funciona a simulación

En todos os modos, á dereita, **A conta** escribe a suma cos seus números e **Pensa e comproba** fai preguntas de opción múltiple coa súa explicación. Todas as enerxías se escriben como ΔH do proceso tal como está escrito.

### Entalpía e enlaces

Seis reaccións: H₂ + Cl₂, combustión do metano, formación de auga, N₂ + O₂, síntese do amoníaco e hidroxenación do eteno. Prémese para romper cada enlace dos reactivos (a escaleira sobe, laranxa) e para formar cada enlace dos produtos (baixa, azul). Ao pechar o balance aparece ΔH, un termómetro da contorna (que se quenta nas exotérmicas) e a comparación co dato experimental, cunha nota que explica por que non coincide de todo. Coa auga líquida (botón de condensar), vese canto máis se desprende.

Enerxías de enlace (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432, O=O 498, N≡N 945, N=O 631, C–H 413, O–H 463, C=O 799, N–H 391, C–C 348, C=C 614.

### Lei de Hess

Unha reacción obxectivo e dúas ou tres reaccións dato. Cada dato pódese **inverter** (cambia o signo de ΔH) e **multiplicar** ata que, sumadas, dan a reacción obxectivo; as especies que sobran táchanse. Problemas: C → CO, formar metano, grafito → diamante, queimar metano con entalpías de formación e a termita. O diagrama debuxa os dous camiños e que ΔH non depende do camiño.

### Born-Haber

O ciclo paso a paso para NaCl, KCl, LiF, MgO e CaCl₂: sublimación do metal, disociación do non metal, enerxías de ionización, afinidades electrónicas e enerxía reticular, fronte á entalpía de formación. A incógnita pode ser a enerxía reticular ou a afinidade electrónica.

### Gibbs

Cinco procesos: fusión do xeo, descompoñer caliza, síntese de amoníaco, combustión do propano e formación de ozono. Un mando de temperatura en kelvin e tres frechas: ΔH, −T · ΔS e a súa suma ΔG. A gráfica ΔG fronte a T marca a temperatura á que cambia a espontaneidade, con exemplos reais (conxelador, forno de cal, reactor industrial, chama).

### Repartir a simulación xa preparada

O botón de ligazón copia un enderezo que abre a simulación tal como está. Parámetros:

| Parámetro | Valores |
| --- | --- |
| `modo` | `entalpia`, `hess`, `born`, `gibbs` |
| Entalpía | `r` (`hcl`, `metano`, `agua`, `no`, `nh3`, `eteno`), `paso`, `cond=1`, `comp=1` |
| Hess | `p` (`co`, `ch4`, `diamante`, `fmetano`, `termita`), `c` (coeficientes; negativo = invertida), `o` (orde de uso) |
| Born-Haber | `sal` (`NaCl`, `KCl`, `LiF`, `MgO`, `CaCl2`), `inc=AE`, `paso` |
| Gibbs | `p` (`hielo`, `caliza`, `nh3`, `propano`, `ozono`), `T` (en K) |
| Comúns | `cuenta=0`, `preguntas=0` |

## Uso en cada curso

Os saberes citados son os do currículo LOMLOE da Comunidade de Madrid, en tradución propia.

### 1.º de Bacharelato: entalpía e lei de Hess

*16–17 anos · 11th grade nos EUA · Year 12 no Reino Unido*

**Saberes básicos.** Bloque B, «Reaccións químicas»: enerxía das reaccións químicas, reaccións exotérmicas e endotérmicas e lei de Hess.

**Proposta (50 min).**

1. **Pregunta inicial (5 min).** «Romper un enlace, absorbe ou desprende enerxía?». Moitos din que desprende.
2. **H₂ + Cl₂ (10 min).** Romper e formar, paso a paso. ΔH = 679 − 864 = −185 kJ, case o experimental.
3. **Combustión do metano (10 min).** Coa auga gas e logo líquida. Por que a conta con enerxías medias non dá o valor exacto.
4. **Lei de Hess (20 min).** C → CO e formar metano, por parellas: inverter, multiplicar e sumar.
5. **Peche (5 min).** ΔH só depende do principio e do final.

### Química de 2.º de Bacharelato: Born-Haber e espontaneidade

*17–18 anos · 12th grade nos EUA · Year 13 no Reino Unido*

**Saberes básicos.** Bloque A, apartado 4: «Enerxía implicada na formación de […] cristais» (ciclo de Born-Haber). Bloque B: termoquímica, entalpía, entropía e enerxía de Gibbs, e espontaneidade das reaccións.

**Proposta (dúas sesións).** Born-Haber con NaCl e MgO: por que a rede do MgO é case cinco veces máis estable (cargas 2+ e 2−, ións pequenos), e por que compensa pagar a segunda ionización do magnesio e a segunda afinidade do osíxeno, que son positivas. Gibbs: o xeo e a caliza (endotérmicas, espontáneas a temperatura alta), o amoníaco (exotérmica, espontánea a temperatura baixa) e o ozono (nunca espontánea).

## Concepcións alternativas que axuda a corrixir

| Idea do alumnado | Idea correcta | Como mostralo |
| --- | --- | --- |
| «Romper enlaces desprende enerxía» | Romper sempre absorbe; formar desprende | A escaleira sobe (laranxa) ao romper |
| «A enerxía gárdase nos enlaces e libérase ao rompelos» | Despréndese ao formar enlaces máis fortes que os que se rompen | O balance da combustión do metano |
| «A conta con enerxías de enlace dá o valor exacto» | Usa valores medios; o dato experimental é outro | A comparación co experimental e a súa nota |
| «Se inverto unha reacción, ΔH non cambia» | Cambia de signo | Inverter en Lei de Hess |
| «Por un camiño máis longo despréndese máis» | ΔH só depende do estado inicial e final | Os dous camiños do diagrama de Hess |
| «ΔH negativa significa que é espontánea» | Decídeo ΔG = ΔH − T · ΔS | O xeo fúndese a 25 °C aínda que ΔH > 0 |
| «Espontánea é rápida» | Espontánea non di nada da velocidade | O propano: ΔG < 0 sempre, pero fai falta unha faísca |
| «Todas as afinidades electrónicas desprenden enerxía» | A segunda afinidade do osíxeno absorbe 744 kJ/mol | Born-Haber do MgO |
| «Pódese restar ΔH en kJ e ΔS en J/K» | Hai que pasar ás mesmas unidades | Pregunta de «Pensa e comproba» en Gibbs |

## Simplificacións que convén coñecer

1. **Datos arredondados** do CRC Handbook (97.ª ed.), a 25 °C e condicións estándar.
2. **Enerxías de enlace medias**, agás as das moléculas diatómicas, que saen das entalpías de formación dos átomos gasosos.
3. **ΔH e ΔS constantes** coa temperatura no modo Gibbs. Por iso a caliza cambia a 846 °C e non aos 900 °C dun forno real (que ademais traballa coa presión do CO₂).
4. **Termómetro da contorna** orientativo: 0,1 mol de reacción quentando 1 kg de auga.
5. **Born-Haber por mol de sal**, con valores arredondados; no CaCl₂ a afinidade é a dos dous cloros.

## Ficha de actividades do alumnado

A [ficha de actividades](https://simulaciencia.es/gl/fichas/energia-reacciones/) segue o esquema predí, observa e explica. Cada actividade ligazona á simulación xa preparada. Descárgase en Word e LibreOffice para adaptala.

| Curso | Actividades | Duración orientativa |
| --- | --- | --- |
| 1.º de Bacharelato | Actividades 1 a 3 e Aplica o aprendido (1 a 3) | Unha sesión de 50 minutos |
| 2.º de Bacharelato | Actividades 3 a 5, Aplica o aprendido (4 e 5) e Para ampliar | Unha sesión de 50 minutos |

### Solucións

| Apartado | Solución |
| --- | --- |
| Antes de comezar | a) Falsa: romper absorbe (actividade 1). b) Falsa: cambia de signo (actividade 3). c) Falsa: non depende do camiño (actividade 3). d) Falsa: o xeo fúndese a 25 °C con ΔH > 0 (actividade 5). e) Falsa: despréndese ao formar enlaces (actividade 1) |
| Actividade 1 | Romper H–H e Cl–Cl: +436 + 243 = +679 kJ. Formar 2 H–Cl: −2 · 432 = −864 kJ. ΔH = −185 kJ, exotérmica; experimental −184,6 kJ. Formar desprende máis do que custou romper |
| Actividade 2 | Romper: 4 · 413 + 2 · 498 = 2648 kJ. Formar: 2 · 799 + 4 · 463 = 3450 kJ. ΔH = −802 kJ (experimental −802,5). Con auga líquida despréndense ademais 88 kJ: −890,5 kJ. A conta usa enerxías medias e en xeral non é exacta |
| Actividade 3 | C(grafito) + O₂ → CO₂, −393,5 kJ, tal cal. CO + ½ O₂ → CO₂ invertida: CO₂ → CO + ½ O₂, +283,0 kJ. Suma: C + ½ O₂ → CO, ΔH = −110,5 kJ. Non se pode medir directamente porque sempre se forma algo de CO₂ |
| Actividade 4 | NaCl: −411 = 108 + 121 + 496 − 349 + U; U = −787 kJ/mol. MgO: −602 = 147 + 249 + 738 + 1451 − 141 + 744 + U; U = −3790 kJ/mol. A rede do MgO é case cinco veces máis estable: cargas dobres e ións pequenos. Esa enerxía compensa a segunda ionización e a segunda afinidade |
| Actividade 5 | Xeo: ΔH = +6,01 kJ, ΔS = +22,0 J/K; cambia a T = 6,01 / 0,0220 = 273 K (0 °C). Caliza: 179 / 0,160 = 1119 K (846 °C). Amoníaco: ΔH = −91,8 kJ, ΔS = −198 J/K; espontánea por debaixo de 464 K. Ozono: ΔH > 0 e ΔS < 0, nunca espontánea |
| Aplica o aprendido | 1) Romper 945 + 3 · 436 = 2253 kJ; formar 6 · 391 = 2346 kJ; ΔH = −93 kJ (experimental −91,8). 2) Romper 2 · 436 + 498 = 1370 kJ; formar 4 · 463 = 1852 kJ; ΔH = −482 kJ. 3) ΔH = −393,5 − (−395,4) = +1,9 kJ: grafito → diamante é endotérmica. 4) ΔG = 179 − 298 · 0,160 = +131 kJ: a 25 °C non se descompón. 5) T = 6,01 / 0,022 = 273 K |
| Para ampliar | 1) ΔH = −1675,7 − (−824,2) = −851,5 kJ. 2) ΔG(1300 K) = 179 − 1300 · 0,160 = −29 kJ: espontánea no forno. 3) É espontánea, pero a enerxía de activación é alta: fai falta unha faísca |
