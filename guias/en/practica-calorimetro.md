# Teacher guide: lab practical «Specific heat capacity of a metal»

## Quick reference

A simulated lab practical in which students heat a **cylinder of an unknown metal** in boiling water, transfer it to a **calorimeter** with cold water, measure the equilibrium temperature and calculate the **specific heat capacity** of the metal by the method of mixtures, to find out which metal it is from the table on the wall. It is not an explanation to project, but a practical that each student or pair carries out: the simulation gives no ready-made values, the instruments start switched off and every procedural mistake has the consequence it would have in the lab. Its main use is ESO 4 and Bachillerato 1.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-calorimetro](https://simulaciencia.es/en/simulations/practica-calorimetro/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-calorimetro](https://simulaciencia.es/en/lab-sheets/practica-calorimetro/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | ESO 4 and Bachillerato 1 |
| Subject | Physics and Chemistry |
| Suggested length | One 50-minute lesson: about 15 minutes of measuring and the rest for calculation and discussion |
| Grouping | Individually or in pairs, with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, and a calculator |
| Prior knowledge | Temperature and heat, Q = m · c · ΔT, converting grams to kilograms |
| Accessibility | It works with a mouse, a finger or the keyboard (focus on each object). Messages are read out by screen readers |

## How the practical works

On the bench there are **goggles** hanging on the wall (nothing can be picked up without them), a 0.1 g balance, a wash bottle with distilled water, a hotplate with a beaker of water, a glass thermometer (1 °C divisions) on its stand, a calorimeter with a cork stopper and stirrer, a digital probe thermometer (0.1 °C) and the metal cylinder hanging from its thread. On the wall is the table of specific heat capacities.

**Everything is done with gestures on the equipment:**

- The cylinder is carried hanging from its thread; a quick swing (or the S key) shakes off the drops.
- The water is weighed by difference: bottle on the pan, TARE, pour the water into the calorimeter (holding the bottle down over the opening) and weigh the bottle again.
- The stopper is tapped to take it out and put it back; the stirrer knob goes up and down.
- The eye is dragged to the top of the liquid column of the bath thermometer (parallax).
- Time runs **ten times faster**, except while the hot cylinder is in the air: the 5 minutes in the bath take 30 real seconds.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow eight steps with instructions that change with the state of the bench. They write each value with its unit and do the calculations in a window: they take each piece of data to its gap in the formula and the practical explains the significant figures of the result. Cylinders A (aluminium), B (steel) and C (brass) | A technician checks the conditions of each measurement, the value, the significant figures and the unit (strictly: «gr», «degrees» or «ºc» are not accepted) and, at the end, says which mistakes it has seen and how much they affect the result |
| Open (with lab sheet) | They follow the student lab sheet with their numbered cylinder (1 to 30) | Nothing. The teacher marks with the key in this guide |

The eight steps of the Guided level are: weigh the dry cylinder; hang it in boiling water for 5 minutes; weigh about 150 g of water into the calorimeter and read its temperature; read the temperature of the boiling water; transfer the cylinder to the calorimeter, quickly and without drops; stopper, stir and read the highest temperature; calculate the heat gained and the specific heat capacity; identify the metal with the table. The notebook exports a CSV with the measurements and the curve.

In ESO the probe draws the temperature curve by itself. In Bachillerato the points are recorded with HOLD and the enlarged graph has a ruler for extrapolating back to the moment of mixing.

### Fixed data for the practical

| Item | Value |
| --- | --- |
| Water equivalent of the calorimeter | 12 g (engraved on the vessel) |
| Specific heat capacity of water | 4180 J/(kg · K) |
| Room pressure | 94.2 kPa |
| Boiling point of water | 97.9 °C |
| Diameter of all the cylinders | 25.2 mm |

### Mistakes with consequences

No mistake is hidden noise: each one has a cause that can be seen on the bench. At the Guided level, the technician names them at the end with their effect as a percentage.

| Mistake | What you see | Effect on c |
| --- | --- | --- |
| Drops of boiling water stuck to the cylinder | Drops on the metal and a message to shake it | Goes up. For cylinder A, 6.5 % per gram |
| Taking too long over the transfer | The stopwatch switches to real time and the metal steams | Goes down: about 8 s in the air, 2 %; 15 s, 3.6 % |
| Taking it out before 5 minutes | The message shows the time in the bath | Goes down |
| Assuming 100 °C | The thermometer reads 97.9 °C | Goes down about 3 % |
| Not stirring | Ripples of warm water next to the metal; the probe measures lower down | Goes down |
| Leaving the opening without the stopper | Open-opening message | Goes down gradually |
| Dropping the cylinder from above | Splashes on the lid | Goes up: there is less water than recorded |
| Parallax when reading the bath | The eye is not level with the column | Goes up or down, up to 1 °C in the reading |
| Forgetting the 12 g of the calorimeter | Only in the calculation | Goes down 7 %, with 150 g of water |

Two mistakes do not let you carry on until they are corrected. The balance, when just switched on, reads a few tenths of a gram with the pan empty, and this must be removed with TARE before weighing. And weighing the cylinder wet means starting again.

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-calorimetro/?nivel=libre |
| `cilindro=N` | Cylinder: 1 to 30 at the Open level, A, B or C at the Guided level | …/practica-calorimetro/?nivel=libre&cilindro=7 |
| `fijo=1` | Does not allow the cylinder to be changed | …/practica-calorimetro/?nivel=libre&cilindro=7&fijo=1 |
| `curso=eso` or `bach` | In Bachillerato, the curve is recorded with HOLD and extrapolated | …/practica-calorimetro/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` or `contraste` | Visual theme (light, dark or high contrast) | …/practica-calorimetro/?tema=claro |

At the Open level all 30 cylinders are drawn the same, nickel-plated, so that their appearance does not give the metal away.

## Key to the cylinders

The number does not tell you the metal: the order is shuffled and always the same. The room temperature changes slightly from one cylinder to another, and the water in the bottle is at that same temperature.

| Cylinder | Metal | Mass (g) | Height (mm) | c from the table, J/(kg·K) | Room (°C) |
| --- | --- | --- | --- | --- | --- |
| A | Aluminium | 71.3 | 53 | 897 | 21.3 |
| B | Steel | 156.6 | 40 | 470 | 21.3 |
| C | Brass | 169.6 | 40 | 380 | 21.3 |
| 1 | Brass | 148.4 | 35 | 380 | 20.5 |
| 2 | Zinc | 106.8 | 30 | 388 | 20.9 |
| 3 | Aluminium | 60.6 | 45 | 897 | 21.3 |
| 4 | Zinc | 160.3 | 45 | 388 | 21.7 |
| 5 | Copper | 134.1 | 30 | 385 | 22.1 |
| 6 | Copper | 156.4 | 35 | 385 | 20.5 |
| 7 | Zinc | 142.4 | 40 | 388 | 20.9 |
| 8 | Tin | 145.8 | 40 | 228 | 21.3 |
| 9 | Copper | 223.4 | 50 | 385 | 21.7 |
| 10 | Aluminium | 72.7 | 54 | 897 | 22.1 |
| 11 | Aluminium | 56.6 | 42 | 897 | 20.5 |
| 12 | Zinc | 124.6 | 35 | 388 | 20.9 |
| 13 | Brass | 212.0 | 50 | 380 | 21.3 |
| 14 | Tin | 182.3 | 50 | 228 | 21.7 |
| 15 | Copper | 201.1 | 45 | 385 | 22.1 |
| 16 | Steel | 195.8 | 50 | 470 | 20.5 |
| 17 | Steel | 137.0 | 35 | 470 | 20.9 |
| 18 | Brass | 190.8 | 45 | 380 | 21.3 |
| 19 | Steel | 176.2 | 45 | 470 | 21.7 |
| 20 | Zinc | 178.1 | 50 | 388 | 22.1 |
| 21 | Steel | 156.6 | 40 | 470 | 20.5 |
| 22 | Steel | 117.5 | 30 | 470 | 20.9 |
| 23 | Aluminium | 64.6 | 48 | 897 | 21.3 |
| 24 | Tin | 200.5 | 55 | 228 | 21.7 |
| 25 | Copper | 178.8 | 40 | 385 | 22.1 |
| 26 | Tin | 164.1 | 45 | 228 | 20.5 |
| 27 | Brass | 169.6 | 40 | 380 | 20.9 |
| 28 | Brass | 127.2 | 30 | 380 | 21.3 |
| 29 | Tin | 127.6 | 35 | 228 | 21.7 |
| 30 | Aluminium | 68.7 | 51 | 897 | 22.1 |

With 150 g of water and no mistakes, the equilibrium temperature for the Guided-level cylinders would be 27.0 °C (A), 27.9 °C (B) and 27.0 °C (C).

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: heat as a transfer of energy

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Content.** Block E, «Energy»: «Energy transfers: work and heat as forms of energy transfer between systems, related to forces or to temperature differences», «Effect of heat on bodies». Block A: «Measurement and its error», «Appropriate use of laboratory equipment and measuring instruments».

**Suggestion (50 min), with `curso=eso`.** Opening question: «If I put a metal at 98 °C into water at 21 °C, what temperature will the mixture end up at?» (many say the average). Guided level with cylinder A on the classroom screen or in pairs, then the Open level with a different cylinder for each pair. Class discussion: values from the whole class and which metals can be told apart.

### Bachillerato 1: energy balance and uncertainty

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

**Content.** Block F, «Energy»: «Thermodynamic variables of a system depending on the conditions: determining the temperature changes it undergoes and the energy transfers that take place with its surroundings. Heat as a mechanism of energy transfer between two bodies».

With `curso=bach`, the temperature curve is recorded with HOLD every 15 s and the cooling section is extrapolated back to the moment of mixing. Students work with the uncertainty in the temperature rise (± 0.2 °C, about ± 3 % for a rise of 6 or 7 °C) and with compatibility with the table values.

## Assessment

| Criterion | What to look for |
| --- | --- |
| Measurements | Masses to a tenth of a gram. Digital temperatures to a tenth of a degree. The bath temperature to half a degree at most: 98.0 °C is accepted and 97.9 °C is not |
| Units | Each value has its own. The specific heat capacity is accepted in J/(kg · K) or in J/(g · °C) if the number is consistent |
| Result | With clean technique and 150 g of water, the temperature rise is 6 to 8 °C and the result is within 4 % of the table value. In the tests, aluminium came out between 865 and 880 J/(kg · K) (table: 897) |
| Significant figures | The temperature rise of the water has 2 significant figures, so the specific heat capacity is given to 2: for example, 870 J/(kg · K). One more figure is kept in the heat gained because it is an intermediate result |

### Answers to the questions in the lab sheet

1. The compatible metals are those whose table value falls inside the student’s interval. Aluminium, steel and tin can be told apart on their own.
2. Zinc (388), copper (385) and brass (380) cannot be told apart with this measurement: they differ by less than the uncertainty. Another property would be needed to decide, such as density: copper 8.96 g/cm³, brass 8.50 g/cm³ and zinc 7.14 g/cm³.
3. Water needs much more energy than the metal to change by one degree: there is more of it and its specific heat capacity is between 5 and 18 times greater. The average would only come out if both had the same heat capacity.
4. The drops carry heat that does not belong to the metal and the result goes up. If the transfer takes too long, the metal goes in colder than recorded and the result goes down.
5. Without stirring, the warm water stays at the top, next to the metal, and the probe measures the cold water at the bottom: the reading comes out low.
6. Extrapolation raises the equilibrium temperature by one or two tenths of a degree and the specific heat capacity by 1 to 3 %. In one test with cylinder C it went from 26.9 to 27.0 °C and from 372 to 378 J/(kg · K).

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «The mixture ends up at the average temperature» | It depends on the mass and specific heat capacity of each | The water rises 6 or 8 °C and the metal drops 70 |
| «Water always boils at 100 °C» | It depends on pressure: here, at 94.2 kPa, it boils at 97.9 °C | The bath thermometer |
| «Heat and temperature are the same thing» | Heat is energy that is transferred; temperature tells you which way it goes | The same ΔT of the water with different metals gives different amounts of heat |
| «The container doesn’t count» | The vessel, the stirrer and the probe also warm up: 12 g of water equivalent | Forgetting it lowers the result by 7 % |
| «Similar metals can always be told apart by their specific heat capacity» | Zinc, copper and brass differ by less than the uncertainty | Final question at the Guided level |

## Simplifications worth knowing

1. **Table values of specific heat capacity.** Each metal has exactly the value in the table on the wall, which does not change with temperature.
2. **Simple losses.** The metal loses heat to the air while it is being transferred, and the stoppered calorimeter loses very little (time constant of 12 000 s); unstoppered, more.
3. **Stratified water.** The warm water stays at the top until it is stirred: it is a two-layer model, not a fluid simulation.
4. **Speeded-up time.** Ten times faster, except while the hot cylinder is being transferred.
