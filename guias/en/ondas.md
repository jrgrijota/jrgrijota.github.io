# Teacher guide: waves simulation

## Quick reference

The waves simulation is a scene in which a vibrator makes a string with a ribbon tied to it, or a steel spring, vibrate, and the wave travels to the right along a 4 m ruler with a stopwatch. It tells transverse waves apart from longitudinal ones, measures the amplitude and the wavelength on the drawing itself, and links period, frequency and wave speed. Ribbon P (or coil P) shows that the wave carries energy but not matter. Its main use is at ages 15–16 (Year 11 in the UK, 10th grade in the US); with the “Ages 16–18” button it also covers wave motion in Physics at ages 17–18.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-ondas](https://jrgrijota.github.io/simulacion-ondas/?lang=en) |
| Year groups | Ages 15–16 and 17–18 (Physics) |
| Subject | Physics and Chemistry (ages 15–16) and Physics (ages 17–18) |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install. On narrow screens the scene stays at the top and, below it in a single column, the controls, the status panel and the energy (or the graphs); a large screen is better for explaining |
| Prior knowledge | For ages 15–16, speed as distance over time and kinetic energy. For ages 17–18, simple harmonic motion and the sine function |
| Accessibility | Four themes in “Settings” (SimulaCiencia, Dark, Light and High contrast), “Pace” “normal”, “half” and “quarter”, full screen and the R key to restart. Changes of mode and what the status panel says are read aloud by screen readers |

## How the simulation works

The screen is a scene with four zones. At the top, the header: the mode strip (“Transverse · string”, “Longitudinal · spring” and “Compare”), the level strip (“Ages 12–16” and “Ages 16–18”), the “?” button with the help “What is a wave?”, “★ Challenges” and the “Settings” gear. Below it, the source row: “Source” with “Continuous wave” and “One pulse”, the “Send a pulse” button, a guide sentence, “Pause” and “Restart”. Then the scene with the ruler and the stopwatch and, at the bottom, three columns: the controls, the status panel and “Energy, yes; matter, no” (ages 12–16) or the two graphs (ages 16–18).

| Mode | What you see |
| --- | --- |
| Transverse · string | A long, taut string with a red ribbon tied to it (ribbon P). On the left, the vibrator moves the end up and down; the string is drawn at true scale over a ruler from 0 to 4 m. Each point goes up and down while the wave travels to the right |
| Longitudinal · spring | A long, soft spring drawn with its coils, and one coil marked in red (coil P). The vibrator pushes and pulls it. The coils move back and forth along the direction of travel and form regions where they are closer together (“compression”, blue veil) and further apart (“rarefaction”, orange veil) |
| Compare | Both at once, with the same source and the same medium: the string at the top and the spring below, with a single P (the ribbon and the coil are at the same distance from the vibrator) |

| Control | Range and starting value | What it does |
| --- | --- | --- |
| “Source”: “Continuous wave” / “One pulse” | Starts on “Continuous wave” | “Send a pulse” is only active with “One pulse”. When you choose “One pulse”, or press “Restart”, a pulse leaves straight away. A pulse is one complete cycle: a crest and a trough (on the spring, a compression and a rarefaction) |
| “Amplitude A” | 0.05 to 0.30 m; starts at 0.20 m | Set by the vibrator. When it changes, the change leaves the source and travels on: for a few seconds the old wave and the new one coexist |
| “Frequency f” | 0.25 to 2.00 Hz; starts at 1.00 Hz | Same as the amplitude. It changes λ, not the speed |
| “Speed v” | 0.5 to 3.0 m/s; starts at 1.50 m/s. Ends labelled “slack string” and “very taut” (on the spring, “soft spring” and “stiff spring”) | Set by the medium. Changing it means changing the string or the spring: the panel tag says “ANOTHER STRING” or “ANOTHER SPRING” and the wave starts again from the vibrator |
| Point P | From 0 to 4 m, in steps of 0.1 m; starts at 0.5 m | You drag ribbon P (or coil P) along the scene. Also with the keyboard: the “Position of point P” control takes focus with the Tab key and moves with the arrow keys |
| “Distance from P to Q · Δx” (ages 16–18 only) | 0 to 3 m, in steps of 0.05 m; starts at 0.75 m | Moves the second point Q away from P. The “λ / 4”, “λ / 2” and “λ” buttons set Δx to that fraction of the wavelength. Q can also be dragged along the scene |
| “Pause” / “Resume” and “Restart” | — | “Restart” leaves the medium at rest and sends the wave out from the source again: you can watch the front (a dashed line labelled “wavefront”) travel to the end of the ruler. The R key does the same |
| “Settings” (gear) | “Pace”: “normal” (starting), “half” or “quarter”. “Show λ, A, crests and troughs” ticked | “Pace” makes the scene run more slowly; the stopwatch always shows the time of the wave, not real time (at “quarter”, 1 s on the stopwatch is 4 s of real time). The box hides or shows the dimension lines and labels. Also: “Full screen” and “Visual theme” |

Elements of the scene and the panel that support the explanation:

- **The dimension lines.** The wavelength is measured between two consecutive crests (or two compressions) and labelled with its value, for example “λ = 1.50 m”. A red arrow marks the amplitude A from the equilibrium line up to a crest. If the wavelength is longer than about 2 m, two crests sometimes do not fit on the ruler and the dimension line is not shown; the value is still in the panel.
- **Ribbon P (or coil P).** It is red, with a dashed line marking its path (from −A to +A). It always returns to its place. When a pulse has just gone past P, the stamp “ENERGY YES, MATTER NO” appears.
- **The status panel.** A coloured tag (“THE WAVE TRAVELS”, “THE WAVE REACHES P”, “THE WHOLE STRING VIBRATES”, “ONE PULSE”, “THE PULSE MOVES ON”, “THE PULSE HAS PASSED P”, “SAME SOURCE, SAME MEDIUM”, “MORE ENERGY”, “λ GETS SHORTER”, “ANOTHER STRING”…) says what is happening and below it explains it in two or three sentences. It reacts to the last control touched.
- **Ages 12–16: bottom of the panel.** A, λ, T, f and v with their units and, below, the calculation v = λ · f with the current values (“1.50 m · 1.00 Hz = 1.50 m/s”). With a pulse, instead of the calculation it says “the pulse is 1.50 m long and lasts 1.00 s”.
- **Ages 12–16: “Energy, yes; matter, no”.** “The wave has travelled” (or “The pulse has travelled”) against “Ribbon P has moved to the right” (which always shows 0 m), and “Energy carried by the wave” (E ∝ A² · f²) as a linear bar with the marks E₀, 4 E₀ and 9 E₀. E₀ is the energy with A = 0.20 m and f = 1.00 Hz, and 9 E₀ is the maximum (A = 0.30 m and f = 2.00 Hz).
- **Ages 16–18: panel.** “Equation (SI)” with numbers (for example, “y(x, t) = 0.20 · sin(6.28 · t − 4.19 · x)”; on the spring, ξ instead of y), the angular frequency ω and the wave number k, and “Phase difference P–Q: Δφ = k · Δx = 4.19 · 0.75 = 3.14 rad = π”. The coloured tag says whether P and Q are “IN PHASE”, “IN ANTIPHASE” or “Q IS DELAYED”, and how long the wave takes to go from P to Q.
- **Ages 16–18: the graphs.** “Displacement – position (snapshot at t = … s)”, a snapshot of the whole wave with P, Q and the λ dimension line, and “Displacement – time”, the last 8 s of P and Q with the T dimension line and a box giving the displacement and the vibration speed of P at that instant with its maximum (“max. A · ω = 1.26”). The ⤢ button on each graph enlarges it over the scene; ✕ or the Esc key puts it back. In “Longitudinal” mode they are called “Displacement – position…” and “Displacement – time” and plot ξ; in “Compare”, “Position: snapshot at t = … s” and “Against time”.
- **The “?” help.** The “What is a wave?” panel gathers four key ideas (“Energy, yes; matter, no.”, transverse and longitudinal, “The source sets A and f; the medium sets v.” and sound), the formulas for the level (T = 1 / f, v = λ · f, E ∝ A² · f²; at ages 16–18, the equation, ω, k, the vibration speed and Δφ = k · Δx) and examples of transverse and longitudinal waves.
- **The challenges.** “★ Challenges” opens five optional challenges: “Make a wave with λ = 0.50 m.”, “Quadruple the energy without touching the frequency.”, “Make the wave reach the end of the ruler in under 2 s.” (you have to touch “Speed v”), “Send a pulse and let it pass P.” (with the “Send a pulse” button) and “(Ages 16–18) Put P and Q in antiphase on the spring.”. Progress is saved only in that browser. There is no album of stamps.

## Use in each year group

At ages 15–16 the simulation works on waves as carriers of energy, the two types of wave and the quantities that describe them. At ages 17–18 it works on oscillation graphs as a function of position and of time, the wave equation, the difference between wave speed and vibration speed, and the phase difference. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 15–16: waves carry energy

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block E: “Recognising the transport of energy by mechanical and electromagnetic waves. Light and sound as waves that transfer energy”. Block A: “Use of scientific language: appropriate handling of different systems of units and their symbols. Use of suitable mathematical tools in different scientific and learning settings”.

**Assessment criteria.** 1.1 (understand and explain everyday physical and chemical phenomena rigorously using the appropriate principles, theories and scientific laws), 1.2 (solve the problems set using the appropriate laws, expressing the results correctly), 2.2 (predict answers that can be tested experimentally or by deduction) and 3.2 (use units and mathematical tools appropriately).

**Objectives.** Explain that a wave is a disturbance that carries energy without carrying matter. Tell transverse and longitudinal waves apart and give examples. Identify the amplitude, the wavelength, the crests and the troughs on a drawing. Link period, frequency, wavelength and speed with T = 1 / f and v = λ · f.

**Teaching sequence (15–20 min).**

1. “Transverse · string” mode, “Source”: “One pulse”. When you choose it a pulse already leaves; “Send a pulse” sends another. Drag ribbon P to the middle of the string (the 2 mark on the ruler) and ask first: will the ribbon travel with the pulse? The pulse goes past and the ribbon moves up, down and back to its place; the stamp “ENERGY YES, MATTER NO” appears. What travels is the disturbance, and the energy with it. In “Energy, yes; matter, no”, “The pulse has travelled” reaches more than 4 m and “Ribbon P has moved to the right” stays at 0 m.
2. Switch to “Continuous wave” and press “Restart”. The front travels at 1.50 m/s and takes about 2.7 s to cover the 4 m (the stopwatch shows it). The panel tag goes through “THE WAVE REACHES P” and “THE WHOLE STRING VIBRATES”; “The wave has travelled” reaches 4.00 m and the ribbon stays at 0 m.
3. Read the dimension lines: amplitude 0.20 m and wavelength 1.50 m, between two crests. For the period, choose “quarter” under “Pace” and watch the stopwatch: ribbon P takes 1.00 s (of the wave; 4 s of real time) to make one complete oscillation. With f = 1.00 Hz, one oscillation per second.
4. Raise “Frequency f” to 2.00 Hz. The change leaves the source: the new, tighter wave travels forward and pushes the old one along. The tag says “λ GETS SHORTER” and the dimension line changes to λ = 0.75 m: double the frequency, half the wavelength. Check in the panel: 0.75 m · 2.00 Hz = 1.50 m/s. The speed has not changed because the medium is the same.
5. Go back to 1.00 Hz and raise “Speed v” to 3.0 m/s. The tag says “ANOTHER STRING” and the wave starts again: λ = 3.00 m. Explain that the speed depends on the medium (a tighter string, sound in air or in water) and the frequency depends on the source.
6. Energy: with A = 0.10 m the bar shows “0.25 E₀”; with A = 0.20 m, “1.00 E₀”. Double the amplitude, four times the energy. Link it to an earthquake or to the volume of a loudspeaker. With f = 2.00 Hz and A = 0.20 m, “4.00 E₀”.
7. “Longitudinal · spring” mode and then “Compare”. The coils of the spring vibrate along the same direction in which the wave travels. The crests and troughs of the string correspond to compressions and rarefactions of the spring, and the wavelength is measured the same way, between two compressions. Open “?” and go over the examples: light is transverse; sound is longitudinal. To finish, suggest the challenges in the list.

### Ages 17–18, Physics: wave motion

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

**Curriculum content.** Block C, “Vibrations and waves”: “Wave motion: oscillation graphs as a function of position and of time, the wave equation that describes it and its relationship with simple harmonic motion. Wave speed and vibration speed. Phase difference. Different types of wave motion in nature”.

**Assessment criteria.** 1.2 (solve problems experimentally and analytically using the principles, laws and theories of physics), 2.1 (analyse and understand how natural systems evolve using models, laws and theories), 3.2 (use units rigorously and draw and interpret graphs that link physical variables) and 5.2 (reproduce physical processes in real or virtual laboratories by changing the variables that govern them).

**Objectives.** Write the equation of a harmonic wave from A, f and v. Interpret the y(x) graph as a snapshot of the wave and the y(t) graph as the simple harmonic motion of one point. Tell wave speed apart from vibration speed. Calculate the phase difference between two points and recognise when they vibrate in phase or in antiphase.

**Teaching sequence (15–20 min).**

1. Press “Ages 16–18” with the starting values (A = 0.20 m, f = 1.00 Hz, v = 1.50 m/s). Work out on the board ω = 2π f = 6.28 rad/s, λ = v / f = 1.50 m and k = 2π / λ = 4.19 rad/m, and check it in “Equation (SI)”: y(x, t) = 0.20 · sin(6.28 · t − 4.19 · x).
2. Compare the two graphs. In “Displacement – position” the distance between two crests is λ; in “Displacement – time” the distance between two maxima of P is T. The ⤢ button enlarges each one. Each point of the medium performs simple harmonic motion; the wave is that motion repeated with a delay.
3. Vibration speed: A ω = 1.26 m/s, different from v = 1.50 m/s. Pause and look at the box on “Displacement – time”: when P passes through the equilibrium position its vibration speed is maximum (“max. A · ω = 1.26”); at a crest it is zero. Raise the amplitude to 0.30 m: v does not change, but the maximum vibration speed becomes 1.88 m/s.
4. Phase difference. With Δx = 0.75 m (λ / 2), “Phase difference P–Q” gives 3.14 rad = π, the tag says “IN ANTIPHASE” and in both graphs P and Q always move in opposite directions. Press “λ”: Δφ = 6.28 rad = 2π, “IN PHASE”, and the curves overlap. With “λ / 4”, Q is a quarter of a period (0.25 s) behind P and Δφ = 1.57 rad (the control shows Δx = 0.38 m, which is 0.375 m rounded).
5. Problem: what is the minimum distance between two points in antiphase if f = 2.00 Hz and v = 3.0 m/s? λ = 1.50 m and Δx = 0.75 m. Enter those values (when v changes the wave starts again) and check it with the “λ / 2” button.
6. “Longitudinal · spring” mode: the graph is now called “Displacement – position” and shows ξ, the displacement along the direction of travel. The compressions are where the ξ(x) curve crosses zero going down. The same equation describes both types of wave; what changes is the direction of the vibration. The challenge “(Ages 16–18) Put P and Q in antiphase on the spring.” is solved with “λ / 2”.

## Misconceptions it helps to address

The simulation mainly tackles the idea that matter travels with the wave and the confusion between the speed of the wave and the speed of the particles. Each row gives the common prior idea and how to challenge it with the simulation.

| Pupils' idea | Correct idea | How to show it |
| --- | --- | --- |
| “The particles travel with the wave” | Each particle oscillates about its position; the disturbance and the energy travel | Drag P to the middle and send a pulse: the ribbon moves up, down and back to its place. The row “Ribbon P has moved to the right” always shows 0 m |
| “If I move the source faster, the wave goes faster” | The speed depends on the medium; the frequency changes the wavelength | Go from 1 to 2 Hz: v stays at 1.50 m/s and λ drops from 1.50 to 0.75 m |
| “A taller wave goes faster or is longer” | The amplitude does not change v or λ; it changes the energy | Raise A from 0.10 to 0.30 m: λ and v stay the same, the energy goes from 0.25 E₀ to 2.25 E₀ |
| “The speed of the wave and the speed of the particles are the same” | They are different: v = λ · f; the vibration has a maximum speed A ω | Ages 16–18: 1.50 m/s against 1.26 m/s, and the second changes with A while the first does not |
| “A longitudinal wave has no wavelength or amplitude” | It has the same quantities: λ between two compressions and A along the direction of travel | “Compare” mode: the same λ dimension line on the string and on the spring |
| “The y(x) graph is the path a particle follows” | y(x) is a snapshot of the whole medium; the motion of one point is y(t) | Compare the two graphs of the 16–18 level and watch how P moves in the scene |
| “A change at the source changes the whole wave at once” | The change takes time to reach each point, because it travels at speed v | Change the frequency with the wave running: for a few seconds the old and new λ coexist |
| “A faster wave is a wave with a higher frequency” | The source sets the frequency and the medium sets the speed | Raise “Speed v” with f fixed: λ grows and f does not change |

## Simplifications worth knowing

The simulation puts a clear view of the wave quantities first. To do so it treats the medium as ideal and chooses scales that can be followed by eye. It is worth knowing these liberties so as not to reinforce wrong ideas by accident.

1. **No damping and no reflections.** The wave loses no energy as it travels and the string (“the string goes on →”) carries on beyond the ruler without sending the wave back: there are no reflected or standing waves. On a real string the wave fades and bounces back from the end.
2. **Slow laboratory scales.** The frequencies (0.25–2 Hz) and speeds (0.5–3 m/s) have been chosen so the wave can be followed by eye. They are reasonable for a long string or spring, but sound in air travels at about 340 m/s and audible frequencies range from 20 to 20,000 Hz.
3. **Reduced spring displacements.** On the spring, when A · k is large, the displacements are drawn at a reduced scale so the coils do not cross, and the scene says so (“Displacements drawn at 72 % so that the coils do not cross”; with A = 0.30 m and f = 1.00 Hz, at 48 %). The λ dimension lines are still exact. The string is drawn at true scale: A is measured with the same ruler as λ.
4. **The energy is relative.** The bar uses E ∝ A² · f² and does not give joules, because the real energy also depends on the mass of the medium and on the speed. It is on a linear scale: double the amplitude, four times the bar; the maximum is 9 E₀ (A = 0.30 m and f = 2.00 Hz).
5. **Changing the speed means changing the medium.** The scene does not stretch the wave that was already travelling: it changes the string (or the spring) and the wave starts again from the vibrator. In reality, a wave that passes into another medium changes speed and wavelength only from the boundary onwards, and the frequency stays the same.
6. **A pulse is one complete cycle.** It always has the shape of a single sine cycle, a crest and a trough (a compression and a rarefaction), with length λ = v / f and duration T = 1 / f. A real pulse can have any shape.
7. **The equation only describes the continuous wave.** While an old wave and a new one coexist, the panel says how far it holds (“Equation (SI): holds up to x = … m, where the last change has reached”); with a pulse, it only holds while the pulse goes past.
8. **The spring and the string share the same wave.** The same motion is drawn as the displacement y(x, t) on the string and the displacement ξ(x, t) on the spring. The shading of compressions and rarefactions comes from that same wave (the deformation of the spring is proportional to the vibration speed divided by v); no pressure is calculated.
9. **It does not deal with the nature of light.** Electromagnetic waves appear only as an example of a transverse wave. Photon energy (E = h f = h c / λ), wave–particle duality and the photoelectric effect belong to ages 17–18 and are covered with the atomic spectra simulation.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/ondas/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted. Activities 4 and 5 suggest an optional challenge from the scene.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 15–16 (Year 11) | The whole worksheet except Going further | One 50–55 minute lesson, or two if the problems are done in class |
| Ages 17–18, Physics (Year 13) | Activities 3 and 5 as revision, and Going further | One lesson |

The “Before you start” table collects five prior ideas about waves. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. When the frequency changes, the new wave takes a few seconds to fill the string: wait until it reaches the end before reading λ on the drawing. With λ = 3.00 m (0.50 Hz, or 3.0 m/s with 1.00 Hz) the dimension line sometimes does not fit on the ruler: read the value in the panel.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | All false. a) Each piece of string oscillates and returns to its place (activity 1). b) The speed depends on the medium; moving the source faster makes the wavelength shorter (activity 3). c) The amplitude does not change the speed; it changes the energy (activity 5). d) It has λ between two compressions and an amplitude along the direction of travel (activity 6). e) The water goes up and down; what reaches the beach is energy (activity 1 and problem 4) |
| Activity 1 | Ribbon P goes up, down and back to its place; “Ribbon P has moved to the right” shows 0 m. The pulse reaches the end of the string (“The pulse has travelled” goes past 4 m) and the stamp “ENERGY YES, MATTER NO” appears. The disturbance travels and, with it, the energy. A wave is a disturbance that travels through a medium and carries energy without carrying matter |
| Activity 2 | A = 0.20 m (from the equilibrium line to a crest); λ = 1.50 m (between two crests); T = 1.00 s (one oscillation of P; at “quarter” it takes 4 s of real time); f = 1.00 Hz; v = 1.50 m/s (the front takes about 2.7 s to travel the 4 m). T = 1 / 1.00 = 1.00 s and v = 1.50 · 1.00 = 1.50 m/s. 1 Hz is one oscillation every second |
| Activity 3 | 0.50 Hz: T = 2.00 s, λ = 3.00 m. 1.00 Hz: T = 1.00 s, λ = 1.50 m. 2.00 Hz: T = 0.50 s, λ = 0.75 m. v = 1.50 m/s and λ · f = 1.50 m/s in all three cases. The speed does not change; the higher the frequency, the shorter the wavelength. The change starts at the source and travels at the speed of the wave, so for a few seconds the old wave and the new one are both on the string |
| Activity 4 | λ = 1.00 m at 1.0 m/s, 1.50 m at 1.5 m/s and 3.00 m at 3.0 m/s. The source sets the frequency (and the period); the medium sets the speed; the wavelength depends on both. Examples: sound going from air into water travels faster; light going from air into glass travels more slowly; a wave reaching shallow water. Challenge: λ = v / f = 0.50 m, for example with f = 2.00 Hz and v = 1.0 m/s, or with f = 1.00 Hz and v = 0.5 m/s |
| Activity 5 | v = 1.50 m/s in every case. λ = 1.50 m at 1.00 Hz and 0.75 m at 2.00 Hz. Energy: 0.25 E₀ with 0.10 m, 1.00 E₀ with 0.20 m, 2.25 E₀ with 0.30 m and 4.00 E₀ with 2.00 Hz. The amplitude does not change v or λ: it changes the energy, which is proportional to A² · f². Doubling the amplitude multiplies the energy by four: a louder loudspeaker moves the air more; an earthquake with a larger amplitude does much more damage. Challenge: the amplitude has to go from 0.10 to 0.20 m (double) with f = 1.00 Hz |
| Activity 6 | String: the particles vibrate up and down, perpendicular to the direction the wave travels. Spring: they vibrate backwards and forwards, in the same direction as the wave travels. Crests correspond to compressions (particles close together) and troughs to rarefactions (spread out). λ = 1.50 m in both. Sound: longitudinal. Light: transverse. Skipping rope: transverse. Spring being stretched and compressed: longitudinal |
| Apply what you have learnt | 1) T = 1 / 5 = 0.20 s; v = 0.40 · 5 = 2.0 m/s. 2) λ = 340 / 440 ≈ 0.77 m. 3) f = 10 / 20 s = 0.5 Hz; T = 2 s; v = 3 · 0.5 = 1.5 m/s. 4) The wave is a disturbance that carries energy, not water: the boat, like each particle of water, goes up and down around its position |
| Going further | 1) ω = 2π · 1 = 6.28 rad/s; λ = 1.50 m; k = 2π / 1.50 = 4.19 rad/m; y(x, t) = 0.20 · sin(6.28 · t − 4.19 · x) (SI). 2) A · ω = 0.20 · 6.28 = 1.26 m/s, different from v = 1.50 m/s. With A = 0.30 m, A · ω = 1.88 m/s and v does not change. 3) “λ / 2”: Δφ = π rad = 3.14 rad, in antiphase, opposite curves. “λ”: Δφ = 2π rad = 6.28 rad (equivalent to 0), in phase, curves on top of each other |
