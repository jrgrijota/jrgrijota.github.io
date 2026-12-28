# Teacher guide: rate of reaction simulation

## Quick reference

The simulation is a scene showing the reaction A + B → C: a flask with a thermometer and a stopwatch and, beside it, an enlarged model with the molecules colliding. It lets you vary the temperature, the concentration, the catalysts and the shape of the molecules, and it has a mode of its own for watching a single collision. Its main use is at ages 15–16 (Year 11 in the UK, 10th grade in the US), with applications at ages 14–15 and in Chemistry at ages 17–18.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-velocidad-reaccion](https://jrgrijota.github.io/simulacion-velocidad-reaccion/) |
| Year groups | Ages 15–16 (main use), 14–15, Chemistry at ages 17–18; occasional use at ages 13–14 and 16–17 |
| Subject | Physics and Chemistry; Chemistry at ages 17–18 |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install |
| Prior knowledge | The particle model, reactants and products, temperature as a measure of how agitated the particles are |
| Accessibility | Four themes in “Settings” (SimulaCiencia, Dark, Light and High contrast), full screen and messages that screen readers read out |
| Virtual classroom | Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/insertar-en-tu-aula/) |

## How the simulation works

The “Mode” strip in the header chooses between “Reaction”, “Comparison” and “Collision”. The equation A + B → C is always on screen, with A in blue, B in orange and C in green. Catalysts (K) are violet. Every A and every B has a light end, its reactive site. Next to the “Settings” button there is a “?” button with the “How does it work?” help and a “★ Challenges” button.

| Mode | What the teacher controls | What it shows |
| --- | --- | --- |
| Reaction | “Temperature”, from 1 (“Very low”) to 10 (“Maximum”), starting at “Normal (4)”. “Catalysts”, from 0 to 6 (starts at 0). “Molecules A” and “Molecules B”, from 4 to 30 (16 each at the start). The strip “Spherical”, “Simple” (the starting one) and “Complex”. Buttons “▶ Start” (then “❚❚ Pause” and “▶ Resume”) and “↺ Restart” | A flask with a thermometer, a thermostat and a stopwatch; the “Model: how we imagine the molecules”; a status panel with a label (“NO CATALYST”, “1 CATALYST”, “REACTION COMPLETE”…), the “Collisions between A and B”, the count of reactant A, reactant B, product C and catalyst, and “n of N reactions · p %”. Below, the “Reactant converted (%)” graph |
| Comparison | The “Variable being compared” strip: “Catalyst” (the starting one; 0 against 4, range 0–6), “Temperature” (2 against 8, range 1–10), “Concentration” (8 A + 8 B against 24 A + 24 B, range 4–30) and “Shape” (“Spherical” against “Complex”). Each side has its control under its flask; the other three controls stay under “Same in both” | Two flasks with their models, face to face (the left one tagged “◀” and the right one “▶”), a bar of reactions for each side and the two curves overlaid on the graph |
| Collision | “Collision energy”, from 1 (“Gentle”) to 10 (“Strong”), starting at 5. The shape strip. Drag each molecule with the mouse or a finger to turn it. Buttons “▶ Launch” and “↺ Place again” | Two large molecules launched at each other. The panel explains the result (“SUCCESSFUL COLLISION!”, “NOT ENOUGH ENERGY”, “MISALIGNED” or “THEY DO NOT REACT”) and judges the two conditions: “Enough energy” and “Reactive sites head-on”. “Your collisions” keeps the last three launches |

Every reaction starts paused: you have to press “▶ Start”. “↺ Restart” leaves it paused again. Changing “Molecules A”, “Molecules B” or the shape builds a new reaction; changing “Temperature” or “Catalysts” during the reaction changes the gas on the fly. Without a catalyst, the last pairs take a long time to meet (with the starting values, between 1 and 14 minutes to complete the reaction), so there is no need to wait for the end: after 10 s the difference between two cases is already clear.

Four elements support the explanation:

- **The reactive site and the shape.** “Spherical” molecules react on any side; “Simple” ones, at either of their two light ends; “Complex” ones have a single reactive site, hidden among other atoms, and are the hardest to orient. The shape strip is in “Reaction” and “Collision”; in “Comparison” the shape is compared with the “Shape” variable.
- **The “Collisions between A and B”.** A bar splits the collisions since “▶ Start” into “successful”, “low energy” and “misaligned”, and underneath, if there are no catalysts, it reads “n collisions: only p % are successful” (with catalysts it says “Reactions on the catalyst: n”). With the starting values, after 10 s there are about 100 collisions and only about 12 % are successful: roughly 3 in 10 fail through low energy and 6 in 10 through poor orientation. If the temperature is changed, the count starts again.
- **The “Reactant converted (%)” graph.** It shows what percentage of the limiting reactant has reacted at each moment. It rises quickly at first and flattens out as the reactants run out. A green pill, “now: v reactions/s”, gives the average rate over the last 3 s. The “⤢” button (“Enlarge”) enlarges it over the scene; it closes with “✕” or the Esc key. In “Comparison” it overlays the two curves, marks “half” (50 %) and, when one reaches it, the “FASTER!” stamp appears with the time it took and a sentence explaining why. If the side that was expected to lose has won, it says “Chance won this time: press Restart and repeat it.”. The comparison stops by itself when both reactions have finished.
- **The catalyst.** Each K holds one A and one B in its two cavities and makes them react with a lower activation energy. The panel counts the “Reactions on the catalyst” and, at the end, says “The catalyst comes out unchanged.”.

The “How does it work?” panel summarises these ideas. The colour of the flask depends on the amount of C present (A and B are invisible gases and C is a coloured gas), not on the temperature. The stopwatch shows real seconds.

### Challenges and stamp album

The “★ Challenges” button opens five challenges and a “Stamp album” with six stamps. They are saved only in each student’s browser, and “↺ Clear progress” deletes them. If you add retos=1 to the simulation address, the panel opens already unfolded.

| Challenge | What to do |
| --- | --- |
| “Complete a reaction in less than 10 s” | In Reaction, with catalysts. With 6 catalysts and the other starting values it works 9 times out of 10; with 4, a little over half the time |
| “Achieve that time with the temperature at “Low” or below, using catalysts” | Temperature 2 or 1 and 6 catalysts: it works about 7 times out of 10 at temperature 2 |
| “Finish a reaction with some reactant left over (different numbers of A and B) and work out which one was the limiting reactant” | For example 16 A, 10 B and 4 catalysts |
| “In Comparison, find out for each of the four variables which one makes the reaction go faster” | Four stars, one per variable; it counts when the two sides are different and the stamp appears |
| “In Collision, get all three results: successful, low energy and misaligned” | Three stars, one per result |

The stamps are “Successful collision”, “Low energy”, “Misaligned” (the three from Collision mode), “Reaction complete”, “With catalyst” and “Reactant left over”.

## Use in each year group

At ages 14–15 the simulation is used to see the effect of temperature and concentration qualitatively. At ages 15–16 it supports collision theory and the factors that affect the rate. In Chemistry at ages 17–18 it links collision theory with activation energy, the Arrhenius equation, average and instantaneous rate, and catalysts. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

The figures are approximate: the simulation is random and every run gives different values. They were measured over many repeats and the typical values are given. With few molecules a single race can come out the wrong way round, so it is worth repeating it two or three times.

### Ages 13–14: occasional use

*Year 9 in the UK · 8th grade in the US · 2.º ESO in Spain*

There is no content on rate of reaction. “Collision” mode can illustrate “Physical and chemical changes in material systems” and “Introduction to chemical reactions” (block C). Turn each molecule by dragging it until the light ends face each other and press “▶ Launch” with the starting energy (5): “SUCCESSFUL COLLISION!” appears and C forms, made of the atoms of A and B. That is enough to show that a reaction rearranges atoms and forms a new substance.

### Ages 14–15: temperature and concentration

*Year 10 in the UK · 9th grade in the US · 3.º ESO in Spain*

**Curriculum content.** Block C: “Microscopic interpretation of chemical reactions”, “Analysis of the factors that affect chemical reactions: qualitative prediction of how reactions will proceed” and “Qualitative analysis of the influence of temperature and concentration on a chemical reaction”. Block B: “Kinetic-molecular model of matter”. Block A: “Using a range of scientific learning environments and resources, such as the laboratory or virtual environments”.

**Objectives.** Interpret a reaction as collisions between particles that rearrange their atoms. Predict qualitatively the effect of temperature and concentration. Relate temperature to the speed of the particles.

**Teaching sequence (15–20 min).**

1. “Reaction” mode with the starting values: “Normal (4)”, 16 A, 16 B and 0 catalysts. Point out A, B and the reactive site in the model. Ask whether they react every time they collide and press “▶ Start”.
2. After 10 s there are about 100 collisions and about 11 reactions (between 8 and 14), and the “Collisions between A and B” bar shows that only about 1 collision in 8 is successful. Conclude that not every collision produces a reaction.
3. Press “❚❚ Pause” and point to a C molecule in the model: it has the atoms of A and of B. They are rearranged; they do not appear or disappear.
4. Switch to “Comparison” and choose “Temperature”: it sets “Low” (2) against “Intense” (8). Ask for a prediction and press “▶ Start”. After 10 s there are usually about 8 reactions on the left and about 13 on the right, and the “FASTER!” stamp gives “half” in about 8 s against about 1.5 s.
5. Choose “Concentration”: 8 A + 8 B against 24 A + 24 B in identical flasks. After 10 s there are usually about 5 reactions against about 19, and half is reached in about 5 s against about 2 s. More particles in the same space collide more often.
6. Finish with two rules: the higher the temperature and the higher the concentration, the faster the reaction. An everyday example: the fridge keeps food fresh because it slows down its reactions.

### Ages 15–16: collision theory and factors

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block C: “Factors that affect the rate of chemical reactions: understanding how atoms are rearranged by applying models such as collision theory, and making predictions about the most important everyday chemical processes”. Also “An approach to the concept of rate of chemical reaction”, “Mechanism of chemical reactions” and “Factors that affect the rate of a chemical reaction”.

**Objectives.** State the two conditions for a successful collision: enough energy and the right orientation. Explain the effect of temperature, concentration, the shape of the molecules and a catalyst using those conditions. Interpret the rate of reaction as reactions per unit time.

**Teaching sequence (15–20 min).**

1. “Collision” mode with “Simple” and “Collision energy” 5. The molecules start turned at random, never head-on: pressing “▶ Launch” like that gives “MISALIGNED”. Turn them by dragging until the light ends face each other and launch: “SUCCESSFUL COLLISION!” and C appears.
2. Press “↺ Place again” (it keeps the turn) and put A sideways, with its light ends pointing up and down. Launch: “MISALIGNED”, with “Reactive sites head-on” marked with a cross. Define the orientation condition.
3. Orient them head-on again and lower “Collision energy” to 3. Launch: “NOT ENOUGH ENERGY”, and the “Enough energy” bar does not reach the Eₐ mark. Raise it to 4 and launch: successful. Define the energy condition: Eₐ corresponds to a level between 3 and 4 (≈ 4). “Your collisions” keeps the last three results.
4. Try “Spherical” (it does not matter how they are turned: they always react if there is enough energy) and “Complex” (a single reactive site: you have to get it head-on). Relate the shape to the orientation.
5. Switch to “Reaction”. Press “▶ Start” and move “Temperature” from “Low” (2) to “Intense” (8) halfway through the reaction: the collision bar splits differently. At temperature 2 about 6 collisions in 10 fail through low energy; at temperature 8, only 1 in 8.
6. “Comparison” mode with “Catalyst” (the starting variable: 0 against 4). The flask with 4 catalysts usually completes the reaction in about 9 s (between 5 and 25 s); at that moment the other one is usually at about 70 % (between 45 % and 95 %). Go back to “Reaction” with 4 catalysts: the “catalyst” count stays at 4 and the panel says “The catalyst comes out unchanged.”.
7. Read the “Reactant converted (%)” graph: the slope is the rate, large at the start and almost zero at the end, when the reactants run short.

### Ages 16–17: occasional review

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

There is no content on kinetics. The simulation can support the content “Limiting reactant and reactant in excess” (block B). In “Reaction” mode with 16 A, 10 B and 4 catalysts, the reaction stops after about 5 s (between 3 and 9 s) with 10 molecules of C. There are 6 A left unreacted, the panel says “A is left over: the limiting reactant was B.” and the percentage reads 100 %, because it is calculated with respect to the limiting reactant.

### Ages 17–18, Chemistry: chemical kinetics

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

**Curriculum content.** Block B, 2. Chemical kinetics: “Concepts of rate of reaction”, “Collision theory as a microscopic-scale model of chemical reactions. Transition state theory. Activation energy”, “Influence of the reaction conditions on the rate of reaction. The Arrhenius equation” and “Use of catalysts in industrial processes”.

**Objectives.** Tell average rate from instantaneous rate on a concentration–time graph and calculate them with secants and tangents. Interpret the factors in the Arrhenius equation, k = A · e^(−Eₐ/RT), using collision theory. Relate the rate to the concentration of the reactants. Explain the action of a catalyst as an alternative mechanism with a lower activation energy.

**Teaching sequence (15–20 min).**

1. “Reaction” mode with 30 A, 30 B, 4 catalysts and temperature “Normal (4)”. Press “▶ Start” and wait for “REACTION COMPLETE” (about 11 s, between 8 and 16 s). Press “⤢” to enlarge the graph. The graph gives the percentage of reactant converted, x, and the concentration of A is proportional to 100 % − x: it is the concentration–time graph turned upside down.
2. Average rate: the secant between two instants. Between 0 and 2 s, x goes from 0 to about 60 % (between 53 % and 70 %): about 30 %/s, that is, about 9 molecules of A per second. Between 4 and 8 s it goes from about 80 % to about 93 %: about 3 %/s. The average rate depends on the interval chosen.
3. Instantaneous rate: the tangent to the curve at a point. With a ruler held against the screen (or on a printed screenshot), the slope at t = 1 s is around 25 %/s, at t = 3 s around 10 %/s and at t = 6 s around 3 %/s. The slope falls because the reactants are used up: v = −d[A]/dt decreases. The “now: v reactions/s” pill does not match the tangent because it averages the last 3 s (at 3 s it reads about 7 reactions/s, which is about 24 %/s: the average from 0 to 3 s).
4. “Comparison” mode with “Temperature” (“Low” against “Intense”): half is reached in about 8 s against about 1.5 s, about 5 times sooner. Relate it to Arrhenius: in the model, the fraction of pairs of molecules with relative speed above Eₐ is e^(−2.1/T), where T is the level from 1 to 10 (35 % at level 2, 59 % at level 4 and 77 % at level 8). The scene does not draw that fraction; the increase in rate also includes the fact that the molecules collide more often.
5. “Concentration” (8 against 24): tripling the concentration of A and B shortens the time to reach half by about 3 times (about 5.2 s against about 1.8 s). For a second-order reaction with [A]₀ = [B]₀, the half-life is 1 / (k · [A]₀): a result consistent with v = k · [A] · [B].
6. “Collision” mode: with “Simple” and “Collision energy” 10, turn A sideways and launch. “MISALIGNED” even though “Enough energy” is fine. Introduce the steric factor, included in the pre-exponential factor A. The “Enough energy” bar shows Eₐ ≈ 4.
7. “Comparison” with “Catalyst”: the catalyst offers another pathway with a lower activation energy and comes out unchanged. The scene does not draw the energy diagram: draw it on the board, with the profile with and without a catalyst, and point out that the Eₐ of the catalysed pathway is half (2.9 against 5.8). Add that a real catalyst does not usually halve it. Mention the Haber–Bosch process.

## Misconceptions it helps to address

The simulation mainly tackles the idea that it is enough for particles to collide for them to react. Each row gives a common prior idea and how to break it down with the simulation.

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| “Whenever two reactants collide, they react” | Only a small fraction of the collisions react | “Reaction” with the starting values: after 10 s, about 100 collisions between A and B and only about 12 % are successful (“Collisions between A and B” bar) |
| “If the collision is very strong, there is always a reaction” | The right orientation is also needed | “Collision”, “Collision energy” 10 and A sideways: “MISALIGNED” with “Enough energy” correct |
| “Temperature speeds up the reaction only because there are more collisions” | The main effect is that more collisions exceed the activation energy | “Reaction” with “Start” and a change of temperature: the share of “low energy” collisions goes from about 6 in 10 (temperature 2) to 1 in 8 (temperature 8) |
| “In a reaction, atoms disappear or new ones appear” | Atoms are rearranged | A C molecule in the model has the atoms of A and of B |
| “The catalyst is used up or becomes part of the product” | The catalyst is recovered unchanged and acts again | “Reaction” with 4 catalysts: the count stays at 4, C only has atoms of A and B and the panel says “The catalyst comes out unchanged.” |
| “With a catalyst you get more product” | The catalyst only speeds things up; the product is limited by the limiting reactant | “Reaction” with 16 A, 10 B and 4 catalysts: C stops at 10 in about 5 s; without a catalyst it would take much longer, but the limit would be the same |
| “The shape of the molecule does not matter; all that counts is colliding” | The reactive site has to meet head-on, and the more hidden it is, the fewer collisions work | “Comparison” with “Shape” (spherical against complex): after 10 s they are at about 70 % and about 20 % |
| “The rate of reaction is constant until it ends” | The rate falls as the reactants are used up | The “Reactant converted (%)” graph rises quickly at first and flattens out: the slope is the rate |

## Simplifications worth knowing

The simulation puts the two conditions for a successful collision first, and to do so it simplifies the energy, the catalyst and the scale. It is worth knowing about these liberties so as not to reinforce wrong ideas by accident.

1. **The activation energy is a speed threshold.** An A and a B react if their relative speed exceeds a fixed value and, in addition, their reactive sites end up close enough. Kinetic energy is not calculated, and it is not only the component along the line of collision that counts. At ages 17–18 it is worth saying so.
2. **The molecules move in a plane.** The model is two-dimensional: the speeds follow a two-dimensional Maxwell–Boltzmann distribution, slightly trimmed at the ends, and not the three-dimensional one. Its qualitative shape is correct. The scene does not draw it.
3. **Temperature is a scale from 1 to 10.** They are not kelvin or degrees Celsius. The speed grows with the square root of the level, consistent with a mean kinetic energy proportional to T. It is best not to convert the levels into real temperatures.
4. **The catalyst halves the activation energy.** It holds A and B already oriented and makes them react with an Eₐ of 2.9 instead of 5.8, without asking for the orientation. Each catalyst serves one pair at a time, so adding many has a limit. The catalysed pathway depends little on temperature. A real catalyst rarely halves the Eₐ.
5. **The reaction is irreversible, with no energy exchange.** C never breaks down into A and B and no heat is released or absorbed. It cannot be used to explain chemical equilibrium or exothermic and endothermic reactions.
6. **Concentration is the number of molecules in the same flask.** The volume does not change, so “Molecules A” and “Molecules B” are directly relative concentrations. There are no units of concentration or rate (mol/L, mol/(L · s)): the rate is measured as percentage converted per second or reactions per second.
7. **The last molecules take a long time.** With few molecules chance matters: it is normal for two identical races to give different times, and for the last pairs to take minutes to meet without a catalyst. That is why the comparison declares a winner on reaching half, not at the end.
8. **The shape is a model.** “Spherical”, “Simple” and “Complex” only change how many reactive sides the molecule offers and how much tolerance there is in orienting it. They do not represent particular substances.
9. **There is no surface-area control.** The scene does not include the size of solids, although the sawdust and log example in the worksheet uses it as an application of collision theory.
10. **In “Collision” the energy is a step.** Each molecule is launched at a speed proportional to the square root of the level, so the activation energy is exceeded from level 4 upwards (level 3: no; level 4: yes). It is a single collision with a fixed energy, with no distribution of speeds. The turns are chosen at random, but never head-on.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/velocidad-reaccion/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 14–15 (Year 10) | Before you start, activities 1, 3 and 4, questions 1 to 3 of Apply what you have learnt and Review your ideas | One lesson |
| Ages 15–16 (Year 11) | Before you start, activities 1 to 7, Apply what you have learnt, Review your ideas and Self-assessment; activity 8 is optional | One 50–55 minute lesson |
| Ages 17–18, Chemistry (Year 13) | Activities 3, 5 and 7 and Going further (average and instantaneous rate with tangents) | One lesson |

The “Before you start” table collects five prior ideas about reactions. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. The simulation is random: the figures in the answers are a guide and are given with their margin.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | All false. a) Only successful collisions react (activities 1 and 2). b) Atoms are rearranged; they neither appear nor disappear (activity 1). c) Molecules do not grow; they move faster and collide with more energy (activity 3). d) The catalyst is not used up (activity 5). e) The rate falls as the reactants are used up (activity 7) |
| Activity 1 | After 10 s, about 100 collisions and about 11 reactions (between 8 and 14); successful collisions, about 12 % (3 collisions in 10 fail through low energy and 6 in 10 through poor orientation). A molecule C has the atoms of A (blue) and of B (orange): the atoms are rearranged. Not every collision produces a reaction |
| Activity 2 | Case 1: successful. Case 2: “MISALIGNED”, the orientation fails. Case 3: “NOT ENOUGH ENERGY”, the energy fails. Case 4: successful. Conditions: enough energy (at least the activation energy, a level of 4) and the right orientation (the light ends touch) |
| Activity 3 | At temperature 2, about 8 reactions after 10 s and half in about 8 s; at temperature 8, about 13 and half in about 1.5 s. The right-hand side wins almost every time. When heated, the molecules move faster: they collide more often and a larger share of the collisions exceeds the activation energy |
| Activity 4 | About 5 reactions with 8 + 8 and about 19 with 24 + 24. Half is reached in about 5 s against about 2 s. More molecules in the same volume collide more often. Example: concentrated bleach acts faster than diluted bleach |
| Activity 5 | The flask with 4 catalysts reaches 100 % in about 9 s (between 5 and 25 s); at that moment the other one is usually at about 70 % (between 45 % and 95 %). There are 4 catalysts at the start and at the end. The catalyst opens a reaction pathway with a lower activation energy and is recovered at the end of each reaction |
| Activity 6 | After 10 s, the spherical ones are at about 70 % (about 11 reactions) and the complex ones at about 20 % (about 3). Spherical molecules react on any side and almost every collision with enough energy works; complex ones have a single hidden reactive site and most collisions arrive badly oriented |
| Activity 7 | The slope (the rate) is highest at the start and falls almost to zero at the end, when there is no A or B left. It slows down because there are fewer and fewer reactants and they collide less often (lower concentration). With temperature 8 and 2 catalysts, the reaction lasts about 12 s (between 5 and 22 s) |
| Activity 8 | With 6 catalysts and temperature “Normal (4)” it works 9 times out of 10. With the temperature at “Low” (2) it works 7 times out of 10: the catalyst makes up for the cold. If it does not work the first time, just restart. The first two challenges and the “With catalyst” stamp are unlocked |
| Apply what you have learnt | 1) At low temperature the molecules move more slowly and there are fewer successful collisions: the reactions that spoil food are slower. 2) Sawdust has much more surface in contact with oxygen: more collisions. 3) At higher temperature there are more collisions and they are more energetic. 4) It speeds up the reactions that turn toxic gases into less harmful ones; it is not used up, so it does not have to be replaced each time |
| Going further | 1) With 30 A, 30 B and 4 catalysts: x ≈ 60 % at 2 s, ≈ 80 % at 4 s, ≈ 90 % at 6 s and ≈ 93 % at 8 s. Average rate between 0 and 2 s: ≈ 30 %/s (about 9 molecules/s); between 2 and 4 s: ≈ 10 %/s; between 4 and 8 s: ≈ 3 %/s. Tangents: ≈ 25 %/s at 1 s, ≈ 10 %/s at 3 s and ≈ 3 %/s at 6 s. The rate falls because the reactants are used up. The tangent gives the rate at an instant; the secant, the average over an interval. 2) B is limiting: 10 molecules of C form and 6 of A are left over; the percentage reads 100 %. 3) Half is reached about 5 times sooner at temperature 8 than at temperature 2; it does not come only from the fraction with energy above Eₐ, the collision frequency also matters. The catalyst offers a pathway with a lower activation energy, so less energy is needed to react at the same temperature |
