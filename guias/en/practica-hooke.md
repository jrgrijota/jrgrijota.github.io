# Teacher guide: lab practical «Hooke's Law»

## Quick facts

A simulated lab practical in which students hang weights from a spring, read its extension on a millimetre ruler, plot force against extension and find the spring constant k of their own spring. At the end they use the calibrated spring as a force meter to find the mass of a mystery object. It is not a projected explanation but a practical that each student or pair carries out: the simulation never gives the length or the constant, and procedural mistakes have the same consequences as in a real lab. Its main use is at ages 14–15, with applications at ages 13–14, 15–16 and 16–17.

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-hooke](https://simulaciencia.es/en/simulations/practica-hooke/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-hooke](https://simulaciencia.es/en/lab-sheets/practica-hooke/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | Ages 14–15 (main use), 13–14 and 15–16; ages 16–17 with uncertainty and least-squares fitting |
| Subject | Physics and Chemistry |
| Suggested length | One 50-minute lesson: 20 minutes with the guided level and 25 with the open level and the lab sheet |
| Grouping | Individually or in pairs, with one computer, tablet or phone per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, and graph paper for the open level |
| Prior knowledge | Weight (F = m · g), converting grams to kilograms and millimetres to metres, direct-proportion graphs |
| Accessibility | It works with a mouse, a finger or the keyboard: with keyboard focus the buttons «+ Weight», «− Weight», «Hold» and «Hang object» appear, and the eye moves with the arrow keys. The messages are read out by a screen reader |

## How the practical works

On the bench there is a stand with a hanging spring, a 1 mm ruler with a pointer fixed to the end of the spring, a wooden box with the weight hanger (10 g) and nine 10 g discs, and the mystery object. Beside the ruler, a magnifier enlarges ×5 what is seen from eye height, and the eye is dragged along its track. In the open level there is also a rack on the wall with other springs for comparison. On a phone the bench, the lab sheet and the notebook are in tabs.

**There are no buttons on the bench: everything is done with the hands, as in the lab.**

- The load is dragged to the hook and stays in your hand. It has to be lowered slowly until the spring holds it: the «Your hand feels» indicator empties.
- The discs are put on and taken off one at a time, also by dragging.
- If the load oscillates, touch it with a finger to steady it.
- To take it off, lift the load and move it away from the hook.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | Follows eight steps, each with its reason. Writes every reading and every calculation in an on-screen notebook, places the points on graph paper, draws the line and gets k from its slope. Finishes with the mystery-object challenge | Like a lab technician: the value, the figures and the unit of each number written, whether the load was still when read, whether the eye was level with the pointer, the points, the line and k |
| Open (with lab sheet) | Follows the student lab sheet with their own numbered spring, writes down the measurements, draws the graph on paper and calculates k. Can compare their spring with those on the rack | Nothing. It only provides the instruments and the spring number. The teacher marks with the key in this guide |

The eight steps of the guided level are:

1. Write down the starting position l₀.
2. Hang the weight hanger gently.
3. Wait for it to stop oscillating.
4. Read with the eye level with the pointer.
5. Add weights in steps of 20 g, up to 100 g.
6. Unload and check that the spring returns to l₀.
7. Calculate F and Δl and draw the graph.
8. Find k from the slope.

The notebook table has seven rows: no load, 20, 40, 60, 80 and 100 g, and no load again after unloading. The data can be exported to CSV and the graph is enlarged with ⤢.

### What to know about the measurement

- **The length is never written anywhere.** The position of the pointer has to be read on the ruler, with the eye at its level. The pointer is 3 mm in front of the ruler, so with the eye higher or lower a different mark is read (parallax). The magnifier shows it and the notebook warns about it.
- **Half a millimetre can be read.** Readings end in .0 or .5. At ages 12–16, Δl is taken as ± 1 mm (two readings of ± 0.5) and at ages 16–18 as ± 0.7 mm (the two uncertainties combined in quadrature).
- **The hanger counts.** It weighs 10 g, so with it and one disc the load is 20 g. Forgetting it shifts all the points and the line no longer passes through the origin.
- **Letting go suddenly has consequences.** If the load is released before the spring holds it, it falls, drops up to twice as far as it should and oscillates. With a heavy load it passes the elastic limit: the spring stays deformed, no longer returns to l₀ and a new one has to be requested. This does not come from a button but from the gesture.
- **The guided level uses practice springs A, B and C,** different from the 30 numbered ones, which only appear in the open level. So practising in the guided level does not reveal the constant of any spring you are going to mark.

### Mistakes with consequences

Procedural mistakes are not punished arbitrarily: each one spoils the measurement for a physical reason that can be explained in class.

| Mistake | What happens in the simulation |
| --- | --- |
| Letting go of the load suddenly | It drops up to twice as far and oscillates. With a heavy load it passes the elastic limit: the spring stays longer and the technician asks for a new spring |
| Reading while it oscillates | The pointer is not still. In the guided level the reading is not accepted until the load stops; it can be steadied by touching it |
| Reading with the eye above or below the pointer | Parallax error: the reading is too high or too low. The magnifier shows it and the notebook warns about it |
| Forgetting that the hanger weighs 10 g | All the forces come out 0.098 N too low and the line does not pass through the origin. The technician reminds you on the wrong row |
| Using the mass in grams in F = m · g | F comes out a thousand times too big. The technician asks for the mass in kilograms |
| Leaving Δl in millimetres when calculating k | k comes out in N/mm, a thousand times smaller. The technician asks for N/m |
| Dividing the wrong way round, Δl / F | The technician spots it and reminds you that k = F / Δl |
| Not checking the unloading | If the spring has deformed without being noticed, all the measurements are wrong. The last row, with no load, reveals it |

### Handing out the practical ready to use

The gear button gives an address that opens the practical with the level, year group and spring currently on screen. It can be pasted into Classroom, Moodle or Teams. It can also be written by hand with these parameters:

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the open or the guided level | simulaciencia.es/en/simulations/practica-hooke/?nivel=libre |
| `muelle=N` | Starts with spring N: 1 to 30 in the open level, A, B or C in the guided level | …/practica-hooke/?nivel=libre&muelle=7 |
| `curso=eso` or `bach` | With `bach`, the guided notebook adds uncertainty bars, least squares and k ± u(k) | …/practica-hooke/?nivel=guiada&curso=bach |

## Key to the springs

For marking the open level. l₀ is the pointer position with no load; with 100 g it is the position with the hanger and nine discs. Student readings should match these to ± 0.5 mm if read correctly; k should come out within its uncertainty (about ± 3 % with a well-drawn line). The mystery object is for the final challenge: with its position and the student's k, its mass is calculated.

| Spring | k (N/m) | l₀ (mm) | l with 100 g (mm) | Mystery object (g) | l with the object (mm) |
| --- | --- | --- | --- | --- | --- |
| 1 | 10.0 | 51.5 | 149.5 | 41 | 91.7 |
| 2 | 31.0 | 51.0 | 82.6 | 61 | 70.3 |
| 3 | 22.5 | 45.0 | 88.6 | 69 | 75.1 |
| 4 | 36.5 | 43.5 | 70.3 | 56 | 58.5 |
| 5 | 19.0 | 52.5 | 104.1 | 75 | 91.2 |
| 6 | 37.0 | 53.0 | 79.5 | 67 | 70.7 |
| 7 | 38.5 | 41.0 | 66.5 | 78 | 60.9 |
| 8 | 30.5 | 51.0 | 83.1 | 55 | 68.7 |
| 9 | 18.5 | 48.5 | 101.5 | 55 | 77.6 |
| 10 | 19.5 | 46.5 | 96.8 | 48 | 70.6 |
| 11 | 35.5 | 43.0 | 70.6 | 51 | 57.1 |
| 12 | 38.0 | 43.0 | 68.8 | 55 | 57.2 |
| 13 | 37.5 | 51.5 | 77.6 | 55 | 65.9 |
| 14 | 17.0 | 52.0 | 109.6 | 55 | 83.7 |
| 15 | 27.0 | 44.0 | 80.3 | 68 | 68.7 |
| 16 | 9.5 | 40.5 | 143.7 | 55 | 97.2 |
| 17 | 10.5 | 47.0 | 140.3 | 77 | 118.9 |
| 18 | 34.0 | 47.5 | 76.3 | 80 | 70.6 |
| 19 | 26.0 | 50.5 | 88.2 | 53 | 70.5 |
| 20 | 35.0 | 46.5 | 74.5 | 55 | 61.9 |
| 21 | 39.5 | 54.0 | 78.8 | 45 | 65.2 |
| 22 | 20.0 | 44.5 | 93.5 | 52 | 70.0 |
| 23 | 20.5 | 47.0 | 94.8 | 81 | 85.7 |
| 24 | 13.5 | 51.5 | 124.1 | 76 | 106.7 |
| 25 | 16.5 | 44.0 | 103.4 | 35 | 64.8 |
| 26 | 18.0 | 49.5 | 103.9 | 72 | 88.7 |
| 27 | 33.5 | 47.5 | 76.8 | 84 | 72.1 |
| 28 | 17.5 | 42.5 | 98.5 | 56 | 73.9 |
| 29 | 33.0 | 48.5 | 78.2 | 63 | 67.2 |
| 30 | 39.0 | 43.0 | 68.1 | 83 | 63.9 |

The constants range from 9.5 to 39.5 N/m and no two are equal, so each student in a class of 30 has their own. With g = 9.80 m/s². The stiffest springs stretch little (about 25 mm with 100 g): in them the reading error weighs more and it is worth discussing in the plenary.

The guided-level practice springs are A (k = 24.0 N/m, l₀ = 46.0 mm, object of 73 g), B (15.0 N/m, 52.0 mm, 58 g) and C (32.0 N/m, 41.0 mm, 84 g).

## Use in each year group

At ages 13–14 the practical links force and deformation; at ages 14–15, it states and applies Hooke's law with a graph; at ages 16–17, it deals with uncertainty and fitting. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 13–14: forces and deformations

*Year 9 in the UK · 8th grade in the US · 2.º ESO in Spain*

**Content.** Block D, «Interaction»: «Concept of force. Measuring forces. Forces and deformations».

**Aims.** To see that a force deforms a spring and that double the force gives double the extension. To tell length from extension. To understand how a force meter works.

**Suggestion.** Only the guided level with spring A, without going into the slope: it is enough to complete the table and see on the graph that the points line up with the origin. The mystery-object challenge closes the idea that a spring can be used to measure forces.

### Ages 14–15: Hooke's law

*Year 10 in the UK · 9th grade in the US · 3.º ESO in Spain*

**Content.** Block D, «Interaction»: «Forces as agents of change […] producing deformations» and «Hooke's law». Block A: «Recording data and results using tables, graphs and mathematical expressions».

**Aims.** To measure extensions with the precision of the ruler and without parallax. To plot F against Δl and draw the best-fit line. To get k from the slope with its units. To use the law to calculate an unknown force.

**Suggested lesson (50 min).**

1. **Opening question (5 min).** «If I hang double the weight, is the spring twice as long?». Collect ideas: many confuse length with extension.
2. **Guided level, in pairs (20 min).** With spring A, B or C. It is for learning the gesture of hanging gently, reading without parallax and the graph. It is worth letting one pair release the load suddenly to see it.
3. **Open level with the lab sheet (20 min).** Give each student a different spring with `muelle=N`. They make the table, the graph on graph paper, k and the mystery-object challenge.
4. **Plenary (5 min).** Which spring is stiffer? Which has the larger k? In the open level a spring from the rack can be hung with the same load to check.

### Ages 15–16: revision before Newton's laws

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

As a short activity (20 minutes) in the open level: calibrate the spring and use it as a force meter with the mystery object. It revises that weight is a force and that the spring balances it, before studying Newton's laws.

### Ages 16–17: uncertainty and least squares

**Content.** Block E, «Statics and dynamics»: «Elastic force. Hooke's law» and «Experimental determination of forces in relation to their effects».

With `curso=bach` the guided-level notebook:

- Takes Δl ± 0.7 mm and draws uncertainty bars on the graph.
- Does the least-squares fit and asks for k ± u(k), with k rounded to the figure of its uncertainty.
- Asks whether the intercept is compatible with zero: it is if its absolute value is less than twice its uncertainty.

The question «How far can you trust it?» shows that the relative uncertainty of Δl is much larger with a small load: that is why the line relies more on the points with the largest load.

## Assessment

In the open level each spring has a different k, so the key gives the expected value and the rest is marked with each student's own data. A simple rubric:

| Criterion | What to look at |
| --- | --- |
| Procedure | Hangs gently, waits for it to stop, reads with the eye level with the pointer and checks the unloading. If a new spring had to be requested, they explain why |
| Measurement | Readings ending in .0 or .5, with their unit, and matching the key to ± 0.5 mm |
| Calculation | F = m · g with m in kilograms (hanger included), Δl = l − l₀ and k with Δl in metres |
| Graph | Axes with quantity and unit, a well-chosen scale, points correctly placed and a line through the origin leaving points on both sides |
| Result | k within 3 % of the key and the mass of the mystery object correctly calculated with their own k |
| Conclusion | Explains which measurement is the least reliable and why the line should pass through the origin |

## Common misconceptions this helps correct

| Student idea | Correct idea | How to show it |
| --- | --- | --- |
| «The length of the spring is proportional to the force» | What is proportional is the extension, Δl = l − l₀ | With double the load the spring is not twice as long. The technician warns if l is written in the Δl column |
| «A harder spring has a smaller k» | The stiffer, the larger k: more force is needed for the same extension | In the open level, hang a spring from the rack with the same load and compare |
| «The spring always goes back to its place» | Only within the elastic limit; beyond it, it stays deformed | Release the load suddenly: it drops twice as far and, with a heavy load, the spring does not return to l₀ |
| «It makes no difference whether you drop the weight or lower it» | When dropped, the load gains speed and stretches the spring up to twice as far before stopping | Compare the gentle gesture with letting go, with the same load |
| «The hanger doesn't count, it's just the support» | Everything hanging from the spring pulls on it | If it is forgotten, the points shift and the line does not pass through the origin |
| «Weight is mass» | Weight is a force, F = m · g, in newtons | The notebook asks for F in newtons and detects mass written in kilograms |
| «You can read the ruler from anywhere» | It is read with the eye level with the pointer | The magnifier and the draggable eye: you can see how the mark read changes |

## Simplifications worth knowing

1. **Ideal spring within its limit.** The force is exactly proportional to the extension up to the elastic limit. Real close-coiled springs have an initial tension that is not covered here.
2. **Simple plastic deformation.** Beyond the limit, the spring keeps its k and only gains rest length. In a real spring k also changes.
3. **Damped oscillation.** The spring has a small effective mass and friction that stops the oscillation in a few seconds. The period is not measured.
4. **Exact masses.** The discs and the hanger weigh 10.0 g each, to ± 0.1 g, with no balance. g = 9.80 m/s².
5. **No hidden noise.** Every deviation has a visible cause: parallax, reading while it oscillates, letting go suddenly, a deformed spring or forgetting the hanger. A well-done practical gives the k in the key within the precision of the ruler.
6. **Simplified parallax.** The pointer is 3 mm in front of the ruler and the eye moves only vertically. In the guided level, readings of the nearest mark or half mark are accepted.
