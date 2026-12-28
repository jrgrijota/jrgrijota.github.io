# Teacher guide: electron configuration simulation

## Quick reference

The electron configuration simulation is a single scene. Electrons climb an energy ladder one at a time and always take the lowest-energy free slot, while the periodic table of all 118 elements is coloured by blocks (s, p, d and f) at the same time. It has two modes. In “Fill the atom”, students add or remove electrons, pick an element in the table or form an ion, and the scene explains each step with a sentence, the Moeller diagram and the 3D orbital. In “Place them yourself”, an element is chosen (up to krypton) and the students place the ↑ and ↓ arrows in the orbital boxes themselves; the scene corrects them by saying which rule fails, without giving the answer. Its main use is at ages 15–16; at ages 16–17 it helps to fix the filling order and the exceptions, and in Chemistry at ages 17–18 it works as a review.

| Item | Detail |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-configuracion-electronica](https://jrgrijota.github.io/simulacion-configuracion-electronica/?lang=en) |
| Year groups | Ages 15–16 and 16–17; review in Chemistry at ages 17–18 |
| Subject | Physics and Chemistry; Chemistry |
| Suggested time | 15–20 minutes of explanation with the simulation on the projector; the activity worksheet fills one or two lessons |
| Materials | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install. On a phone the table is shown compact and can be enlarged by halves (groups 1–9 and 10–18); a large screen is better for explaining |
| Prior knowledge | Atomic structure (protons, neutrons and electrons), atomic number, the idea of a shell or energy level and basic use of the periodic table |
| Accessibility | Four visual themes under the “Settings” gear (SimulaCiencia, Dark, Light and High contrast; the table blocks are also told apart by pattern) and full screen. “Step by step” stops each electron and checks the three rules. Everything can be used with the keyboard (← → change element, + and − gain or lose an electron, ▲ ▼ go up and down the ladder, the arrow keys and Enter choose in the table, Tab and Space put arrows in the boxes) and important changes are announced for screen readers. The link button copies an address that opens the simulation just as it is now, to paste into the worksheet or the virtual classroom |

## How the simulation works

The screen is one scene. On the left is the “Energy ladder”: each subshell (1s, 2s, 2p, 3s…) is a glass shelf, higher up the more energy it has. They are in **filling order** and not to scale. The shelves of the filled subshells and the next two are shown (▲ and ▼ go up and down; ↩ goes back to the last electron), and the current period is framed. Below are “Remove one” and “Add one”, and the “Ion:” row with “− e⁻” and “+ e⁻”, which gives the charge and says whether it is a cation or an anion. On the right is the full periodic table; the lanthanides and actinides go in the two rows below, with their gaps 57–71 and 89–103 marked. Under the table, the status panel gives the symbol, block, period and group, the configuration, the short form (for example [Ar] 4s² 3d⁶), the shells and a sentence that explains what has just happened; next come the 3D orbital circle and the Moeller diagram, which is marked at the same time. The header holds the title, the mode rail, the class link, the “?” (How to read the scene), “Challenges” and the “Settings” gear. The context row brings together “View” (Subshells or Orbitals), the sentence, “Step by step” and “Empty”.

The blocks keep their colours throughout the scene: **pink** for the s block, **orange** for p, **blue** for d and **green** for f. In the “Subshells” view each subshell is a capsule with as many slots as electrons it holds (2, 6, 10 and 14). In the “Orbitals” view each orbital is a box with one ↑ arrow or two (↑↓).

| Mode | Controls and starting values | What you see |
| --- | --- | --- |
| Fill the atom | Empty atom. “Add one” and “Remove one”; “− e⁻” and “+ e⁻” for the ion; tapping an element in the table fills it completely. “View”: Subshells (initial) or Orbitals. “Step by step” (off) | Electrons enter one at a time into the lowest-energy free slot. Stamps mark the key moments: “4s BEFORE 3d!” (in potassium), “NOBLE GAS!” and “THE d BLOCK STARTS!”. With “Step by step”, each electron stops and the context panel checks lowest energy, Hund and Pauli |
| Place them yourself | An element is chosen in the table (up to krypton, Z = 36) or “Another element” picks one at random. Tap a box: empty → ↑ → ↑↓ → empty. “Check” corrects | Always in the “Orbitals” view. If electrons are missing or extra, the label says “1 MISSING”, “3 MISSING” or “1 TOO MANY”. If there is a mistake, it says “ALMOST · LOWEST-ENERGY RULE FAILS” or “ALMOST · HUND’S RULE FAILS” and explains the rule without giving the answer. If it is right, the stamp “CORRECT!” |

The orbital circle has three ways of drawing it (the “Realistic · Model · Both” selector): **Realistic** paints flashes, each one a place where the electron may appear, appearing more where it is more probable; **Model** draws the surface that encloses the zone where the electron is 90 % of the time, as in textbooks; **Both** overlays them to show that they match. It is turned by dragging or with the keyboard arrows, ▸ switches to another orbital of the subshell and ⤢ enlarges it.

**The atom viewer.** In “Fill the atom”, the “Table · Atom” selector swaps the table for an atom viewer; the table stays small below and takes you back. “Orbits” shows the shell model: one ring per level, each in its own colour, with the electrons grouped by subshell and in the colour of their block. Only the outer edge is to scale, with the atomic radius in picometres on a fixed ruler (“enlarge the atom” readjusts it); when a new level begins, the “NEW LEVEL!” stamp and the outline of the previous noble gas appear. “Cloud” shows the whole atom with “Realistic · Model · Both”: flashes in the colour of each level, drawn afresh each time with the orbital’s probability, or 90 % surfaces, where the outer part hides the inner part, which is useful for talking about shielding. The level and subshell chips choose what is drawn; leaving a single subshell on (or tapping it on the ladder) lets you pick its orbitals one by one (px, py, pz…). The radii are those calculated by Clementi up to radon and covalent radii up to plutonium; beyond that and for ions the size is not to scale, and the scene says so. Direct links: `?z=11&ver=atomo` and `?z=26&ver=atomo&atomo=nube`.

Elements that support the explanation:

- **The three rules.** Lowest energy first (Aufbau), Hund (in orbitals of the same energy, one goes into each box first and then they pair up) and Pauli (two electrons at most per box, with opposite spins). They appear in the “Step by step” panel and in the corrections in “Place them yourself”.
- **4s before 3d.** At potassium (Z = 19), the next electron goes into the 4s and not the 3d. The stamp marks it and the panel explains it. It is the most productive moment of the lesson.
- **Ions.** When electrons are removed, those with the highest n leave first: in iron, Fe²⁺ = [Ar] 3d⁶, not [Ar] 4s² 3d⁴. When they are added, they go into the lowest-energy free slot.
- **Exceptions.** The scene shows large the configuration given by the Moeller diagram, which is the one that places each element in the table, and below, small and with an exception label, the real one (NIST data) for chromium, copper and 18 other elements. From Z = 104 on, the configurations are predicted and the scene says so.
- **The Moeller diagram.** It is the shortcut to remember the same ladder order and it is marked as you fill.
- **“How to read the scene” (“?”).** It explains ten key ideas and has five unfoldable “Think and check” questions.
- **“Challenges”.** Five challenges, saved only in that browser: fill an atom up to a noble gas, watch the 4s fill before the 3d, find the element whose configuration ends in 3p⁴, place nitrogen correctly on the first try in “Place them yourself”, and form the Fe²⁺ ion and see which electrons leave first. The “↺ Clear progress” button empties them.
- **Class link.** The 🔗 button copies an address that opens the simulation with the mode, element, charge and view just as they are now. It can also be written by hand: `?z=26&carga=2&vista=orbitales`, `?modo=coloca&z=7` or `?z=19&lento=1`.

## Use in each year group

At ages 15–16 the simulation works on electron configuration and its relation to the periodic table; at ages 16–17 it fixes the filling order, the exceptions and ions, and in Chemistry at ages 17–18 it is a review before periodic properties. At ages 14–15 there are no learning outcomes where electron configuration fits. The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 15–16: electron configuration and the periodic table

*Year 11 in the UK · 10th grade in the US · 4.º ESO in Spain*

**Core content.** Block A: “the laboratory or virtual environments”. Block B: “Electron configuration of the elements and position in the periodic table” and “Atomic models: historical development of the main classical and quantum atomic models and description of subatomic particles, relating it to advances in physics and chemistry”.

**Objectives.** Write the electron configuration of the first elements using the filling order. Apply the lowest-energy, Hund and Pauli rules. Relate the outer shell to the group and period, and recognise the blocks of the table. Explain why the noble gases are stable.

**Teaching sequence (15–20 min).**

1. “Fill the atom” mode, “Subshells” view. Press “Add one” three times: the first two fill the 1s and the third goes into the 2s. Show that each electron goes into the lowest free slot of the ladder. Carry on to neon and see the “NOBLE GAS!” stamp: 1s² 2s² 2p⁶.
2. Tap lithium, sodium and potassium in the table. All three end in one s electron in their outer shell, and that is why they are in the same group. Look at the colour of the table: it is the block, not the type of element.
3. Go up to argon and add one: potassium does not carry on in the 3d but in the 4s (“4s BEFORE 3d!” stamp). Press “Step by step” and check it with the three rules. Ask why shell 3 is left unfilled (it holds 18).
4. Switch to the “Orbitals” view and tap oxygen: 2p⁴ = ↑↓ ↑ ↑. Explain Hund: one goes into each box first and only the fourth pairs up. Compare with nitrogen (2p³ = ↑ ↑ ↑).
5. “Place them yourself” mode with nitrogen and then oxygen. Let the students place the arrows and press “Check”: the scene says which rule fails without giving the answer.
6. Look at the Moeller diagram: it is a shortcut to remember the order of the ladder, and it appears by itself as you fill. Press “?” and read the idea that a box is not a place but an energy state.
7. Close with “Challenges”: noble gas, 3p⁴ and nitrogen on the first try.

### Ages 16–17: filling order, exceptions and ions

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

**Core content.** Block A: “Electronic structure of atoms after analysing their interaction with electromagnetic radiation”.

**Objectives.** Apply the filling order up to the d and f blocks, and recognise that the Moeller diagram is a shortcut and not a law. Explain chromium and copper as exceptions because of the stability of a half-filled or filled d subshell. Write the configuration of ions and justify why the cation of a transition metal loses its 4s electrons first. Relate the configuration to group, period and block.

**Teaching sequence (15–20 min).**

1. Go up to chromium. The scene shows large [Ar] 4s² 3d⁴, the one from the Moeller diagram, and below, small and with the exception label, the real one: [Ar] 4s¹ 3d⁵. Ask why a half-filled d subshell is more stable. Repeat with copper (4s¹ 3d¹⁰).
2. Press “Step by step” from scandium: watch the 3d fill and the sentence “Here the group is not read by counting valence electrons”.
3. Choose iron and press “− e⁻” twice. Fe²⁺ = [Ar] 3d⁶: the 4s electrons leave, even though they filled first. Press “− e⁻” a third time for Fe³⁺ = [Ar] 3d⁵ and relate it to the half-filled d subshell. This is the “Fe²⁺” challenge.
4. Go up to lutetium (Z = 71): the next electron goes into the 5d because the 4f is full; that is why the table has two loose rows below. Lanthanum and cerium are exceptions: the scene shows the real configuration underneath.
5. With an anion (for example oxygen and “+ e⁻” twice), check that O²⁻ ends up like neon: 1s² 2s² 2p⁶.
6. Ask for a prediction: using the table, work out the configuration of an element from its position, and check it in “Place them yourself” or on the ladder.

### Ages 17–18, Chemistry: review

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

The simulation helps to review the Pauli exclusion principle, Hund’s rule and electronic structure before periodic properties and bonding. A useful activity is to ask for the most stable ion of an element (for example Al³⁺, S²⁻ or Fe²⁺) and check that the ions of groups 1, 2, 16 and 17 have a noble-gas configuration, while the transition-metal ones do not. The 3D orbital circle, with “Realistic” and “Model”, helps to remember that an orbital is a region of probability and not a trajectory.

## Misconceptions it helps to address

The simulation mainly challenges the idea that electrons orbit the nucleus and the idea that the 3d fills before the 4s. Each row gives the common prior idea and how to take it apart with the simulation.

| Student idea | Correct idea | How to show it |
| --- | --- | --- |
| “Electrons orbit the nucleus like planets” | An orbital is a region where the electron is likely to be found, not a trajectory | Orbital circle in “Realistic”: flashes in different places, denser where it is more probable; “Both” shows the 90 % surface |
| “Every shell holds 8 electrons” | Shell 2 holds 8, shell 3 holds 18 and shell 4 holds 32; the 8 is the outer shell of a noble gas | Iron, “by shells: 2 · 8 · 14 · 2”; potassium opens period 4 before shell 3 is full |
| “The 3d fills before the 4s because 3 is less than 4” | In potassium and calcium the 4s has less energy; in ions the 4s electrons leave first | “4s BEFORE 3d!” stamp; Fe²⁺ challenge |
| “Each box is a place where the electron is” | A box is an energy state; the shape of the orbital is the cloud in the circle | “?” (“Each box is an energy state, not a place”) and “Place them yourself” |
| “Electrons pair up as soon as they can” | Hund: in orbitals of the same energy, one goes into each box first | Oxygen in “Orbitals” view: ↑↓ ↑ ↑, and “ALMOST · HUND’S RULE FAILS” in “Place them yourself” |
| “The ↑ and ↓ arrows mean the electron spins on itself” | They are a convention for spin, a property of the electron; it does not spin like a top | “?” (“The ↑ and ↓ arrows are a convention for spin”) |
| “Helium is in the p block because it is in group 18” | Helium is in the s block: its 1s is complete | Helium in the table: pink colour of the s block and group 18 |
| “All elements follow the Moeller diagram” | Chromium, copper and 18 other elements have a different real configuration | Chromium and copper: exception label with the real configuration |
| “An ion loses the last electrons that were filled” | It loses those of the outermost shell (highest n), even if they were filled earlier | Fe²⁺ = [Ar] 3d⁶ and the panel sentence |

## Simplifications worth knowing

1. **The ladder is in filling order, not to scale.** Subshells are ordered by Madelung’s (n + l) rule, the one in the Moeller diagram, and real energies are not calculated. A higher shelf means more energy, but the gaps mean nothing.
2. **Hydrogen orbitals.** The cloud and the shapes of the 3D orbital are those of the hydrogen atom for each n and l; atoms with several electrons have slightly different orbitals. Only the shape is drawn: inner nodes are not painted and no real densities are claimed.
3. **The Moeller configuration is the one taught.** For the exceptions the scene shows it large, because it is the one that places each element in the table and the one asked for at ages 12–16, and the real one small, with data from the NIST tables (ground state of neutral atoms).
4. **Ions.** When electrons are removed, those with the highest n leave first and, if tied, those with the highest l; when added, they go into the lowest-energy free slot.
5. **Elements with Z ≥ 104.** Their configurations are predicted: these atoms last fractions of a second and could not be measured.
6. **“Place them yourself” goes up to krypton.** With more electrons the boxes do not fit on the screen; the lower subshells arrive already placed when there is no room.
7. **Spin as ↑ and ↓.** It is a graphical convention; spin is not simulated as a rotation.
8. **No ionisation energies or periodic properties.** The scene is only about configuration; periodic trends are left for another activity.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/configuracion-electronica/) follows the predict, observe and explain scheme. Each activity links to the simulation already set up, so it works in the computer room, with tablets or as homework. It can be downloaded in Word and LibreOffice to adapt it.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 15–16 | Activities 1 to 4 and 7, Apply what you have learnt (1 to 3) and the challenges | One or two 50–55 minute lessons |
| Ages 16–17 | Activities 3 to 7, Apply what you have learnt and Going further | One lesson |

The “Before you start” table holds five prior ideas. It is best not to correct it at the start: students come back to it in “Review your ideas”.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: shell 2 holds 8, but shell 3 holds 18 and shell 4 holds 32 (activity 1). b) False: in potassium and calcium the 4s fills before the 3d (activity 2). c) False: Hund says one goes into each box first and only then do they pair up (activity 3). d) False: helium is in the s block (activity 1). e) False: an ion of a transition metal loses its 4s electrons first (activity 5) |
| Activity 1 | Neon: 1s² 2s² 2p⁶ (10 electrons, period 2, group 18). Argon: 1s² 2s² 2p⁶ 3s² 3p⁶ (18, period 3, group 18). Both end in p⁶ and have a complete outer shell: that is why they are noble gases and react very little. Helium (1s²) is also a noble gas, but it is in the s block |
| Activity 2 | Potassium (Z = 19): [Ar] 4s¹. Electron 19 does not go into the 3d but into the 4s, because the 4s has less energy than the 3d. Scandium (21): [Ar] 4s² 3d¹, the first of the d block. Calcium (20): [Ar] 4s². The 3d starts to fill after the 4s, so shell 3 is still not complete |
| Activity 3 | Carbon (2p²): ↑ ↑ and an empty box. Nitrogen (2p³): ↑ ↑ ↑. Oxygen (2p⁴): ↑↓ ↑ ↑. By Hund, the three 2p orbitals have the same energy and each box gets one electron first; only the fourth electron pairs up |
| Activity 4 | Sulfur (Z = 16): 1s² 2s² 2p⁶ 3s² 3p⁴, with 3p⁴ = ↑↓ ↑ ↑; 6 valence electrons, period 3, group 16. If two electrons pair up in a 3p box while others are empty, the scene says “ALMOST · HUND’S RULE FAILS”; if a higher subshell is filled before a lower one, “ALMOST · LOWEST-ENERGY RULE FAILS” |
| Activity 5 | Iron: [Ar] 4s² 3d⁶. Fe²⁺ = [Ar] 3d⁶ (it loses both 4s electrons). Fe³⁺ = [Ar] 3d⁵ (half-filled d subshell). The 4s electrons are those of the outermost shell, even though they filled first |
| Activity 6 | Chromium: Moeller [Ar] 4s² 3d⁴; real [Ar] 4s¹ 3d⁵ (half-filled d subshell). Copper: Moeller [Ar] 4s² 3d⁹; real [Ar] 4s¹ 3d¹⁰ (filled d subshell). They are exceptions: the stability of a half-filled or filled d subshell makes up for the energy of moving an electron from the 4s |
| Activity 7 | Neon 38 pm; sodium 190; magnesium 145; aluminium 118; silicon 111; phosphorus 98; sulfur 88; chlorine 79; argon 71. From neon to sodium the atom jumps in size: the new electron starts level 3, farther from the nucleus and shielded by the 10 inner electrons. From sodium to argon it shrinks: each element has one more proton and the electrons go into the same level, so the nucleus pulls them more strongly. In “Cloud · Model” only the outer level is seen, hiding the inner ones |
| Apply what you have learnt | 1) Cl: 1s² 2s² 2p⁶ 3s² 3p⁵; period 3, group 17, 7 valence electrons. 2) Mg²⁺: 1s² 2s² 2p⁶, like neon; S²⁻: 1s² 2s² 2p⁶ 3s² 3p⁶, like argon. 3) Arsenic (Z = 33): 3 + 10 + 2 + 18 = 33 electrons; p block, period 4, group 15. 4) Ca: [Ar] 4s², the last electron goes into the 4s (s block); Sc: [Ar] 4s² 3d¹, the last goes into the 3d (d block) |
| Going further | 1) Mn: [Ar] 4s² 3d⁵; Mn²⁺ = [Ar] 3d⁵; Mn⁷⁺ = [Ar]. 2) Ag: Moeller [Kr] 5s² 4d⁹; real [Kr] 5s¹ 4d¹⁰, like copper in group 11. 3) The lanthanides fill the 4f and the 5d boxes; lutetium (Z = 71) is the first of the d block in that period because the 4f is full |
