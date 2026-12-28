# Teacher guide: fields simulation (gravity and electricity)

## Quick reference

The fields simulation teaches the gravitational and electric fields in the same language, because they are the same idea with two different sources: the field is mint green, the force yellow, the equipotentials orange, the + charge red and the − charge blue, always with its sign. Everything is seen face on, on a plane. It has three modes. **The field map**: charges or masses dragged from a tray, field lines that are actually calculated, a grid of vectors, equipotentials and a measuring point that draws the contribution of each source and their sum. **Potential and energy**: a colour map of the potential, the Earth and the Moon at their real distance, the point where g = 0 and the work done going from A to B along two paths. **Launching in the field**: a cathode-ray tube with plates, into which electrons, protons or α particles are launched. It is designed for Bachillerato 2 Physics.

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/campos](https://simulaciencia.es/en/simulations/campos/) |
| Year groups | Bachillerato 2 Physics |
| Subject | Physics |
| Suggested length | 15–20 minutes per mode with the simulation projected; the activity worksheet fills two lessons |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install |
| Prior knowledge | Law of universal gravitation, Coulomb’s law, vector addition, potential energy and the kinematics of horizontal projectiles |
| Accessibility | Four visual themes in the gear menu (SimulaCiencia, Dark, Light and High contrast), full screen, slow motion and step by step. Charges always carry their sign, not just their colour |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

At the top you choose the field, **Electric** or **Gravitational**, and all three modes work for both.

### The field map

- **Charges or masses** that are dragged and taken from the tray (up to four). Starting set-ups: for electric, **One charge** (+4 nC), **Opposite** (+4 / −2), **Equal** (+2 / +2) and **Three charges**; for gravitational, the Earth alone, the Earth and the Moon, two equal masses and three masses. There are no negative masses in the tray, because none is known.
- **Field lines** that are actually calculated. Their number is a convention proportional to the charge: 4 per nC (16 leave +4 nC) and 20 per Earth mass.
- **Grid of vectors**, on when the page opens, so it does not look as if there is only a field along the lines. Optional **equipotentials**.
- **Measuring point** with a handle: it is not a charge and does not change the field. It draws the field of each source and their sum, also on the paper on the right as a vector sum. If an arrow is too long, it is cut with two short lines and its value is still correct.
- **Release test charge**: a charge released from rest does not follow its field line when the line curves.
- In gravitational, it opens with the Earth alone and the measuring point at the International Space Station (ISS): 8.7 N/kg, 89 % of the value at the ground.
- Units: in electric, charges in nC and distances in cm, with the calculations in SI; in gravitational, masses in Earth masses and a 5000 km grid.

### Potential and energy

- **Potential map**: darker the lower it is, with the same colour scale for both fields. V = 0 is very far from everything, so the gravitational potential is always negative: a well.
- Labelled **equipotentials** (in MJ/kg in gravitational) and a **graph** of the section of the map along the dotted line.
- In gravitational, the **Earth and the Moon** at their real distance (drawn 3 times larger). A spacecraft can be taken to the surface, to the ISS (6771 km), to geostationary orbit (42 164 km) or to the **neutral point** (346 000 km), where g = 0 but V = −1.28 MJ/kg. L1 (about 326 000 km) is also marked so that it is not confused with the neutral point.
- **Compare paths**: takes 1 kg (or +1 nC) from A to B along two different paths. From the surface to the neutral point, the work you do is +61.3 MJ along both paths and the work done by gravity, −61.3 MJ.

### Launching in the field

- Cathode-ray tube with **10 cm plates 4 cm apart** (the top one is +) and the screen 10 cm further on. Path to scale.
- **Particle**: electron, proton or α particle. **Voltage** between the plates from 0 to 400 V and entry **speed**.
- With 200 V, an electron at 2.0 · 10⁷ m/s is deflected 1.1 cm upwards inside the plates and 3.3 cm on the screen. With 400 V it hits the + plate.
- E and F vectors, vᵧ–t graph and the **«The same with g»** box, which compares the parabola with a horizontal projectile.

### Challenges

1. In gravitational, measure the field at the International Space Station, 400 km up. Is it zero?
2. With two charges, find a point where the electric field is zero.
3. Release a test charge and check that it does not follow its field line.
4. Take the spacecraft to the point between the Earth and the Moon where g = 0. What is the potential there?
5. Compare the work done going from A to B along two different paths.
6. Make the particle hit one of the plates.
7. Launch a proton all the way to the screen. Which way is it deflected?

### Sharing the simulation ready set up

| Parameter | Effect |
| --- | --- |
| `modo=` | `mapa`, `potencial` or `lanzar` |
| `campo=` | `e` (electric) or `g` (gravitational) |
| `fuentes=` | For electric, `una`, `opuestas`, `iguales` or `tres`; for gravitational, `tierra`, `luna`, `dos` or `tres` |
| `cargas=4,-2` / `masas=1,0.0123` | Charges in nC or masses in Earth masses |
| `lineas=0`, `rejilla=0`, `equi=1` | Field lines, grid of vectors and equipotentials |
| `mapa=0`, `r=6771` | In potential: no colour map; spacecraft at r km from the Earth’s centre |
| `particula=` | `electron`, `proton` or `alfa` |
| `v=0…400`, `vel=` | Voltage between the plates (V) and entry speed |
| `g=0` | Without the «The same with g» box |
| `ritmo=0.25`, `pausa=1` | Slow motion and start paused |
| `retos=1` | Opens the challenges panel |

## Use in each year group

The curriculum content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Bachillerato 2 Physics: gravitational field and electric field

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Curriculum content.** Block A, «Gravitational field»: «Gravitational field strength created by one or more masses», «Determination, by vector calculation, of the gravitational field produced by a system of masses», «Gravitational field lines», «Conservative nature of the gravitational field. Work in the gravitational field. Escape velocity», «Gravitational potential created by one or more masses. Equipotential surfaces». Block B, «Electromagnetic field»: «Motion of charges in uniform electric and/or magnetic fields», «Electric field strength for discrete and continuous charge distributions. Coulomb’s law», «Conservative nature of the electric field. Work in the electric field», «Electric potential created by one or more charges. Potential difference and motion of charges. Equipotential surfaces», «Electric field lines […] produced by simple charge distributions».

**Objectives.**

- Calculate the field of one or more charges or masses by superposition and check it with the measuring point.
- Tell field and potential apart: a point with zero field need not have zero potential.
- Relate field lines and equipotentials (always perpendicular) and know that the number of lines is a convention proportional to the charge.
- Apply the conservative nature of the field: the work from A to B does not depend on the path.
- Describe the motion of a charge between plates as a horizontal projectile with a different acceleration.

**Suggestion (two lessons).**

1. **Opening question (5 min).** «If I release a charge from rest, does it move along the field line?»
2. **The field map, electric (20 min).** One charge: the field falls off with the square of the distance. Opposite: how many lines escape. Equal: the midpoint with E = 0 and V ≠ 0. Release test charge.
3. **The field map, gravitational (10 min).** The Earth alone and the ISS: there is gravity, and the astronauts float because they are in free fall.
4. **Potential and energy (25 min).** The potential well, the Earth–Moon neutral point, comparing paths and escape velocity.
5. **Launching in the field (25 min).** The electron between plates, the proton (which has to be launched much more slowly), hitting the plate and the «The same with g» box.
6. **Wrap-up (5 min).** Table of analogies between the two fields: mass and charge, G and k, attraction only compared with attraction and repulsion.

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «A released charge follows the field line» | The line gives the direction of the force; the charge, through inertia, leaves it as soon as it curves | Release test charge between two charges |
| «There is only a field where there are lines» | The field is everywhere; lines are a way of drawing it | Grid of vectors on when the page opens |
| «The number of lines is a physical property» | It is a convention proportional to the charge (Gauss’s law) | 16 lines leave +4 nC and 8 reach −2 nC |
| «If the field is zero, so is the potential» | The field depends on how the potential changes, not on its value | Midpoint of two equal charges; Earth–Moon neutral point (V = −1.28 MJ/kg) |
| «There is no gravity on the space station» | There is 8.7 N/kg; the astronauts float because they are in free fall | Measuring point at the ISS |
| «The Earth–Moon neutral point is L1» | The neutral point is at 346 000 km; L1, at about 326 000 km, because there the orbit also counts | The two marks in Potential and energy |
| «Work depends on the path» | In a conservative field it only depends on the start and end points | Compare paths: 61.3 MJ along both |
| «The measuring point is another charge» | It measures the field without changing it | It is drawn with a handle, unlike a charge |
| «Negative gravitational potential is a mistake» | It is negative because V = 0 is taken very far away | Potential map with «0 V (reference)» |
| «A proton is deflected the same as an electron» | It goes the opposite way and, at the same speed, much less, because it has 1836 times more mass | Launch a proton |

## Simplifications worth knowing

1. **Plane.** Charges and masses are point-like and everything is drawn on a plane; the lines and equipotentials are sections of the real surfaces.
2. **Number of lines.** Convention of 4 per nC and 20 per Earth mass; the Moon has 2 even though it should have less than one.
3. **Earth and Moon, 3 times larger.** Distances are to scale, but the bodies are drawn 3 times larger; near the Earth the plane is stretched so that the surface and the ISS fit.
4. **Ideal plates.** Uniform field between the plates and none outside; edge effects are ignored. The particle enters through the centre.
5. **No gravity in the tube.** The electron’s weight is negligible compared with the electric force.
6. **Released charge.** It stops when it leaves the visible plane.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/campos/) follows the predict, observe and explain pattern. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice format to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| Bachillerato 2 | Activities 1 to 3 (electric field) and Apply what you have learnt (1 and 3) | One 50-minute lesson |
| Bachillerato 2 | Activities 4 to 6 (gravitational and launching), Apply what you have learnt (2, 4 and 5) and Going further | One 50-minute lesson |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: it leaves the line when the line curves (activity 3). b) False: there is a field everywhere (activity 1). c) False: 8.7 N/kg (activity 4). d) False: between two equal charges E = 0 and V ≠ 0 (activity 2). e) True: at each point the field has only one direction |
| Activity 1 | With +4 nC: at 1 cm, 3.6 · 10⁵ N/C; at 2 cm, 9.0 · 10⁴ N/C; at 4 cm, 2.2 · 10⁴ N/C. E · r² is constant: the field falls off with the square of the distance. 16 lines leave. With +4 and −2, 8 lines reach the −2 and the other 8 escape: from far away it looks like a +2 nC charge |
| Activity 2 | With +2 and +2 nC 6.8 cm apart, the field is zero at the midpoint: the two fields are equal and opposite. The potential is not: V = 2 · 8.99 · 10⁹ · 2 · 10⁻⁹ / 0.034 ≈ 1.1 · 10³ V. The lines cross the equipotentials at right angles |
| Activity 3 | With a single charge, the test charge follows the line (it is straight). Between two charges it leaves the line: the force has the direction of the line, but the velocity does not, because of inertia |
| Activity 4 | Surface, 9.8 N/kg; ISS, 8.7 N/kg (89 %); geostationary, 0.22 N/kg. g · r² constant. There is gravity on the ISS: they float because they are falling continuously together with the station |
| Activity 5 | Neutral point 346 000 km from the Earth: g = 0 and V = −1.28 MJ/kg. Surface: V = −62.6 MJ/kg. Work you do from the surface to the neutral point: +61.3 MJ along both paths (that done by gravity, −61.3 MJ). The field is conservative |
| Activity 6 | Electron with 200 V and 2.0 · 10⁷ m/s: 1.1 cm upwards (+ plate) inside and 3.3 cm on the screen. With 400 V it would be deflected 2.2 cm and hits the + plate. The proton (4 · 10⁵ m/s, 200 V) is deflected downwards, 1.5 cm inside and 4.5 cm on the screen. It is a horizontal projectile: x = v · t, y = ½ · a · t² with a = q · E / m |
| Apply what you have learnt | 1) F = 8.99 · 10⁹ · 2 · 10⁻⁶ · 3 · 10⁻⁶ / 0.30² = 0.60 N, attractive. 2) At a height equal to the Earth’s radius, r = 2 · R: g = 9.8 / 4 = 2.45 N/kg. 3) W = q · ΔV = 2 · 10⁻⁹ · (400 − 100) = 6.0 · 10⁻⁷ J (done by you; the field does −6.0 · 10⁻⁷ J). 4) E = 200 / 0.04 = 5.0 · 10³ N/C; F = 1.6 · 10⁻¹⁹ · 5.0 · 10³ = 8.0 · 10⁻¹⁶ N; a = F / m = 8.8 · 10¹⁴ m/s². 5) v = √(2 · 62.6 · 10⁶) = 1.12 · 10⁴ m/s ≈ 11.2 km/s |
| Going further | 1) With 400 V, a = 1.76 · 10¹⁵ m/s²; it reaches the plate (2 cm) at t = √(2 · 0.02 / a) = 4.8 · 10⁻⁹ s, at x = 2.0 · 10⁷ · 4.8 · 10⁻⁹ = 9.5 cm: it hits just before the end. 2) With +4 and −2 nC 8 cm apart, the field is zero outside, on the −2 side: 4 / x² = 2 / (x − 8)² gives x = 27.3 cm from the +4, outside the scene. 3) 16 lines leave +4 and 8 reach −2: the flux is proportional to the enclosed charge (Gauss’s law) |
