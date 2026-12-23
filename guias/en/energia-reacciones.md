# Teacher guide: energy in reactions simulation

## Quick reference

The energy in reactions simulation turns thermochemistry into levels and routes drawn to scale: going up absorbs energy (orange) and going down releases it (blue). It has four modes. In **Enthalpy and bonds** the bonds are broken and formed one at a time and the enthalpy staircase is drawn to scale until the balance closes at ΔH. In **Hess’s law** given reactions are reversed and multiplied until they add up to the target reaction. In **Born-Haber** the formation cycle of a salt is followed step by step to find the lattice energy. In **Gibbs** a temperature control shows the arrows ΔH, −T · ΔS and ΔG and the point at which spontaneity changes. Its main use is Bachillerato 1 (enthalpy and Hess) and Bachillerato 2 Chemistry (Born-Haber and Gibbs).

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/energia-reacciones](https://simulaciencia.es/en/simulations/energia-reacciones/) |
| Year groups | Bachillerato 1 (Enthalpy and bonds, Hess’s law) and Bachillerato 2 Chemistry (all modes) |
| Subject | Physics and Chemistry, Chemistry |
| Suggested length | 15–20 minutes per mode with the simulation projected; the activity worksheet fills one or two lessons |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install |
| Prior knowledge | Balancing equations, covalent bonding, ionisation energy and electron affinity (for Born-Haber) |
| Accessibility | Large buttons, one step at a time and diagrams with the numbers written on them, with no need to measure by eye. «The calculation» and «Think and check» can be hidden to leave more room for the diagram |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

In every mode, on the right, **The calculation** writes out the sum with its numbers and **Think and check** asks multiple-choice questions with their explanation. All energies are written as the ΔH of the process as written.

### Enthalpy and bonds

Six reactions: H₂ + Cl₂, combustion of methane, formation of water, N₂ + O₂, ammonia synthesis and hydrogenation of ethene. You press to break each bond in the reactants (the staircase goes up, orange) and to form each bond in the products (it goes down, blue). When the balance closes, ΔH appears, together with a thermometer for the surroundings (which warm up in exothermic reactions) and the comparison with the experimental value, with a note explaining why they do not quite match. With liquid water (the condensation button), you see how much more is released.

Bond energies (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432, O=O 498, N≡N 945, N=O 631, C–H 413, O–H 463, C=O 799, N–H 391, C–C 348, C=C 614.

### Hess’s law

A target reaction and two or three given reactions. Each given reaction can be **reversed** (the sign of ΔH changes) and **multiplied** until, added together, they give the target reaction; species that cancel out are crossed out. Problems: C → CO, forming methane, graphite → diamond, burning methane using enthalpies of formation, and thermite. The diagram draws both routes and shows that ΔH does not depend on the route.

### Born-Haber

The cycle step by step for NaCl, KCl, LiF, MgO and CaCl₂: sublimation of the metal, dissociation of the non-metal, ionisation energies, electron affinities and lattice energy, against the enthalpy of formation. The unknown can be the lattice energy or the electron affinity.

### Gibbs

Five processes: melting ice, decomposing limestone, ammonia synthesis, combustion of propane and formation of ozone. A temperature control in kelvin and three arrows: ΔH, −T · ΔS and their sum ΔG. The graph of ΔG against T marks the temperature at which spontaneity changes, with real examples (freezer, lime kiln, industrial reactor, flame).

### Sharing the simulation ready set up

The link button copies an address that opens the simulation as it is. Parameters:

| Parameter | Values |
| --- | --- |
| `modo` | `entalpia`, `hess`, `born`, `gibbs` |
| Enthalpy | `r` (`hcl`, `metano`, `agua`, `no`, `nh3`, `eteno`), `paso`, `cond=1`, `comp=1` |
| Hess | `p` (`co`, `ch4`, `diamante`, `fmetano`, `termita`), `c` (coefficients; negative = reversed), `o` (order of use) |
| Born-Haber | `sal` (`NaCl`, `KCl`, `LiF`, `MgO`, `CaCl2`), `inc=AE`, `paso` |
| Gibbs | `p` (`hielo`, `caliza`, `nh3`, `propano`, `ozono`), `T` (in K) |
| Common | `cuenta=0`, `preguntas=0` |

## Use in each year group

The curriculum content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Bachillerato 1: enthalpy and Hess’s law

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

**Curriculum content.** Block B, “Chemical reactions”: energy of chemical reactions, exothermic and endothermic reactions and Hess’s law.

**Suggestion (50 min).**

1. **Opening question (5 min).** “Does breaking a bond absorb or release energy?”. Many say it releases it.
2. **H₂ + Cl₂ (10 min).** Break and form, step by step. ΔH = 679 − 864 = −185 kJ, almost the experimental value.
3. **Combustion of methane (10 min).** With water as a gas and then as a liquid. Why the calculation with average energies does not give the exact value.
4. **Hess’s law (20 min).** C → CO and forming methane, in pairs: reverse, multiply and add.
5. **Wrap-up (5 min).** ΔH depends only on the start and the end.

### Bachillerato 2 Chemistry: Born-Haber and spontaneity

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Curriculum content.** Block A, section 4: “Energy involved in the formation of […] crystals” (Born-Haber cycle). Block B: thermochemistry, enthalpy, entropy and Gibbs energy, and spontaneity of reactions.

**Suggestion (two lessons).** Born-Haber with NaCl and MgO: why the MgO lattice is almost five times more stable (charges 2+ and 2−, small ions), and why it is worth paying for the second ionisation of magnesium and the second electron affinity of oxygen, which are positive. Gibbs: ice and limestone (endothermic, spontaneous at high temperature), ammonia (exothermic, spontaneous at low temperature) and ozone (never spontaneous).

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| “Breaking bonds releases energy” | Breaking always absorbs; forming releases | The staircase goes up (orange) when breaking |
| “Energy is stored in bonds and released when they break” | It is released when bonds stronger than the ones broken are formed | The balance for the combustion of methane |
| “The calculation with bond energies gives the exact value” | It uses average values; the experimental value is different | The comparison with the experimental value and its note |
| “If I reverse a reaction, ΔH does not change” | It changes sign | Reverse in Hess’s law |
| “More is released along a longer route” | ΔH depends only on the initial and final states | The two routes in the Hess diagram |
| “Negative ΔH means it is spontaneous” | ΔG = ΔH − T · ΔS decides it | Ice melts at 25 °C even though ΔH > 0 |
| “Spontaneous means fast” | Spontaneous says nothing about speed | Propane: ΔG < 0 always, but a spark is needed |
| “All electron affinities release energy” | The second electron affinity of oxygen absorbs 744 kJ/mol | Born-Haber for MgO |
| “You can subtract ΔH in kJ and ΔS in J/K” | They must be in the same units | «Think and check» question in Gibbs |

## Simplifications worth knowing

1. **Rounded data** from the CRC Handbook (97th ed.), at 25 °C and standard conditions.
2. **Average bond energies**, except for diatomic molecules, which come from the enthalpies of formation of the gaseous atoms.
3. **ΔH and ΔS constant** with temperature in Gibbs mode. That is why limestone changes over at 846 °C and not at the 900 °C of a real kiln (which also works with the pressure of CO₂).
4. **Approximate thermometer for the surroundings**: 0.1 mol of reaction heating 1 kg of water.
5. **Born-Haber per mole of salt**, with rounded values; in CaCl₂ the affinity is that of both chlorines.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/energia-reacciones/) follows the predict, observe and explain scheme. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice format to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| Bachillerato 1 | Activities 1 to 3 and Apply what you have learnt (1 to 3) | One 50-minute lesson |
| Bachillerato 2 | Activities 3 to 5, Apply what you have learnt (4 and 5) and Going further | One 50-minute lesson |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: breaking absorbs (activity 1). b) False: it changes sign (activity 3). c) False: it does not depend on the route (activity 3). d) False: ice melts at 25 °C with ΔH > 0 (activity 5). e) False: it is released when bonds form (activity 1) |
| Activity 1 | Breaking H–H and Cl–Cl: +436 + 243 = +679 kJ. Forming 2 H–Cl: −2 · 432 = −864 kJ. ΔH = −185 kJ, exothermic; experimental −184.6 kJ. Forming releases more than breaking cost |
| Activity 2 | Breaking: 4 · 413 + 2 · 498 = 2648 kJ. Forming: 2 · 799 + 4 · 463 = 3450 kJ. ΔH = −802 kJ (experimental −802.5). With liquid water a further 88 kJ is released: −890.5 kJ. The calculation uses average energies and is not exact in general |
| Activity 3 | C(graphite) + O₂ → CO₂, −393.5 kJ, as it is. CO + ½ O₂ → CO₂ reversed: CO₂ → CO + ½ O₂, +283.0 kJ. Sum: C + ½ O₂ → CO, ΔH = −110.5 kJ. It cannot be measured directly because some CO₂ always forms |
| Activity 4 | NaCl: −411 = 108 + 121 + 496 − 349 + U; U = −787 kJ/mol. MgO: −602 = 147 + 249 + 738 + 1451 − 141 + 744 + U; U = −3790 kJ/mol. The MgO lattice is almost five times more stable: double charges and small ions. That energy makes up for the second ionisation and the second affinity |
| Activity 5 | Ice: ΔH = +6.01 kJ, ΔS = +22.0 J/K; it changes over at T = 6.01 / 0.0220 = 273 K (0 °C). Limestone: 179 / 0.160 = 1119 K (846 °C). Ammonia: ΔH = −91.8 kJ, ΔS = −198 J/K; spontaneous below 464 K. Ozone: ΔH > 0 and ΔS < 0, never spontaneous |
| Apply what you have learnt | 1) Breaking 945 + 3 · 436 = 2253 kJ; forming 6 · 391 = 2346 kJ; ΔH = −93 kJ (experimental −91.8). 2) Breaking 2 · 436 + 498 = 1370 kJ; forming 4 · 463 = 1852 kJ; ΔH = −482 kJ. 3) ΔH = −393.5 − (−395.4) = +1.9 kJ: graphite → diamond is endothermic. 4) ΔG = 179 − 298 · 0.160 = +131 kJ: at 25 °C it does not decompose. 5) T = 6.01 / 0.022 = 273 K |
| Going further | 1) ΔH = −1675.7 − (−824.2) = −851.5 kJ. 2) ΔG(1300 K) = 179 − 1300 · 0.160 = −29 kJ: spontaneous in the kiln. 3) It is spontaneous, but the activation energy is high: a spark is needed |
