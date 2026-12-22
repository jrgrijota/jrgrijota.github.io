# Teacher guide: Archimedes' principle simulation

## Quick reference

The Archimedes' principle simulation drops a block (or Archimedes himself) into a glass tank and calculates its weight, the upthrust and the net force at every instant. Next to the tank it draws the forces to scale and the liquid the block displaces. Its main use is at ages 15–16 (Year 11 in the UK, 10th grade in the US), with an application at ages 14–15 to the study of forces and resultants.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-arquimedes](https://jrgrijota.github.io/simulacion-arquimedes/) |
| Year groups | Ages 15–16 (main use), 14–15; occasional use at ages 13–14 and 16–17 |
| Subject | Physics and Chemistry |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install |
| Prior knowledge | Density (ρ = m / V), weight (P = m · g), force as a quantity with a direction |
| Accessibility | Four themes under “⚙” (SimulaCiencia, Dark, Light and High contrast), full screen, keyboard (S to drop again, F for the forces, up and down arrows to hold the block) and messages read out by screen readers |

## How the simulation works

The screen is a scene with three parts: on the left, the glass tank with the block and, below it, the controls; in the middle, the paper with the forces drawn to scale; on the right, the status panel with the calculations. Underneath there is a strip with the density ruler. In the header, the track chooses between “Free values”, the starting mode, and “Real materials”. Next to it are “Drop it again”, the “Forces” switch, the “?” button, “★ Challenges” and “⚙”.

| Mode | What the teacher controls | What it shows |
| --- | --- | --- |
| Free values | “Block mass” (10–200 kg, starting at 50 kg), “Block volume” (50–150 L, starting at 100 L) and “Liquid density” (0.50–13.60 kg/L, in steps of 0.01, starting at 1.00 kg/L) | A solid cube that falls into the liquid. Its density comes from m / V and goes from 0.07 to 4.00 kg/L. With the starting values the block floats |
| Real materials | Row of blocks: “Cork” (0.24 kg/L), “Wood” (0.60), “Ice” (0.917), “Plastic” (0.95), “Aluminium” (2.70), “Iron” (7.87), “Lead” (11.34), “Gold” (19.30) and “Archimedes” (0.98). “Liquid in the tank”: “Petrol” (0.740), “Ethanol” (0.789), “Oil” (0.920), “Fresh water” (1.000), “Seawater” (1.025), “Glycerol” (1.261) and “Mercury” (13.534 kg/L) | The same, with the look of each material and each liquid. The blocks are always 100 L and the mass comes from m = ρ · V. It starts with wood in fresh water. When you change the material the block is dropped again; when you change the liquid, it moves on from where it is |
| “Archimedes” (in Real materials) | “↑ Take him out” or “↓ Put him in”, and “↺ Fill to the brim” | A figure of 70 L and 0.98 kg/L (68.6 kg) that jumps into a tank filled to the brim. The water that spills over is the volume of his body that ends up under water. “Drop it again” is replaced by these buttons |
| “Forces” switch (in both modes) | On when it opens; also with the F key | On: the paper, the arrows and the newtons. Off: the tank gets bigger, the paper and the newtons disappear and the panel talks about densities and litres displaced. It is meant for ages 13–14 and for starting without calculations |

Five elements support the explanation:

- **The status panel.** A label says what is happening (“FALLING”, “SUBMERGING”, “EMERGING”, “FLOATS”, “SINKS”, “ON THE BOTTOM”, “NEITHER FLOATS NOR SINKS”, “YOU HOLD IT”; with Archimedes, also “OUT” and “IN HE GOES!”) next to the percentage submerged and an explanation in plain language. Below, “Weight”, “Upthrust” (with its calculation, for example E = Vsub · ρliq · g = 50.0 · 1.000 · 9.8), “Normal (floor)” or “Hand” when they exist, and “Net force” with its comment (“P − E = 0 → at rest”). When the block comes to rest a stamp appears over the tank: “IT FLOATS!”, “IT SINKS!” or “NEITHER FLOATS NOR SINKS!”.
- **The paper.** With the “Forces” tab you see, to scale, the arrows for weight (red), upthrust (blue) and normal force (purple) “on the block” and, beside it, “the liquid displaced”: a block of liquid with its litres and its weight (“50 L of liquid weigh 490 N”). Underneath, “Upthrust = weight of liquid displaced” and the net force. With the “Where does upthrust come from?” tab you see the forces of the liquid on the faces of the block: “top”, “bottom” and “sides: cancel out”.
- **The density ruler.** A scale from 0 to 20 kg/L, compressed from 2 onwards (label “compressed scale”), with the eight materials, the density of the block in a bubble and that of the liquid as a mark. What lies to the left of the liquid floats (green) and what lies to the right sinks (orange).
- **The liquid level.** The tank measures 12 · 6.5 · 11 dm. A solid line “with block” and a dashed one “no block” show how far the level rises when the block goes in: it is the displaced volume spread over the base.
- **The hand.** You can grab the block with the mouse, your finger or the arrow keys (with the focus on the block; Space lets go). While you hold it, the panel says “YOU HOLD IT” and adds “Hand (upwards)” or “Hand (downwards)” with the force needed. The “?” button opens “What does Archimedes’ principle say?”, with the three formulas (upthrust, weight and “Floats at rest”) and five key ideas.

The fall is in slow motion so you can see it. With “Drop it again” (or the S key) the block falls again from the top.

### Challenges and album

The “★ Challenges” button opens five challenges: make a block float with more than half of it out of the liquid; get a block that neither floats nor sinks; make an iron block float; find a liquid in which ice sinks; and submerge a block that sinks to see whether the upthrust changes with depth. Below is the album “Album: something that floats in…”, with seven stamps, one per liquid, which are won by seeing a block float at rest in that liquid. There is also a secret stamp, “Eureka!”, which students discover by trying the “Archimedes” block (if you would rather not give it away, do not mention it). What has been achieved is saved only in that browser, without cookies, and “↺ Clear progress” empties it.

### Archimedes and the overflow

With “Real materials” and “Archimedes”, the tank starts filled to the brim and the figure jumps into the water. He floats with 98 % of his body submerged (E = P = 672 N), and about 69–70 L of fresh water spill over, the volume of his body under water (68.6 L). With “↑ Take him out”, the panel says how many litres are missing to fill the tank; “↺ Fill to the brim” refills it. In seawater about 69 L spill over and 96 % is submerged. In petrol, which is less dense than he is, he sinks and all his 70 L spill over.

## Use in each year group

At ages 15–16 the simulation is used to present Archimedes' principle and calculate upthrust; at ages 14–15, to treat upthrust as one more force and to work with the resultant of opposing forces. At ages 13–14 and 16–17 its use is occasional. It does not fit ages 17–18. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 15–16: Archimedes' principle and flotation

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block D: “Forces and pressure in fluids: effects of forces and pressure on liquids and gases, studying the fundamental principles that describe them”, “Archimedes' principle and Pascal's principle” and “Main forces in everyday surroundings: recognising weight, the normal force, friction, tension and upthrust, and using them to explain physical phenomena in different settings”. Block A: “the laboratory or virtual environments”.

**Objectives.** State Archimedes' principle. Calculate upthrust with E = ρliquid · g · Vsubmerged. Predict whether an object floats by comparing its density with that of the liquid. Explain what fraction is submerged when it floats. Understand where the upthrust comes from.

**Teaching sequence (15–20 min).**

1. Free values with the starting values: 50 kg, 100 L and 1.00 kg/L. Ask why the block stops halfway down. Read “50 % submerged” and the 50 L of liquid displaced. Those 50 L of water have a mass of 50 kg and weigh 490 N, the same as the upthrust. State the principle with the “?” button.
2. Look at the paper: “Weight” and “Upthrust” are 490 N, the arrows are equal and the net force is “P − E = 0 → at rest”. Floating is a balance of forces, not an absence of weight.
3. Ask for a prediction and increase “Block mass” to 80 kg. The block goes down until it displaces 80 L and E = P = 784 N. On the ruler, the block bubble (0.80) lies below the liquid (1.000): Vsub / V = ρblock / ρliq = 0.80 / 1.00 = 80 %.
4. Increase the mass to 150 kg (ρ = 1.50 kg/L). The block sinks. With all its volume under the liquid, the upthrust reaches its maximum: 100 · 1.00 · 9.8 = 980 N, less than P = 1470 N. When it reaches the bottom “Normal (floor)” appears: N = 1470 − 980 = 490 N. The label changes to “ON THE BOTTOM” and the net force is “P − E − N = 0 → at rest on the bottom”.
5. Open the “Where does upthrust come from?” tab. With the block on the bottom, the liquid pushes down on the top face with about 346 N and up on the bottom face with about 1326 N. The difference is the upthrust: 1326 − 346 = 980 N. The sides cancel out. Deeper down, both forces grow equally and the difference does not change.
6. Without touching the mass, take “Liquid density” to 2.00 kg/L. The block rises and floats with 75 L displaced: 75 · 2.00 · 9.8 = 1470 N. The upthrust depends on the liquid, not on the block.
7. Switch to “Real materials”. Iron sinks in fresh water and floats in mercury with about 58 L displaced (7.87 / 13.534). Finish with ice: 92 L submerged in fresh water and 89 L in seawater (the panel rounds litres to whole numbers from 10 L). Relate this to icebergs and to the waterline of ships.

### Ages 14–15: upthrust as a force and the resultant

*Year 10 in the UK · 9th grade in the US · 3.º ESO in Spain*

**Curriculum content.** Block D: “Types of scalar and vector quantities”, “Force and motion”, “Calculating the resultant of several forces” and “Applying Newton's laws: observing everyday or laboratory situations that help understand how material systems behave under the action of forces”. Block A: “Derived quantities. International System of Units. Unit conversion. Conversion factors”.

**Objectives.** Recognise upthrust as a force exerted by the liquid. Add two forces in the same line and in opposite directions. Relate a zero resultant to rest and a non-zero resultant to a change in velocity. Express density in kg/L and in kg/m³.

**Teaching sequence (15–20 min).**

1. Free values with the starting values and “Forces” switched on. Introduce the two forces: weight downwards and upthrust upwards. With the block at rest, “Weight” and “Upthrust” are 490 N and the net force is 0 N.
2. Calculate the weight on the board: P = m · g = 50 · 9.8 = 490 N. Check it in the panel (“P = m · g = 50.0 · 9.8”).
3. Increase the mass to 150 kg. While it goes down, the panel says “SINKS” and the net force is “P − E: downwards → it sinks deeper”. With the block already covered, Fn = 1470 − 980 = 490 N downwards. There is a resultant, and that is why the velocity changes.
4. With the block at rest on the bottom, point out the third force: the floor pushes up with “Normal (floor)” N = 490 N and the resultant is 0 again (P − E − N = 0). Grab the block with the mouse or your finger and lift it a little without taking it out of the water: the panel shows “Hand (upwards)” 490 N, exactly what is missing, because E = 980 N and P = 1470 N.
5. Reduce the mass to 30 kg. When you let go of the block, the panel says “E − P: upwards → it rises” and an upward net force of up to 980 − 294 = 686 N. While it rises, the label says “EMERGING”: the submerged volume decreases and the upthrust falls until it equals the weight.
6. The block ends up floating with 30 L displaced and E = P = 294 N. Zero resultant again: Newton's first law.
7. With “Forces” switched off, the panel shows “Block density” (0.30 kg/L). Unit conversion: 30 kg / 100 L = 0.30 kg/L = 300 kg/m³. Remind students that 1 kg/L = 1 g/cm³ = 1000 kg/m³.

### Ages 13–14: occasional use

*Year 9 in the UK · 8th grade in the US · 2.º ESO in Spain*

There is no specific content on flotation. The simulation serves as qualitative support for “Simple composition of forces” (block D) and for density as an “Indirect measurement” (block A). “Real materials” mode with “Forces” switched off and fresh water is enough: the panel compares “Block density” and “Liquid density”, and materials less dense than 1.000 kg/L float and denser ones sink. The “Archimedes” block lets students measure a volume indirectly: what spills over is the space his body takes up under water. To introduce density, the density simulation is better.

### Ages 16–17: occasional review

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

Block E includes “Vector composition of a system of forces. Resultant force.” and “Newton's laws of dynamics. Conditions for translational equilibrium.”. The simulation is useful for reviewing the translational equilibrium of a floating object. It also lets you work on “Weight and the normal force.”. With 150 kg and 100 L the block rests on the bottom and the panel gives “Normal (floor)”: N = P − E = 1470 − 980 = 490 N. Students can be asked to calculate it with “Forces” switched off and check it afterwards by switching it on.

## Misconceptions it helps to address

The simulation mainly tackles the idea that floating depends on the weight or size of the object. Each row gives a common prior idea and how to break it down with the simulation.

| Students' idea | Correct idea | How to show it |
| --- | --- | --- |
| “Heavy things sink and light things float” | Floating depends on the density of the body compared with that of the liquid | Free values with 140 kg and 150 L: P = 1372 N, ρ = 0.93 kg/L and it floats. Then 60 kg and 50 L: P = 588 N, ρ = 1.20 kg/L and it sinks |
| “Big objects float and small ones sink” | With the same size, some float and some do not | Real materials in fresh water: all the blocks are 100 L. Wood floats and aluminium sinks |
| “If an object sinks, the water does not push it up” | Every submerged body gets an upthrust, whether it floats or not | Real materials, iron in fresh water: the block sinks with “Upthrust” 980 N against “Weight” 7713 N |
| “The deeper it is, the bigger the upthrust” | The upthrust depends on the submerged volume, not on the depth | Free values with 150 kg and 100 L: while the block goes down completely submerged, “Upthrust” stays at 980 N. It does too with the block held at different heights |
| “A heavier body gets more upthrust” | With the same submerged volume and the same liquid, the upthrust is the same | Real materials in fresh water: aluminium, lead and gold all get 980 N |
| “If it floats, the upthrust is greater than the weight” | In a body floating at rest, E = P | Starting values: “Weight” and “Upthrust” are 490 N and the net force is “P − E = 0 → at rest” |
| “An object floats or sinks on its own, whatever the liquid” | It depends on the density of the liquid | Real materials: plastic floats in fresh water (0.95 < 1.000) and sinks in oil (0.95 > 0.920). Iron floats in mercury |
| “Ice always floats” | It floats in water because it is less dense than water, not because it is ice | Real materials: ice (0.917) sinks in petrol (0.740) and in ethanol (0.789) |

## Simplifications worth knowing

The simulation prioritises the comparison between weight and upthrust and so it simplifies the motion, the tank and some forces. It is worth knowing these liberties so as not to reinforce wrong ideas by accident.

1. **The normal force only appears on the bottom.** The bottom is the only supporting surface (and the table, when Archimedes gets out of the water): there are no side walls or lid pushing. With the block on the bottom the normal force is N = P − E and the net force is 0.
2. **“NEITHER FLOATS NOR SINKS” requires equal densities.** It only appears if the density of the block and that of the liquid coincide (with a tolerance of 0.001 kg/L). It is a limiting case: the block stays at rest wherever it is. Any noticeable difference makes it rise or sink.
3. **The level really does rise, in 3D.** The liquid level rises according to the displaced volume spread over the base of the tank (12 · 6.5 dm). The blocks are solid cubes and their side grows with the cube root of the volume: with 100 L they measure about 4.6 dm.
4. **The pressures are an explanation, not a measurement.** In “Where does upthrust come from?” the forces on the top and bottom are calculated from the depth of each face and the upthrust comes from their difference. In the panel, the upthrust is calculated directly as E = ρliquid · g · Vsub. Both routes give the same value. The sides cancel out by symmetry and are not calculated.
5. **Practical units, not SI.** Densities are in kg/L and volumes in L; that way L · kg/L · 9.8 gives newtons directly. g = 9.8 N/kg is used. Litres are rounded to whole numbers from 10 L (91.7 L reads 92 L) and five-digit figures have a space (11 113 N). From age 14 it is worth switching to kg/m³ and m³.
6. **Limited ranges.** With the sliders the density of the block only goes from 0.07 to 4.00 kg/L and that of the liquid moves in steps of 0.01: you cannot enter 1.025, only 1.02 or 1.03. For higher densities you have to use Real materials, where the volume is always 100 L and the mass reaches 1930 kg with gold.
7. **Motion is only qualitative.** The fall is in slow motion and the liquid slows the block with an invented friction. The block oscillates a little and stops in a rough way. It is not suitable for measuring times or accelerations. Until it stops, the values of “Upthrust” and “Net force” change: it is best to wait for the stamp.
8. **Ideal block.** The block is always a cube that does not turn or tip over. The stability of ships and the shape of the hull are not treated. The ripples and the bubbles that rise when the block sinks are only decorative.
9. **Archimedes is a toy body.** He is drawn as a flotation box of 70 L at 0.98 kg/L. What spills over (about 69–70 L) is slightly more than the volume that ends up under water (68.6 L) because the body oscillates as it goes in. In other liquids he behaves like any block.
10. **Fixed densities.** Each material and each liquid has a single value, with no effect of temperature.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/arquimedes/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 15–16 (Year 11) | Before you start, activities 1 to 6, Apply what you have learnt, Review your ideas and Self-assessment | One 50–55 minute lesson, or two if the problems are done in class |
| Ages 14–15 (Year 10) | Activities 1, 2 and 3, focusing on weight, upthrust, the normal force, the hand and the resultant | One lesson |
| Ages 16–17 (Year 12) | Activity 2 and Going further, as revision of translational equilibrium | 20–25 minutes |

The “Before you start” table collects five of the prior ideas from the misconceptions table. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. With the block at rest, the values match those in the answers; if it is still moving, they differ by a few newtons.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | All false. a) It depends on density, not weight (activities 2 and 5). b) Every submerged body gets an upthrust (activities 3 and 5). c) The upthrust depends on the submerged volume, not the depth (activity 3). d) If it floats at rest, E = P (activity 1). e) It depends on the liquid (activities 4 and 6) |
| Activity 1 | P = 490 N, E = 490 N, 50 L displaced, “FLOATS”. It is still because the net force is zero. 50 L of water have a mass of 50 kg and weigh 490 N, the same as the upthrust. Archimedes' principle: a body immersed in a fluid gets a vertical upward thrust equal to the weight of the fluid it displaces |
| Activity 2 | 50 kg: 0.50 kg/L, 50 L, 490 N, floats. 80 kg: 0.80 kg/L, 80 L, 784 N, floats. 100 kg: 1.00 kg/L, 100 L, 980 N, “NEITHER FLOATS NOR SINKS”. 150 kg: 1.50 kg/L, 100 L, 980 N, sinks (“ON THE BOTTOM”). The submerged fraction is ρblock / ρliquid. With 150 kg the block is already completely under water and the maximum upthrust is 980 N; on the bottom “Normal (floor)” appears, N = 1470 − 980 = 490 N |
| Activity 3 | Upthrust while going down covered: 980 N. On the bottom: 980 N. Top face: about 346 N downwards. Bottom face: about 1326 N upwards. 1326 − 346 = 980 N. With the block held and covered, at any height: “Upthrust” 980 N and “Hand (upwards)” 490 N (1470 − 980). The upthrust depends on the submerged volume and the liquid, not on the depth: going down, both pressure forces grow equally and their difference does not change |
| Activity 4 | 1.00 kg/L: sinks, 100 L, 980 N. 1.50 kg/L: “NEITHER FLOATS NOR SINKS”, 100 L, 1470 N. 2.00 kg/L: floats, 75 L, 1470 N. 3.00 kg/L: floats, 50 L, 1470 N. The denser the liquid, the more each displaced litre weighs, so less volume is needed to balance the weight |
| Activity 5 | Cork 0.24 kg/L, P = E = 235 N, floats. Wood 0.60, P = E = 588 N, floats. Aluminium 2.70, P = 2646 N, E = 980 N, sinks. Lead 11.34, P = 11 113 N, E = 980 N. Gold 19.30, P = 18 914 N, E = 980 N. The materials less dense than water float. The three metals displace the same 100 L of water, so they get the same upthrust |
| Activity 6 | Ice: floats with 92 L in fresh water and 89 L in seawater (more sticks out in the sea), and sinks in petrol. Plastic: floats in fresh water with 95 L and sinks in oil. Iron: sinks in fresh water and floats in mercury with about 58 L. Floating depends on the density of the body compared with that of the liquid |
| Apply what you have learnt | 1) E = 40 L · 1.00 kg/L · 9.8 N/kg = 392 N. 2) V<sub>sub</sub> = 10 · 0.24 / 1.00 = 2.4 L; 76 % sticks out. 3) P = 29.4 N; E = 1.2 · 1.00 · 9.8 = 11.76 N; it sinks; P − E = 17.64 N. 4) V = 2,000,000 kg / 1.025 kg/L ≈ 1,951,000 L ≈ 1951 m³ |
| Going further | 1) N = P − E = 1470 − 980 = 490 N. 2) With 1.03 kg/L it sinks if m > 120 L · 1.03 kg/L = 123.6 kg, that is, from 124 kg (with 1.025 kg/L, from 123 kg) |
