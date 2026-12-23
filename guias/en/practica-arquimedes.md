# Teacher guide: lab practical «Archimedes’ principle»

## Quick reference

A simulated lab practical in which students hang a cylinder from a tubular newton meter, lower it into a **displacement can** filled up to the spout and compare the **upthrust** U = W − W′ with the **weight of the displaced liquid** m · g, collected in a small beaker on a balance. Everything is done with gestures: filling the can until it stops dripping, taring, lowering the newton meter slowly and reading with the eye level with the pointer. It is not an explanation to project, but a practical that each student or pair carries out, with no hidden noise: every deviation has a visible cause. Its main use is ESO 4, with extension work in Bachillerato 1.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-arquimedes](https://simulaciencia.es/en/simulations/practica-arquimedes/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-arquimedes](https://simulaciencia.es/en/lab-sheets/practica-arquimedes/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | ESO 4 (main use) and Bachillerato 1 |
| Subject | Physics and Chemistry |
| Suggested length | One 50-minute lesson |
| Grouping | Individually or in pairs, with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, and a calculator |
| Prior knowledge | Weight (W = m · g), reading a newton meter, converting grams to kilograms |
| Accessibility | It works with a mouse, a finger or the keyboard: the newton meter and the eye are sliders (arrow keys; Shift for big steps) |

## How the practical works

On the bench there is a stand with a tubular newton meter (k = 25.0 N/m, 0.05 N divisions), the Ø 36 mm cylinders with lines engraved every 10 mm, a Ø 60 mm displacement can with its spout, a beaker of the liquid, a small beaker on a balance with ON and TARE, and an eye that slides along its rail to read the newton meter in the magnified view (5x) (the pointer sits 3 mm inside the band: away from its height there is parallax). At the Open level there is also the **unknown liquid** and a **50 mL measuring cylinder**.

- The beaker is dragged over the displacement can and tilts by itself to pour. The can must be filled until it overflows, and then you wait until it stops dripping.
- The cylinder is taken to the hook; the newton meter is dragged down to lower it into the liquid. **If it is lowered suddenly, the liquid spills over the rim** and the balance does not collect it.
- The cylinder oscillates (more damped in the liquid) and you have to wait for it to stop before reading.
- If the cylinder floats, the screw eye comes off the hook and the newton meter reads 0.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow eight steps with the reason for each. Cylinders A (aluminium), B (PVC, same volume), C (aluminium, half the volume) and D (beech, floats) | A notebook checks each reading and each calculation (value, significant figures and unit) |
| Open (with lab sheet) | They follow the student lab sheet with their numbered cylinder (1 to 30) and the unknown liquid | Nothing. The teacher marks with the key in this guide |

In ESO: W, W′ and m, with U = W − W′ and m · g; a prediction beforehand and «does the upthrust change if I push it deeper?». In Bachillerato: a table in 10 mm steps (the lines on the cylinder), a U–h graph with uncertainty bars against m · g, «how far can you trust it?» and the density of the cylinder ρ = ρ<sub>liquid</sub> · W / (m · g).

### Mistakes with consequences

| Mistake | What happens |
| --- | --- |
| Not filling the displacement can up to the spout | The first displaced liquid does not come out: m comes out low |
| Taring without the small beaker or while it is dripping | The balance does not read only the displaced liquid |
| Lowering it in suddenly | The liquid spills over the rim and the balance does not collect it |
| Reading while it oscillates or drips | A reading that keeps changing |
| Reading with the eye above or below the pointer | Parallax |
| Touching the bottom with the cylinder | The bottom holds up part of the weight: W′ comes out low and U high |
| Raising the cylinder and lowering it again | The can is left below the spout and has to be refilled |
| Using the mass in grams in m · g | The weight of the liquid comes out a thousand times too big |

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-arquimedes/?nivel=libre |
| `cilindro=N` | Cylinder: A, B, C or D at the Guided level; 1 to 30 at the Open level | …/practica-arquimedes/?nivel=libre&cilindro=7 |
| `liquido=` | `agua` (water), `alcohol`, `aceite` (oil), `salada` (salt water), `glicerina` (glycerol) or `problema` (unknown) | …/practica-arquimedes/?nivel=libre&cilindro=7&liquido=problema |
| `curso=eso` or `bach` | Bachillerato: table in steps, U–h graph and density of the cylinder | …/practica-arquimedes/?nivel=guiada&curso=bach |

## Key to the cylinders

For marking the Open level. All the cylinders have a base of 10.18 cm²; V = 10.18 · h. With g = 9.80 m/s². The newton meter reads to 0.05 N, so W and W′ are read rounded to 0.05 N; the balance reads to 0.05 g. In water, the displaced mass in grams equals the volume in cm³. Each student also gets a different unknown liquid: its density is calculated from its upthrust, ρ = m / V.

| Cylinder | Material | h (mm) | V (cm³) | W (N) | U in water (N) | W′ in water (N) | m of water (g) | ρ of the unknown liquid (g/cm³) | U in the unknown liquid (N) | m of unknown liquid (g) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Aluminium | 30 | 30.5 | 0.81 | 0.299 | 0.51 | 30.5 | 1.10 | 0.329 | 33.6 |
| 2 | PVC | 40 | 40.7 | 0.55 | 0.399 | 0.16 | 40.7 | 1.06 | 0.423 | 43.2 |
| 3 | Teflon | 35 | 35.6 | 0.77 | 0.349 | 0.42 | 35.6 | 1.14 | 0.398 | 40.6 |
| 4 | Aluminium | 25 | 25.4 | 0.67 | 0.249 | 0.42 | 25.4 | 1.08 | 0.269 | 27.5 |
| 5 | POM | 45 | 45.8 | 0.63 | 0.449 | 0.18 | 45.8 | 1.16 | 0.521 | 53.1 |
| 6 | Brass | 14 | 14.3 | 1.19 | 0.140 | 1.05 | 14.3 | 1.12 | 0.156 | 16.0 |
| 7 | Aluminium | 40 | 40.7 | 1.08 | 0.399 | 0.68 | 40.7 | 1.05 | 0.419 | 42.8 |
| 8 | PVC | 35 | 35.6 | 0.49 | 0.349 | 0.14 | 35.6 | 1.18 | 0.412 | 42.0 |
| 9 | Teflon | 25 | 25.4 | 0.55 | 0.249 | 0.30 | 25.4 | 1.09 | 0.272 | 27.7 |
| 10 | Aluminium | 35 | 35.6 | 0.94 | 0.349 | 0.59 | 35.6 | 1.13 | 0.395 | 40.3 |
| 11 | POM | 40 | 40.7 | 0.56 | 0.399 | 0.16 | 40.7 | 1.07 | 0.427 | 43.6 |
| 12 | Steel | 15 | 15.3 | 1.17 | 0.150 | 1.02 | 15.3 | 1.15 | 0.172 | 17.6 |
| 13 | PVC | 45 | 45.8 | 0.62 | 0.449 | 0.18 | 45.8 | 1.11 | 0.498 | 50.8 |
| 14 | Aluminium | 20 | 20.4 | 0.54 | 0.200 | 0.34 | 20.4 | 1.17 | 0.233 | 23.8 |
| 15 | Teflon | 45 | 45.8 | 0.99 | 0.449 | 0.54 | 45.8 | 1.04 | 0.467 | 47.6 |
| 16 | POM | 30 | 30.5 | 0.42 | 0.299 | 0.12 | 30.5 | 1.12 | 0.335 | 34.2 |
| 17 | Aluminium | 44 | 44.8 | 1.19 | 0.439 | 0.75 | 44.8 | 1.06 | 0.465 | 47.5 |
| 18 | PVC | 25 | 25.4 | 0.35 | 0.249 | 0.10 | 25.4 | 1.14 | 0.284 | 29.0 |
| 19 | Teflon | 40 | 40.7 | 0.88 | 0.399 | 0.48 | 40.7 | 1.08 | 0.431 | 44.0 |
| 20 | Aluminium | 32 | 32.6 | 0.86 | 0.319 | 0.54 | 32.6 | 1.16 | 0.370 | 37.8 |
| 21 | POM | 35 | 35.6 | 0.49 | 0.349 | 0.14 | 35.6 | 1.10 | 0.384 | 39.2 |
| 22 | Brass | 12 | 12.2 | 1.02 | 0.120 | 0.90 | 12.2 | 1.05 | 0.126 | 12.8 |
| 23 | PVC | 30 | 30.5 | 0.42 | 0.299 | 0.12 | 30.5 | 1.13 | 0.338 | 34.5 |
| 24 | Aluminium | 38 | 38.7 | 1.02 | 0.379 | 0.64 | 38.7 | 1.09 | 0.413 | 42.2 |
| 25 | Teflon | 30 | 30.5 | 0.66 | 0.299 | 0.36 | 30.5 | 1.18 | 0.353 | 36.0 |
| 26 | POM | 25 | 25.4 | 0.35 | 0.249 | 0.10 | 25.4 | 1.07 | 0.267 | 27.2 |
| 27 | Aluminium | 28 | 28.5 | 0.75 | 0.279 | 0.47 | 28.5 | 1.15 | 0.321 | 32.8 |
| 28 | PVC | 42 | 42.8 | 0.58 | 0.419 | 0.16 | 42.8 | 1.04 | 0.436 | 44.5 |
| 29 | Steel | 14 | 14.3 | 1.10 | 0.140 | 0.96 | 14.3 | 1.11 | 0.155 | 15.8 |
| 30 | Teflon | 42 | 42.8 | 0.92 | 0.419 | 0.50 | 42.8 | 1.12 | 0.469 | 47.9 |

Densities of the materials (g/cm³): aluminium 2.70, PVC 1.39, POM 1.41, Teflon 2.20, brass 8.50, steel 7.85 and beech 0.72. Fixed liquids: water 1.00, 96° alcohol 0.81, sunflower oil 0.92, saturated salt water 1.20 and glycerol 1.26.

Guided-level cylinders, in water: A, 40 mm aluminium (W = 1.08 N, U = 0.399 N, W′ = 0.68 N, m = 40.7 g); B, PVC of the same volume (W = 0.55 N, the same upthrust, W′ = 0.16 N); C, 20 mm aluminium (W = 0.54 N, U = 0.200 N, W′ = 0.34 N); D, 40 mm beech (W = 0.29 N): it floats, the newton meter reads 0 and the displaced liquid weighs the same as the cylinder, about 29 g.

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: upthrust

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Content.** Block D, «Interaction»: «Forces and pressure in fluids: effects of forces and pressure on liquids and gases, studying the fundamental principles that describe them. […] Archimedes’ principle and Pascal’s principle».

**Suggestion (50 min), with `curso=eso`.** Opening question: «Does water push up more on an aluminium cylinder or on a plastic one of the same size?». Guided level in pairs with A, B and C: upthrust depends on volume, not on material. D, which floats, to finish. «Does the upthrust change if I push it deeper?», once it is fully submerged.

### Bachillerato 1: upthrust and uncertainty

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

With `curso=bach`: U against the submerged height, step by step with the lines on the cylinder, with uncertainty bars (± 0.05 N in U) against m · g; the density of the cylinder with ρ = ρ<sub>liquid</sub> · W / (m · g); and at the Open level, the density of the unknown liquid. Madrid Bachillerato 1 content, block E, «Statics and dynamics» (forces on a body in equilibrium).

## Assessment

| Criterion | What to look for |
| --- | --- |
| Procedure | Displacement can filled until it stops dripping, balance tared with the small beaker, cylinder lowered slowly without touching the bottom |
| Readings | Newton meter to 0.05 N with the eye level with the pointer; balance with its unit |
| Calculation | U = W − W′ and weight of the liquid m · g with the mass in kilograms |
| Result | U and m · g agree within the resolution of the newton meter; density of the unknown liquid to ± 0.05 g/cm³ |
| Conclusion | States Archimedes’ principle with their data |

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «Heavy objects get more upthrust» | Upthrust depends on the submerged volume, not on weight | A and B: same volume, same upthrust |
| «The deeper it goes, the more upthrust» | Once fully submerged, the upthrust does not change | Lower cylinder A further |
| «Upthrust only acts on things that float» | It acts on every submerged body | Aluminium weighs less in water |
| «The displaced liquid is the liquid that rises» | It is the liquid that would fill the submerged volume; here it comes out of the spout | The small beaker on the balance |
| «Floating objects get no upthrust» or «it floats because it weighs nothing» | It floats because the upthrust equals its weight | Cylinder D: the newton meter reads 0 |

## Simplifications worth knowing

1. **Ideal spring** with k = 25.0 N/m; the cylinder is a damped oscillator, more damped in the liquid and more so the more viscous it is.
2. **Overflow** calculated from the submerged volume; more comes out of the spout the higher the liquid is, and below 0.05 mm surface tension holds it back.
3. **No hidden noise.** Every deviation has a visible cause.
4. **g = 9.80 m/s²** and table densities.
