# Teacher guide: electric circuits simulation

## Quick reference

The electric circuits simulation is a scene with a wooden board: a power supply, bulbs (or resistors), ammeters, a voltmeter and a knife switch, joined by wires in which the electrons can be seen moving. It shows the voltage, current and power of each component and, beside the board, the wire “from the inside”, a graph or a table, stamps and challenges. It has three modes: Ohm's law with one component and measuring instruments, components in series and components in parallel. Its main use is at ages 13–14 and 14–15 (Years 9 and 10 in the UK, 8th and 9th grade in the US), with occasional use at ages 15–16.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-circuitos](https://jrgrijota.github.io/simulacion-circuitos/) |
| Year groups | Ages 13–14 and 14–15 (main use); occasional use at ages 15–16 |
| Subject | Physics and Chemistry |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install. On narrow screens the scene becomes a single column (board, controls, panel, inside of the wire and graph, from top to bottom); a large screen is better for explaining |
| Prior knowledge | Matter is made of atoms with electrons. For ages 14–15, rearranging a formula with three quantities and reading a graph |
| Accessibility | Four themes under the “Settings” gear (SimulaCiencia, Dark, Light and High contrast), full screen, an “Electrons” switch to hide the animation, keyboard (space bar, Enter, 1, 2, 3, R and Esc) and messages read aloud by screen readers. The bulbs and the switch on the board can also be operated from the keyboard |

## How the simulation works

The screen is a scene with three areas. On the left is the board with the devices and, below it, the controls. On the right, from top to bottom, are the status panel, the model of the inside of the wire and the graph (or the table). In the header, the mode selector “Ohm's law”, “Series” and “Parallel”, and just below it “Component” (“Bulbs” or “Resistors”), “View” (“Setup” or “Diagram”), a sentence that sums up the idea of the mode, “Link for class” and “Reset”. Changes show instantly: nothing has to be pressed to make the circuit “work”.

| Mode | What the teacher controls | What it shows |
| --- | --- | --- |
| Ohm's law | “Supply voltage”, from 0 to 12 V in steps of 0.5 (starts at 6.0 V). “Resistance R”, from 5 to 100 Ω in steps of 5 (starts at 20 Ω). “Record reading” and “Clear readings” | Power supply, an ammeter in series, one bulb (or one resistor) with the voltmeter connected across its two sides, and a switch. In the panel, V, I, R, V / I and P. Below, the graph “Current I (A) against voltage V” or the table “Recorded readings” |
| Series | “Voltage” (0–12 V), “R₁”, “R₂” and “R₃” (5–100 Ω; they start at 10, 20 and 30 Ω), “Components” (2 or 3; starts at 3) and the R₁, R₂ and R₃ buttons under “Connected” | The components one after another, with an ammeter at the start (“A₁ · in”) and another at the end (“A₂ · out”). Next to each component, its V, I and P. Below, the bars “Voltages (V)” and “Currents (A)” or the table “Components” |
| Parallel | The same controls as in series | Each component on its own branch, between the top and bottom wires, with its values beside it and a single ammeter “A · total” on the main line. The same bars or the same table |
| In all three modes | “Open switch” and “Close switch”. The “Electrons” switch (on at the start). “Component”: “Bulbs” or “Resistors”. “View”: “Setup” or “Diagram” | The bulbs glow brighter the more power they have; the resistors show their colour bands and the label “heats up”, with their power. “Diagram” draws the same circuit with textbook symbols |

The switch is opened and closed with its button, by tapping the blade on the board or with the space bar. In “Series” and “Parallel”, a component is removed and put back with the R₁, R₂ and R₃ buttons under “Connected”, by tapping it on the board or with the 1, 2 and 3 keys; in its place there are two empty terminals and the label “R₂ removed · 0 A”. In “Ohm's law”, Enter records a reading. The R key resets. Resetting keeps the mode but brings back the starting values, and when the mode is changed the voltage and the resistances are kept.

### Five elements support the explanation

- **The board.** The power supply has a voltage knob and two terminals: red is the + terminal and black the − terminal. The red and black wires are only a convention so that the terminals are not mixed up: inside they are identical. The electrons are greatly magnified blue dots that travel along the wires from − to + (when the switch is opened they stand still, they do not disappear). The orange arrows show the conventional direction of the current, from + to −. At the bottom of the board a key gives the two directions. The measuring instruments have a screen with their reading and a label (“ammeter”, “voltmeter”).
- **The status panel.** A label says what is happening, a sentence explains it and the data follow with their symbols. In “Ohm's law”: “CLOSED CIRCUIT” (“the bulb shines” or “the resistor heats up”), “SWITCHES ON” for a few seconds after closing, “OPEN CIRCUIT”, “NO VOLTAGE” (at 0 V) and “A STRAIGHT LINE”. In “Series”: “A SINGLE PATH”, “SWITCH ON”, “ALL SWITCH OFF” and “OPEN CIRCUIT”. In “Parallel”: “IN PARALLEL”, “SWITCH ON”, “THE OTHERS CARRY ON”, “NO PATH” (all removed) and “OPEN CIRCUIT”. The data are “voltage V”, “current I”, “resistance R”, V / I, “power P” and the number of “readings” (Ohm's law); in series, “current I”, the sum V₁ + V₂ + V₃, “Equivalent R”, “in (A₁)”, “out (A₂)” and “total power”; in parallel, “V in each one”, the sum I₁ + I₂ + I₃, “Equivalent R”, each I and the “total power”.
- **“Model: how we imagine the inside of the wire”.** A dotted circle numbered “1” marks on the board the piece of wire that is enlarged here: copper ions that “vibrate in place” and free electrons that “move very slowly”. Below, the “real speed” of the electrons in a 1 mm² copper wire and how many pass “every second”: with 0.300 A that is about 0.02 mm/s and 1.9 · 10¹⁸ electrons per second. With no current it says “still: no current”.
- **The graph and the table.** The “Graph” · “Table” selector chooses how to see the data, and the ⤢ button enlarges each graph over the board (✕ or Esc to go back). In “Ohm's law” each recorded reading is a point on the graph and the line I = V / R of every resistance used stays drawn; a circle marks the current working point. The current scale changes in steps (up to 0.15, 0.3, 0.6, 1.2 or 2.5 A) and is always labelled. The table “Recorded readings” (No., R, V, I and V / I) keeps up to 12 rows, and the small panel only has room for the last four: to see them all, enlarge it with ⤢. In “Series” and “Parallel” the bars “Voltages (V)” and “Currents (A)” have one bar per component and one more: “supply” in the voltages and “total” in the currents. When the last one is the sum of the others it is drawn stacked. A removed component leaves a dotted gap. The table “Components” gives R, V, I and P for each one and, in the last row, “supply” with the totals.
- **Stamps and challenges.** Four stamps appear on the board for a few seconds: “A STRAIGHT LINE!” (in “Ohm's law”, when five readings are recorded with the same R and five different voltages), “ALL AT ONCE!” (in “Series” or “Parallel”, when the switch is closed with two or more bulbs), “ALL SWITCH OFF!” (when a component is removed in series) and “THE OTHERS CARRY ON!” (when one is removed in parallel). In addition, “★ Challenges” opens five optional challenges, saved only in that browser: “Exactly 0.5 A” (in “Ohm's law”, in two different ways), “Two lines” (five readings with one R and another five with a different R), “The one at the back shines brightest” (in “Series”, R₃ the brightest), “The other way round” (in “Parallel”, R₃ the brightest) and “An equivalent R of 10 Ω” (in “Parallel”, with two components). The two R₃ challenges force a change in the order of the resistances; with 10, 20 and 30 Ω in series R₃ already shines brightest, so they have to be changed and then put back in order.

There is also a help panel (“?”, titled “What am I looking at?”) with the idea of each mode, the formulas and seven ideas that are often confused, and “Link for class”: it copies a link that opens the simulation just as it is at that moment (mode, voltage, resistances, removed components, switch and view), to paste into the virtual classroom or a worksheet.

### Reference values

With 6.0 V and “Bulbs”. The scene shows the equivalent R with one decimal place and the currents with three.

| Situation | Equivalent R | Total current | Total power |
| --- | --- | --- | --- |
| “Ohm's law”, 20 Ω | 20 Ω | 0.300 A | 1.80 W |
| “Series”, 10, 20 and 30 Ω | 60 Ω | 0.100 A | 0.60 W |
| “Series”, 10, 20 and 30 Ω, without R₂ | ∞ (broken) | 0.000 A | 0.00 W |
| “Parallel”, 10, 20 and 30 Ω | 5.5 Ω (5.45 Ω) | 1.100 A | 6.60 W |
| “Parallel”, 10, 20 and 30 Ω, without R₂ | 7.5 Ω | 0.800 A | 4.80 W |
| “Parallel”, 2 components of 10 and 20 Ω | 6.7 Ω (6.67 Ω) | 0.900 A | 5.40 W |
| “Series”, 3 bulbs of 20 Ω | 60 Ω | 0.100 A | 0.60 W |
| “Parallel”, 3 bulbs of 20 Ω | 6.7 Ω (6.67 Ω) | 0.900 A | 5.40 W |

## Use in each year group

At ages 13–14 the simulation is used to present the electric circuit, its elements and the fundamental electrical quantities with their units and measuring instruments. At ages 14–15 it works on Ohm's law, basic circuits and combining resistors in series and in parallel. At ages 15–16 its use is occasional, for power and energy consumed. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 13–14: the circuit and electrical quantities

*Year 9 in the UK · 8th grade in the US · 2.º ESO in Spain*

**Curriculum content.** Block E: “Considering the electrical nature of matter and how electrical energy is obtained from different energy sources. Fundamental electrical quantities. Units of measurement. Direct current”. Block A: “the laboratory and virtual environments”, “Measuring instruments” and “units of the International System and their symbols. Measuring quantities”.

**Assessment criteria.** 1.1 (identifying everyday physical and chemical phenomena using appropriate scientific terminology), 3.1 (using data in different formats to interpret and communicate information) and 3.2 (identifying basic laboratory materials and instruments).

**Objectives.** Recognise the elements of a circuit and their symbols. Distinguish voltage, current and resistance, with their units. Know how the ammeter and the voltmeter are connected. Explain direct current as electrons moving in one direction only.

**Teaching sequence (15–20 min).**

1. “Ohm's law” mode with the starting values. Point out the power supply (red terminal +, black terminal −), the knife switch, the wires and the bulb. Press “Diagram” under “View” and draw the textbook symbols on the board; in the symbol for the supply, the long plate is the + terminal. Go back to “Setup”.
2. Press “Open switch”. The bulb goes out, the panel says “OPEN CIRCUIT” and the electrons stand still, but they are still in the wires: they do not come out of the supply, they were already there. The ammeter reads 0.000 A. Press “Close switch”: “SWITCHES ON” appears and all the electrons start at once.
3. Read the instruments. The ammeter, in series, measures the current: 0.300 A. Explain that current is the charge that passes each second (I = q / t): 0.3 C every second, 18 C in a minute. The voltmeter, connected across the two sides of the bulb, measures the voltage: 6.00 V. Write down the units: volt (V), ampere (A) and ohm (Ω).
4. Raise the “Supply voltage” to 12 V. The current doubles (0.600 A), the electrons go twice as fast and the bulb glows brighter. Lower it to 0 V: “NO VOLTAGE” appears, the supply does not push the electrons and there is no current.
5. Explain direct current: the electrons always move in the same direction, from − to +. By convention, the direction of the current is the opposite, from + to −, as the orange arrows show. Look at the model of the inside of the wire: the free electrons really do move at about 0.02 mm/s, very slowly, and yet the bulb lights instantly because they all start at once.
6. Switch to “Series” and then to “Parallel” and remove bulb R₂ in each (R₂ button under “Connected” or by tapping the bulb). In series “ALL SWITCH OFF!” appears and they all go out; in parallel, “THE OTHERS CARRY ON!”. Ask how the lights at home are connected.

### Ages 14–15: Ohm's law and combining resistors

*Year 10 in the UK · 9th grade in the US · 3.º ESO in Spain*

**Curriculum content.** Block E: “The electrical nature of matter: charging objects and electric circuits”, “Electricity as the movement of electric charges. Ohm's law. Basic electric circuits. Combining resistors. Applications of electricity in everyday life”. Block A: “Recording data and results using tables, graphs and mathematical expressions” and “Applying the scientific method to simple experiments”.

**Assessment criteria.** 1.2 (solving problems with the appropriate laws, reasoning through the procedures and expressing the results), 2.1 (using the methods of science, including logical-mathematical reasoning), 3.1 (using data in different formats) and 3.2 (using units of measurement and mathematical tools correctly).

**Objectives.** Verify Ohm's law experimentally and represent it on a graph. Solve problems with V = I · R. Calculate the equivalent resistance of two or three resistors in series and in parallel. Explain how the voltage and the current are shared out in each arrangement.

**Teaching sequence (15–20 min).**

1. “Ohm's law” mode with R = 20 Ω. Ask the question: how does the current change when the voltage changes? Take the “Supply voltage” to 2, 4, 6, 8, 10 and 12 V and press “Record reading” at each one. When the fifth reading is recorded the stamp “A STRAIGHT LINE!” appears. Press “Table” and enlarge with ⤢: it gives 0.100, 0.200, 0.300, 0.400, 0.500 and 0.600 A, and the V / I column is always 20 Ω.
2. Go back to “Graph”: the points form a straight line through the origin. Voltage and current are proportional and the constant is the resistance: V = I · R.
3. Change “Resistance R” to 40 Ω and record 4, 8 and 12 V: 0.100, 0.200 and 0.300 A. The new line has half the gradient (0.025 A/V against 0.050 A/V): with more resistance, less current flows for the same voltage. With five different readings at 40 Ω (for example 2 and 6 V as well as the three) the challenge “Two lines” is completed.
4. Set a problem: what resistance lets 0.240 A flow with a 12 V supply? R = 12 / 0.24 = 50 Ω. Check it with the slider.
5. “Series” mode with the starting values (6.0 V; 10, 20 and 30 Ω). The current is the same in all three, 0.100 A, and the voltages, 1.00, 2.00 and 3.00 V, add up to the supply's 6.0 V: the “supply” bar is stacked. Equivalent R = 10 + 20 + 30 = 60 Ω and I = 6 / 60 = 0.100 A. Remove R₂: the only path is broken and no current flows through any of them; the panel says there are 6.0 V across the gap.
6. “Parallel” mode with the same values. They all have 6.0 V and the currents, 0.600, 0.300 and 0.200 A, add up to 1.100 A. 1 / equivalent R = 1/10 + 1/20 + 1/30, so equivalent R = 5.45 Ω (the scene shows 5.5 Ω), less than the smallest one. Remove R₂: the other branches do not change and the total current drops to 0.800 A (equivalent R = 7.5 Ω).
7. Optional, with “★ Challenges”: “An equivalent R of 10 Ω” in “Parallel” with two components (two of 20 Ω, or one of 15 Ω and one of 30 Ω) and “Exactly 0.5 A” in “Ohm's law”.

### Ages 15–16: occasional use

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

Block E includes “Work and mechanical energy. Power” and “Energy in our world: estimating the energy consumed in everyday life by searching for reliable information, experimenting and scientific reasoning”. The simulation gives the power of each component (P = V · I) and can be used to estimate the energy consumed with E = P · t. For example, the bulb in “Ohm's law” mode with 6 V and 20 Ω uses 1.80 W; in one hour that is 1.80 W · 3600 s = 6480 J. With three identical 20 Ω bulbs at 6 V, in parallel each one uses 1.80 W and in series only 0.20 W: nine times less, which is why they glow much more dimly in series. It does not deal with energy in kWh or the cost on the bill.

## Misconceptions it helps to address

The simulation mainly tackles the idea that current “gets used up” as it passes through the components and the idea that the power supply always gives the same current. Each row gives a common prior idea and how to break it down with the simulation.

| Students' idea | Correct idea | How to show it |
| --- | --- | --- |
| “Current gets used up in the bulbs: less reaches the last one” | In series the current is the same at every point in the circuit; what is transformed is energy | “Series” mode: A₁ and A₂ read the same, 0.100 A, and the current is 0.100 A in all three bulbs |
| “Electrons come out of the supply and take time to reach the bulb” | The electrons are already in every wire; when the switch is closed they all start moving at once | “Open switch” and “Close switch”: the electrons stop and start all round the circuit at the same time; the stamp “ALL AT ONCE!” recalls it in series and in parallel |
| “Electrons race along the wire” | They move very slowly, a few hundredths of a millimetre per second; the signal is not one electron travelling | In the model of the inside of the wire, “real speed”: 0.02 mm/s with 0.300 A |
| “The wire is charged” | Copper has as many positive charges (the ions) as negative ones (the free electrons): it is neutral | The model of the wire shows ions and electrons; the electrons just start moving |
| “The supply always gives the same current” | The supply maintains the voltage; the current depends on the resistance of the circuit | With 6 V: 0.300 A with one 20 Ω component, 0.100 A with three in series and 1.100 A with three in parallel |
| “More bulbs means more resistance” | In series the equivalent resistance increases; in parallel it decreases | “Parallel” with 2 components: 6.7 Ω and 0.900 A; with 3: 5.5 Ω and 1.100 A |
| “If one bulb blows, they all go out” | Only in series; in parallel each branch is independent | Remove R₂ in “Series” (“ALL SWITCH OFF!”) and in “Parallel” (“THE OTHERS CARRY ON!”) |
| “Voltage and current are the same thing” | There can be a voltage without a current | “Ohm's law” with the switch open: the ammeter reads 0.000 A and the panel says the supply still reads 6.0 V |
| “The bulb with more resistance always glows more dimly” | In series the one with the highest resistance glows brightest (P = I² · R); in parallel, the one with the lowest | Starting values: in series R₃ glows brightest (0.30 W); in parallel, R₁ (3.60 W). These are the challenges “The one at the back shines brightest” and “The other way round” |
| “Electrons go from + to −, like the current” | The conventional direction is from + to −; electrons go from − to + | The orange arrows and the blue electrons go in opposite directions; the key on the board says so |

## Simplifications worth knowing

The simulation makes sure the rules for series and parallel can be seen, and to do so it treats every element as ideal. It is worth knowing about these liberties so as not to reinforce wrong ideas by accident.

1. **Ideal supply.** It acts as a battery and has no internal resistance: it always gives its voltage, whatever current flows. With three 5 Ω components in parallel at 12 V, 7.2 A flows, which a real supply could not sustain. Short circuits and fuses are not simulated.
2. **Ohmic components.** The bulbs have a constant resistance (“ideal bulb”). In a real filament bulb the resistance increases a lot as it heats up, so its I–V graph is not a straight line. Ohm's law holds well for resistors at constant temperature.
3. **Ideal wires, switch and instruments.** The wires and the switch have no resistance; nor does the ammeter, and the voltmeter lets no current through. The red and black colours of the wires change nothing.
4. **Drawn electrons.** They are greatly magnified dots. Their speed on the board is proportional to the current (100 px/s per ampere) with a cap: if the largest current in the circuit goes over it, all of them are reduced by the same factor, so the current is also conserved at the junctions. The real speed appears separately, in the model of the wire, calculated for a 1 mm² copper wire. In the model of the wire the electrons always move slowly, not to scale.
5. **Approximate brightness.** The brightness increases with power but saturates (P / (P + 0.5 W)), so that both 0.1 W and 3 W can be told apart. It is not a measurement of the light emitted. The resistor “heats up” only as an indication.
6. **Voltage across gaps.** With a single gap in series (a component removed or the switch open), the whole supply voltage is across its ends; the panel says so in words. With two gaps at once that voltage is not defined in an ideal circuit and the scene does not give it.
7. **Direct current only, in steps.** There is no alternating current, no 230 V mains and no consumption in kWh. The resistances go in steps of 5 Ω, the voltage in steps of 0.5 V and there are two or three components at most. In “Ohm's law” there is only one component.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/circuitos/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 13–14 (Year 9) | Before you start, activities 1, 2 (without the last column) and 6, Review your ideas and Self-assessment | One 50–55 minute lesson |
| Ages 14–15 (Year 10) | The whole worksheet except Going further | Two lessons, or one if the problems are set as homework |
| Ages 15–16 (Year 11) | Activities 4 to 6 and Going further, as revision with power and energy | One lesson |

The “Before you start” table collects six prior ideas about electric current. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. The values in the simulation are exact, so the answers are too; the scene rounds the equivalent R to one decimal place.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | All false. a) In series the current is the same in every bulb (activity 4). b) The electrons are already in all the wires and start moving at the same time (activity 1). c) The current depends on the resistance (activity 3). d) In parallel the equivalent resistance decreases (activity 5). e) Only in series; in parallel the others stay on (activities 4 and 5). f) With the switch open there is a voltage, but no current (activity 1) |
| Activity 1 | Power supply: gives the energy that moves the electrons; it reads 6.0 V with the switch closed and open. Ammeter: measures the current, in series; 0.300 A closed and 0.000 A open. Voltmeter: measures the voltage across the bulb, connected to its two sides, in parallel; 6.00 V closed and 0.00 V open. The electrons stop, but they stay in the wires. The ammeter has to let all the current pass through it; the voltmeter compares two points of the circuit. Electrons move from − to +; by convention, the current goes from + to −. The copper ions vibrate in place and the free electrons move very slowly: about 0.02 mm/s, and even so the bulb lights instantly because they all start at once |
| Activity 2 | 0.100, 0.200, 0.300, 0.400, 0.500 and 0.600 A; V / I = 20 Ω every time. The graph is a straight line through the origin: V and I are directly proportional. The constant is the resistance: V = I · R. When the fifth reading is recorded the stamp “A STRAIGHT LINE!” appears |
| Activity 3 | 10 Ω: 0.600 A and 3.60 W. 20 Ω: 0.300 A and 1.80 W. 30 Ω: 0.200 A and 1.20 W. 60 Ω: 0.100 A and 0.60 W. As R increases, the current and the brightness decrease. The supply keeps the voltage; the current depends on the resistance: I = V / R. Challenge “Exactly 0.5 A”: for example 20 Ω with 10 V and 10 Ω with 5 V (5 Ω with 2.5 V and 15 Ω with 7.5 V also work) |
| Activity 4 | R₁: 10 Ω, 1.00 V, 0.100 A, 0.10 W. R₂: 20 Ω, 2.00 V, 0.100 A, 0.20 W. R₃: 30 Ω, 3.00 V, 0.100 A, 0.30 W. Total (“supply”): 60 Ω, 6.00 V, 0.100 A, 0.60 W. When R₂ is removed they all go out (“ALL SWITCH OFF!”): the only path is broken and the panel says there are 6.0 V across the gap. The current is the same in all of them: current is not used up; what is transformed is the energy. V = V₁ + V₂ + V₃ and equivalent R = R₁ + R₂ + R₃ |
| Activity 5 | R₁: 10 Ω, 6.00 V, 0.600 A, 3.60 W. R₂: 20 Ω, 6.00 V, 0.300 A, 1.80 W. R₃: 30 Ω, 6.00 V, 0.200 A, 1.20 W. Total (“supply”): 5.5 Ω (5.45 Ω), 6.00 V, 1.100 A, 6.60 W. When R₂ is removed (“THE OTHERS CARRY ON!”) the others stay the same and the total current falls to 0.800 A (7.5 Ω). They all have the supply voltage; I = I₁ + I₂ + I₃. The equivalent R is smaller than the smallest of them: each new branch is one more path for the current |
| Activity 6 | Series: 2.00 V, 0.100 A and 0.20 W each; total 0.100 A; when one is removed they all go out. Parallel: 6.00 V, 0.300 A and 1.80 W each; total 0.900 A; the others stay on. Homes are wired in parallel: each appliance gets the full mains voltage and works even if another is switched off or breaks |
| Apply what you have learnt | 1) I = 9 V / 30 Ω = 0.300 A. 2) R = 12 V / 0.240 A = 50 Ω. 3) R = 15 + 45 = 60 Ω; I = 12 / 60 = 0.200 A; V₁ = 0.2 · 15 = 3 V and V₂ = 0.2 · 45 = 9 V (they add up to 12 V). 4) I₁ = 12 / 15 = 0.800 A; I₂ = 12 / 45 ≈ 0.267 A; I = 1.067 A; R = 12 / 1.067 ≈ 11.25 Ω (or 1/R = 1/15 + 1/45); the scene rounds it to 11.3 Ω |
| Going further | 1) E = 1.80 W · 3600 s = 6480 J. 2) Nine times: in parallel each bulb has three times the voltage and three times the current it has in series (1.80 W compared with 0.20 W). 3) In series R₃ shines most (0.30 W), the one with the most resistance, because P = I² · R with the same I; in parallel R₁ shines most (3.60 W), the one with the least resistance, because P = V² / R with the same V. It is not true in series. 4) Challenge “An equivalent R of 10 Ω”: two of 20 Ω, or one of 15 Ω and one of 30 Ω (1 / R = 1/15 + 1/30 = 1/10) |
