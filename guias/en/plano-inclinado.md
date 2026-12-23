# Teacher guide: inclined plane simulation

## Quick reference

The inclined plane simulation puts trigonometry at the centre: a 1 m laboratory ramp with a block, and the weight split into its two components, Px = P · sin α along the ramp and Py = P · cos α against it. As you drag the top end of the ramp, the forces (to scale) and the graph of the components against the angle change live, and two similar triangles, the ramp’s and the weight’s, explain why it is a sine and not a cosine. It has three modes: **Resolve the weight**, **When does it slide?** (the limiting angle, tan α = μe, also with a mystery surface) and **Up and down** (launching the block or pulling it with a spring balance, with the velocity–time graph). Its main use is Bachillerato 1, with an application in ESO 4.

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/plano-inclinado](https://simulaciencia.es/en/simulations/plano-inclinado/) |
| Year groups | Bachillerato 1 (main use) and ESO 4 |
| Subject | Physics and Chemistry |
| Suggested length | 15–20 minutes per mode with the simulation projected; the activity worksheet fills one lesson |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install |
| Prior knowledge | Weight, normal force and friction; sine, cosine and tangent; Newton’s second law |
| Accessibility | Four visual themes in the gear menu (SimulaCiencia, Dark, Light and High contrast) and full screen. Pause, step-by-step and a speed control to watch it in slow motion. Keys: ← → the angle and ↑ ↓ the mass |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

A 1 m ramp with a block. The **top end** (cyan circle) is dragged to tilt it; it snaps at 30°, 45° and 60°, and the angle can also be typed in. The forces are drawn to scale (the scale is next to the title): weight P (salmon), normal force N (lilac) and friction Fr (orange). The **components of the weight** are dashed: they are not new forces, but the same weight split in two. P, N and the components start at the centre of the block, so that you can see that N and Py are equal and opposite; friction, on the contact face.

- **Surface**: frictionless (smooth), wood (μe = 0.40, μd = 0.30), rubber (μe = 0.80, μd = 0.60) or mystery (it changes every time the page is opened).
- **Mass of the block** from 0.5 to 10 kg.
- **Axes**: none, tilted or horizontal.
- **Two similar triangles**: the ramp’s (height h, base b, length L) and the weight’s (Px, Py, P), with corresponding sides in the same colour. **«See why it is α»** rotates the ramp angle by 90° to show that the angle between P and Py is also α.

### The three modes

| Mode | What you do |
| --- | --- |
| Resolve the weight | Tilt and watch Px, Py, N and friction, with the graph of the components against the angle. Limiting cases: at 0°, Px = 0 and N = P; at 90°, Px = P, N = 0 and the block falls freely |
| When does it slide? | Tilt slowly. While the block is at rest, static friction takes whatever value is needed, up to μe · N (the panel gives the actual value and the maximum in brackets). Past the limiting angle, tan α = μe, the block wobbles and slides down when «▶ Release the block» is pressed; friction drops to μd · N and it moves off «suddenly». Mass does not count |
| Up and down | Launch the block up the ramp with an initial velocity (0 to 6 m/s) or pull it with a spring balance parallel to the ramp (0 to 60 N). v–t graph with the acceleration going up and going down; the x axis is positive up the ramp |

### Challenges

1. Check the two limiting cases: at what angle Px is 0 and at what angle it is the whole weight.
2. Find the angle at which the normal force is half the weight.
3. See why the angle in the weight triangle is also α.
4. Measure the limiting angle for wood by tilting the ramp slowly.
5. Measure μe for the mystery surface.
6. Launch the rubber block up the ramp at 30°: does it come back down?
7. Pull the wooden block up at constant speed with the spring balance.
8. Launch the block so that it stops right at the end of the ramp, less than 3 cm away.

### Sharing the simulation ready set up

| Parameter | Effect |
| --- | --- |
| `modo=` | `descomponer`, `desliza` or `subir` |
| `a=` | Angle in degrees |
| `sup=` | `lisa`, `madera`, `goma` or `misteriosa` |
| `m=` | Mass in kg (0.5 to 10) |
| `v=`, `f=` | Initial velocity in m/s and spring balance force in N |
| `ejes=` | `ninguno`, `inclinados` or `horizontales` |
| `descomponer=1` | Draws the components of the weight |
| `ritmo=0.5`, `pausa=1`, `retos=1` | Slow motion, start paused, open the challenges |

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: forces and resolving them

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Curriculum content.** Block D: «Vector nature of forces: use of basic vector algebra to carry out graphical and numerical operations with forces […]» and «Main forces in everyday surroundings: recognising weight, the normal force, friction, tension and upthrust».

Only **Resolve the weight** and the limiting cases, first without friction and then with wood. Why a lorry goes slowly up a hill and why it is easier to push a load up a ramp than to lift it. About 25 minutes.

### Bachillerato 1: dynamics on the inclined plane

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

**Curriculum content.** Block E, «Statics and dynamics»: Newton’s laws, friction forces and their application to inclined planes.

**Suggestion (50 min).**

1. **Opening question (5 min).** «For the component along the ramp, is it sine or cosine?»
2. **Resolve the weight (15 min).** The two similar triangles and «See why it is α». Limiting cases.
3. **When does it slide? (15 min).** Limiting angle for wood (21.8°); a 5 kg block and a 1 kg block slide at the same time; μe of the mystery surface in pairs.
4. **Up and down (15 min).** Acceleration going up and going down with friction; does it come back down? Force needed to go up at constant speed.

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «When you tilt the ramp, the weight decreases» | The weight does not change; how it is shared out changes | The P arrow does not change when tilting |
| «The components are forces added to the weight» | They are the same weight split in two | The dashed arrows and the help |
| «Px always goes with cosine» | It depends on which angle is measured; with α the ramp angle, Px = P · sin α | Limiting cases and «See why it is α» |
| «The normal force is always m · g» | On the ramp, N = P · cos α | At 60°, N is half the weight |
| «The normal force is the reaction to the weight» | Both act on the block; the reaction to the weight is the force with which the block attracts the Earth | The help |
| «Static friction is always μe · N» | It takes whatever value is needed, up to that maximum | The panel with the actual value and the maximum in brackets |
| «A heavier block slides sooner» | It slides at the same angle: tan α = μe, the mass cancels out | Change the mass in «When does it slide?» |
| «If I launch the block upwards, it always comes back down» | Only if tan α > μe | Challenge 6 with rubber at 30° |

## Simplifications worth knowing

1. **Block that does not rotate.** For its motion it does not matter where the forces are drawn.
2. **Approximate coefficients.** They depend on the finish of the surfaces. g = 9.8 m/s².
3. **Coulomb friction.** Dynamic friction is constant and does not depend on speed. Past the limiting angle, the block only slides down when «Release the block» is pressed, so that the values can be read.
4. **1 m ramp.** Launches are limited to the length of the ramp.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/plano-inclinado/) follows the predict, observe and explain pattern. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice format to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| ESO 4 | Activities 1 and 2 and Apply what you have learnt (1) | Half a lesson |
| Bachillerato 1 | Activities 1 to 5, challenges and Apply what you have learnt | One 50-minute lesson |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: the weight does not change (activity 1). b) False: N = P · cos α (activity 2). c) False: they slide at the same time (activity 3). d) False: it takes whatever value is needed, up to μe · N (activity 3). e) False: only if tan α > μe (activity 4) |
| Activity 1 | With 2 kg, P = 19.6 N always. At 0°: Px = 0, Py = 19.6 N. At 30°: Px = 9.8 N, Py = 17.0 N. At 60°: Px = 17.0 N, Py = 9.8 N. At 90°: Px = 19.6 N, Py = 0. Px grows like the sine and Py falls like the cosine. sin α = h / L = Px / P |
| Activity 2 | At 60° the normal force is half the weight: N = P · cos 60° = 0.5 · P. N and Py are equal and opposite, which is why the block neither sinks into nor leaves the ramp |
| Activity 3 | Wood: it starts at 21.8°, tan 21.8° = 0.40 = μe. With 1 kg and with 5 kg, at the same angle: Px and the maximum friction grow in the same way with the mass. Before sliding, friction equals Px, not μe · N. Mystery surface: μe = tan of the measured angle |
| Activity 4 | Rubber at 30°: it goes up, stops and stays there, because tan 30° = 0.58 < 0.80 (with 2 kg, Px = 9.8 N against a maximum friction of 13.6 N). Wood at 30° with 2.5 m/s: it goes up with a = −9.8 · (0.5 + 0.30 · 0.866) = −7.4 m/s², travels 0.42 m and comes back down with a = 9.8 · (0.5 − 0.30 · 0.866) = 2.4 m/s², because tan 30° > 0.40 |
| Activity 5 | Wood, 30°, 2 kg: F = P · sin α + μd · P · cos α = 9.8 + 5.1 = 14.9 N. With that force the resultant is zero and the block goes up at constant speed |
| Apply what you have learnt | 1) P = 98 N; Px = 98 · sin 20° = 33.5 N; N = 98 · cos 20° = 92.1 N. 2) μe = tan 35° = 0.70. 3) a = 9.8 · (sin 40° − 0.2 · cos 40°) = 9.8 · (0.643 − 0.153) = 4.8 m/s². 4) Without friction, a = −g · sin 30° = −4.9 m/s²; d = 3² / (2 · 4.9) = 0.92 m |
