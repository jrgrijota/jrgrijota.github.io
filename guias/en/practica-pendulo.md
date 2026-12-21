# Teacher guide: lab practical «Simple pendulum: measuring g»

## Quick reference

A simulated lab practical in which students set up a simple pendulum, measure its length with a ruler, **time ten oscillations themselves** with a stopwatch reading to hundredths of a second and find the acceleration due to gravity from the slope of the T² against L line. Along the way they check whether the period depends on mass and amplitude, and at the end they use their g to measure the length of a long pendulum without a ruler. It is not an explanation to project, but a practical that each student or pair carries out: the simulation gives neither the length nor the period, and time runs at its real pace, so the error comes from the finger and the counting of whoever measures. Its main use is ESO 4 and Bachillerato 1, with an application in Bachillerato 2 Physics.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-pendulo](https://simulaciencia.es/en/simulations/practica-pendulo/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-pendulo](https://simulaciencia.es/en/lab-sheets/practica-pendulo/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | ESO 4 and Bachillerato 1 (main use); Bachillerato 2 Physics, with simple harmonic motion |
| Subject | Physics and Chemistry, Physics |
| Suggested length | One 50-minute lesson with the Guided level; another with the Open level and the lab sheet |
| Grouping | Individually or in pairs (one releases the bob and the other times it), with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, a calculator and graph paper for the Open level |
| Prior knowledge | Period and frequency, rearranging a formula, graphs of direct proportionality |
| Accessibility | It works with a mouse, a finger or the keyboard (focus on each object); the stopwatch can also be operated with the space bar |

## How the practical works

On the bench there is a stand with a clamp and protractor, a string with a **red bead** to change its length (from 18 to 52.5 cm), a vertical ruler with zero at the pivot, a block holding three bobs of the same size (Ø 30 mm: steel 110 g, aluminium 38 g and wood 10 g), a stopwatch reading to hundredths of a second and, on the wall, a **long pendulum** whose hook cannot be seen. A magnified view (3x) shows the ruler at eye level and, while the bob is held, the protractor.

**Everything is done with gestures on the equipment, as in the lab:**

- The bob is pulled aside and released; if it is touched while swinging, it stops.
- The red bead slides up and down to lengthen or shorten the pendulum.
- The bobs on the block are taken to the string to swap them.
- The eye is dragged to read the ruler (the ruler is behind the string: there is parallax).
- The stopwatch is operated with the mouse, a finger or the space bar.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow nine steps with an on-screen notebook and finish with the long-pendulum challenge A, B or C | A technician checks each value and shows the **stopwatch strip**: how many oscillations really took place between the two presses and how early or late the finger was |
| Open (with lab sheet) | They follow the student lab sheet with their numbered long pendulum (1 to 30), record the measurements, draw the graph on paper and calculate g and the length of the long pendulum | Nothing. The teacher marks with the key in this guide |

The nine steps of the Guided level are:

1. Hang the steel bob and measure the length, between 30 and 36 cm, from the pivot to the centre of the bob.
2. Time a single oscillation, three times.
3. Time ten oscillations in a row, saying «zero» as you start the stopwatch.
4. Does the period change with mass? Aluminium and wood with the same length.
5. And with amplitude? Steel from 40°.
6. Four more lengths, between 18 and 52 cm.
7. Plot T against L and then T² against L.
8. Calculate g = 4π² / slope.
9. Challenge: measure the long pendulum without a ruler.

### What to know about the measurement

- **The length goes from the pivot to the centre of the bob.** Reading to the knot or to the edge of the bob gives an error of 1.5 cm. The graph has a «What if you measure only the string?» switch: the slope is the same, but the line does not pass through the origin.
- **One oscillation is there and back.** Counting one-way swings gives half the period; saying «one» when starting the stopwatch gives nine oscillations instead of ten.
- **Ten oscillations are better than one.** With only one, the reaction time of the finger (a few tenths of a second) matters a lot; with ten it is shared out over ten. Step 2 shows this with three measurements that jump about.
- **Small amplitude.** From less than 10° the period hardly depends on the amplitude; from 40° it increases by 3 %.
- **Mass.** The three bobs give the same period for the same length; the wooden one is slowed down sooner by the air.
- **Time at the centre.** Timing is more accurate when the bob passes through the lowest point, where it moves fastest.

### Mistakes with consequences

| Mistake | What happens in the simulation |
| --- | --- |
| Measuring to the knot or the edge of the bob | L comes out 1.5 cm short or long. On the T²–L graph the line does not pass through the origin; g, from the slope, comes out right |
| Saying «one» when starting the stopwatch | By «ten» only 9 oscillations have passed: T comes out 10 % short and g 23 % too big. The stopwatch strip shows it |
| Counting one-way swings instead of oscillations | T comes out half and g four times too big |
| Releasing from 40° for the graph measurements | T comes out 3 % long and g 6 % short |
| Pushing the bob when releasing it | It swings with a different amplitude or in an ellipse; the technician asks for it to be released without pushing |
| Measuring a single oscillation | The finger error (0.1–0.3 s) is 5–15 % of T |

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-pendulo/?nivel=libre |
| `largo=N` | Long pendulum: 1 to 30 at the Open level, A, B or C at the Guided level | …/practica-pendulo/?nivel=libre&largo=7 |
| `fijo=1` | Does not allow the long pendulum to be changed | …/practica-pendulo/?nivel=libre&largo=7&fijo=1 |
| `curso=eso` or `bach` | In ESO the line is drawn by eye through the origin; in Bachillerato, by least squares with its uncertainty | …/practica-pendulo/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` or `contraste` | Visual theme (light, dark or high contrast) | …/practica-pendulo/?tema=claro |

## Key to the long pendulums

For marking the final challenge at the Open level. L goes from the hook to the centre of the bob. With g = 9.80 m/s², T = 2π · √(L / g). Students calculate L = g · T² / (4π²) with their own g: if their g and their ten oscillations are right, L comes out within about 2 cm.

| Pendulum | L (m) | T (s) | 10 T (s) |
| --- | --- | --- | --- |
| 1 | 1.42 | 2.39 | 23.9 |
| 2 | 1.09 | 2.10 | 21.0 |
| 3 | 1.81 | 2.70 | 27.0 |
| 4 | 1.27 | 2.26 | 22.6 |
| 5 | 1.63 | 2.56 | 25.6 |
| 6 | 1.00 | 2.01 | 20.1 |
| 7 | 1.51 | 2.47 | 24.7 |
| 8 | 1.75 | 2.66 | 26.6 |
| 9 | 1.18 | 2.18 | 21.8 |
| 10 | 1.36 | 2.34 | 23.4 |
| 11 | 1.87 | 2.74 | 27.4 |
| 12 | 1.12 | 2.12 | 21.2 |
| 13 | 1.57 | 2.51 | 25.1 |
| 14 | 1.30 | 2.29 | 22.9 |
| 15 | 1.69 | 2.61 | 26.1 |
| 16 | 1.03 | 2.04 | 20.4 |
| 17 | 1.48 | 2.44 | 24.4 |
| 18 | 1.84 | 2.72 | 27.2 |
| 19 | 1.21 | 2.21 | 22.1 |
| 20 | 1.39 | 2.37 | 23.7 |
| 21 | 1.66 | 2.59 | 25.9 |
| 22 | 1.06 | 2.07 | 20.7 |
| 23 | 1.78 | 2.68 | 26.8 |
| 24 | 1.33 | 2.31 | 23.1 |
| 25 | 1.54 | 2.49 | 24.9 |
| 26 | 1.15 | 2.15 | 21.5 |
| 27 | 1.72 | 2.63 | 26.3 |
| 28 | 1.24 | 2.24 | 22.4 |
| 29 | 1.60 | 2.54 | 25.4 |
| 30 | 1.45 | 2.42 | 24.2 |

The Guided-level practice pendulums are A (1.42 m, T = 2.39 s), B (1.15 m, T = 2.15 s) and C (1.78 m, T = 2.68 s).

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: measurement and its error

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Content.** Block A, «Basic scientific skills»: «Measurement and its error», «Analysis of experimental data», «Appropriate use of laboratory equipment and measuring instruments».

**Aims.** To tell an oscillation from a one-way swing. To see why ten oscillations are timed. To check that the period does not depend on mass or (at small amplitudes) on amplitude, but does depend on length. To see that the T–L graph is not a straight line and the T²–L graph is, and to find g from the slope.

**Suggestion (50 min), with `curso=eso`.**

1. **Opening question (5 min).** «If I hang a heavier bob, will it swing faster?». Collect ideas without correcting them.
2. **Guided level in pairs (35 min).** Steps 1 to 8. One releases and the other times; they swap for each length.
3. **Class discussion (10 min).** Values of g from the whole class on the board: which is the most reliable? Why don’t they all come out as 9.80?

### Bachillerato 1: g by least squares

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

With `curso=bach` the notebook fits the T²–L line by least squares and asks for g with its uncertainty. In a second lesson, the Open level with the lab sheet and the numbered long-pendulum challenge, which each student solves with their own g.

### Bachillerato 2 Physics: the pendulum as an oscillator

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Content.** Block C, «Vibrations and waves»: «Oscillatory motion: kinematic variables of an oscillating body. Kinetic and potential energy in simple harmonic motion and conservation of energy in these systems».

It can be used to justify T = 2π · √(L / g) as a small-angle approximation (sin θ ≈ θ) and to check with data that at 40° the approximation is already 3 % out. The different damping of the three bobs leads into a discussion of air resistance.

## Assessment

| Criterion | What to look for |
| --- | --- |
| Procedure | Measures L to the centre of the bob, releases from less than 10° without pushing, counts from «zero» and times ten oscillations |
| Data | Table with units, times to hundredths of a second and periods with a suitable number of significant figures |
| Graph | T²–L with labelled axes, a well-chosen scale and a line through the origin |
| Result | g between 9.6 and 10.0 m/s² and length of the long pendulum within about 2 cm of the key |
| Conclusion | Explains what the period depends on and what it does not, and which error matters most |

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «The period depends on the mass» | It does not: the three bobs give the same period | Step 4: steel, aluminium and wood with the same length |
| «The period never depends on the amplitude» or «it always does» | At small angles hardly at all; at 40°, 3 % more | Step 5 |
| «Measuring one oscillation is enough» | The finger error matters a lot; with ten it is divided by ten | Step 2 compared with step 3 and the stopwatch strip |
| «The length is the length of the string» | It goes from the pivot to the centre of the bob | «What if you measure only the string?» switch |
| «An oscillation is a one-way swing» | It is there and back | The stopwatch strip counts the real oscillations |
| «Double the length, double the period» | The period grows with the square root of the length | The T–L graph curves; the T²–L graph is a straight line |

## Simplifications worth knowing

1. **g = 9.80 m/s² exactly.** The sign in the lab gives the latitude and altitude, not g; the value appears in the report.
2. **A properly integrated pendulum.** It is not the small-angle formula: the motion is calculated step by step, with different damping for each bob (the amplitude falls to 1/e in 300 s for steel, 150 s for aluminium and 70 s for wood).
3. **The bob is not a point.** The equivalent length includes its radius, an effect of less than 0.1 %.
4. **No hidden noise.** All the error comes from the finger and the counting of whoever measures.
5. **Inextensible, massless string.**
