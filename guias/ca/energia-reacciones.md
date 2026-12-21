# Guia docent: simulació de l’energia de les reaccions

## Fitxa ràpida

La simulació de l’energia de les reaccions converteix la termoquímica en nivells i camins dibuixats a escala: pujar absorbeix energia (taronja) i baixar en desprèn (blau). Té quatre modes. A **Entalpia i enllaços** es trenquen i es formen els enllaços un per un i l’escala d’entalpia es dibuixa a escala fins a tancar el balanç en ΔH. A **Llei de Hess** s’inverteixen i es multipliquen reaccions dada fins a sumar la reacció objectiu. A **Born-Haber** es recorre el cicle de formació d’una sal pas a pas per trobar l’energia reticular. A **Gibbs** un comandament de temperatura mostra les fletxes ΔH, −T · ΔS i ΔG i el punt en què canvia l’espontaneïtat. El seu ús principal és 1r de Batxillerat (entalpia i Hess) i Química de 2n de Batxillerat (Born-Haber i Gibbs).

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/energia-reacciones](https://simulaciencia.es/ca/simulacions/energia-reacciones/) |
| Cursos | 1r de Batxillerat (Entalpia i enllaços, Llei de Hess) i Química de 2n de Batxillerat (tots) |
| Matèria | Física i Química, Química |
| Durada orientativa | 15–20 minuts per mode amb la simulació projectada; la fitxa d’activitats dona per a una o dues sessions |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Ajust de reaccions, enllaç covalent, energia d’ionització i afinitat electrònica (per a Born-Haber) |
| Accessibilitat | Botons grans, passos d’un en un i diagrames amb els nombres escrits, sense haver de mesurar a ull. «El càlcul» i «Pensa i comprova» es poden amagar per deixar més lloc al diagrama |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

En tots els modes, a la dreta, **El càlcul** escriu la suma amb els seus nombres i **Pensa i comprova** fa preguntes d’opció múltiple amb la seva explicació. Totes les energies s’escriuen com a ΔH del procés tal com està escrit.

### Entalpia i enllaços

Sis reaccions: H₂ + Cl₂, combustió del metà, formació d’aigua, N₂ + O₂, síntesi de l’amoníac i hidrogenació de l’etè. Es prem per trencar cada enllaç dels reactius (l’escala puja, taronja) i per formar cada enllaç dels productes (baixa, blau). En tancar el balanç apareix ΔH, un termòmetre de l’entorn (que s’escalfa en les exotèrmiques) i la comparació amb la dada experimental, amb una nota que explica per què no coincideix del tot. Amb l’aigua líquida (botó de condensar), es veu quant més se’n desprèn.

Energies d’enllaç (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432, O=O 498, N≡N 945, N=O 631, C–H 413, O–H 463, C=O 799, N–H 391, C–C 348, C=C 614.

### Llei de Hess

Una reacció objectiu i dues o tres reaccions dada. Cada dada es pot **invertir** (canvia el signe de ΔH) i **multiplicar** fins que, sumades, donen la reacció objectiu; les espècies que sobren es ratllen. Problemes: C → CO, formar metà, grafit → diamant, cremar metà amb entalpies de formació i la termita. El diagrama dibuixa els dos camins i que ΔH no depèn del camí.

### Born-Haber

El cicle pas a pas per a NaCl, KCl, LiF, MgO i CaCl₂: sublimació del metall, dissociació del no-metall, energies d’ionització, afinitats electròniques i energia reticular, davant de l’entalpia de formació. La incògnita pot ser l’energia reticular o l’afinitat electrònica.

### Gibbs

Cinc processos: fusió del gel, descompondre calcària, síntesi d’amoníac, combustió del propà i formació d’ozó. Un comandament de temperatura en kelvin i tres fletxes: ΔH, −T · ΔS i la seva suma ΔG. La gràfica ΔG en funció de T marca la temperatura a la qual canvia l’espontaneïtat, amb exemples reals (congelador, forn de calç, reactor industrial, flama).

### Repartir la simulació ja preparada

El botó d’enllaç copia una adreça que obre la simulació tal com està. Paràmetres:

| Paràmetre | Valors |
| --- | --- |
| `modo` | `entalpia`, `hess`, `born`, `gibbs` |
| Entalpia | `r` (`hcl`, `metano`, `agua`, `no`, `nh3`, `eteno`), `paso`, `cond=1`, `comp=1` |
| Hess | `p` (`co`, `ch4`, `diamante`, `fmetano`, `termita`), `c` (coeficients; negatiu = invertida), `o` (ordre d’ús) |
| Born-Haber | `sal` (`NaCl`, `KCl`, `LiF`, `MgO`, `CaCl2`), `inc=AE`, `paso` |
| Gibbs | `p` (`hielo`, `caliza`, `nh3`, `propano`, `ozono`), `T` (en K) |
| Comuns | `cuenta=0`, `preguntas=0` |

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de la Comunitat de Madrid, en traducció pròpia.

### 1r de Batxillerat: entalpia i llei de Hess

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers bàsics.** Bloc B, «Reaccions químiques»: energia de les reaccions químiques, reaccions exotèrmiques i endotèrmiques i llei de Hess.

**Proposta (50 min).**

1. **Pregunta inicial (5 min).** «Trencar un enllaç, absorbeix o desprèn energia?». Molts diuen que en desprèn.
2. **H₂ + Cl₂ (10 min).** Trencar i formar, pas a pas. ΔH = 679 − 864 = −185 kJ, gairebé l’experimental.
3. **Combustió del metà (10 min).** Amb l’aigua gas i després líquida. Per què el càlcul amb energies mitjanes no dona el valor exacte.
4. **Llei de Hess (20 min).** C → CO i formar metà, per parelles: invertir, multiplicar i sumar.
5. **Tancament (5 min).** ΔH només depèn del principi i del final.

### Química de 2n de Batxillerat: Born-Haber i espontaneïtat

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc A, apartat 4: «Energia implicada en la formació de […] cristalls» (cicle de Born-Haber). Bloc B: termoquímica, entalpia, entropia i energia de Gibbs, i espontaneïtat de les reaccions.

**Proposta (dues sessions).** Born-Haber amb NaCl i MgO: per què la xarxa del MgO és gairebé cinc vegades més estable (càrregues 2+ i 2−, ions petits), i per què compensa pagar la segona ionització del magnesi i la segona afinitat de l’oxigen, que són positives. Gibbs: el gel i la calcària (endotèrmiques, espontànies a temperatura alta), l’amoníac (exotèrmica, espontània a temperatura baixa) i l’ozó (mai espontània).

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Trencar enllaços desprèn energia» | Trencar sempre absorbeix; formar en desprèn | L’escala puja (taronja) en trencar |
| «L’energia es guarda als enllaços i s’allibera en trencar-los» | Es desprèn en formar enllaços més forts que els que es trenquen | El balanç de la combustió del metà |
| «El càlcul amb energies d’enllaç dona el valor exacte» | Fa servir valors mitjans; la dada experimental és una altra | La comparació amb l’experimental i la seva nota |
| «Si inverteixo una reacció, ΔH no canvia» | Canvia de signe | Invertir a Llei de Hess |
| «Per un camí més llarg se’n desprèn més» | ΔH només depèn de l’estat inicial i final | Els dos camins del diagrama de Hess |
| «ΔH negativa vol dir que és espontània» | Ho decideix ΔG = ΔH − T · ΔS | El gel es fon a 25 °C encara que ΔH > 0 |
| «Espontània vol dir ràpida» | Espontània no diu res de la velocitat | El propà: ΔG < 0 sempre, però cal una espurna |
| «Totes les afinitats electròniques desprenen energia» | La segona afinitat de l’oxigen absorbeix 744 kJ/mol | Born-Haber del MgO |
| «Es pot restar ΔH en kJ i ΔS en J/K» | Cal passar a les mateixes unitats | Pregunta de «Pensa i comprova» a Gibbs |

## Simplificacions que convé conèixer

1. **Dades arrodonides** del CRC Handbook (97a ed.), a 25 °C i condicions estàndard.
2. **Energies d’enllaç mitjanes**, excepte les de les molècules diatòmiques, que surten de les entalpies de formació dels àtoms gasosos.
3. **ΔH i ΔS constants** amb la temperatura al mode Gibbs. Per això la calcària canvia a 846 °C i no als 900 °C d’un forn real (que a més treballa amb la pressió del CO₂).
4. **Termòmetre de l’entorn** orientatiu: 0,1 mol de reacció escalfant 1 kg d’aigua.
5. **Born-Haber per mol de sal**, amb valors arrodonits; en el CaCl₂ l’afinitat és la dels dos clors.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/energia-reacciones/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 1r de Batxillerat | Activitats 1 a 3 i Aplica el que has après (1 a 3) | Una sessió de 50 minuts |
| 2n de Batxillerat | Activitats 3 a 5, Aplica el que has après (4 i 5) i Per ampliar | Una sessió de 50 minuts |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: trencar absorbeix (activitat 1). b) Falsa: canvia de signe (activitat 3). c) Falsa: no depèn del camí (activitat 3). d) Falsa: el gel es fon a 25 °C amb ΔH > 0 (activitat 5). e) Falsa: es desprèn en formar enllaços (activitat 1) |
| Activitat 1 | Trencar H–H i Cl–Cl: +436 + 243 = +679 kJ. Formar 2 H–Cl: −2 · 432 = −864 kJ. ΔH = −185 kJ, exotèrmica; experimental −184,6 kJ. Formar desprèn més del que va costar trencar |
| Activitat 2 | Trencar: 4 · 413 + 2 · 498 = 2648 kJ. Formar: 2 · 799 + 4 · 463 = 3450 kJ. ΔH = −802 kJ (experimental −802,5). Amb aigua líquida se’n desprenen 88 kJ més: −890,5 kJ. El càlcul fa servir energies mitjanes i en general no és exacte |
| Activitat 3 | C(grafit) + O₂ → CO₂, −393,5 kJ, tal qual. CO + ½ O₂ → CO₂ invertida: CO₂ → CO + ½ O₂, +283,0 kJ. Suma: C + ½ O₂ → CO, ΔH = −110,5 kJ. No es pot mesurar directament perquè sempre es forma una mica de CO₂ |
| Activitat 4 | NaCl: −411 = 108 + 121 + 496 − 349 + U; U = −787 kJ/mol. MgO: −602 = 147 + 249 + 738 + 1451 − 141 + 744 + U; U = −3790 kJ/mol. La xarxa del MgO és gairebé cinc vegades més estable: càrregues dobles i ions petits. Aquesta energia compensa la segona ionització i la segona afinitat |
| Activitat 5 | Gel: ΔH = +6,01 kJ, ΔS = +22,0 J/K; canvia a T = 6,01 / 0,0220 = 273 K (0 °C). Calcària: 179 / 0,160 = 1119 K (846 °C). Amoníac: ΔH = −91,8 kJ, ΔS = −198 J/K; espontània per sota de 464 K. Ozó: ΔH > 0 i ΔS < 0, mai espontània |
| Aplica el que has après | 1) Trencar 945 + 3 · 436 = 2253 kJ; formar 6 · 391 = 2346 kJ; ΔH = −93 kJ (experimental −91,8). 2) Trencar 2 · 436 + 498 = 1370 kJ; formar 4 · 463 = 1852 kJ; ΔH = −482 kJ. 3) ΔH = −393,5 − (−395,4) = +1,9 kJ: grafit → diamant és endotèrmica. 4) ΔG = 179 − 298 · 0,160 = +131 kJ: a 25 °C no es descompon. 5) T = 6,01 / 0,022 = 273 K |
| Per ampliar | 1) ΔH = −1675,7 − (−824,2) = −851,5 kJ. 2) ΔG(1300 K) = 179 − 1300 · 0,160 = −29 kJ: espontània al forn. 3) És espontània, però l’energia d’activació és alta: cal una espurna |
