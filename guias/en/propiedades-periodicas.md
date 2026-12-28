# Teacher guide: periodic properties simulation

## Quick reference

The periodic properties simulation shows not only how atomic radius, ionic radius, ionisation energy, electron affinity and electronegativity vary, but why. It draws two atoms cut in half and at the same scale, with their electron shells, and underneath it works out the effective nuclear charge with Slater’s rules: how many protons there are and how many each group of electrons shields. That way you can see that across a period the charge wins and down a group the shell wins. The energies are always measured values (NIST and the X-Ray Data Booklet), and you can remove inner electrons or one after another to find the big jump. Its main use is Bachillerato 2 Chemistry, with applications in Bachillerato 1.

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/propiedades-periodicas](https://simulaciencia.es/en/simulations/propiedades-periodicas/) |
| Year groups | Bachillerato 2 Chemistry (main use) and Bachillerato 1 Physics and Chemistry |
| Subject | Physics and Chemistry, Chemistry |
| Suggested length | 20–25 minutes of explanation per property with the simulation projected; the activity worksheet fills one or two lessons |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install. A large screen is better for explaining |
| Prior knowledge | Electron configuration with the Aufbau (Madelung) diagram, shells and subshells, position in the periodic table |
| Accessibility | Four visual themes under the gear (SimulaCiencia, Dark, Light and High contrast) and full screen. Changes of element and removed electrons are announced to screen readers. The table can be navigated with the keyboard |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

At the top you choose one of five properties: **Atomic radius**, **Ionic radius**, **Ionisation**, **Affinity** and **Electronegativity**. They all share the same screen:

- **The atoms.** On the left, two atoms (A and B) cut in half and at the same scale. The rings are the shells with electrons, in the colours of the Electron configuration viewer (1 red, 2 orange, 3 green, 4 blue, 5 violet, 6 pink). The dots are the outer electrons, but they are not orbits: the electron is spread out in a cloud. The inner shells are drawn as a sphere.
- **The charge count.** Under each atom, a bar with its protons and, cascading below, Slater’s three groups: electrons in deeper shells shield 1 each (grey), those in shell n − 1 shield 0.85 (yellow) and those in the same shell only 0.35 (striped; 0.30 in 1s). On the right is the written subtraction, for example «11 − 2 · 1 − 8 · 0.85 = 2.2». What is left unshielded is the effective nuclear charge, Z<sub>eff</sub> = Z − S.
- **The central card** changes with the mode: overlapping outlines of the two radii, the isoelectronic series, the energy staircase, the anion or the Pauling scale.
- **The panel** on the right gives the values for A and B and explains the difference in four lines.
- **The periodic table**, coloured by the property, is used to choose the element (H to Rn, without the f-block), and the **graph** against Z shows the sawtooth of each period. Exceptions are marked with a dot.

**Compare with** chooses atom B: the next one in the period (→), the next one in the group (↓) or none. «▶ Go down the group» or along the period changes them automatically.

### The five modes

| Mode | What you see | Data |
| --- | --- | --- |
| Atomic radius | The two atoms to scale, the Z<sub>eff</sub> of the outer electron and the radius | Calculated (Clementi and Raimondi, 1967) |
| Ionic radius | The atom and its ion, or an isoelectronic series (for example N³⁻, O²⁻, F⁻, Na⁺, Mg²⁺ and Al³⁺, all with 10 electrons). «Go through the series» | Shannon (1976), coordination 6; the atom with its covalent radius (Cordero, 2008) |
| Ionisation | The energy staircase of each shell. Touch a level to remove an inner electron (stamp «N TIMES MORE!») or «Keep removing» for successive energies (stamp «JUMP!» when an inner shell starts) | NIST; inner electrons from the X-Ray Data Booklet, measured in the solid |
| Affinity | «Add an electron»: where it goes in and how much energy is released, with ΔH next to it and its sign. If the anion is not stable (noble gases, Be, Mg, N, Zn…), it says so | Measured values |
| Electronegativity | The pair in a bond and the Pauling scale. The help mentions Mulliken and Allred-Rochow | Pauling, no units |

Slater’s model **explains the trend**, but it is not used to calculate energies: the energies shown are always measured. The energy staircase is not to scale, because the inner-shell energies are huge; the numbers, however, are the measured ones.

### Challenges

1. Go down a group in Atomic radius and explain why it grows even though there are more protons.
2. Remove an inner electron and compare its energy with that of the outermost one.
3. Find the big jump in successive ionisation energies.
4. Find an exception in the ionisation energy across a period.
5. Try to give an electron to a noble gas.
6. Go through an isoelectronic series and explain why the ions are not the same size.

### Sharing the simulation ready set up

The 🔗 button copies an address with what is on screen. It can also be typed by hand:

| Parameter | Effect | Example |
| --- | --- | --- |
| `modo=` | `radio`, `ionico`, `ionizacion`, `afinidad` or `electronegatividad` | …/propiedades-periodicas/?modo=ionizacion |
| `z=` or `elemento=` | Element, by atomic number, symbol or Spanish name | `z=11`, `elemento=cl` |
| `comparar=` | `periodo`, `grupo` or `ninguno`; in Ionic radius, `atomo` or `iso` | `comparar=grupo` |
| `electron=` | In Ionisation, the subshell of the electron removed | `electron=2p` |
| `retos=1` | Opens the challenges panel | |

## Use in each year group

The curriculum content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Bachillerato 1: radius, ionisation and affinity

*Ages 16–17 · Year 12 in the UK · 11th grade in the US*

**Curriculum content.** Block A, “Chemical bonding and the structure of matter”: “Electron configuration and the periodic system. Periodic properties of the chemical elements: atomic radius, ionisation energy and electron affinity”.

**Objectives.** Explain how radius and ionisation energy vary with two ideas: the shell the electron is in and the charge that attracts it. Know that electrons in the same shell hardly shield each other.

**Suggested lesson (50 min).**

1. **Opening question (5 min).** “Chlorine has 17 electrons and sodium 11. Which is bigger?”. Almost everyone says chlorine.
2. **Atomic radius across period 3 (15 min).** From sodium to chlorine with «→ period»: the count shows Z<sub>eff</sub> rising from 2.2 to 6.1 and shell 3 shrinking.
3. **Down group 1 (10 min).** «↓ group» and «Go down the group»: Z<sub>eff</sub> stays at 2.2, but the electron is one shell further out.
4. **Ionisation (15 min).** The first energy across period 2 and the exceptions B and O. Remove a 2p electron from sodium: it costs about 6 times more than 3s.
5. **Wrap-up (5 min).** The two ideas on the board: more protons with the same shell, more attraction; one more shell, further away.

### Bachillerato 2 Chemistry: the five properties

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Curriculum content.** Block A, “Chemical bonding and the structure of matter”, section 3: “Periodic properties: atomic radius, ionic radius, ionisation energy, electron affinity, electronegativity. Application to predicting the values of the properties of the elements in the table from their position in it”.

**Suggestion (two lessons).** First: atomic radius, ionic radius (atom → ion and isoelectronic series) and successive ionisation energies, with the big jump as evidence for shells. Second: affinity (why fluorine releases less than chlorine and noble gases do not gain electrons) and electronegativity, linking it to the type of bond. University entrance exam questions that ask you to “justify the order” are solved with Slater’s count.

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| “More electrons, bigger atom” | Across a period the electrons go into the same shell and hardly shield each other; the extra protons pull harder and the atom shrinks | Sodium against chlorine: 190 pm against 79 pm |
| “More protons always means a smaller atom” | Going down a group, the extra protons are shielded by a full shell; the new shell wins | Potassium against sodium: Z<sub>eff</sub> = 2.2 in both, and K is bigger |
| “All electrons shield the same” | Inner ones shield almost 1; those in the same shell, only 0.35 | Slater’s cascade with its colours |
| “Electrons go round in orbits” | The electron is spread out in a cloud; the rings are probability zones | «How to read the scene» |
| “Ionisation energy always increases across a period” | There are exceptions: B lower than Be, O lower than N | The dot on the graph and challenge 4 |
| “Ions with the same number of electrons are the same size” | With more protons, the same cloud is squeezed more | Isoelectronic series: from N³⁻ (146 pm) to Al³⁺ (53.5 pm) |
| “Fluorine releases the most energy when it gains an electron” | Chlorine releases more (348.6 against 328.2 kJ/mol): in fluorine, which is so small, the new electron is repelled by the others | Affinity mode, F against Cl |
| “Noble gases have the highest affinity because they are stable” | They do not gain electrons: the anion is not stable | Challenge 5 with argon |

## Simplifications worth knowing

1. **Slater explains, it does not calculate.** Slater’s rules give an idea of the effective charge, but they do not tell a p electron from an s electron in the same shell, nor account for the repulsion between two electrons in the same orbital. That is why they do not explain the B/Be and O/N exceptions, and the scene says so.
2. **Radii from different sources.** Atomic radius is calculated (Clementi); Ionic radius uses crystal radii (Shannon) and draws the atom with its covalent radius, so as not to mix sources. In successive energies the ion is drawn with an estimated radius («≈»).
3. **Inner electrons measured in the solid.** The X-Ray Data Booklet energies are approximate for comparing with the free atom.
4. **Compressed scale** in the energy staircase.
5. **No f-block.** Lanthanides and actinides cannot be chosen; H to Rn.
6. **Affinity with its sign.** It is given as energy released (positive if released), with ΔH next to it with its sign, which is the convention in many Bachillerato textbooks.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/propiedades-periodicas/) follows the predict, observe and explain scheme. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| Bachillerato 1 | Activities 1 to 4 and Apply what you have learnt (1 and 2) | One 50-minute lesson |
| Bachillerato 2 | All, with Apply what you have learnt and Going further | Two lessons |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: chlorine is smaller (activity 1). b) False: potassium is bigger (activity 2). c) False: B < Be and O < N (activity 4). d) False: with more protons, the ion is smaller (activity 5). e) False: noble gases do not gain electrons (activity 6) |
| Activity 1 | Na: 11 − 2 · 1 − 8 · 0.85 = 2.2; radius 190 pm. Cl: 17 − 2 · 1 − 8 · 0.85 − 6 · 0.35 = 6.1; radius 79 pm. The new electrons go into the same shell and shield only 0.35; each new proton attracts more than the new electron shields, so Z<sub>eff</sub> rises and shell 3 shrinks |
| Activity 2 | Li 167 pm, Na 190 pm, K 243 pm. Z<sub>eff</sub> = 1.3 in Li and 2.2 in Na and K: almost the same. What changes is the shell of the outer electron (2, 3 and 4), further and further out |
| Activity 3 | Na: 3s 495.8 kJ/mol; a 2p costs about 6 times more (Z<sub>eff</sub> = 6.85 against 2.2 and one shell closer). Mg successive: 737.7; 1450.7; 7732.7 kJ/mol. The big jump, about 5.3 times, comes at the third, because it comes out of an inner shell: magnesium has 2 valence electrons and forms Mg²⁺ |
| Activity 4 | Li 520.2; Be 899.5; B 800.6; C 1086.5; N 1402.3; O 1313.9; F 1681.0; Ne 2080.7 kJ/mol. It grows because of Z<sub>eff</sub>. Exceptions: B (its 2p electron is slightly higher in energy than 2s) and O (the fourth 2p electron goes into an orbital that is already occupied and is repelled). Slater does not explain them |
| Activity 5 | N³⁻ 146, O²⁻ 140, F⁻ 133, Na⁺ 102, Mg²⁺ 72, Al³⁺ 53.5 pm. They all have 10 electrons; the number of protons rises from 7 to 13 and squeezes the cloud. Na 190 pm (covalent 166) → Na⁺ 102: it loses the whole of shell 3 |
| Activity 6 | F 328.2; Cl 348.6 kJ/mol released. Fluorine is so small that the new electron is repelled by the other seven in shell 2. Argon: the anion is not stable; the electron would have to go into shell 4, heavily shielded |
| Activity 7 | It increases towards the top right: F 3.98 (the highest), Cs 0.79. Na–Cl difference: 3.16 − 0.93 = 2.23, ionic bond; C–H: 2.55 − 2.20 = 0.35, almost non-polar covalent |
| Apply what you have learnt | 1) Mg > Si > S: same shell, increasing Z<sub>eff</sub>. 2) Rb > K > Na: one more shell each time. 3) O²⁻ > F⁻ > Na⁺ > Mg²⁺: isoelectronic, more protons. 4) The jump between the 3rd and the 4th shows 3 valence electrons: group 13 (it is aluminium). 5) The IE of K is lower than that of Na: the electron is in shell 4, further away, with the same Z<sub>eff</sub> |
| Going further | 1) Mulliken: (IE + EA) / 2; Allred-Rochow: proportional to Z<sub>eff</sub> / r². All three give the same trend. 2) Na 3s: Z<sub>eff</sub> = 2.2; Na 2p: 11 − 2 · 0.85 − 7 · 0.35 = 6.85. 3) The jump is clearer in successive energies than in first ionisation energies: it is the experimental evidence for shells |
