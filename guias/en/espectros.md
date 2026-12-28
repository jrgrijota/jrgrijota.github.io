# Teacher guide: atomic spectra simulation

## Quick reference

The simulation shows that an atom only absorbs and emits photons of specific energies, when it receives light or is hit by electrons, and it builds up the atom's spectrum. Its main use is at ages 16–17 (Year 12 in the UK, 11th grade in the US), with applications at ages 15–16 and in Chemistry at ages 17–18.

| Item | Details |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-espectros](https://jrgrijota.github.io/simulacion-espectros/) |
| Year groups | Ages 16–17 (main use), 15–16, Chemistry at ages 17–18; occasional review in Physics at ages 17–18 |
| Subject | Physics and Chemistry |
| Suggested time | 15–20 minutes of explanation with the simulation projected |
| Equipment | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install |
| Prior knowledge | The idea of an atom with electrons in energy levels, the visible spectrum and colours; at ages 16–18, E = h·f and the electronvolt |
| Accessibility | Four themes under “Settings” (SimulaCiencia, Dark, Light and High contrast), full screen, keyboard (space bar to pause, L to clear, D to fire) and messages that screen readers read aloud |
| Previous version | The classic version is still available from the “Redesigned version · open the previous one” notice until 1 March 2027; the activity worksheets use the new scene |

## How the simulation works

The screen is a scene with three parts. On the left, the experiment for the chosen mode (a lamp, an electron gun or a discharge tube, with its bulb of gas and the prism) and, below it, its controls. In the centre, the Bohr model: one atom or, in the tube, the atoms of the gas. On the right, the status panel. At the bottom, the spectroscope. In the header, the mode selector “Photons”, “Collision” and “Ionised gas” (“Gas” on narrow screens); below it, the “Element” selector with “Hydrogen” (4 levels), “Helium” (3), “Sodium” (3) and “Neon” (5), and the “⏸ Pause” and “Clear” buttons. “Clear” wipes the spectra and the counters and puts the atom back in its lowest level; changing mode or element does the same.

| Mode | What the teacher controls | What it shows |
| --- | --- | --- |
| Photons | Source: “White light” (initial) or “A single colour”. With “A single colour”, “Wavelength” from 380 to 780 nm, in steps of 2 nm (initially 550 nm). Then “One photon” or “Continuous” (initial). With “One photon”, “▸ Fire” (also by clicking the lamp or with the D key). With “Continuous”, “Photon flow”: “Slow” (initial), “Gentle”, “Medium”, “Fast” or “Maximum” | A lamp sends photons at the atom. With white light they arrive with any wavelength between 380 and 780 nm, and those within 18 nm of a line are absorbed; with a single colour only the one that matches the jump is absorbed. If it is absorbed, the label says “ABSORBS 656 nm” and the electron moves up an orbit; if not, “GOES STRAIGHT PAST” |
| Collision | “Electron energy” from 0.5 to 6.0 eV, in steps of 0.1 (initially 3.0 eV). “One electron” (initial) or “Continuous beam”. With “One electron”, “▸ Fire” (also by clicking the gun or with D). With “Continuous beam”, “Firing rate” from “Slow” to “Maximum” (initially “Medium”) | An electron from the gun hits the atom. If it carries at least the energy of a jump, “EXCITED”: it hands over that energy and carries on with what is left. If not, “COLLISION, NO JUMP” and it bounces off. On “Energy levels”, each level shows “✓ reaches” or “✗ doesn't reach” |
| Ionised gas | “Electron energy” from 1 to 8 eV, in steps of 0.2 (initially 5.0 eV). “Amount of gas” from “Very thin” to “Very dense” (4 to 20 atoms; initially “Medium”, 10 atoms) | A discharge tube that electrons cross. They excite atoms, which glow and emit. The label says “GLOWS” or, if the energy does not reach the first jump, “NO LIGHT”. A counter shows “Excited: 4 of 10 · photons: 12” and, above each visible line of the spectroscope, the number of photons emitted |

Five elements support the explanation:

- **The experiment.** A lamp of white or single-colour light, an electron gun or a discharge tube; then a bulb with the gas (which in reality would be invisible, and the scene labels it so) and a prism that spreads the light into colours. With a single colour, the lamp's reading shows the wavelength; on the gun and on the tube, the reading shows the electron energy.
- **The Bohr model.** Nucleus and orbits labelled with the name of each level (n=2, 3s, E₁…). A photon is drawn as a wave packet in the colour of its wavelength (grey if it is infrared), the electron is blue, and a dashed circle surrounds the one that has just jumped.
- **The status panel.** A coloured label (“ABSORBS 656 nm”, “EMITS 1879 nm · IR”, “EXCITED”, “GOES STRAIGHT PAST”, “COLLISION, NO JUMP”, “AT REST”, “GLOWS”, “NO LIGHT”) and one or two sentences explaining it with levels and energies. Below, “Energy levels” (“height is energy, not distance”): each level with its energy in eV, a dot for the electron and an arrow showing the “ΔE” and the “λ” of the last jump. At the bottom, “Absorbed: 3 · emitted: 2” or, with the gas, “Excited: 4 of 10 · photons: 12”.
- **See jumps.** The button, at the bottom right of the panel, opens “Jumps in hydrogen” (or in the chosen element): a table with each jump (n=2 ↔ n=3), its ΔE in eV, its wavelength and its type (visible, UV or IR), plus a note about the element.
- **The spectroscope.** In “Photons” it has two bands: at the top, “absorption · head-on”, the light that passes through the gas, with dark lines where the atom has kept photons; at the bottom, “emission · side-on”, the light the atom emits in any direction, with bright lines. In “Collision” and “Ionised gas” there is only “emission”. At the sides, the “UV” and “IR” boxes (up to 3000 nm) collect the lines that cannot be seen; on narrow screens they are written under the ruler. The lines fade slowly (they lose half their brightness in about 77 s), except when paused.

The “?” button opens “Why does each atom have its own colours?”, with the formulas E = h · f = h · c / λ, ΔE = E_upper − E_lower and E (eV) = 1240 / λ (nm) and the key ideas (absorption, emission, collisions, the prism and the Bohr model). The “Settings” gear gives full screen and the four themes.

### Stamps, challenges and the fingerprint album

Three stamps appear in the scene when something worth a pause happens. Each one comes out only once per element and visit: reloading the page makes them available again.

| Stamp | When it appears | What it shows |
| --- | --- | --- |
| “THEY MATCH!” | In “Photons” with white light, an atom emits a visible line exactly where the spectroscope has a dark absorption line | The atom absorbs and emits the same colours. Head-on that light is missing; side-on, there is extra. With “Maximum” flow it nearly always comes out in 5–15 s |
| “IT JUMPS!” | In “Collision”, an electron excites the atom and 0.3 eV or less is left over | What the jump costs: an electron only needs at least that energy; a photon would have to bring exactly that much. With hydrogen it comes out at 2.0 eV; with sodium, at 2.1 eV |
| “HYDROGEN FINGERPRINT!” (or helium, sodium or neon) | In “Ionised gas”, all the visible lines of the element have come out: 3 for hydrogen, 2 for helium, 1 for sodium and 4 for neon | Each element has its own fingerprint. At 5.0 eV it takes 5 to 15 s for hydrogen, helium and sodium, and 8 to 45 s for neon |

The “★ Challenges” button opens five challenges with a progress ring and a “Fingerprint album”. What has been achieved is saved only in that computer's browser; “↺ Clear my progress” empties it, with a confirmation.

| Challenge | How to achieve it |
| --- | --- |
| “Using light of a single colour, make hydrogen absorb its three visible lines” | Photons, hydrogen, “A single colour”: 656, 486 and 434 nm, in any order |
| “Fire 100 photons in a row of a colour that hydrogen never absorbs” | Photons, hydrogen, “A single colour” and “Continuous” with a wavelength that matches no jump (for example, 550 nm). If the wavelength is changed or the atom absorbs a photon, the count goes back to 0 |
| “Light up sodium with the lowest-energy electron possible” | Collision, sodium, 2.1 eV (the first jump costs 2.10 eV) |
| “Get sodium to emit light you cannot see (infrared)” | Sodium emits 819 nm: in Collision from 3.7 eV, or in Ionised gas from 3.8 eV |
| “Mystery gas: guess three in a row by their fingerprint” | “? Try a mystery gas” switches to Ionised gas (with at least 4 eV) and hides the name of the gas, the colour of the nucleus, the energy-level ladder and the table of jumps. Students look at the lines and press the element they think it is. A correct answer raises the streak (“Streak: 1 of 3”); a wrong one resets it to 0. “✕ Leave the challenge” quits |

The “Fingerprint album” (button “See the album”) has one strip per element with its 10 visible lines (3 for hydrogen, 2 for helium, 1 for sodium and 4 for neon). Each line is stuck in the first time an atom emits it, in any mode.

## Use in each year group

At ages 15–16 the simulation gives substance to the Bohr model and to light as a carrier of energy. At ages 16–17 it is the central tool for relating spectra and electronic structure. In Chemistry at ages 17–18 it supports Bohr's postulates and the hydrogen spectrum. There is no content at ages 13–14 or 14–15 where it fits. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 15–16: energy levels and the colour of light

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Curriculum content.** Block A: “Using a range of scientific learning environments and resources, such as the laboratory or virtual environments”. Block B: “Atomic models: historical development of the main classical and quantum atomic models and description of the subatomic particles”. Block E: “Light and sound as waves that transfer energy”.

**Objectives.** Recognise that the electron only occupies specific energy levels. Associate absorbing with moving up a level and emitting with moving down. Relate the colour of the light to the energy of the jump. Understand the spectrum as the fingerprint of each element.

**Teaching sequence (15–20 min).**

1. Photons with hydrogen. Press “A single colour” and “One photon” (the scene starts with “White light” and “Continuous”) and leave it at 550 nm. Fire with “▸ Fire” or by clicking the lamp. The photon goes straight past: the label says “GOES STRAIGHT PAST” and explains that it carries 2.25 eV and that no jump of the atom costs that much. Ask why the atom does not make use of it.
2. Raise the wavelength to 656 nm and fire. The label says “ABSORBS 656 nm”, explains that it is the jump from n=2 to n=3 (1.89 eV), and the electron moves up to the next orbit. On “Energy levels”, an arrow shows “ΔE = 1.89 eV”.
3. Wait about 3–5 s: the label says “EMITS 656 nm” and the atom emits a photon in a random direction. The red line appears in “emission · side-on” on the spectroscope. Conclude that the atom gives the energy back as light of the same colour.
4. Repeat with 486 nm (2.55 eV) and 434 nm (2.86 eV), waiting for the atom to drop back before each shot (or using “Clear”). Point out that bluer or more violet light corresponds to bigger jumps. Sometimes the way down takes several steps: “EMITS 1879 nm · IR” and then “EMITS 656 nm”; the infrared photon cannot be seen, but it is marked in the “IR” box.
5. Switch to “Ionised gas” at 5.0 eV. The three visible lines of hydrogen appear and, within a few seconds, the stamp “HYDROGEN FINGERPRINT!”. Change the element to sodium (the yellow 589 nm line of old street lamps) and to neon (the reds and oranges of neon signs). Each element gives a different spectrum.

### Ages 16–17: spectra and electronic structure

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

**Curriculum content.** Block A: “Electronic structure of atoms from the analysis of their interaction with electromagnetic radiation” and “Atomic spectra and the electronic structure of atoms”.

**Objectives.** Calculate the energy of a photon with E = h·c / λ. Relate each line to an energy difference between levels. Distinguish excitation by photons (exact energy) from excitation by collision (minimum energy). Apply conservation of energy to cascades.

**Teaching sequence (15–20 min).**

1. Photons with hydrogen and “A single colour” at 656 nm. Open “See jumps” and check the ΔE of n=2 ↔ n=3. Calculate on the board the energy of a 656 nm photon: E = 6.63·10⁻³⁴ · 3.00·10⁸ / 656·10⁻⁹ = 3.03·10⁻¹⁹ J = 1.89 eV. Check that it matches the table.
2. Set 600 nm (with the keyboard arrows on the slider) and fire: the label says “GOES STRAIGHT PAST” and that it carries 2.07 eV, which does not correspond to any jump. Set 486 nm: it is absorbed and the electron moves up to the 2.55 eV level.
3. Watch the de-excitation from 2.55 eV. If it goes down in two steps, it emits 1879 nm (0.66 eV) and 656 nm (1.89 eV). Add them: 0.66 + 1.89 = 2.55 eV. Energy is conserved.
4. “Collision” mode with hydrogen and “One electron”. With 1.5 eV you get “COLLISION, NO JUMP”: it does not reach the first jump (1.89 eV) and the three levels show “✗ doesn't reach”. With 2.0 eV, “EXCITED” and the stamp “IT JUMPS!”: it hands over 1.89 eV and carries on with 0.1 eV. With 3.0 eV it reaches all three levels, excites the 2.86 eV one and carries on with 0.1 eV. Compare with the photon, which needs exactly the right energy.
5. “Ionised gas” with sodium at 3.0 eV: only the 589 nm line (2.10 eV) appears and, as it is the only visible one, the stamp “SODIUM FINGERPRINT!”. At 3.6 eV there is still nothing more: 3.62 eV is needed. At 3.8 eV the collisions reach the 3d level and 819 nm also appears in the “IR” box. Check that 2.10 + 1.52 = 3.62 eV. There is no direct 3d → 3s line: that jump is forbidden and the atom always goes down via 3p.
6. Finish with the absorption spectrum. Go back to “Photons” with hydrogen, “White light”, “Continuous” and “Photon flow” at “Maximum”. The atom removes exactly the 434, 486 and 656 nm photons from the beam: within a few seconds dark lines appear at those positions in “absorption · head-on” and, right below, the bright lines of “emission · side-on”, with the stamp “THEY MATCH!”. Ask why, side-on, there is extra light of the colour that is missing head-on.

### Ages 17–18, Chemistry: the Bohr model and the hydrogen spectrum

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

**Curriculum content.** Block A: “The emission spectrum of hydrogen”, “Relationship between the phenomenon of atomic spectra and the quantisation of energy”, “Bohr's atomic model. Postulates. Energy of the orbits of the hydrogen atom”, “Interpreting the emission and absorption spectra of the elements” and “Successes and limitations of Bohr's atomic model”.

**Objectives.** Interpret the visible spectrum of hydrogen as the Balmer series. Link Bohr's postulates with what can be seen. Show quantisation through energy thresholds. Recognise the limitations of the model for atoms with several electrons.

**Teaching sequence (15–20 min).**

1. Point out the hydrogen labels: the levels in the simulation are n = 2, 3, 4 and 5, with energies measured from n = 2. The ground state, n = 1, is outside the model.
2. Check it with E_n = −13.6 / n² eV: E₃ − E₂ = 1.89 eV, E₄ − E₂ = 2.55 eV and E₅ − E₂ = 2.86 eV. They match “Energy levels”. The Balmer formula gives 656, 486 and 434 nm.
3. “Ionised gas” with hydrogen at 2.0 eV: only the 656 nm line appears. Raise it to 2.6 eV: 486 nm also appears. At 3.0 eV, 434 nm appears. Press “Clear” before each change and wait about 30 s: each line has a threshold, energy is quantised.
4. Point out the 1879 and 1278 nm IR lines in the “IR” box. They correspond to jumps that end at n = 3, the Paschen series.
5. Go back to “Photons” with “White light”, “Continuous” and “Maximum”. The dark lines of “absorption · head-on” sit exactly above the lines of “emission · side-on” and “THEY MATCH!” appears: the wavelengths absorbed are the same as those emitted. Relate the two spectra of the same element.
6. Switch to sodium. The labels 3s and 3p refer to subshells that Bohr does not explain. Use this to present the limitations of the model and the need for quantum numbers.

### Ages 17–18, Physics: occasional review

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

There is no specific content on spectra beyond a passing mention. The simulation can support the block D content “Other limitations of classical physics: black-body radiation, the photoelectric effect and atomic spectra”. With hydrogen, “A single colour” at 550 nm and “Continuous” at “Maximum” “Photon flow”, no photon is absorbed (and the challenge of the 100 photons is completed). The analogy with the photoelectric effect is direct: what matters is the energy of each photon, not how many arrive.

## Misconceptions it helps to address

The simulation mainly tackles the idea that the energy of light is continuous and depends only on its intensity. Each row gives a common prior idea and how to break it down with the simulation.

| Students' idea | Correct idea | How to show it |
| --- | --- | --- |
| “If enough light arrives, the atom will eventually absorb it” | Each photon is only absorbed if its energy matches a jump | Hydrogen, “A single colour” at 550 nm, “Continuous” and “Photon flow” at “Maximum”: they all go straight past. At 656 nm, they are absorbed |
| “The electron can have any energy” | The energy of the atom is quantised | “Energy levels” with hydrogen: only 0, 1.89, 2.55 and 2.86 eV. At 600 nm the photon goes straight past |
| “Red light has more energy than blue light” | Photon energy increases as λ decreases | Hydrogen: 656 nm corresponds to 1.89 eV and 434 nm to 2.86 eV. See it in “See jumps” |
| “The atom sends the same photon back instantly, like a mirror” | It stays excited for a while and emits in a random direction, sometimes in several steps | Hydrogen at 486 nm: after a few seconds it may emit 1879 nm and then 656 nm, in different directions |
| “If an atom absorbs a colour, it can no longer emit it” or “it absorbs some colours and emits others” | It absorbs and emits the same colours; head-on that light is missing and side-on there is extra | Hydrogen, “White light”, “Continuous” and “Maximum”: dark lines in “absorption · head-on” and bright ones in “emission · side-on” in the same positions (“THEY MATCH!”) |
| “An electron needs exactly the right energy, just like a photon” | In a collision an energy equal to or greater than the jump is enough; the electron carries on with what is left | Collision with hydrogen at 2.0 eV: “EXCITED” and “IT JUMPS!”; at 3.0 eV it reaches three levels. At 1.5 eV, “COLLISION, NO JUMP” |
| “The lamp glows because the gas heats up or burns” | Collisions with electrons excite the atoms, and these emit light as they de-excite | “Ionised gas” with hydrogen at 1.0 eV: “NO LIGHT”, there are electrons but no atom is excited. Raise it to 2.0 eV: “GLOWS” with the 656 nm light |
| “All gases give the same light” | Each element has its own spectrum, like a fingerprint | “Ionised gas” at 5.0 eV: switch between hydrogen, helium, sodium and neon. Each ends with its own “… FINGERPRINT!” stamp. Then “? Try a mystery gas” |
| “Only the light we can see exists” | There are ultraviolet and infrared emissions | “Ionised gas” with sodium at 3.8 eV: 819 nm appears in the “IR” box. With hydrogen at 5.0 eV, 1879 and 1278 nm |

## Simplifications worth knowing

The simulation puts the idea “discrete levels, jumps with a specific energy” first, and to do so it simplifies the atoms and the timings. It is worth knowing about these liberties so as not to reinforce wrong ideas by accident.

1. **Hydrogen starts at n = 2.** The levels are n = 2 to n = 5 and are worth 0, 1.89, 2.55 and 2.86 eV, measured from n = 2: the lines are the Balmer lines. The ground state, n = 1, is left out, and the note in “See jumps” says so. At ages 15–16 it is enough to talk about the “lowest level”.
2. **Positive energies and few levels.** All energies are measured from the lowest level, which is 0, and there are no negative energies and no ionisation. Each atom has between 3 and 5 levels. At ages 17–18 it is worth reminding students that E_n = −13.6 / n² eV.
3. **The lowest level is not always the ground state.** In helium and neon, the E₁ level is already an excited state. From the real ground state it would take about 20 eV. In sodium the levels are 3s, 3p and 3d, with real energies; the 3s ↔ 3d jump is forbidden and does not appear. For ages 16–18, present them as level models, not as exact data.
4. **Absorption margin.** With “White light” any photon within 18 nm of a line is absorbed: with hydrogen, 640 nm is absorbed as if it were 656 nm. With “A single colour” the margin is only 2 nm, so the exact wavelength has to be set (the slider moves in steps of 2 nm). Real lines are much narrower. Also, only visible photons are absorbed and only from the lowest level: an atom that is already excited lets photons through until it drops back.
5. **Random cascade and slow timings.** The atom spends 1.3–2.7 s excited and then 2 s in each level before emitting (in the tube, 0.7–1.7 s excited and 2 s per level; after emitting, each atom rests for 2 s). The electron's jump between orbits, on the other hand, lasts a tenth of a second. From each level it goes down to any lower level with an allowed transition, with equal probability (in sodium, from 3d only to 3p). In reality the lifetime is of the order of nanoseconds and some transitions are much more likely than others.
6. **Simplified collisions.** In “Collision”, the electron excites the highest level it can reach, hands over exactly that energy and carries on more slowly with what is left; if it does not reach any jump, it bounces off with the same energy. It only collides with the atom if it is free, in its lowest level. In “Ionised gas” each possible collision excites with a probability of 40 % and the electron slows down but carries on towards the anode. “Electron energy” is the energy of each electron, not the real voltage of a lamp.
7. **Orbits like planets.** The electron moves in circular orbits drawn not to scale (the hydrogen radii go from 68 to 168 drawing units). In Bohr's model the radii grow with n². At ages 17–18 it is worth contrasting this with the idea of an orbital.
8. **Spectra that fade by themselves.** The lines in the spectra and in the UV and IR boxes lose half their brightness in about 77 s; when paused they freeze. The absorption spectrum only appears in “Photons” and only collects visible lines. In “Ionised gas”, the photon counters above each line do not fade: they are only reset with “Clear” or by changing the “Amount of gas”.
9. **IR box limited to 3000 nm.** The 4003 nm line of hydrogen and the 3444 and 6889 nm lines of neon are emitted but not drawn. They only appear in “See jumps”.
10. **Stamps and challenges.** Stamps come out once per element and visit. What has been achieved in the challenges and the album is saved in the computer's browser, so on a shared computer the progress of several students gets mixed: “↺ Clear my progress” resets it.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/espectros/) follows a predict, observe and explain structure. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It downloads in Word and LibreOffice formats so it can be adapted.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 15–16 (Year 11) | Before you start, activities 1 to 4, questions 3 and 4 of Apply what you have learnt, Review your ideas and Self-assessment | One lesson |
| Ages 16–17 (Year 12) | Before you start, activities 1 to 6 (7 is optional), Apply what you have learnt, Review your ideas and Self-assessment | One 50–55 minute lesson, or two |
| Ages 17–18, Chemistry (Year 13) | Activities 3, 5 and 6 and Going further | One lesson |

The “Before you start” table collects five prior ideas about light and atoms. It is best not to correct it at the beginning: students come back to it in “Review your ideas”. Activity 7 (the mystery gas) works as a closing task or as homework after activity 4. Some activities involve waiting (the atom takes about 5 s to drop back down and the gas lines take 10 to 40 s to appear): it is worth warning students.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | All false. a) It only absorbs the wavelengths of its jumps (activity 1). b) It only occupies certain levels (activity 1). c) What matters is the energy of each photon, not how many arrive (activity 1). d) Each element has its own spectrum (activity 4). e) Blue light carries more (activity 3) |
| Activity 1 | 550 nm (green): no, “GOES STRAIGHT PAST”. 600 nm (orange): no. 656 nm (red): yes, n = 2 → 3, 1.89 eV. 486 nm (blue-green): yes, n = 2 → 4, 2.55 eV. 434 nm (violet): yes, n = 2 → 5, 2.86 eV. The electron can only move to particular levels; the photon must carry exactly that energy difference |
| Activity 2 | No: after 3–5 s it drops back and emits a photon. 656: it emits 656 nm in any direction; red line in “emission · side-on”. 486: it emits 486 nm or, in two steps, 1879 nm (IR, “IR” box) and 656 nm. 0.66 + 1.89 = 2.55 eV: energy is conserved |
| Activity 3 | 656 nm, red, n = 2 ↔ 3, 1.89 eV. 486 nm, blue-green, n = 2 ↔ 4, 2.55 eV. 434 nm, violet, n = 2 ↔ 5, 2.86 eV. The shorter the wavelength, the more energy, as E = h · c / λ says |
| Activity 4 | Hydrogen: 656, 486 and 434 nm (mainly red). Helium: 588 and 447 nm (yellow and blue). Sodium: 589 nm (yellow). Neon: 703, 639, 585 and 454 nm (reds and oranges). Each element has different levels and emits different lines: by identifying them we know which elements are in a star's light |
| Activity 5 | 1.5 eV: “COLLISION, NO JUMP”, no level (“✗ doesn't reach”), the electron bounces off with 1.5 eV. 2.0 eV: “EXCITED” and “IT JUMPS!”; it reaches the 1.89 eV level and carries on with 0.1 eV. 3.0 eV: it reaches the 1.89, 2.55 and 2.86 eV levels, excites the highest one and carries on with 0.1 eV. The electron does not need the exact energy: it is enough to have at least the energy of the jump, and it keeps the rest |
| Activity 6 | Dark lines at 656, 486 and 434 nm, right above the bright lines; stamp “THEY MATCH!”. The atom absorbs and emits in the same jumps between the same levels: head-on that light is missing, and side-on there is extra |
| Activity 7 | Open answer. Clues: 656, 486 and 434 nm, hydrogen; 588 and 447 nm, helium; only 589 nm, sodium; 703, 639, 585 and 454 nm, neon. Helium and sodium have an almost identical yellow line (588 and 589 nm): they are told apart by helium's 447 nm line and by the infrared (1851 nm for helium, 819 nm for sodium). There is no need to wait for all the lines |
| Apply what you have learnt | 1) E = 6.63 · 10⁻³⁴ · 3.00 · 10⁸ / 656 · 10⁻⁹ = 3.03 · 10⁻¹⁹ J = 1.89 eV. 2) λ = h · c / E = 1.99 · 10⁻²⁵ / (2.10 · 1.60 · 10⁻¹⁹) ≈ 592 nm, yellow: sodium (589 nm). 3) Sodium emits almost only at 589 nm (yellow), and neon's strongest visible lines are in the red and orange. 4) Its energy (2.07 eV) does not match any jump: it makes no difference how many arrive |
| Going further | 1) E₃ − E₂ = 13.6 · (1/4 − 1/9) = 1.89 eV; E₄ − E₂ = 2.55 eV; E₅ − E₂ = 2.86 eV. They match. 2) 656 nm appears at 2.0 eV (the first slider value above 1.89 eV), 486 nm at 2.6 eV (2.55 eV) and 434 nm at 3.0 eV (2.86 eV): each line has a threshold because energy is quantised |
