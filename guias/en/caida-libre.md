# Teacher guide: free fall and projectile motion simulation

## Quick reference

The free fall and projectile motion simulation launches an object near the ground, on Earth, the Moon, Mars or Jupiter, and leaves a trail of dots at equal time intervals. It shows the velocity and acceleration vectors, two measuring tapes with marks for height and distance and, always in view, the position–time and velocity–time graphs. It shows that free fall, vertical throws, horizontal launches and angled launches are the same motion, with the acceleration due to gravity always pointing down, and that only the starting height and velocity change. A switch turns the air on and off to show why a feather and a steel ball fall differently in the classroom but together on the Moon. Its main use is at ages 15–16 and 16–17 (Years 11 and 12 in the UK, 10th and 11th grade in the US).

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-caida-libre](https://jrgrijota.github.io/simulacion-caida-libre/?lang=en) |
| Year groups | Ages 15–16 and 16–17 |
| Subject | Physics and Chemistry |
| Suggested time | 15–20 minutes of explanation with the simulation projected; the “Calculate and check” mode is enough for another problem-solving lesson |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install. On narrow screens everything stacks in one column (scene, controls, status panel and graphs); a large screen is better for explaining |
| Prior knowledge | For ages 15–16, uniform motion and the idea of acceleration. For ages 16–17, uniformly accelerated motion, resolving a vector into components and trigonometric ratios |
| Accessibility | Four visual themes under the “Settings” cogwheel (SimulaCiencia, Dark, Light and High contrast), full screen and “Pace” ×1, ×0.5 and ×0.25 for slow motion. “Instant” with − and + buttons to step through the launch. Launches, landings and the highest point are announced to screen readers. Keys: space to launch or pause and R to restart |

## How the simulation works

The screen is a scene with three areas. On the left, the drawing world (a building, the ground and two measuring tapes) with the launch controls underneath. On the right, at the top, the status panel, which says what is happening and gives the data for the current instant; below it, the two graphs, always in view. The header holds the title, the mode selector and the buttons “?” (What do they have in common?), “Equations”, “Challenges” and the “Settings” cogwheel. Under the header, a context row groups “Place”, “Object”, the “With air” switch, the value of g and the “Launch” and “Restart” buttons. The drawing scale adjusts itself so that the whole path fits.

The simulation distinguishes velocity from speed. Velocity v (and vₓ, vᵧ in Projectile mode) has a sign: upwards is positive and, when falling, vᵧ and a come out negative. Speed |v| is its value without the sign. The Vertical-mode control is called “Initial velocity” and the Projectile-mode one “Initial speed”, because there the angle gives the direction.

| Mode | Controls and initial values | What you see |
| --- | --- | --- |
| Vertical | “Initial height h₀” from 0 to 100 m (initially 45 m). “Initial velocity v₀” from 30 m/s downwards to 30 m/s upwards, in steps of 0.5 m/s; in the middle, 0 m/s (“drop”; initial). Examples: “Free fall” (45 m, 0 m/s), “Throw upwards” (0 m, 20 m/s) and “Throw downwards” (30 m, 10 m/s). “Compare with another object” switch, with the “Second object” selector (initially the feather) | Free fall and vertical throws. The trail stays on one vertical line. The panel gives t, y, v and a. With “Compare”, the second object falls on the right, from the same height, and the panel says how long each one takes to land |
| Projectile | “Initial height h₀” from 0 to 50 m (initially 20 m), “Initial speed v₀” from 0 to 30 m/s (initially 15 m/s) and “Angle α” from −30° (downwards) to 90° (vertical) (initially 30°). Examples: “Horizontal launch” (20 m, 10 m/s, 0°), “From the ground” (0 m, 20 m/s, 45°) and “From a rooftop” (20 m, 15 m/s, 30°). “Drop another ball at the same time” switch | Horizontal and angled launches. As well as the vertical tape there is a horizontal tape on the ground. The panel gives t, x, y, vₓ, vᵧ and the speed (the magnitude of v). With “Drop another ball at the same time” (only if the height is greater than 0), a ball falls from the launch point at the same instant, and dotted lines join the two at the same height |
| Calculate and check | Four problems with random data: “Up to the balcony” and “How long does it take?” (ages 15–16) and “Hit the target” and “Two angles” (ages 16–18). Always on Earth and without air. Students type the answer, press “Check” and the simulation launches with that value. “Another problem” gives new data | The status panel shows the problem. Until the answer is checked, the graphs say “It will appear when you check your answer.” |

Context row:

- **“Place”.** “Earth” (g = 9.8 m/s²), “Moon” (1.6 m/s²), “Mars” (3.7 m/s²) or “Jupiter” (24.8 m/s²).
- **“Object”.** Tennis ball (initial, 58 g), steel ball (1 kg), basketball (620 g), table tennis ball (2.7 g), paper ball (5 g) or feather (0.1 g). Without air, the object makes no difference; with air, each one is slowed down differently.
- **“With air”.** Earth only; in the other places the switch appears off and cannot be turned on, because air is only taken into account on Earth. With it on, the panel warns that the motion is no longer free fall or that the path is no longer a parabola, and in Projectile mode the same launch without air is drawn as a grey dashed line.

“Settings” cogwheel:

- **“Pace”.** ×1 (initial), ×0.5 and ×0.25: the same launch in slow motion.
- **“Trail: one dot every”.** 0.1 s, 0.2 s (initial) or 0.5 s.
- **“View”.** “Velocity and acceleration vectors” (on): the velocity, tangent to the path, and the acceleration, always downwards; the two arrows are drawn to different scales. “Components vₓ and vᵧ” (Projectile only, on). “Keep the previous trajectories” (Projectile only): keeps up to five trajectories in grey with their angle and initial speed, to compare ranges. “Pause at the highest point”: the animation stops at the top so that the vectors can be discussed. “Hide the results (to predict them)”: on landing, the stopwatch, the positions, the velocities and the stamp are replaced by “?” until the tick is removed; the graphs only show what has already happened. “Full screen”.
- **“Visual theme”.** SimulaCiencia, Dark (initial), Light and High contrast.

Elements that support the explanation:

- **The drawing world.** A vertical measuring tape measures the height and, in Projectile mode, a horizontal one measures the distance. Each trail dot leaves a mark on them, and “y = …” and “x = …” are shown for the object. The marks on the horizontal tape are equally spaced (uniform motion) and those on the vertical one get further apart as it falls (uniform acceleration). At the highest point a ring appears with “maximum height … · v = 0” (in angled launches, “vᵧ = 0”). A stopwatch counts the time. A strip at the top gives the place, g, whether there is air, the trail and the fact that objects are drawn larger than to scale.
- **The status panel.** A label says what is happening (“READY”, “GOING UP”, “FALLING”, “COMING DOWN”, “HIGHEST POINT”, “TO THE GROUND!”, “AT THE SAME TIME!”) next to the type of motion (“free fall”, “vertical throw upwards”, “horizontal launch”, “angled launch”…) and, below, a one- or two-sentence explanation. On landing, a poster-style stamp reads “TO THE GROUND!” (with the time of flight and, in Projectile mode, the range) or “AT THE SAME TIME!” when two objects land together.
- **The graphs.** “Height against time” and “Velocity against time” in Vertical mode; “Position against time” (x and y) and “Velocity against time” (vₓ and vᵧ) in Projectile mode; with “Compare”, one curve per object. The ⤢ button on each graph enlarges it over the scene, with a finer grid and a reading of the value at each instant; ✕ or the Esc key takes you back. The vertical line marks the current instant and can be dragged on either graph.
- **“Instant”.** Above the graphs: the current time with the − and + buttons, which go back or forward one trail dot.
- **“Equations”.** Opens a panel with the equations of the launch and the values filled in, for example, in “From a rooftop”: x = 12.99·t; y = 20 + 7.5·t − 4.9·t²; vᵧ = 7.5 − 9.8·t, and the path equation y = 20 + 0.58·x − 0.029·x².
- **“What do they have in common?” (“?”).** Summarises the motion (uniform motion horizontally and uniformly accelerated motion vertically) and five ideas: without air all objects fall alike, the acceleration is always g downwards, at the highest point only the vertical velocity becomes zero, the two motions are independent and air breaks the parabola.
- **“Challenges”.** A panel with five challenges that are saved only in that browser: drop the feather and the steel ball together on the Moon as on Apollo 15, find the angle of greatest range, get the same range with two different angles, launch horizontally and drop another ball at the same time, and get all four “Calculate and check” problems right. The “↺ Clear progress” button empties it.

Without air, the simulation uses the exact equations, so its numbers match those of a problem solved in an exercise book with g = 9.8 m/s².

## Use in each year group

At ages 15–16 the simulation covers free fall and vertical throws as uniformly accelerated motion, predicting motion from its equations and the idea that all bodies fall the same way when there is no air. At ages 16–17 it covers the composition of motions: horizontal and angled launches as the sum of independent uniform and uniformly accelerated motions. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 15–16: free fall and vertical throws

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block D: “Predicting simple motions from the concepts of kinematics, formulating testable hypotheses about future values of these quantities and validating them through numerical calculation, interpreting graphs or experimental work” and “Law of universal gravitation: attraction between the bodies that make up the universe. The concept of weight”. Block A: “Using suitable mathematical tools in different scientific and learning scenarios” and “the laboratory or virtual environments”.

**Assessment criteria.** 1.1 (understand and explain everyday physical and chemical phenomena rigorously using suitable scientific principles, theories and laws), 1.2 (solve problems using suitable laws, expressing the results correctly), 2.2 (predict answers that can be tested experimentally or deductively) and 3.2 (use units and mathematical tools correctly).

**Objectives.** Recognise free fall and vertical throws as uniformly accelerated motions with a = g downwards. Explain that, without air, all bodies fall with the same acceleration whatever their mass. Calculate the time of fall, the maximum height and the speed on reaching the ground. Interpret the position–time and velocity–time graphs of a vertical throw.

**Teaching sequence (15–20 min).**

1. “Vertical” mode, “Free fall” example (45 m, 0 m/s), trail every 0.2 s. Ask beforehand: does it always fall at the same speed? Press “Launch”. The trail dots and the tape marks get further and further apart: in each 0.2 s it covers more distance than in the one before. The panel says “FALLING” and, on landing, “TO THE GROUND!”: 3.03 s, with a speed of 29.7 m/s (v = −29.7 m/s: the minus sign means it is going down).
2. Choose the steel ball as “Object”, switch on “Compare with another object” (the second one is the feather) and “With air”. The ball lands in 3.05 s; the feather, in 56.31 s. Ask: why? Switch the air off: “AT THE SAME TIME!”, together in 3.03 s. What separated them was the air, not the mass. Change the place to “Moon”, which has no air: they fall together in 7.50 s, like the feather and the hammer on Apollo 15. It is the first challenge in the “Challenges” panel.
3. Go back to “Earth” without air and open “Equations”. Check on the board that 45 = 4.9 · t² gives t = 3.03 s and that v = −9.8 · 3.03 = −29.7 m/s.
4. “Throw upwards” example (0 m, 20 m/s), with “Pause at the highest point” in the “Settings” cogwheel. Before launching, ask what the velocity and the acceleration are at the very top. At the pause, the label says “HIGHEST POINT”, a ring marks “maximum height 20.4 m · v = 0”, the velocity arrow has disappeared (v = 0) and the acceleration arrow is unchanged, pointing down. 2.04 s have gone by.
5. Press “Resume”. The way down is symmetrical to the way up: it takes another 2.04 s and reaches the ground, at 4.08 s, with a speed of 20.0 m/s, the same as it left with. While it goes up, the velocity points up and the acceleration points down: that is why it slows down.
6. Look at the graphs, always in view. “Height against time” is a parabola with its maximum at 2.04 s; “Velocity against time” is a straight line with a slope of −9.8 m/s² that goes from +20 to −20 m/s and crosses the axis at the same instant. ⤢ enlarges one of them, and dragging the instant line gives the value of v at any moment. The slope is the same going up and coming down: the acceleration does not change.
7. “Calculate and check” mode, “Up to the balcony” and “How long does it take?”. Students work it out in their exercise book, type the result and press “Check”. An answer is accepted if it is within 3 % or rounded to two significant figures.

### Ages 16–17: composition of motions

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

**Curriculum content.** Block D: “Kinematic variables as a function of time in the different motions an object can have, with or without external forces: solving real situations related to physics and everyday surroundings”, “Relationship between the path of a compound motion and the quantities that describe it” and “Composition of motions: horizontal and angled launches”.

**Assessment criteria.** 1.2 (solve problems experimentally and analytically using principles, laws and theories of physics), 2.1 (analyse and understand how natural systems evolve using models, laws and theories), 3.2 (use units rigorously and draw and interpret graphs relating physical variables) and 5.2 (reproduce physical processes in real or virtual laboratories, changing the variables that affect them).

**Objectives.** Resolve the initial velocity into its components. Describe horizontal and angled launches as the composition of uniform motion horizontally and uniformly accelerated motion vertically, independent of each other. Write the equations x(t) and y(t) and use them to find the time of flight, maximum height and range. Justify why two complementary angles give the same range from the ground and why air reduces the range and the best angle.

**Teaching sequence (15–20 min).**

1. “Projectile” mode, “Horizontal launch” example (20 m, 10 m/s, 0°). Look at the two measuring tapes: the marks on the ground tape stay equally spaced (uniform motion, 10 m/s, that is, 2 m every 0.2 s) and those on the vertical tape get further and further apart (uniform acceleration), just like in a free fall.
2. Switch on “Drop another ball at the same time”. Ask beforehand which will land first. They land together, in 2.02 s (“AT THE SAME TIME!”), because the time of fall depends only on the height; the dotted lines join the two balls at the same height at every instant. The launched ball lands 20.2 m from the foot of the building.
3. With the vectors and the components: vₓ does not change during the whole flight; vᵧ grows downwards by 9.8 m/s every second. On landing, vₓ = 10.0 m/s and vᵧ = −19.8 m/s (downwards), and the speed is |v| = √(10² + 19.8²) = 22.2 m/s.
4. “From the ground” example (0 m, 20 m/s, 45°), with “Pause at the highest point”. At the top the velocity is not zero: vₓ = 14.1 m/s is left, horizontal. Only in a vertical throw does it stop completely. Maximum height 10.2 m, range 40.8 m, time of flight 2.89 s.
5. Switch on “Keep the previous trajectories” and launch at 30°, 45° and 60° with 20 m/s. 30° and 60° land at the same point, 35.3 m: they are complementary angles and sin(2α) is the same for both. 45° goes further. Check it with x = v₀² · sin(2α) / g. It is the “Twin angles” challenge in the “Challenges” panel.
6. Switch on “With air” with the tennis ball. The range at 45° drops from 40.8 m to 25.7 m, the path becomes asymmetrical (it comes down more steeply than it went up) and the dashed line recalls the parabola without air. With air, the angle that goes furthest drops to about 40°.
7. “From a rooftop” example (20 m, 15 m/s, 30°) with “Hide the results (to predict them)”. Set the problem: time of flight, maximum height and range. Solve it, remove the tick and check: 2.93 s, 22.9 m and 38.0 m. To finish, the “Hit the target” and “Two angles” problems in “Calculate and check”.

## Misconceptions it helps to address

The simulation mainly tackles the idea that heavy bodies fall first and the confusion between velocity and acceleration at the highest point. Each row gives the common prior idea and how to challenge it with the simulation.

| Student idea | Correct idea | How to show it |
| --- | --- | --- |
| “Heavy objects fall faster” | Without air, everything falls with the same acceleration g; what separates them is air resistance | Compare the feather and the steel ball from 45 m: with air, 56 s against 3 s; without air, together in 3.03 s (“AT THE SAME TIME!”). On the Moon, together in 7.50 s |
| “At the highest point the acceleration is zero, because the object has stopped” | The acceleration is g downwards throughout the flight, at the top too; what becomes zero is the vertical velocity | “Pause at the highest point” with the vectors: the acceleration arrow does not change, and on the “Velocity against time” graph the line has the same slope before and after |
| “While it goes up, the force of the throw pushes it upwards” | Once released, the only force (without air) is its weight; it goes up because it has velocity, and slows down because the acceleration points the other way | Vectors in “Throw upwards”: an upward velocity that gets shorter and shorter and an acceleration that always points down |
| “In projectile motion, the velocity at the highest point is zero” | Only vᵧ becomes zero; vₓ stays the same | “From the ground” with a pause at the top: the horizontal arrow remains and the panel shows vₓ = 14.1 m/s and “The velocity is not zero” |
| “A bullet fired horizontally takes longer to fall than one that is dropped” | The two motions are independent: the time of fall depends only on the height | “Drop another ball at the same time”: both land together, and the dotted lines join them at the same height at every instant |
| “The object goes straight and then suddenly drops” | The path is a parabola from the very first instant, because g acts from the start | Trail every 0.1 s in the horizontal launch and the tape marks: the vertical tape starts marking the fall from the moment of launch |
| “45° always gives the longest range” | Only from the ground and without air; with an initial height or with air, the best angle is smaller | “Keep the previous trajectories”: with air, 40° goes slightly further than 45°; from the rooftop, 30° beats 45° |
| “Velocity and speed are the same thing” | Velocity has a direction and a sign; speed is its value without the sign | In a fall, v comes out negative (−29.7 m/s) and the panel says “with a speed of 29.7 m/s”; in Projectile mode, the panel gives the speed as the magnitude of v |

## Simplifications worth knowing

The simulation puts first that its numbers match those of a classroom problem and that the composition of motions is clearly visible. It is worth knowing these liberties so as not to reinforce wrong ideas by accident.

1. **Constant g and a flat Earth.** g = 9.8 m/s² throughout the path and the ground is flat. For heights of a few hundred metres the difference from reality cannot be noticed.
2. **The object is a point, drawn large.** It neither spins nor bounces: it stops when it touches the ground. There is no Magnus effect (the one that makes a ball with spin curve). Objects are drawn larger than to scale, as the strip in the scene says, so that they can be seen.
3. **A simple air model.** With air, the drag is proportional to the square of the speed and each object is defined by its terminal velocity: steel 105 m/s, basketball 20 m/s, tennis 22 m/s, table tennis 9 m/s, paper 5 m/s and feather 0.8 m/s. They are rough values; a real feather also glides and sways, and the panel says so. With air, the simulation calculates the motion step by step and the equations in the “Equations” panel are those of the same launch without air.
4. **There is only air on Earth.** The Moon has no atmosphere, but Mars has a very thin one that the simulation ignores. Jupiter has no solid surface: the scene imagines a platform and removes the air so as to compare only the value of g.
5. **Arrows at different scales.** Velocity and acceleration are not measured in the same units, so their relative length means nothing. What matters is the direction of each one and how it changes.
6. **The tape marks are a construction.** They separate the two motions that make up the launch, but they do not exist in reality.
7. **Tolerance in “Calculate and check”.** In “Up to the balcony” and “How long does it take?” an answer within 3 % is accepted. In “Hit the target” and “Two angles”, landing less than 0.5 m from the centre of the target (which is 1 m across). In all of them an answer rounded to two significant figures is also accepted.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/caida-libre/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 15–16 (Year 11) | Activities 1 to 4, Apply what you have learnt (1 to 3) and the “Up to the balcony” and “How long does it take?” challenges | One 50–55 minute lesson, or two if the problems are done in class |
| Ages 16–17 (Year 12) | Activity 1 as revision, activities 5 to 7, Apply what you have learnt (4 and 5) and Going further | One or two lessons |

The “Before you start” table collects five prior ideas about falling bodies. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. With air, the feather takes almost a minute to fall from 45 m: once it is clear that the ball lands much earlier, you can click on the graph, at the end of the time axis, to jump to the end, or press “Restart”.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: without air they land together (activity 1). b) False: the acceleration is g downwards at the highest point too (activity 3). c) True: it goes up and comes down with the same speed at the same level (activity 3). d) False: they land at the same time (activity 5). e) False: at the top only the vertical velocity becomes zero (activity 6) |
| Activity 1 | With air: the steel ball takes 3.05 s and the feather 56.31 s (almost a minute). Without air: both, 3.03 s. On the Moon: 7.50 s for both. What makes the feather fall differently is the air, not its mass: without air, all objects fall with the same acceleration |
| Activity 2 | The trail dots are further and further apart: in each interval it covers more distance, so the speed increases. Velocities: 0, −9.8, −19.6 and −29.4 m/s at 0, 1, 2 and 3 s (the minus sign means it is going down). t = 3.03 s and speed 29.7 m/s. 45 = ½ · 9.8 · t², t = √(90 / 9.8) = 3.03 s; speed = 9.8 · 3.03 = 29.7 m/s. The speed increases by 9.8 m/s every second: that is g |
| Activity 3 | Maximum height 20.4 m in 2.04 s; it is back on the ground after 4.08 s with a speed of 20.0 m/s. At the highest point v = 0 and the acceleration is still 9.8 m/s² downwards. While it goes up, the velocity points up and the acceleration points down, so it slows down. h = v₀² / (2g) = 400 / 19.6 = 20.4 m; t = v₀ / g = 2.04 s |
| Activity 4 | “Height against time” is a parabola (a curve) with its maximum at 2.04 s. “Velocity against time” is a falling straight line: it goes from +20 to −20 m/s and crosses the axis at 2.04 s. The slope is −9.8 m/s², the acceleration, and it is the same going up and coming down |
| Activity 5 | They land together, in 2.02 s. The marks on the horizontal tape are equally spaced (uniform motion) and those on the vertical tape get further and further apart (uniform acceleration). The launched ball lands 20.2 m away. The horizontal motion does not affect the vertical one: the time of fall depends only on the height |
| Activity 6 | At the top, vᵧ = 0 and vₓ = 14.1 m/s: the velocity is not zero, it is horizontal. vₓ is the same throughout the flight. The acceleration is still g downwards. Maximum height 10.2 m, time of flight 2.89 s and range 40.8 m |
| Activity 7 | Without air: 15°, 30° and 45° give 20.4 m, 35.3 m and 40.8 m; 60° and 75°, 35.3 m and 20.4 m. Complementary angles give the same range because sin(2α) = sin(180° − 2α). The maximum is at 45°. With air and the tennis ball: 35°, 25.4 m; 40°, 25.9 m; 45°, 25.7 m. The ranges drop a lot and the best angle is smaller, about 40° |
| Apply what you have learnt | 1) t = √(2 · 80 / 9.8) = 4.04 s; speed 9.8 · 4.04 = 39.6 m/s (v = −39.6 m/s). 2) h = 15² / 19.6 = 11.5 m; time up = 15 / 9.8 = 1.53 s; flight 3.06 s. 3) On the Moon, t = √(2 · 45 / 1.6) = 7.5 s, against 3.03 s on Earth: g is about six times smaller. 4) t = √(2 · 1.25 / 9.8) = 0.505 s; v₀ = 6 / 0.505 = 11.9 m/s. 5) vₓ = 25 · 0.80 = 20 m/s; vᵧ = 25 · 0.60 = 15 m/s; h = 15² / 19.6 = 11.5 m; t = 2 · 15 / 9.8 = 3.06 s; x = 20 · 3.06 = 61.2 m (the simulation, with the exact angle of 37°, gives 61.3 m) |
| Going further | 1) x = 15 · cos 30° · t = 13.0 · t; y = 20 + 7.5 · t − 4.9 · t². 2) y = 0 → 4.9 t² − 7.5 t − 20 = 0, t = 2.93 s; x = 38.0 m; maximum height 20 + 7.5² / 19.6 = 22.9 m. 3) On landing, vₓ = 13.0 m/s and vᵧ = 7.5 − 9.8 · 2.93 = −21.2 m/s; speed 24.8 m/s, the same as given by conservation of energy: √(15² + 2 · 9.8 · 20) = 24.8 m/s. 4) From 20 m, at 45° the range is 35.8 m, less than at 30°: with an initial height the best angle is less than 45° |
