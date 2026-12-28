# Teacher guide: pressure in fluids simulation

## Quick reference

The pressure in fluids simulation teaches, in side view and with a single shared idea, that in a fluid at rest the pressure depends only on depth and pushes equally in all directions. It has three modes. **Under water**: a probe moves through a diving pool drawn to scale, with a wide part, a 40 m well and a side cave, and measures the pressure in atm and kPa. **The hydraulic press**: a cutaway garage lift, with weights on the small piston, a car on the large one and a pressure gauge; what you gain in force you lose in distance. **Air has weight**: Torricelli’s experiment, with the mercury tube at sea level, in Madrid, on Mount Teide and on Everest. Its main use is ESO 4.

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/presion-fluidos](https://simulaciencia.es/en/simulations/presion-fluidos/) |
| Year groups | ESO 4 (main use); Bachillerato 1 as revision |
| Subject | Physics and Chemistry |
| Suggested length | 15 minutes per mode with the simulation projected; the activity worksheet fills one lesson |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install |
| Prior knowledge | Force, weight (W = m · g), area, density and unit conversion |
| Accessibility | Four visual themes in the gear menu (SimulaCiencia, Dark, Light and High contrast) and full screen. Sliders work with the keyboard. Measured values are announced by screen readers |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

**Pink** arrows: pressure, all the same size around a point, because the fluid pushes equally in all directions. **Yellow** arrows: forces, with their value.

### Under water

A diving pool to scale (wide part 6 m deep, ledge at 14 m, 40 m well and side cave at 20 m; the person is 1.8 m tall). The probe is dragged or moved with the «Probe depth» slider (shortcuts: surface, pool 3 m, cave 20 m, bottom 39 m).

- **Total pressure · Liquid only**: the total adds 1 atm from the air above; diving gauges usually show only the water’s.
- **📌 Leave a mark** to compare two points at the same depth; **⟳ Turn the probe** to see that it reads the same in any orientation.
- **Equivalent column**: the pressure equals the weight of a column of liquid of that height, even if there is rock directly above, as in the cave.
- **Liquid**: water (1000 kg/m³), seawater (1025), oil (920), glycerine (1260) and a mystery liquid.
- Pressure–depth graph: a straight line.

### The hydraulic press

A diagram of a lift, not to scale. The small piston is 8 cm in diameter; the large one, from 16 to 80 cm. On top of the large one, a motorbike (300 kg), a car (1200 kg) or a van (2400 kg). The weights (0 to 96 kg) go on the small one. The gauge shows the pressure added by the weights. **Pump** lowers the small piston and raises the large one, stroke by stroke with a counter; a box says «what you gain in force you lose in distance».

### Air has weight

Torricelli’s tube, 90 cm long, starts full of mercury. When it is turned over into the dish, the column drops to 760 mm. You can change the **altitude** (sea 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm as measured in 1981), **tilt** the tube, use a **wide tube** or **pump the air out** with a vacuum bell jar. With water or oil the view zooms out: the tube would have to be about 12 m long.

### Challenges

1. In water, find the depth at which the total pressure is three times that at the surface.
2. Leave a mark in the well and take the probe to the cave, at the same depth. Do they read the same?
3. With the mystery liquid, find the depth at which there are 2 atm. Is it more or less dense than water?
4. Hold up the van with only 24 kg of weights.
5. Raise the car 10 cm by pumping. How many strokes does it take?
6. Turn the tube over and take it up Everest. How tall is the mercury column?
7. Tilt the tube until there is no empty space left at the top.

### Sharing the simulation ready set up

| Parameter | Effect |
| --- | --- |
| `modo=agua`, `prensa` or `aire` | Opens one of the three modes |
| `liquido=` | `agua`, `mar`, `aceite`, `glicerina` or `misterio` |
| `h=` (0 to 39), `x=` | Depth and horizontal position of the probe, in m |
| `presion=liquido` | Liquid pressure only |
| `flechas=0`, `columna=1` | Hides the arrows or shows the equivalent column |
| `carga=` | `moto`, `coche` or `furgoneta` |
| `pesas=` (0 to 120), `d=` (16 to 80) | Weights in kg and diameter of the large piston in cm |
| `tubo=` | `mercurio`, `agua` or `aceite` |
| `vuelta=1`, `altitud=`, `inclinar=`, `ancho=1`, `vacio=1` | Tube already turned over, altitude in m, tilt in degrees, wide tube, no air |
| `retos=1` | Opens the challenges panel |

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: hydrostatic pressure, Pascal and Torricelli

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Curriculum content.** Block D, «Interaction»: «Forces and pressure in fluids: effects of forces and pressure on liquids and gases, studying the fundamental principles that describe them. Concept of pressure. Hydrostatic pressure. Atmospheric pressure. Archimedes’ principle and Pascal’s principle. Physics of the atmosphere».

**Objectives.** Calculate hydrostatic pressure with p = d · g · h. Explain that it depends only on depth and density, not on the shape of the container or the amount of liquid. Apply Pascal’s principle to the press. Explain Torricelli’s experiment and the decrease of pressure with altitude.

**Suggestion (two 50-minute lessons or one long one).**

1. **Opening question (5 min).** «Is there more pressure at the bottom of a wide pool or of a narrow well of the same depth?»
2. **Under water (20 min).** Depth, mark and cave; turning the probe; equivalent column; the mystery liquid.
3. **The press (15 min).** Why 12 kg hold up a car with the 80 cm piston; the strokes and the work done.
4. **Air has weight (15 min).** Turning the tube over, going up Everest, tilting and pumping the air out.

### Bachillerato 1

As a quick revision at the start of fluid statics, or to link the work done in the press with conservation of energy.

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «Pressure only pushes downwards» | It pushes in all directions | Turn the probe: it reads the same |
| «The more water there is, the more pressure» | Only depth counts | Mark in the well and in the wide part at the same depth |
| «In the cave, with rock above, the pressure is lower» | It is the same as at that depth anywhere else | Challenge 2 |
| «The press multiplies energy» | It multiplies force in exchange for distance: the work is the same | The strokes needed to raise the car |
| «A vacuum sucks» | A vacuum does not pull on anything: the air outside pushes | «Pump the air out»: the column drops |
| «If I tilt the tube, the column is shorter» | The vertical height is still 760 mm | Tilt the tube |
| «Air has no weight» | A column of air the height of the whole atmosphere weighs the same as 760 mm of mercury | Torricelli at sea level |

## Simplifications worth knowing

1. **g = 9.8 m/s²** and densities at 20 °C. 1 atm = 101 325 Pa = 760 mmHg.
2. **Incompressible liquids.** Density does not change with depth.
3. **Press not to scale and without friction.** The valves and the reservoir that refill the small piston are not drawn.
4. **Average atmosphere.** Pressure with altitude follows the International Standard Atmosphere, except on Everest, where the measured value is used (253 mmHg, more than in the average atmosphere).
5. **Ideal water column.** With water, the simulation gives 10.3 m; in reality it comes out slightly less, because what is left at the top is not a perfect vacuum but water vapour.
6. **Particle models** greatly enlarged and simplified.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/presion-fluidos/) follows the predict, observe and explain pattern. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice format to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| ESO 4 | Activities 1 to 6, challenges and Apply what you have learnt | One or two 50-minute lessons |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: it pushes in all directions (activity 1). b) False: only depth counts (activity 2). c) False: the work is the same (activity 4). d) False: the air outside pushes (activity 6). e) True (activity 5) |
| Activity 1 | At 10 m in water: liquid only, 98 kPa (0.97 atm); total, 199 kPa (1.97 atm). When the probe is turned it reads the same: pressure pushes equally in all directions. At 20 m, 196 kPa from the liquid: twice as much as at 10 m |
| Activity 2 | At 20 m, the well and the cave read the same. Pressure depends only on depth, not on how much water there is around or what is directly above. Total of 3 atm at 20.7 m (challenge 1) |
| Activity 3 | The mystery liquid adds 1 atm every 6.5 m, instead of 10.3 m: it is 10.3 / 6.5 = 1.6 times denser, about 1600 kg/m³. 2 atm at about 6.5 m |
| Activity 4 | Small piston Ø 8 cm; with the 80 cm large piston the area is 100 times bigger. The car (1200 kg) is held up with 12 kg and the gauge shows about 23 kPa; with the 40 cm piston (25 times) 48 kg are needed and about 94 kPa. The van (2400 kg), with 24 kg and the 80 cm piston. With the 40 cm piston (25 times), each stroke raises the car 1 cm: 10 strokes for 10 cm and 100 for 1 m; the force is multiplied by 25 and the distance is divided by 25 |
| Activity 5 | Sea 760 mm, Madrid 702 mm, Teide 480 mm, Everest 253 mm. Going up, there is less air above and it weighs less. With water, about 10.3 m: water is 13.6 times less dense than mercury |
| Activity 6 | When tilted, the mercury moves along the tube, but the vertical height is still 760 mm; with the wide tube, too. When the air around is pumped out, the column drops to the level of the dish: it was the air outside that held it up |
| Apply what you have learnt | 1) p = 1025 · 9.8 · 30 = 301 000 Pa = 301 kPa; total 402 kPa, about 4 atm. 2) 1 atm = 101 325 Pa; h = 101 325 / (1000 · 9.8) = 10.3 m. 3) F₂ = F₁ · S₂ / S₁ = 200 · 50 = 10 000 N. 4) p = 13 600 · 9.8 · 0.760 = 101 300 Pa |
