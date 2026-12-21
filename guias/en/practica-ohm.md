# Teacher guide: lab practical «Ohm’s law with a multimeter»

## Quick reference

A simulated lab practical in which students read the colour code of a resistor, build a circuit with a 0–12 V power supply, a resistor holder and two multimeters (ammeter in series and voltmeter in parallel), take five pairs of voltage and current readings, find R from the slope of the V–I line and check it with the ohmmeter. There are no buttons on the bench: the leads are dragged from terminal to terminal and the selectors are turned. Mistakes leave a trace: the mA fuse blows if the ammeter is connected in parallel, and the 1/4 W resistor heats up and burns out above its power rating. Its main use is ESO 3, with extension work in Bachillerato.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-ohm](https://simulaciencia.es/en/simulations/practica-ohm/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-ohm](https://simulaciencia.es/en/lab-sheets/practica-ohm/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | ESO 3 (main use); Bachillerato with the uncertainty of the multimeters |
| Subject | Physics and Chemistry |
| Suggested length | One 50-minute lesson |
| Grouping | Individually or in pairs, with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, a calculator and graph paper for the Open level |
| Prior knowledge | Circuit, voltage, current and resistance; converting mA to A |
| Accessibility | It works with a mouse, a finger or the keyboard (focus on each terminal and each control) |

## How the practical works

On the bench there is a 0–12 V power supply with its knob and switch, a resistor holder with clips, two multimeters with a rotary selector and COM, VΩ and mA terminals, coloured leads, a box with the resistors and a ×5 magnifier to read the colour code. At the Open level there is also a 6 V torch bulb for the final challenge.

- The leads are dragged from terminal to terminal.
- Each multimeter’s selector is turned to the function and the range.
- The supply knob raises the voltage; the supply is switched on with its switch.
- The resistor heats up if its power rating (1/4 W) is exceeded and eventually burns out.
- The blown multimeter and the burnt resistor are taken to the technician’s shelf, and the technician hands out new ones.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow seven steps with a notebook. Resistors A (100 Ω), B (220 Ω) and C (470 Ω) | The technician marks the notebook and notes circuit mistakes in the report (leads changed with the supply on, blown fuse, burnt resistor) |
| Open (with lab sheet) | They follow the student lab sheet with their numbered resistor (1 to 30); unmarked sheet, graph and CSV. Final challenge: the 6 V bulb | Nothing. The teacher marks with the key in this guide |

The seven steps are: read the colour code; build the series circuit with the supply off (supply, ammeter on mA and COM, and resistor); connect the voltmeter in parallel; check selectors and terminals and switch on; take five readings of V and I without going above 4 V; calculate V / I and draw the graph; compare with the colour code and measure R with the ohmmeter, with the supply off.

In Bachillerato the uncertainty of each multimeter is added (V: 0.5 % + 2 digits; I: 1.2 % + 2 digits), and that of R.

### Mistakes with consequences

| Mistake | What happens |
| --- | --- |
| Ammeter in parallel with the resistor | Short circuit through the ammeter: the mA fuse blows |
| Voltmeter in series | Almost no current flows: the ammeter reads 0 |
| Lead in the wrong terminal or selector on another function | The multimeter does not measure what is expected |
| Range too low | Over range: start on the high range and go down |
| Going above 4 V with small resistors | The 1/4 W resistor heats up and burns out; with the 100 Ω one, from about 5 V |
| Changing leads with the supply on | It is noted in the report |
| Measuring with the ohmmeter in the circuit or with the supply on | The reading is not valid |
| I in mA when calculating R | R comes out a thousand times too small |

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-ohm/?nivel=libre |
| `resistencia=N` | Resistor: A, B or C at the Guided level; 1 to 30 at the Open level | …/practica-ohm/?nivel=libre&resistencia=7 |
| `curso=eso` or `bach` | Bachillerato: uncertainty of the multimeters and of R | …/practica-ohm/?nivel=guiada&curso=bach |

## Key to the resistors

For marking the Open level. All are 1/4 W. «Real value» is the value the component actually has and the one obtained by measuring (from the slope or with the ohmmeter); all are within their tolerance. The current at 4.0 V and the maximum voltage before exceeding 1/4 W (V = √(P · R)) are also given.

| Resistor | Bands | Nominal value | Real value (Ω) | I at 4.0 V (mA) | Maximum V (V) | Within tolerance? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | brown, grey, brown, gold | 180 ± 5 % | 176.3 | 22.7 | 6.6 | yes |
| 2 | orange, white, brown, gold | 390 ± 5 % | 402.1 | 9.9 | 10.0 | yes |
| 3 | brown, black, red, gold | 1000 ± 5 % | 978.0 | 4.1 | 15.6 | yes |
| 4 | brown, red, brown, gold | 120 ± 5 % | 122.9 | 32.5 | 5.5 | yes |
| 5 | blue, grey, brown, gold | 680 ± 5 % | 661.5 | 6.0 | 12.9 | yes |
| 6 | yellow, violet, brown, gold | 470 ± 5 % | 484.6 | 8.3 | 11.0 | yes |
| 7 | red, violet, brown, gold | 270 ± 5 % | 263.8 | 15.2 | 8.1 | yes |
| 8 | brown, green, brown, gold | 150 ± 5 % | 147.6 | 27.1 | 6.1 | yes |
| 9 | green, blue, brown, gold | 560 ± 5 % | 571.2 | 7.0 | 11.9 | yes |
| 10 | grey, red, brown, gold | 820 ± 5 % | 796.4 | 5.0 | 14.1 | yes |
| 11 | brown, black, brown, gold | 100 ± 5 % | 102.7 | 38.9 | 5.1 | yes |
| 12 | orange, orange, brown, silver | 330 ± 10 % | 351.4 | 11.4 | 9.4 | yes |
| 13 | red, red, brown, gold | 220 ± 5 % | 214.9 | 18.6 | 7.3 | yes |
| 14 | brown, black, red, gold | 1000 ± 5 % | 1031.0 | 3.9 | 16.1 | yes |
| 15 | brown, black, brown, gold | 100 ± 5 % | 97.2 | 41.2 | 4.9 | yes |
| 16 | red, red, brown, gold | 220 ± 5 % | 226.4 | 17.7 | 7.5 | yes |
| 17 | orange, orange, brown, gold | 330 ± 5 % | 338.4 | 11.8 | 9.2 | yes |
| 18 | yellow, violet, brown, gold | 470 ± 5 % | 458.3 | 8.7 | 10.7 | yes |
| 19 | blue, grey, brown, gold | 680 ± 5 % | 702.8 | 5.7 | 13.3 | yes |
| 20 | brown, red, brown, gold | 120 ± 5 % | 117.4 | 34.1 | 5.4 | yes |
| 21 | orange, white, brown, gold | 390 ± 5 % | 381.7 | 10.5 | 9.8 | yes |
| 22 | brown, green, brown, gold | 150 ± 5 % | 153.9 | 26.0 | 6.2 | yes |
| 23 | green, blue, brown, gold | 560 ± 5 % | 543.6 | 7.4 | 11.7 | yes |
| 24 | red, violet, brown, gold | 270 ± 5 % | 278.5 | 14.4 | 8.3 | yes |
| 25 | grey, red, brown, silver | 820 ± 10 % | 762.0 | 5.2 | 13.8 | yes |
| 26 | brown, grey, brown, gold | 180 ± 5 % | 184.8 | 21.6 | 6.8 | yes |
| 27 | brown, black, red, gold | 1000 ± 5 % | 1012.0 | 4.0 | 15.9 | yes |
| 28 | blue, grey, brown, gold | 680 ± 5 % | 668.9 | 6.0 | 12.9 | yes |
| 29 | orange, white, brown, gold | 390 ± 5 % | 395.2 | 10.1 | 9.9 | yes |
| 30 | yellow, violet, brown, gold | 470 ± 5 % | 476.1 | 8.4 | 10.9 | yes |

Guided-level resistors: A (brown, black, brown, gold; 100 Ω ± 5 %; real 101.3 Ω), B (red, red, brown, gold; 220 Ω; real 223.0 Ω) and C (yellow, violet, brown, gold; 470 Ω; real 462.5 Ω).

**Bulb challenge (Open level).** The 6 V, 100 mA torch bulb does not obey Ohm’s law: the resistance of its tungsten filament increases as it heats up. Cold, it measures about 8 Ω with the ohmmeter; at 1 V about 34 mA flow (R ≈ 29 Ω) and at 6 V, 100 mA (R = 60 Ω). The V–I graph curves upwards.

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 3: Ohm’s law

*Ages 14–15 · Year 10 in the UK · 9th grade in the US*

**Content.** Block E, «Energy»: «The electrical nature of matter: electrification of bodies and electric circuits. […] Electricity as the movement of electric charges. Ohm’s law. Basic electric circuits».

**Suggestion (50 min), with `curso=eso`.** Opening question: «How is an ammeter connected? And a voltmeter?». Guided level in pairs with resistor A. Class discussion: why is the slope of the line R? Is the resistor within its tolerance? In another lesson, the Open level with a different resistor for each student and the bulb challenge.

### Bachillerato: measurements with their uncertainty

*Ages 16–18 · Years 12 and 13 in the UK · 11th and 12th grade in the US*

With `curso=bach`, each reading carries the uncertainty of the multimeter (V: 0.5 % + 2 digits; I: 1.2 % + 2 digits), R is given with u(R) and students decide whether the measured value is compatible with the nominal value and its tolerance. Useful for revising circuits and data handling.

## Assessment

| Criterion | What to look for |
| --- | --- |
| Circuit | Ammeter in series (mA and COM), voltmeter in parallel (VΩ and COM), changes made with the supply off |
| Readings | Five pairs spread out without going above 4 V, with their unit |
| Graph | V against I with I in amperes, a line through the origin and a correctly calculated slope |
| Result | R within 2 % of the real value in the key and comparison with the tolerance |
| Conclusion | Explains what Ohm’s law says and why the bulb does not obey it |

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «Current is used up in the resistor» | The current is the same before and after | Ammeter at any point in the series circuit |
| «The ammeter is connected like the voltmeter» | Ammeter in series and voltmeter in parallel | Ammeter in parallel: the fuse blows |
| «Every conductor obeys Ohm’s law» | Only ohmic ones; the bulb does not | Bulb challenge |
| «More voltage is always better» | A resistor has a maximum power | The 1/4 W one heats up and burns out |
| «The colour-code value is exact» | It is the nominal value, with a tolerance | Real measured value compared with the nominal |

## Simplifications worth knowing

1. **Circuit solved by nodal analysis** with the internal resistances of each instrument.
2. **Resistors** with a fixed value that does not change with temperature (until they burn out).
3. **Bulb** with I = K · V<sup>0.6</sup>, a simple model of the filament.
4. **Uncertainties** of the multimeters according to typical specifications.
