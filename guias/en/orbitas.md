# Teacher guide: orbits and gravitation simulation

## Quick reference

The simulation brings together four orbital mechanics scenarios: Newton's cannonball, the Solar System, Kepler's laws and binary stars. Its main use is in Physics at ages 17–18 (Year 13 in the UK, 12th grade in the US), with applications at ages 16–17, 14–15 and 15–16.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-orbitas](https://jrgrijota.github.io/simulacion-orbitas/) |
| Year groups | Physics at ages 17–18 (main use), 16–17, 15–16, 14–15 |
| Subject | Physics and Chemistry; Physics at ages 17–18 |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install. On narrow screens the canvas moves to the top and the controls below; a large screen is better for explaining |
| Prior knowledge | Velocity and force; weight as the Earth's attraction. At ages 16–18, vectors and mechanical energy |
| Accessibility | Four themes in “Settings” (SimulaCiencia, Dark, Light and High contrast), full screen, keyboard (Space resumes or pauses, “,” and “.” step back and forward, Enter fires, R resets and Esc closes) and messages that screen readers read out |

## How the simulation works

The screen is a scene with three parts: on the left, the sky with the controls underneath; at the top right, a panel that says what is happening; below it, two graphs. In the header, the mode strip chooses “Newton’s cannonball” (the starting mode), “Solar System”, “Kepler's Laws” or “Binary stars”. A row under the header offers the examples for the mode, a sentence summing up the idea and the “Class link” and “Reset” buttons. Under the sky are the playback controls (⏮, “Pause” or “Resume”, ⏭) and the “Rate”, which speeds up or slows down time.

| Mode | What the teacher controls | What it shows |
| --- | --- | --- |
| Newton’s cannonball | “Example”: “Falls” (4.00 km/s), “Circular” (6.89), “Elliptical” (7.60, the starting one) and “Escapes” (10.20). “Firing speed” slider from 0.6 to 11.5 km/s, with the “circular” and “escape” marks. “Fire”, the “Trail and marks” switch and “Rate” ¼, ½, 1, 2 and 4 | The cannonball leaves horizontally from a mountain 2017 km high, with the Earth, the mountain and the orbit drawn to scale. It leaves a trail with a mark every 10 min. The panel gives speed, height, gravity here, period, turns and energy/kg |
| Solar System | “Planet” buttons (Mercury to Neptune; it starts on Mars) or a click on the planet in the sky. “Zoom” with − and + (1:1, 2:1, 4:1 and 8:1) and “Rate” 1, 3 (the starting one), 8 and 20 | The eight planets, with real distances and periods, in circular orbits drawn on a compressed scale. The panel for the chosen planet gives a, T, T²/a³, mean speed, turns and the Earth’s speed for comparison |
| Kepler's Laws | “Law”: “1st · ellipse”, “2nd · areas” (the starting one) and “3rd · period”. “Semi-major axis a” from 0.35 to 1.30 AU (it starts at 1.00) and “Eccentricity e” from 0 to 0.90 (it starts at 0.60). “Example” menu (“Like the Earth”, “Like Mercury”, “Very elongated”, “Like a comet”), the “Earth’s orbit” switch and “Rate” ¼, ½, 1, 3 and 8 | A planet in an elliptical orbit with the Sun at one focus, the centre and the empty focus. Depending on the law: the distances r₁ and r₂ to the two foci, twelve coloured zones of equal area, or the T–a graph with the Earth going round beside it |
| Binary stars | “Example”: “Twins”, “Double” (the starting one) and “Very different”. “Mass of the orange star” and “Mass of the blue star” from 0.5 to 5.0 M☉ (they start at 2.0 and 1.0) and “Separation” from 0.8 to 3.0 AU (it starts at 1.6). “Forces and velocities” switch and “Rate” ½, 1, 3 and 8 | Two stars in circular orbits around the centre of mass, with arrows for the force (pink, equal on both) and the velocity (green). The panel gives r₁, r₂, r₁ / r₂, v₁, v₂ and the period |

Five elements support the explanation:

- **The panel.** A label says what is happening and a sentence explains it. In Newton mode: “READY TO FIRE”, “FALLS TO EARTH”, “TO THE GROUND”, “CIRCULAR ORBIT”, “ELLIPTICAL ORBIT”, “ESCAPES”, “ESCAPING” and “ONE TURN!”. In Kepler mode: “ALMOST A CIRCLE”, “PERIHELION”, “APHELION”, “GETTING CLOSER” and “MOVING AWAY”. In binary stars: “ORBITING TOGETHER” and “TWINS”. In the Solar System, the name of the planet. Underneath are six data items with their units.
- **The graphs.** There are two per mode. In Newton mode: “Height h” and “Energy per kg” (kinetic, potential and total). In Kepler mode, depending on the law: “Distance to the Sun r” and “Sum of distances r₁ + r₂” (1st); “Speed v” and “Area swept every…” (2nd); T against a, with the curve T² = a³, and “T² / a³” (3rd). In the Solar System: T against a and “T² / a³ for each planet”. In binary stars: “Energy” and “Force on each star”. The “⤢” button enlarges a graph over the scene and Esc or “✕” puts it back.
- **The time.** The vertical line on the graphs marks the moment shown in the scene. It can be dragged, and the − and + buttons of “Time” or ⏮ and ⏭ (the “,” and “.” keys) move step by step: 1 min in Newton mode, 1 week in Kepler mode, 3 days in binary stars and 1 month in the Solar System. “Rate” ¼ gives slow motion.
- **Stamps and challenges.** At key moments a stamp appears (“IN ORBIT!”, “TO THE GROUND!”, “ESCAPES!”, “EQUAL AREAS!”, “HALF A YEAR!”, “TWINS!”, “ONE TURN!”); they can be switched off in “Settings”. The “★ Challenges” button opens eight optional challenges: go once round, circular orbit, land on the other side of the Earth (more than 150° from the cannon), escape, complete the 12 sectors of the 2nd law with e ≥ 0.5, find the orbit of 0.50 years, watch Neptune go once round and get two twin stars. What is achieved is saved only in that browser. What a link sets up does not count until students touch a control.
- **The “Class link”.** It copies an address that opens the simulation just as it is (mode, speed, law, a, e, planet, masses, rate and even the moment in time). It is for pasting into the virtual classroom.

The “?” button (“What can I see?”) sums up the idea of each mode, the arrows (green v, pink P · F) and the ideas that are often confused, and “Settings” has three view check boxes (arrows, labels and stamps) and four themes.

### Reference values

The physics is calculated exactly, so these values do not vary from one run to the next. The cannonball leaves 2017 km up (r = 8388 km).

| Firing speed | What happens | Data |
| --- | --- | --- |
| 3.45 km/s | “TO THE GROUND” | Lands 2957 km from the cannon after 16 min |
| 4.00 km/s (“Falls”) | “TO THE GROUND” | 3662 km away, after 17 min |
| 5.75 km/s | “TO THE GROUND” | 8226 km away, after 26 min |
| 6.38 to 6.40 km/s | “TO THE GROUND” | Lands almost on the other side (more than 150°); with 6.40, 18 636 km away, after 50 min |
| 6.41 km/s | “ELLIPTICAL ORBIT” | Grazes the ground: perigee 17 km up. It is the lowest speed that avoids a crash |
| 6.83 to 6.96 km/s | “CIRCULAR ORBIT” | Eccentricity below 0.02. With 6.89 km/s (“Circular”): height between 2000 and 2017 km, period 127 min, energy/kg −23.8 MJ/kg |
| 7.60 km/s (“Elliptical”) | “ELLIPTICAL ORBIT” | Apogee 6625 km up, period 183 min, −18.6 MJ/kg |
| 8.05 km/s | “ELLIPTICAL ORBIT” | Apogee 11 605 km up, speed there 3.76 km/s, period 251 min, −15.1 MJ/kg |
| 9.66 km/s | “ELLIPTICAL ORBIT” | Apogee 447 378 km up, period about 12.8 days, −0.9 MJ/kg |
| 9.75 km/s | “ESCAPES”, only just | Escape speed: energy/kg ≈ 0 (the “escape” mark) |
| 9.78 km/s, 10.20 km/s (“Escapes”) and 10.35 km/s | “ESCAPES” | Energy/kg of +0.3, +4.5 and +6.0 MJ/kg. The animation ends about 54 000 km up (“ESCAPING”) |

In Kepler mode with a = 1.00 AU (T = 1.00 year), the Earth’s speed is 29.8 km/s:

| Eccentricity | Perihelion | Aphelion | Speed at perihelion | Speed at aphelion |
| --- | --- | --- | --- | --- |
| 0.02 | 0.98 AU | 1.02 AU | 30.4 km/s | 29.2 km/s |
| 0.50 | 0.50 AU | 1.50 AU | 51.6 km/s | 17.2 km/s |
| 0.60 | 0.40 AU | 1.60 AU | 59.6 km/s | 14.9 km/s |
| 0.90 | 0.10 AU | 1.90 AU | 129.8 km/s | 6.8 km/s |

In binary stars (separation in AU, masses in M☉):

| Orange and blue | Separation | r₁ and r₂ | v₁ and v₂ | Period |
| --- | --- | --- | --- | --- |
| 2.0 and 1.0 (“Double”) | 1.6 | 0.53 and 1.07 AU | 13.6 and 27.2 km/s | 1.17 years |
| 1.5 and 1.5 (“Twins”) | 1.6 | 0.80 and 0.80 AU | 20.4 and 20.4 km/s | 1.17 years |
| 3.0 and 3.0 | 1.6 | 0.80 and 0.80 AU | 28.8 and 28.8 km/s | 0.83 years |
| 5.0 and 0.5 (“Very different”) | 2.4 | 0.22 and 2.18 AU | 4.1 and 41.0 km/s | 1.59 years |

## Use in each year group

At ages 14–15 the simulation introduces universal gravitation. At ages 15–16 it works on weight, circular motion and mechanical energy. At ages 16–17 it is used for centripetal force and gravitational potential energy. In Physics at ages 17–18 it covers the gravitational field and Kepler's laws. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 14–15: introduction to gravitation

*Year 10 in the UK · 9th grade in the US · 3.º ESO in Spain*

**Curriculum content.** Block D: “Introduction to the Law of Universal Gravitation” and “Gravitational, electric and magnetic phenomena: simple experiments that show their relationship with the forces of nature”.

**Objectives.** Understand that the gravity that makes objects fall is the same gravity that keeps the Moon and the planets in orbit. Relate the firing speed to the trajectory. Recognise that gravitational attraction is mutual.

**Teaching sequence (15–20 min).**

1. “Newton’s cannonball” mode. Press the example “Falls” (4.00 km/s) and “Fire”. The cannonball lands about 3660 km from the cannon and the panel says “TO THE GROUND”. Ask why it falls.
2. Raise the “Firing speed” to 5.75 km/s and fire. The cannonball lands much further away (8226 km). Ask what would happen if it went even faster.
3. Press “Circular” (6.89 km/s) and fire. The cannonball goes round and round without touching the ground: “CIRCULAR ORBIT”, and when it completes the first turn the stamp “IN ORBIT!” appears. Explain that it is still falling, but the Earth curves away at the same rate.
4. Press “?” and read Newton’s idea. In the panel, “gravity here” shows 5.7 m/s² (58 % of the value at the ground): gravity has not disappeared. Conclude that the force that makes an apple fall is the one that keeps a satellite in orbit.
5. “Solar System” mode with the starting “Rate” (3). The Earth goes round in under 2 s and Neptune takes more than 3 min; with “Rate” 20, half a minute. The further from the Sun, the slower the orbit.
6. Finish with “Binary stars”: both stars move and the pink force arrows are equal. Gravitational attraction is mutual, not just “the big one pulling the small one”.


### Ages 15–16: weight, circular motion and mechanical energy

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block D: “Uniform circular motion” and “The law of universal gravitation: attraction between the bodies that make up the universe. The concept of weight”. Block E: “Kinetic energy and potential energy. Mechanical energy. Conservation of mechanical energy”.

**Objectives.** Identify weight as the force that curves the path of a satellite. Describe a circular orbit as uniform circular motion. Use mechanical energy to explain why the satellite speeds up as it gets closer to the Earth.

**Teaching sequence (15–20 min).**

1. “Newton’s cannonball” mode. Press “Circular” and “Fire”. The panel shows “CIRCULAR ORBIT” with an almost constant speed (6.89 to 6.90 km/s) and a period of 127 min. It is uniform circular motion: the direction of the velocity changes, not its magnitude.
2. Ask what force acts on the cannonball. Only its weight (pink arrow). At 2017 km up, g = 9.8 · (6371 / 8388)² ≈ 5.7 m/s², as “gravity here” shows. There is no “weightlessness” caused by a lack of gravity.
3. Set 8.05 km/s with the slider and fire: “ELLIPTICAL ORBIT”. The speed drops to 3.76 km/s at apogee (11 605 km up) and rises again to 8.05 km/s at perigee.
4. Look at the “Energy per kg” graph and the “energy/kg” item in the panel, fixed at −15.1 MJ/kg for the whole orbit. On the way up, kinetic energy turns into potential energy, and on the way down the opposite happens; the sum does not change.
5. Press “Escapes” (10.20 km/s). The energy/kg is positive (+4.5 MJ/kg), the panel changes to “ESCAPES” and the stamp “ESCAPES!” appears. The cannonball never comes back.


### Ages 16–17: centripetal force and gravitational potential energy

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

**Curriculum content.** Block D: “Combining motions: horizontal and oblique projectiles”. Block E: “Centripetal force. Dynamics of circular motion” and “Newton's laws of dynamics”. Block F: “Conservative forces. Potential energy: gravitational and elastic”.

**Objectives.** Derive the orbital speed by equating weight with centripetal force. See horizontal projection as a limiting case of an orbit. Use Ep = −GMm/r when mgh no longer works. Introduce escape speed.

**Teaching sequence (15–20 min).**

1. “Newton’s cannonball” mode with 0.6 km/s, the slider minimum. The cannonball leaves horizontally and falls almost vertically, about 440 km from the cannon: it is horizontal projectile motion. Explain that it is not an exact parabola, because it falls from 2017 km up and “gravity here” goes from 5.7 to 9.8 m/s²: with uniform g it would be.
2. Write the condition for a circular orbit: GMm/r² = mv²/r, so v = √(GM/r). With GM = 3.986·10⁵ km³/s² and r = 8388 km this gives 6.89 km/s, the value of the “Circular” example.
3. Press “Circular”, fire and read the period. With T = 2πr/v this gives 7646 s ≈ 127 min, which is what the panel shows.
4. Set 8.05 km/s. The energy/kg stays at −15.1 MJ/kg while the height changes from 2017 to 11 605 km. Explain that with such changes in height mgh is no use and Ep = −GMm/r must be used.
5. Move the slider to the “escape” mark (9.75 km/s). Show that the escape speed is √2 times the circular speed and that with positive energy/kg (for example, with “Escapes”, 10.20 km/s) the cannonball escapes.


### Ages 17–18, Physics: the gravitational field and Kepler's laws

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

**Curriculum content.** Block A: “Orbital motion of satellites, planets and galaxies”, “Mechanical energy of an object in a gravitational field: deducing the type of motion it has, calculating the work done or the energy balances for movements between different positions, velocities and types of trajectory”, “Applying conservation of angular momentum to the study of the motion of a body in a gravitational field” and “Kepler's laws”.

**Objectives.** Classify trajectories by the sign of the mechanical energy. Relate Kepler's second law to conservation of angular momentum. Check the third law and its dependence on the central mass. Describe a two-body system orbiting its centre of mass.

**Teaching sequence (15–20 min).**

1. “Newton’s cannonball” with “Circular”. The panel gives energy/kg = −23.8 MJ/kg, equal to −GM/2r = −23.8 km²/s² (1 MJ/kg = 1 km²/s²). Set 8.05 km/s: −15.1 MJ/kg and a = −GM/2ε ≈ 13 200 km, the average of the distances from the centre at perigee (8388 km) and apogee (17 976 km).
2. Look for the escape threshold. With 9.66 km/s, energy/kg = −0.9 MJ/kg: it is still an “ELLIPTICAL ORBIT”, with its apogee 447 378 km up. With 9.78 km/s, +0.3 MJ/kg and the cannonball escapes. The limit is 9.75 km/s.
3. “Kepler's Laws” mode, “1st · ellipse”. Move “Eccentricity e” from 0 to 0.90. The Sun stays at one focus and the other focus is empty. The panel gives r₁ + r₂ = 2a every time. Perihelion a(1 − e) and aphelion a(1 + e).
4. “2nd · areas” with e = 0.90. The planet passes perihelion at 129.8 km/s and aphelion at 6.8 km/s: 19 times faster, because r · v is conserved and (1 + e) / (1 − e) = 19. The twelve coloured zones have the same area (0.11 AU² each month); the two marked in yellow, one near and one far from the Sun, show it.
5. “3rd · period” and move “Semi-major axis a” from 0.35 to 1.30 AU. T goes from 0.21 to 1.48 years, but T²/a³ stays at 1.00 years²/AU³ (in SI units it is 4π²/GM). Change e: the period does not change. With a = 0.63 AU the stamp “HALF A YEAR!” appears.
6. “Binary stars” with the starting values. The stars move in radii of 0.53 and 1.07 AU, in inverse ratio to their masses, with the same period (1.17 years). The forces are equal (9.2·10²⁷ N). In the “Energy” graph, the kinetic energy is half the potential energy with the sign changed: Ek = −E = −Ep/2.

## Misconceptions it helps to address

The simulation mainly tackles the idea that there is no gravity in orbit, the idea that an engine is needed to keep going round, and the picture of very elongated orbits at constant speed. Each row gives the common prior idea and how to take it apart with the simulation.

| Student idea | Correct idea | How to show it |
| --- | --- | --- |
| “There is no gravity in orbit” | The satellite is in continuous free fall; at 2017 km up g is still about 5.7 m/s² | “Circular”: “gravity here” shows 5.7 m/s² (58 %) and the pink arrow always points to the Earth. The cannonball falls all the time, but never reaches the ground |
| “To stay in orbit you need a forward force” | Only gravity acts, directed to the centre; the tangential velocity is kept by inertia | “Circular”: the green arrow is tangent, the pink one points to the centre and there is no engine. The panel says that, without air, nothing slows it down |
| “If you throw it faster it lands further away, but it always ends up falling” | Above a threshold (6.41 km/s) the cannonball does not touch the ground, and with positive energy it escapes | “Falls” (4.00 km/s, 3662 km away), “Circular” (6.89 km/s, orbit) and “Escapes” (10.20 km/s) |
| “Planetary orbits are very elongated ellipses” | Almost all are nearly circular; the Earth’s has e ≈ 0.017 | “Kepler's Laws” with the example “Like the Earth” (e = 0.017): the ellipse is almost a circle and r only varies between 0.98 and 1.02 AU |
| “The Sun is at the centre of the orbit” | The Sun is at one of the foci; the centre of the ellipse and the other focus are empty | “1st · ellipse” with e = 0.50: the Sun is at a focus and the labels “centre” and “empty focus” mark the other two points |
| “A planet always moves at the same speed” | It moves faster near the Sun and slower far away | “2nd · areas” with e = 0.90: 129.8 km/s at perihelion and 6.8 km/s at aphelion |
| “Distant planets only take longer because their path is longer” | They also move more slowly | “Solar System”: Mercury’s mean speed is 47.8 km/s and Neptune’s is 5.4 km/s |
| “In a pair of stars the big one stays still and the small one goes round” | Both go round the centre of mass | “Double” (2.0 and 1.0 M☉): radii 0.53 and 1.07 AU. With “Very different” (5.0 and 0.5 M☉) the big one hardly moves, like the Sun |
| “The big star pulls the small one harder than the other way round” | The two forces are equal and opposite; the small one accelerates more because it has less mass | “Forces and velocities”: the two pink arrows are the same length, and the “Force on each star” graph has two equal bars |

## Simplifications worth knowing

The simulation prioritises showing the key ideas, and for that it simplifies scales and motions. It is worth knowing these liberties so as not to reinforce wrong ideas by accident.

1. **A 2017 km mountain.** The cannon is on an imaginary mountain that lifts it to 8388 km from the centre of the Earth. The Earth, the mountain and the orbit are to scale, but the cannonball is much bigger and the mountain much higher than any real one. There is no air, friction or Earth rotation. It is worth saying so: a real cannon at ground level would need about 7.9 km/s.
2. **Exact calculation, not step by step.** The position is calculated with the equations of the orbit, not step by step. That is why ⏮ and ⏭, the time and the graphs work at any moment, and the data are the same on every run (the height of the 6.89 km/s orbit varies between 2000 and 2017 km because it is not a perfect circle, not because of a calculation error).
3. **“Circular” with a margin.** The panel calls any orbit with eccentricity below 0.02 a “CIRCULAR ORBIT”, that is, with a speed between 6.83 and 6.96 km/s, although those orbits are slightly elliptical. Below 6.41 km/s the cannonball hits the ground and from 9.75 km/s it escapes; the simulation ends the escape flight about 54 000 km up.
4. **Accelerated time.** At “Rate” 1, each real second is 20 min in Newton mode, 1 month in Kepler mode, 1.2 months in binary stars and 0.25 years in the Solar System. The 127 min circular orbit lasts about 6 s on screen.
5. **A compressed Solar System.** The orbits are circular and uniform, and their radii are drawn proportional to the square root of the real distance (in the drawing Neptune is not 30 times further out than the Earth); a notice in the scene says so (“compressed scale: farther than it looks”). The sizes of the planets and the Sun are not to scale. The data are real: the mean speed is 2πa/T and T²/a³ comes out as 1.00 for all eight planets, so the third law is checked with the numbers in the panel, not by measuring on the screen.
6. **Kepler with a fixed Sun.** The Sun does not move, as if it had infinite mass, and there are no perturbations from other planets. Real units (AU and years) are used, so T²/a³ is 1.00 years²/AU³. The range of a (0.35 to 1.30 AU) and of e (up to 0.90) covers orbits like those of Mercury, the Earth or a comet; the Earth’s orbit drawn for comparison is a circle (in reality e = 0.017). The Sun and the planet are much bigger than to scale. The coloured zones of the 2nd law are always twelve, one for each twelfth of the period (one month when T = 1 year); each has an area of πab/12.
7. **Binary stars, circular only.** Each change of a slider restarts a circular orbit; there are no eccentric binaries. The units are real (masses in M☉, distances in AU, times in years, speeds in km/s, energies in J and forces in N) and the period comes from Kepler’s third law for two bodies, T² = d³/(m₁ + m₂). The size of the stars grows with the mass, but not to scale. The scene rescales so that both are always in view.
8. **The cannonball is a point.** It has no size or shape, and its mass does not change. “Gravity here” is GM/r² (with GM = 3.986·10⁵ km³/s²) and is compared with 9.81 m/s². The “energy/kg” is the total energy per unit mass, v²/2 − GM/r, in MJ/kg (which equals km²/s²).

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/orbitas/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 14–15 (Year 10) | Before you start, activities 1, 2, 4 and 6, problems 1 and 4 of Apply what you have learnt, and Self-assessment | One 50–55 minute lesson |
| Ages 15–16 (Year 11) | The whole worksheet except Going further | One lesson, or two if the problems are done in class |
| Ages 16–17 (Year 12) | Activities 2 and 3, problem 3 and items 1 and 2 of Going further | One lesson |
| Ages 17–18, Physics (Year 13) | Activities 3, 5 and 6 and all of Going further | One lesson |

The “Before you start” table collects six prior ideas about gravitation. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. The data each student reads depend on the moment they press “Pause” (for example, the height of the circular orbit is between 2000 and 2017 km), so the answers give the values or ranges that appear in the simulation.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | All false. a) There is gravity: the Station falls continuously towards the Earth, like the astronauts (activity 2). b) Only gravity acts; the velocity is kept by inertia (activity 2). c) Above a certain speed the cannonball orbits, and faster still it escapes (activities 1 and 3). d) The Sun is at a focus of the ellipse (activity 5). e) It moves faster near the Sun (activity 5). f) Both go round the centre of mass (activity 6) |
| Activity 1 | 3.45 km/s: “TO THE GROUND”, lands 2957 km from the cannon. 5.75 km/s: “TO THE GROUND”, 8226 km away. 6.89 km/s: does not reach the ground, “CIRCULAR ORBIT”. It falls because the Earth attracts it (its weight). In orbit it keeps falling towards the Earth, but it moves so fast that the ground curves away at the same rate and it never reaches it |
| Activity 2 | Speed between 6.89 and 6.90 km/s, height between 2000 and 2017 km, gravity here 5.7 m/s² (58 % of the value at the ground), period 127 min; the turns go from 0 to 1 when the circle is completed. It is uniform circular motion: the direction of the velocity changes, not its magnitude. Only the weight acts, directed towards the centre of the Earth; there is no forward force |
| Activity 3 | 8.05 km/s: “ELLIPTICAL ORBIT”; 8.05 km/s at perigee (2017 km up) and 3.76 km/s at apogee (11 605 km); energy/kg = −15.1 MJ/kg all the time. 10.35 km/s: “ESCAPES” (and “ESCAPING” at the end); energy/kg = +6.0 MJ/kg. It moves faster near the Earth: moving away, kinetic energy turns into potential energy, and moving closer it is the other way round, with the total energy constant. With positive energy the cannonball has enough energy to move away indefinitely |
| Activity 4 | Mercury: 0.39 AU, 0.24 years, 1.00, 47.8 km/s. Earth: 1.00 AU, 1.00 years, 1.00, 29.8 km/s. Mars: 1.52 AU, 1.88 years, 1.00, 24.1 km/s. Jupiter: 5.20 AU, 11.86 years, 1.00, 13.1 km/s. Neptune: 30.07 AU, 164.80 years, 1.00, 5.4 km/s. The further the planet is, the longer it takes to go round: it travels a longer path and it also moves more slowly. T²/a³ = 1.00 years²/AU³ for all the planets of the Solar System: Kepler’s third law |
| Activity 5 | e = 0.00: circle, with the Sun at the centre. e = 0.50: ellipse; the Sun is at a focus, the other focus (“empty focus”) is empty and r₁ + r₂ = 2.00 AU. e = 0.90: very elongated ellipse (perihelion 0.10 AU, aphelion 1.90 AU). In the 2nd law the planet moves at 129.8 km/s at perihelion and 6.8 km/s at aphelion; the coloured zones have the same area (0.11 AU² each month): narrow and long far from the Sun, wide and short near it. With e = 0.02 the orbit is almost a circle (r between 0.98 and 1.02 AU): drawing it very stretched gives a false idea |
| Activity 6 | 2.0 and 1.0: the blue one (less mass) makes the bigger orbit, twice the orange one (r₁ = 0.53 AU, r₂ = 1.07 AU); the centre of mass is closer to the orange star. 3.0 and 3.0: equal orbits (0.80 AU each), centre of mass at the midpoint. 5.0 and 0.5: the blue one makes almost the whole orbit (r₂ = 1.45 AU); the orange one hardly moves (r₁ = 0.15 AU) and the centre of mass is almost on it. The gravitational forces are an action-reaction pair: the two stars attract each other with the same force (the pink arrows are the same length). The Sun has so much mass that the centre of mass of the Sun–Earth system is inside the Sun |
| Apply what you have learnt | 1) W = m · g: 70 kg · 9.8 m/s² = 686 N at the surface; 70 kg · 8.7 m/s² ≈ 609 N on the Station. Yes, he has weight; he floats because he and the Station fall together. 2) a³ = T² = 64, a = 4 AU. 3) v = 2πr / T = 2π · 8388 km / (127 · 60 s) ≈ 6.92 km/s, very close to the 6.89 km/s in the panel (the difference comes from rounding the period). 4) The Moon falls continuously towards the Earth, but its tangential velocity means it never gets there: it is in orbit |
| Going further | 1) v = √(GM/r) = √(3.986·10⁵ / 8388) ≈ 6.89 km/s, the value of “Circular”. 2) √2 · 6.89 ≈ 9.75 km/s, the “escape” mark. With 9.66 km/s, energy/kg ≈ −0.9 MJ/kg (a very elongated elliptical orbit); with 9.78 km/s, ≈ +0.3 MJ/kg (it escapes). 3) T goes from 0.25 years (a = 0.40 AU) to 1.48 years (a = 1.30 AU) and T²/a³ stays at 1.00 years²/AU³. The period does not depend on the eccentricity, only on the semi-major axis |
