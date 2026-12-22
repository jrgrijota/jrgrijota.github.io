# Teacher guide: atomic models simulation

## Quick reference

The simulation reproduces Geiger and Marsden's experiment (1909) seen from above: a source fires alpha particles at a metal foil and the predictions of Thomson and Rutherford are compared with what is seen on a screen that flashes. Its main use is at ages 13–14 (Year 9 in the UK, 8th grade in the US), with applications at ages 14–15 and 15–16 and in Physics at ages 17–18.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-modelos](https://jrgrijota.github.io/simulacion-modelos/) |
| Year groups | Ages 13–14 (main use), 14–15, 15–16, Physics at ages 17–18; occasional review in Chemistry at ages 17–18 |
| Subject | Physics and Chemistry |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install |
| Prior knowledge | The atom is made of protons, neutrons and electrons; like charges repel; at ages 16–18, Coulomb's law and electric potential energy |
| Accessibility | Four themes in the cogwheel (“SimulaCiencia”, “Dark”, “Light” and “High contrast”), full screen, keyboard (↑ and ↓ move the crosshair and Enter fires) and messages that screen readers read out |

## How the simulation works

The screen is a scene with three parts: on the left, the vacuum chamber seen from above, with the α source, the metal foil and the green screen that flashes each time an α particle arrives, and the firing controls below it; in the centre, the model circle, which shows what we imagine is happening inside the foil; on the right, the panel that explains what is going on. Below there is a strip of paper with the graph “Deflection angle · how many α particles reach each angle”. In the header, the “Thomson” / “Rutherford” switch chooses the model; in the row below, “Foil” chooses the metal. The starting set-up is Rutherford, “Gold” (Z = 79), “See an atom”, “Stream” running, “Speed of the α” 10.0 and “Rate” 20 α/s.

| Control | What the teacher controls | What it shows |
| --- | --- | --- |
| “Thomson” / “Rutherford” switch (header) | The atom model. Changing it resets the count | “Thomson”: a sphere of positive charge with the electrons stuck in it, in rotating rings, and the label “SPREAD-OUT CHARGE”. “Rutherford”: a tiny nucleus with the electrons in shells around it and the label “TINY NUCLEUS” |
| “Foil” | “Gold” (Z = 79), “Silver” (47), “Copper” (29) and “Aluminium” (13). “Other element” opens the “Atomic number (Z)” slider, from 1 to 118, which shows number and name, for example “79 · Gold”. Changing the element resets the count | The nucleus changes charge. The larger Z is, the larger the isolated atom is drawn (radius from 80 to 195 units) |
| “See the foil” / “See an atom” | The zoom of the model circle | “See an atom”: a single enlarged atom, with its electrons and the paths of the α particles. “See the foil”: many small atoms in 3 columns, with the α particles passing between them. Changing the view resets the count |
| “How to fire”: “One by one” | “Height of the shot”, from −1.00 to 1.00 (it starts at 0.00, the height of the centre), and the “▶ Fire α” button. You can also drag the crosshair over the model circle, or tap the circle to move it there; a tap on the crosshair, without dragging, fires. With the canvas selected, ↑ and ↓ move the crosshair (with Shift, in bigger steps) and Enter fires | Each shot is one α particle at that height. The panel says how far it was deflected (“Last α”). The height is the distance from the centre of the atom: −0.30 and 0.30 give the same result, one above and one below |
| “How to fire”: “Stream” | The “❚❚ Stop” / “▶ Fire” button and the “Rate”, from 1 to 60 α/s (it starts at 20) | A stream of α particles at random heights. In “See the foil” they arrive on many atoms; in “See an atom”, on a single atom |
| “Speed of the α” | From 4.0 to 16.0 in steps of 0.5 (it starts at 10.0); it applies to both modes | Faster α particles, with more kinetic energy (proportional to the square of the speed), are deflected less |
| “↺ Reset” | Clears the particles, the count and the graph | The graph goes back to zero |

Four elements underpin the explanation:

- **The paths and the flashes.** The α particles cannot be seen in the apparatus: you only see the flash they make when they reach the green screen (up to 40 at a time, each lasting a little over a second and leaving a faint mark). In the model circle you see the α particles in flight with their trails, and the last 8 paths stay drawn for about 9 seconds, getting fainter. You can see the α particle curve before it reaches the nucleus, without touching it.
- **The panel on the right.** At the top, the model label and a sentence explaining the last thing that happened. Below, “What the α particles do”, with the total (“n α”) and three rows with count and percentage: “Pass almost straight” (less than 10°), “Are deflected” (from 10° to 90°) and “Come back” (more than 90°). At the bottom, “Last α” gives the angle of the last particle (with one decimal if it is under 10°) and whether it “passes almost straight”, “is deflected” or “comes back”.
- **The graph.** It has 18 bars of 10° between 0° and 180°: the first is light blue, those up to 90° are orange and those over 90° are red. The first bar is cut off when it goes off the scale (“← first bar cut off”) and the percentage at the top adjusts by itself (10, 20, 50 or 100 %). Hovering over a bar (or tapping it) shows, for example, “0°–10° · 436 α · 87 %”. The “⤢” button (“Enlarge”) enlarges it over the scene and writes the percentage on each bar; “✕” or the Esc key puts it back. When you change model (with at least 20 α particles counted), what the other model gave stays as a grey dashed outline labelled “Thomson's result” or “Rutherford's result”, for comparison. Changing the element clears that outline.
- **The key moment: “IT COMES BACK!”.** When an α particle is deflected by more than 90°, a red stamp appears saying “IT COMES BACK!” and “deflected 169°, without touching the nucleus”, the red bar lights up and the panel explains that the electric repulsion slowed it down and sent it back. With “One by one” it appears on every shot that comes back; with “Stream”, on the first α particle that comes back and again if you change the energy.

The simulation also has a help panel (“?”, “What are we looking at?”) with the key ideas and five optional challenges (“★ Challenges”): “Hit the nucleus” (with “One by one”, an α particle that comes back), “Almost back” (an α particle deflected by more than 170°), “Thomson put to the test” (500 α particles with Thomson and none above 5°), “Light and heavy” (the same shot that comes back with gold does not come back with hydrogen) and “Full speed” (at the same height, with more energy the α particle is deflected less). There is no album of stamps. What has been achieved is saved only in that browser, it can be cleared with “↺ Clear achievements”, and challenges only count if someone touches the scene: a link with settings does not complete them. The cogwheel (“Settings”) offers “Full screen”, “Visual theme” (“SimulaCiencia”, “Dark”, which is the starting one, “Light” and “High contrast”), the colours of “α path”, “Protons”, “Neutrons” and “Electrons”, and the “Electron size” (from 1 to 10, starting at 2).

### Reference values

Measured in the scene with “Rutherford”, “See an atom” and “Speed of the α” 10.0, unless stated otherwise. With “One by one” the result is always the same for the same height. The slider starts at −0.004 (it reads 0.00): with exactly 0.00, gold would send the α particle back at 180°.

| Situation | Deflection |
| --- | --- |
| Gold, height 0.00 / 0.05 / 0.10 / 0.20 / 0.30 / 0.50 / 0.80 | 169° / 76° / 41° / 19° / 12° / 5.5° / 2.2° |
| Height 0.00, Z = 1 / 6 / 13 / 14 / 29 / 47 / 79 / 118 | 6° / 58° / 117° / 122° / 151° / 162° / 169° / 172° |
| Gold, height 0.05, “Speed of the α” 4 / 8 / 10 / 16 | 148° / 98° / 76° / 36° |
| “Thomson”, “See an atom”, any height | Under 2° with gold at energy 10; at most 4.3° (Z = 118, energy 4) |

With “Stream” in “See the foil” and 500 α particles or more (they vary by a couple of points from one run to the next):

| Model and situation | “Pass almost straight” | “Are deflected” | “Come back” |
| --- | --- | --- | --- |
| “Thomson”, any metal | 100 % | 0 % | 0 % |
| “Rutherford”, gold, energy 10 | 88 % | 9 % | 3–4 % |
| “Rutherford”, gold, energy 4 | 88 % | 0.4 % | 12 % |
| “Rutherford”, gold, energy 16 | 87 % | 11 % | 1.6 % |
| “Rutherford”, Z = 14, energy 10 | 88 % | 9 % | 3 % |
| “Rutherford”, Z = 1, energy 10 | 100 % | 0 % | 0 % |

In the “Rutherford” foil the deflected α particles are not spread over all the bars: with gold and energy 10 almost all fall in the 70°–80° bar (8–9 %) and the rest above 150°. With Z = 14 the main bar is 20°–40°. With “See an atom” and “Stream” most also go straight through (80 % with gold), but more are deflected (16 %).

## Use in each year group

At ages 13–14 the simulation is used to present the Thomson and Rutherford models and the experiment that tells them apart. At ages 14–15 it supports atomic structure and the electric force between charges. At ages 15–16 it fits the historical development of the models and the analysis of data. In Physics at ages 17–18 it is used to apply Coulomb's law, Gauss's law and conservation of energy. At ages 16–17 there is no content where it fits. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 13–14: from Thomson to Rutherford

*Year 9 in the UK · 8th grade in the US · 2.º ESO in Spain*

**Curriculum content.** Block B: “Atomic structure: presentation of the historical development of atomic models”, “The first atomic models: the Thomson model and the Rutherford model” and “Atomic numbers”. Block A: “formulating hypotheses and testing them experimentally” and “the laboratory and virtual environments”.

**Objectives.** Describe the Thomson and Rutherford models. Understand that an experiment can rule out a model. Recognise that the atom is almost empty and has a small, positively charged nucleus.

**Teaching sequence (15–20 min).**

1. Press “Thomson” in the header and “One by one”. “Gold” (Z = 79) and “See an atom” stay selected. Describe the drawing: a sphere of positive charge with electrons embedded in it, the “plum pudding”. Explain that the source fires alpha particles, with positive charge, and that they cannot be seen: you only see the flash when they reach the green screen.
2. Ask what will happen to an α fired at this atom. Change the “Height of the shot” and press “▶ Fire α” several times: they all pass almost straight through, deflected by 2° at most (“Last α”). The panel says “SPREAD-OUT CHARGE”.
3. Try “Silver”, “Copper” and “Aluminium”, or “Other element” with Z = 118: they still pass almost straight through, always below 5°.
4. Press “See the foil” and “Stream”, raise the “Rate” to 60 and wait for about 500 α particles (n = 500 on the graph). With Thomson every particle falls in the first bar (0°–10°) and the panel shows 100 % under “Pass almost straight”.
5. Press “Rutherford” without touching anything else and wait for another 500 α particles. Almost 9 out of 10 are still in the first bar, but red bars appear and the “IT COMES BACK!” stamp: a few α particles bounce back towards the source. The grey dashed outline reminds you of what Thomson gave.
6. Go back to “See an atom” and “One by one”, with Rutherford and gold. Fire at height 0.00: the α comes back. Fire at height 0.80: it goes almost straight through. Conclude that there is a tiny, positive nucleus and a lot of empty space.

### Ages 14–15: atomic structure and the electric force

*Year 10 in the UK · 9th grade in the US · 3.º ESO in Spain*

**Curriculum content.** Block B: “Atomic structure of matter”. Block E: “The electrical nature of matter” and “The electric force: similarities and differences with the gravitational force”. Block A: “Recording data and results using tables, graphs and mathematical expressions”.

**Objectives.** Place protons and neutrons in the nucleus and electrons around it. Explain the deflection of the α particles as electric repulsion at a distance. Relate the strength of the repulsion to the charge of the nucleus and to the speed of the particle.

**Teaching sequence (15–20 min).**

1. “Rutherford”, “See an atom” and “One by one”. Press “Other element” and set Z = 14 (“14 · Silicon”). Point out protons (red), neutrons (grey) and electrons in the key under the circle. Remind students that the α has two protons and two neutrons, as its drawing shows. Warn them that the nucleus is drawn huge.
2. Fire an α at height 0.03. Point out that the path curves before it reaches the nucleus: the electric force acts at a distance, without contact (a deflection of about 28°). Compare with gravity, which only attracts.
3. Lower Z to 1 (“1 · Hydrogen”) and fire at height 0.00: the deflection is no more than about 6°. With Z = 14 it is deflected by about 122°; with “Gold” (Z = 79), it bounces back (about 169°). More protons, more charge, more repulsion.
4. With gold, fire from the same height, 0.05, with “Speed of the α” 4, 10 and 16. The deflection falls from about 148° to about 76° and about 36°.
5. Switch to “See the foil” with “Stream” and compare Z = 1, Z = 14 and Z = 79 (each change of element resets the count). With Z = 1 everything falls in the first bar. With Z = 14 the deflected ones group around 20°–40°; with Z = 79, around 70°–80°, and the red bars appear. Write on the board the percentage of the first bar and the main bar of the deflected ones.

### Ages 15–16: the development of atomic models

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block B: “Atomic models: historical development of the main classical and quantum atomic models and description of the subatomic particles” and “Development of atomic models up to the Bohr–Sommerfeld model”. Block A: “Scientific research. Measurement and its error. Analysis of experimental data” and “Appreciating scientific culture and the role of scientists in the main historical and current milestones of physics and chemistry”. Block E: “Kinetic energy and potential energy”.

**Objectives.** Explain the Geiger–Marsden experiment as a test of a hypothesis. Interpret a distribution of angles. Justify why the nuclear model replaces Thomson's model and which problems it leaves open for Bohr.

**Teaching sequence (15–20 min).**

1. “Thomson”, “See the foil”, gold, “Stream” and “Rate” 60. State the hypothesis: if Thomson is right, all the α particles will pass almost straight through.
2. Wait for about 500 α particles (n = 500, top right of the graph). They all fall in the 0°–10° bar and the panel shows 100 % under “Pass almost straight”. That is the model's prediction. The “⤢” button enlarges the graph and shows the percentage of each bar.
3. Press “Rutherford”. Hover over the bars: the first has around 88 % and the red ones add up to around 4 %. Explain that Geiger and Marsden saw bounces that Thomson could not explain, although far fewer: 1 in 8000 (the graph itself warns that more come back here).
4. Press “See an atom” and “One by one”. Explain that the deflection depends on how close the α passes to the nucleus: with gold, 169° at height 0.00, 41° at 0.10 and 2° at 0.80. This is how it was deduced that the nucleus is tiny.
5. With height 0.05, move “Speed of the α” from 4 to 16: the deflection goes from about 148° to about 36°. The control sets the speed; kinetic energy grows with v², so at 16 it is 16 times greater than at 4 and the α is deflected far less.
6. Point out that the simulation draws the electrons in shells (2, 8, 18, 32, 18 and 1 in gold). That was not part of Rutherford's model: it is the later contribution of Bohr and Sommerfeld.

### Ages 17–18, Physics: electric field and potential

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

**Curriculum content.** Block B: “Electric field strength for discrete and continuous charge distributions. Coulomb's law”, “Gauss's theorem. Applications to a charged sphere and sheet” and “Electric potential created by one or more charges”. Block D: “The atomic nucleus: nuclear forces and binding energy” and “Types of radiation and radioactive decay”.

**Objectives.** Apply Gauss's theorem to the Thomson sphere and Coulomb's law to the nucleus. Calculate the distance of closest approach using conservation of energy. Relate the deflection angle to the impact parameter.

**Teaching sequence (15–20 min).**

1. “Thomson”, “See an atom”, gold. Apply Gauss's law to the charged sphere: inside, the field grows with r; outside, it falls as 1/r². The maximum field is at the surface and it is weak. The α particles are barely deflected (under 2°).
2. Press “Rutherford” with the same Z. All the charge is in a much smaller radius, and near the nucleus the field is enormous. Fire at height 0.00: the α bounces back and the “IT COMES BACK!” stamp appears.
3. Head-on collision: with ½ m v² = k q Q / r_min, quadrupling the energy reduces r_min to a quarter. To quadruple it you have to double the speed: “Speed of the α” 8 and then 16. At height 0.02 the trail passes about 20 units from the nucleus at 8 and about 9 at 16 (the unit is that of the drawing, where the gold atom measures 177). The reduction is somewhat less than 1/4 because in the simulation the force vanishes beyond 1.2 atomic radii.
4. With energy 10, fire α particles closer and closer to the nucleus, halving the height each time: 0.20, 0.10 and 0.05. The deflections are about 19°, 41° and 76°. The cotangent of θ/2 (5.9, 2.7 and 1.3) roughly halves each time the impact parameter is halved, as Rutherford predicts.
5. Mention that the α source is a radioactive emitter (the help says “a radium source”) and that the α is a helium nucleus. If the α were to touch the nucleus, the nuclear force would act, which the simulation does not include.

### Ages 17–18, Chemistry: occasional review

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

There is no specific content on Thomson and Rutherford. The simulation can open block A when dealing with “Atomic spectra as the reason the atomic model needed revising. Relevance of this phenomenon in the context of the historical development of the atomic model”. “See the foil” with “Rutherford” is enough to recall the nuclear model. Then ask what it does not explain: the stability of the atom and spectra.

## Misconceptions it helps to address

The simulation mainly tackles the idea of a solid atom and the idea that particles are only deflected when they collide. Each row gives the common prior idea and how to take it apart with the simulation.

| Student idea | Correct idea | How to show it |
| --- | --- | --- |
| “The atom is a solid little ball, full of matter” | The atom is almost all empty space, with a very small nucleus | “Rutherford”, “See the foil”, gold, “Stream”: almost 9 out of 10 α particles go through the foil without being deflected by more than 10° (“Pass almost straight”) |
| “The α particle bounces because it hits the nucleus, like a billiard ball” | The electric repulsion acts at a distance and curves the path before it gets there | “Rutherford”, “See an atom”, gold, “One by one”: fire at height 0.05 and see that the trail curves far from the nucleus. The panel says so: “It did not touch the nucleus” |
| “The α particles are deflected when they hit the electrons” | Electrons have very little mass and barely deflect the α | “Thomson”, “See an atom”, “Other element” with Z = 118: the α goes through all the rings of electrons and carries on almost straight (under 5°) |
| “If the model is changed, it is because the old one was silly” | A model is replaced when an experiment contradicts its prediction | “Thomson”, “See the foil”: everything in the first bar. Press “Rutherford”: red bars appear that Thomson cannot explain, and the dashed outline keeps what Thomson gave |
| “The nucleus takes up a good part of the atom” | The nucleus is tiny: that is why bounces are rare | “Rutherford”, “See an atom”, gold: only α particles fired almost level with the nucleus bounce; at height 0.50 the deflection is about 5° and at 0.80, about 2° |
| “All α particles are deflected the same, whatever the atom or their speed” | Deflection grows with the charge of the nucleus and falls with the energy of the α | “Rutherford”, “See an atom”, height 0.00: Z = 1 (about 6°) and gold (bounces). Then, with gold and height 0.05, “Speed of the α” 4 and 16 |
| “The α particle is like an electron” | The α is a helium nucleus, with two protons and two neutrons and positive charge | Point to an α in flight: it is drawn with two red dots (protons) and two grey ones (neutrons). Compare it with the blue electrons of the atom |

## Simplifications worth knowing

The simulation prioritises the qualitative contrast between the two models, and to do so it exaggerates sizes and frequencies. It is worth knowing these liberties so as not to reinforce incorrect ideas by accident.

1. **The nucleus is hugely enlarged.** In the drawing the nucleus is about 15 times smaller than the gold atom; in reality it is about 100 000 times smaller. The model circle itself warns: “Nucleus drawn huge: to scale it would be invisible”. Say so whenever sizes come up.
2. **The bounces are exaggerated.** In the Rutherford foil with gold and energy 10, about 3 or 4 in every 100 α particles are deflected by more than 90°. Geiger and Marsden counted one in 8000; at that rate no bounce would be seen in class. The graph warns: “Here more α particles come back than in reality (1 in 8000) so that you can see them”.
3. **The foil is only 3 atoms thick.** The label talks about “over a thousand atoms thick”, but the calculation uses 3 columns of atoms, and each α only feels the nearest atom. Also, in the Rutherford foil the force only acts if the α passes within about one unit of the nucleus, so the deflected particles do not follow the real Rutherford curve (1/sin⁴(θ/2)): they pile up in one bar (70°–80° with gold) and in the red ones.
4. **Each model uses a different force constant.** Rutherford uses a constant 5 times larger than Thomson (40 000 against 8000). Thomson also has a cap on the total force, which depends on the speed of the α and ensures deflections under 5°. At ages 16–18 it is worth saying that the comparison is qualitative.
5. **Thomson's cap is artificial.** Deflections are “always under 5°” for any Z and energy (at most 4.3°, with Z = 118 and energy 4) because the force is deliberately limited. In the real Thomson model the deflections per atom were even smaller, a fraction of a degree.
6. **The screen has a gap.** Next to the source the green screen is left open, about 16° above and below. An α deflected by more than about 164° leaves no flash or mark, although it is still counted in the panel and on the graph. In the real experiment, measurements were not made in all directions at once: the microscope used to count the flashes was moved.
7. **The nucleus is “soft” and there is no nuclear force.** The force is smoothed near the centre and vanishes beyond 1.2 atomic radii, and the energy is measured in simulation units, not in MeV. An α fired exactly at the centre of an atom with low Z and plenty of energy goes straight through without being deflected (with Z = 1 and exactly 0.00 height, 0°).
8. **The nucleus and the shells are not exact.** The nucleus is drawn with at most 34 nucleons, mixed at random between red and grey, so you cannot count Z protons and Z neutrons (real gold has 118 neutrons). The electrons are shared out in shells following the real filling order (2, 8, 18, 32, 18 and 1 in gold), which is an idea from Bohr and quantum mechanics, not from Rutherford. From age 15 it is worth pointing out the anachronism.
9. **The electrons almost never collide.** The mass of the α is 7350 times that of the electron, close to the real value of about 7300. But its collision radius is tiny and collisions practically never happen. In the Rutherford model the electrons exert no force on the α.
10. **The speed of the α has no units.** The control runs from 4 to 16 and sets the launch speed; kinetic energy is proportional to its square. A real 5 MeV α is about 15 000 km/s, but that is not shown.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/modelos/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted. Students read the angles under “Last α” and the percentages in the panel on the right, and set the height of the shot with “Height of the shot”. If there is time left, the five challenges under “★ Challenges” make a good finish.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 13–14 (Year 9) | Before you start, activities 1 to 3, questions 1 to 3 of Apply what you have learnt, Review your ideas and Self-assessment | One lesson |
| Ages 14–15 (Year 10) | Activities 3 to 6 and Apply what you have learnt | One lesson |
| Ages 15–16 (Year 11) | Before you start, activities 1 to 6, Apply what you have learnt, Review your ideas and Self-assessment | One 50–55 minute lesson |
| Ages 17–18, Physics (Year 13) | Activities 3 and 5 and Going further | 30 minutes |

The “Before you start” table collects five of the prior ideas from the misconceptions table. It is best not to correct it at the beginning: students come back to it in “Review your ideas”.

### Answers

The angles depend on the height used; those below are for 0.00, 0.05 and 0.80 in activity 3, 0.00 in activity 4 and 0.05 in activity 5. If students use heights close to those, the results will be similar.

| Section | Answer |
| --- | --- |
| Before you start | All false. a) The atom is almost all empty space (activities 2 and 3). b) Electric repulsion acts at a distance and bends the path before the particle gets there (activity 3). c) The nucleus is tiny (activity 3). d) A model is changed when an experiment contradicts its prediction (activity 2). e) The deflection depends on the charge of the nucleus and on the speed (activities 4 and 5) |
| Activity 1 | All of them go through the atom, with deflections of less than 2° (1.4° at most); none comes back. The positive charge is spread over a large sphere and its effect is weak everywhere |
| Activity 2 | Thomson: 100 % under “Pass almost straight” (first bar) and 0 % under “Come back”. Rutherford: around 88 % under “Pass almost straight”, around 9 % under “Are deflected” and 3–4 % under “Come back” (red bars). Thomson's model cannot explain any bounce-back; a very concentrated positive charge is needed (in the real experiment about 1 in 8000 bounced back) |
| Activity 3 | At height 0.00 it comes back (about 169°); at 0.05 it curves sharply (about 76°); at 0.80 it goes almost straight through (about 2°). It does not touch the nucleus: it is deflected by the electric repulsion between positive charges, which acts at a distance. Almost all go straight through because the atom is almost all empty space and the nucleus is tiny |
| Activity 4 | Z = 1: small deflection (about 6°). Z = 14: large deflection (about 122°). Z = 79: it bounces back (about 169°). More protons, more positive charge and more repulsion |
| Activity 5 | Energy 4: large (about 148°). 10: medium (about 76°). 16: small (about 36°). With more kinetic energy, the α goes faster, so the repulsion has less time and less effect in bending its path |
| Activity 6 | Nucleus: protons (red) and neutrons (grey), very close together; silicon has 14 protons and, in the commonest isotope, 14 neutrons, but the drawing does not let you count them. Shells: 14 electrons in three shells of 2, 8 and 4. Bohr (1913): electrons can only be in certain orbits or energy levels; this makes the atom stable and explains spectra |
| Apply what you have learnt | 1) Thomson: positive sphere with electrons embedded in it. Rutherford: tiny positive nucleus in the centre with electrons around it. 2) About 1000 m (1 km) in radius: like a marble at the centre of a circle 2 km across. 3) Thomson's model explained what was known at the time; it was replaced when a new experiment contradicted it, which is how science moves forward. 4) They would be attracted by the nucleus: they would also be deflected near it, but curving towards it |
| Going further | 1) r<sub>min</sub> falls to a quarter; to quadruple the energy you have to double the speed (from 8 to 16 on the control). In the simulation the trail passes clearly closer to the nucleus at 16 than at 8. 2) r<sub>min</sub> = 9 · 10⁹ · (2 · 1.6 · 10⁻¹⁹) · (79 · 1.6 · 10⁻¹⁹) / (5 · 10⁶ · 1.6 · 10⁻¹⁹ J) ≈ 4.5 · 10⁻¹⁴ m |
