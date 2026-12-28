# Teacher guide: lab practical «Uniformly accelerated motion with light gates»

## Quick reference

A simulated lab practical in which a trolley rolls down an inclined track: an electromagnet releases it and a **light gate** with a digital timer measures how long it takes to get there (t) and how long its 10.0 mm flag takes to cross the beam (Δt). Students place the light gate at several positions, build the x–t, x–t² and v–t graphs, calculate the acceleration and check that the motion is uniformly accelerated. At the end they put their result to the test by placing the light gate where the trolley takes exactly 1.500 s. It is not a demonstration to project, but a practical that each student or pair carries out: the simulation does not give the position or the acceleration, and the only noise is that of the electromagnet, as in the lab. Its main use is in ESO 4 and Bachillerato 1.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-mrua](https://simulaciencia.es/en/simulations/practica-mrua/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-mrua](https://simulaciencia.es/en/lab-sheets/practica-mrua/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | ESO 4 and Bachillerato 1 |
| Subject | Physics and Chemistry |
| Suggested length | One 50-minute lesson with the Guided level; another with the Open level and the lab sheet |
| Grouping | Individually or in pairs, with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, a calculator and graph paper for the Open level |
| Prior knowledge | Average speed, the equations of uniformly accelerated motion, rearranging a formula and graphs of direct proportionality |
| Accessibility | It works with a mouse, a finger or the keyboard (focus on each object); RELEASE can also be operated with the space bar |

## How the practical works

On the bench there is a 1 m aluminium profile with a printed scale, resting on a wooden block that sets its slope, a dynamics trolley with a 10.0 mm flag and a red pointer, an electromagnet at the top with the **RELEASE** button, a fork-type light gate that slides along the track with a digital timer (t and Δt), two 100 g masses and a magnifier that enlarges the scale 6 times. On the cabinet, a button switches on the **photos every 0.1 s** of the last run, like a stroboscopic photo.

- The light gate is dragged along the track; its position is read with the magnifier over its pointer.
- RELEASE lets the trolley go; touching it takes it back up to the electromagnet.
- The light gate's lamp comes on while the flag blocks the beam.
- **Distances are measured from the start** (the pointer of the trolley when held, at 10.0 cm on the scale), not from the zero of the scale.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow nine steps with an on-screen notebook. Ramps A, B and C (blocks of 5.0, 7.0 and 4.0 cm) | A technician checks each value (units, figures, x measured from the start, repeated t) and shows the timer printout |
| Open (with lab sheet) | They follow the student lab sheet with their numbered ramp (1 to 30), draw the graphs on paper and calculate a | Nothing. The teacher marks with the key in this guide |

The nine steps of the Guided level are:

1. See where the trolley starts.
2. Light gate at about 20 cm: release three times.
3. Speed as it passes through the light gate: v = 0.0100 m / Δt.
4. Four more positions, up to 90 cm from the start.
5. Does it go down faster with more mass? The two 100 g masses.
6. Plot x against t and then against t², and draw the line.
7. Calculate the acceleration: the slope of x–t² is a / 2.
8. Speed against time, with the photos every 0.1 s.
9. Challenge: make it take 1.500 s («Spot on!»).

In ESO the line is drawn by eye through the origin. In Bachillerato it is fitted by least squares with its uncertainty, v is plotted at t + Δt/2 and a is compared with g · h / L.

### Mistakes with consequences

| Mistake | What happens |
| --- | --- |
| Writing down the scale reading as x | x comes out 10.0 cm too long: the x–t² line does not pass through the origin and the slope changes |
| Taking x / t as the speed | It gives half the speed at the light gate; on the v–t graph those points follow a line with half the slope |
| Mixing up t and Δt | The technician spots it; on paper, the speed comes out absurd |
| Using Δt in ms without converting it to seconds | v comes out a thousand times too small |
| Reading the light gate without the magnifier | An error of a few millimetres in x |
| Measuring only once | The electromagnet releases with a delay of 0.6–2.4 ms: the times wobble in the thousandths and it is worth repeating |

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-mrua/?nivel=libre |
| `rampa=N` | Ramp: 1 to 30 at the Open level, A, B or C at the Guided level | …/practica-mrua/?nivel=libre&rampa=7 |
| `fijo=1` | Does not allow the ramp to be changed | …/practica-mrua/?nivel=libre&rampa=7&fijo=1 |
| `curso=eso` or `bach` | In Bachillerato, least squares, v at t + Δt/2 and comparison with g · h / L | …/practica-mrua/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` or `contraste` | Visual theme (light, dark or high contrast) | …/practica-mrua/?tema=claro |

## Key to the ramps

For marking the Open level. The acceleration is a = g · (h / L − μ) · m / (m + m<sub>rot</sub>), with L = 1.000 m between supports, g = 9.80 m/s², m = 250 g and m<sub>rot</sub> = 1.5 g (the wheels); the friction μ varies slightly from one track to another (from 0.0020 to 0.0032). Students should get within ± 1 % with a well-drawn line. The table also gives the time to x = 50.0 cm (without the electromagnet delay, which adds 0.6 to 2.4 ms) and the position of the light gate, from the start, for the 1.500 s challenge.

| Ramp | h (cm) | a (m/s²) | t for x = 50.0 cm (s) | x for t = 1.500 s (cm) |
| --- | --- | --- | --- | --- |
| 1 | 4.4 | 0.401 | 1.579 | 45.1 |
| 2 | 5.8 | 0.544 | 1.356 | 61.2 |
| 3 | 7.2 | 0.672 | 1.220 | 75.6 |
| 4 | 8.6 | 0.814 | 1.108 | 91.6 |
| 5 | 4.0 | 0.359 | 1.669 | 40.4 |
| 6 | 5.4 | 0.501 | 1.413 | 56.4 |
| 7 | 6.8 | 0.643 | 1.247 | 72.3 |
| 8 | 8.2 | 0.772 | 1.138 | 86.9 |
| 9 | 3.6 | 0.329 | 1.743 | 37.0 |
| 10 | 5.0 | 0.458 | 1.478 | 51.5 |
| 11 | 6.4 | 0.600 | 1.291 | 67.5 |
| 12 | 7.8 | 0.729 | 1.171 | 82.0 |
| 13 | 3.2 | 0.286 | 1.870 | 32.2 |
| 14 | 4.6 | 0.429 | 1.527 | 48.3 |
| 15 | 6.0 | 0.557 | 1.340 | 62.7 |
| 16 | 7.4 | 0.700 | 1.195 | 78.8 |
| 17 | 8.8 | 0.828 | 1.099 | 93.2 |
| 18 | 4.2 | 0.386 | 1.610 | 43.4 |
| 19 | 5.6 | 0.514 | 1.395 | 57.8 |
| 20 | 7.0 | 0.657 | 1.234 | 73.9 |
| 21 | 8.4 | 0.799 | 1.119 | 89.9 |
| 22 | 3.8 | 0.343 | 1.707 | 38.6 |
| 23 | 5.2 | 0.485 | 1.436 | 54.6 |
| 24 | 6.6 | 0.614 | 1.276 | 69.1 |
| 25 | 8.0 | 0.756 | 1.150 | 85.0 |
| 26 | 3.4 | 0.300 | 1.826 | 33.8 |
| 27 | 4.8 | 0.442 | 1.504 | 49.7 |
| 28 | 6.2 | 0.585 | 1.307 | 65.8 |
| 29 | 7.6 | 0.713 | 1.184 | 80.2 |
| 30 | 3.0 | 0.271 | 1.921 | 30.5 |

The Guided-level ramps are A (h = 5.0 cm, a = 0.463 m/s², challenge at x = 52.1 cm), B (7.0 cm, 0.658 m/s², 74.0 cm) and C (4.0 cm, 0.365 m/s², 41.1 cm).

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: uniformly accelerated motion

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Content.** Block D, «Interaction»: «Prediction and testing, using experimentation and mathematical reasoning, of the main quantities, equations and graphs that describe the motion of a body […]. Uniformly accelerated rectilinear motion». Block A: «Measurement and its error. Analysis of experimental data».

**Suggestion (50 min), with `curso=eso`.**

1. **Opening question (5 min).** «If the trolley takes 1 s to travel 20 cm, how long will it take to travel 40 cm?». Many say 2 s.
2. **Guided level in pairs (35 min).** Steps 1 to 8, with the x–t graph (a curve) and the x–t² graph (a straight line).
3. **Challenge and class discussion (10 min).** Who hit 1.500 s spot on? Why is x / t not the speed at the light gate?

### Bachillerato 1: kinematics with uncertainty

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

**Content.** Block D, «Kinematics»: «Kinematic variables: position, displacement, average and instantaneous velocity, acceleration», «Study and drawing of graphs of motion from experimental observations and/or interactive simulations», «Study of uniform rectilinear motion, uniformly accelerated rectilinear motion […]». Block E, «Statics and dynamics», if a is compared with g · sin θ.

With `curso=bach` the fit is by least squares with a ± u(a), the instantaneous velocity is placed at t + Δt/2 (the mid-time of the flag passing) and a is compared with g · h / L: the difference, from 4 to 8 % depending on the ramp, is explained by friction and the inertia of the wheels. In a second lesson, the Open level with the lab sheet.

## Assessment

| Criterion | What to look for |
| --- | --- |
| Procedure | x measured from the start with the magnifier, three measurements at the first position and well-spread positions |
| Data | Times to the thousandth, speeds with v = 0.0100 m / Δt and units in each column |
| Graphs | x–t a curve, x–t² a line through the origin, v–t a line; labelled axes and a well-chosen scale |
| Result | a within 1–2 % of the key and the challenge light gate less than 1 cm from its place |
| Conclusion | Explains why the motion is uniformly accelerated and why mass does not change the acceleration |

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «x / t is the speed» | It is the average speed; at the light gate it is moving almost twice as fast | Compare x / t with 0.0100 m / Δt; on v–t, a line with half the slope |
| «Twice the time, twice the distance» | In uniformly accelerated motion, twice the time means four times the distance | The x–t graph curves; the x–t² graph is a straight line |
| «The graph is a picture of the path» | The track is straight and the x–t graph is curved | Both on screen at the same time |
| «With more mass it goes down faster» | The acceleration hardly changes: with 200 g more, the time changes by thousandths of a second | Step 5, with the two masses |
| «If v = 0, then a = 0» | At the start v = 0, but it is already accelerating | The v–t line has the same slope from the beginning |
| «It covers the same distance every tenth of a second» | Each tenth it covers more than the one before, and always by the same extra amount | Photos every 0.1 s |

## Simplifications worth knowing

1. **Constant rolling friction** (μ ≈ 0.0025) and no air resistance.
2. **Inertia of the wheels** as an equivalent mass of 1.5 g.
3. **Electromagnet** with a random delay of 0.6 to 2.4 ms: it is the only thing that makes the times wobble. There is no other hidden noise.
4. **Ideal light gate.** The beam is a line and the timer measures in tenths of a millisecond.
