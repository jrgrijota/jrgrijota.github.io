# Teacher guide: “Atomic Orbitals” viewer

## Quick reference

“Atomic Orbitals” is a laboratory-style viewer for seeing the shape, size and inner structure of orbitals. In the **Orbital** view it draws the exact solution of the Schrödinger equation for one electron and a nucleus of charge Z (H, He⁺, Li²⁺…), from 1s to 6f, with no meshes and no ready-made drawings: the function is calculated at every pixel. It can be shown as an **isosurface** with the sign of ψ in colour, as a **density** or as **points** that appear one by one at positions sampled with the real probability. A **cut** opens the orbital to show its nodes, and the radial probability plots can be read on the viewer itself. In the **Atom** view you choose an element from H to Kr and see its occupied orbitals with their effective nuclear charge, to understand why the 4s orbital sets the size of potassium. It has two levels: **Ages 16–18** and **University**, which adds the formulas for R(r) and Y(θ, φ), the radial function and the mean radius. Its main use is in Chemistry at ages 17–18.

| Item | Detail |
| --- | --- |
| Link | [jrgrijota.github.io/simulacion-orbitales](https://jrgrijota.github.io/simulacion-orbitales/?lang=en) |
| Year groups | Chemistry at ages 17–18, with an application in Physics and Chemistry at ages 16–17 and in first-year university courses |
| Subject | Chemistry; Physics and Chemistry |
| Suggested time | 15–20 minutes of explanation with the viewer on the projector; the activity worksheet fills one lesson |
| Materials | Projector or interactive whiteboard; runs in the browser, also on phones and tablets, with nothing to install. “Projection mode” gives the viewer the full width and keeps the controls in a “Controls” drawer |
| Prior knowledge | Bohr model and spectra, quantum numbers and electron configuration |
| Accessibility | The orbital is rotated by dragging or with the arrow keys and zoomed with the wheel or with + and −; every control works with the keyboard. Large lettering, designed to be read from the back of the classroom. The “Link” button copies an address that opens the viewer just as it is, to paste into the worksheet or the virtual classroom |

## How the simulation works

At the top you choose the view (**Orbital** or **Atom**) and the level (**Ages 16–18** or **University**). The controls are on the left, the viewer in the centre and the explanation, plots and data on the right.

**Orbital view.** Four controls set the orbital: *n* (level, from 1 to 6), *l* (shape: s, p, d, f), *m* (orientation) and Z (nuclear charge, from 1 to 10). At University level the labels change to “principal”, “azimuthal” and “real”. The viewer uses the real orbitals found in textbooks (pₓ, d_xy, d_z²…). In the orientation, the value **“all”** shows the 2l+1 orientations of the subshell at once, as if it were full.

| Representation | What it shows |
| --- | --- |
| Isosurface | The surface that encloses a percentage of the probability of finding the electron (90 % by default; it can be changed from 10 to 99 %). With “Phase”, the colour is the sign of ψ: orange positive and blue negative. It is not charge |
| Density | ψ² as a cloud: brighter where the electron is more likely to be found |
| Points | Each point is a position sampled with probability ψ², like a measurement of where the electron is. Points appear and fade; with “Accumulate positions” they stay and a counter shows how many there are. They are not a trajectory |

**Cut.** “Half” removes the half of the orbital facing the camera along the xy, xz or yz plane, and “Wedge” removes a quarter. ψ is drawn on the plane with contour lines: the dark lines are nodes. “Radial nodes” draws the spheres where ψ is zero.

**Right-hand panel.** The **radial probability** plot (r²R² at University level) shows at what distance from the nucleus the electron is most likely to be found. When you move a finger or the mouse over the plot, the radius is marked on the viewer. Below it are the energy Eₙ, the radial and angular nodes (with their position) and the most probable radius in a₀ and pm. At University level the formulas for R(r) and Y(θ, φ), the R(r) plot, the mean radius ⟨r⟩ and the degeneracy are added. ⤢ enlarges each plot.

**Atom view.** You choose an element from H to Kr. The left panel gives its configuration and the list of occupied orbitals with their effective nuclear charge Z_eff, calculated with Slater’s rules or with the Clementi-Raimondi values. Choosing a subshell shows its orbital in the viewer. “Scale” compares it with the size of the atom (circle of the atomic radius) or with the same orbital in hydrogen. On the right, the **radial distribution of the atom** shows one peak per shell (K, L, M, N) and the chosen subshell in colour.

**For the classroom.** A white “Background” for projecting in bright classrooms. “Export” saves the view as PNG or the radial curves as CSV (with a decimal point, or a decimal comma for Excel in some countries) and copies a citation for the tool. **“Link”** copies an address that opens the viewer as it is. It can also be typed by hand: `?n=2&l=1`, `?n=3&l=2&k=-1` (all five d orbitals at once), `?rep=puntos&acum=1`, `?corte=mitad&plano=xz`, `?vista=atomo&el=K&sub=4s`, `?nivel=uni` or `?fondo=blanco`.

## Use in each year group

The ages are a guide to the matching year in your country; each section gives the equivalent in the UK, the US and Spain. The reference curriculum is the Spanish one: the content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### Ages 17–18, Chemistry: the quantum mechanical model of the atom

*Year 13 in the UK · 12th grade in the US · 2.º Bachillerato in Spain*

**Core content.** Block A, “Chemical bonding and the structure of matter”, section “Quantum principles of atomic structure”: “Heisenberg’s uncertainty principle and the wave-particle duality of the electron. Quantum mechanical model of the atom. Probabilistic nature of the concept of orbital”, “From the Bohr model to quantum mechanical models: the need for an electronic structure in different levels” and “Quantum numbers. Electronic structure of the atom. Pauli exclusion principle”.

**Objectives.** Explain what an orbital is as a region of probability and not as a trajectory. Relate n to size and energy, l to shape and m to orientation. Count the radial (n − l − 1) and angular (l) nodes of an orbital. Read a radial probability plot. Explain the effect of nuclear charge and shielding on the size of orbitals.

**Teaching sequence (15–20 min).**

1. Start with the 1s orbital in **Points** without saying anything. The points appear one by one: each is a measurement of the electron’s position. Ask where most of them fall. Press “Accumulate positions” and watch the cloud form. That is what an orbital is: where the electron is likely to be found.
2. Switch to **Isosurface**: the sphere encloses 90 % of those points. Move “Enclosed probability” to 99 %: it grows, because the orbital has no edge. Read the radial plot: the peak is at 1 a₀ = 52.9 pm, the Bohr radius.
3. Raise *n* to 2 and 3 with *l* = 0. The orbital grows, the energy rises towards 0 (−13.6; −3.40; −1.51 eV) and radial nodes appear. With “Cut · Half” you see the inner shells of the 3s, and with “Radial nodes”, their spheres.
4. With *n* = 2, change to *l* = 1: the 2p orbital has a nodal plane and two lobes of opposite sign. Change *m*: pₓ, p_y, p_z. Stress that the colour is the sign of ψ, not charge.
5. With *n* = 3, *l* = 2, go through the five d orbitals and select “all”. Then switch to **Density**: the sum of the five is spherical. A full subshell has no preferred direction.
6. Raise Z to 2 (He⁺): the 1s shrinks to half and the energy is multiplied by four (−54.4 eV). The nucleus pulls harder.
7. Finish with the **Atom** view for potassium: the 4s, with a low Z_eff, extends much further than the inner orbitals and sets the size of the atom. With “Scale · H” it is compared with the 4s of hydrogen.

### Ages 16–17, Physics and Chemistry: from the Bohr model to the orbital

*Year 12 in the UK · 11th grade in the US · 1.º Bachillerato in Spain*

**Core content.** Block A, “Chemical bonding and the structure of matter”: “Electronic structure of atoms after analysing their interaction with electromagnetic radiation: explanation of the position of an element in the periodic table and of the similarity in the properties of the chemical elements in each group”.

At ages 16–17 the Orbital view at the Ages 16–18 level and the Points and Isosurface representations are enough. It helps to move from the Bohr orbit to the orbital: the Bohr radius of hydrogen appears as the most probable radius of the 1s orbital, but the electron is not on a circle. And it gives shape to the letters s, p and d of the electron configuration: how many orientations each subshell has and so how many electrons fit (2, 6 and 10).

### University: general chemistry and physical chemistry

At University level students can check the formulas for R(r) and Y(θ, φ) against the plot, compare the most probable radius with the mean radius ⟨r⟩ (1 a₀ and 1.5 a₀ for the 1s), locate the nodal cones of the 3d_z² orbital (54.7° and 125.3°) and export the curves as CSV to work on them in a spreadsheet. The Atom view makes it possible to discuss Slater-type orbitals and compare their Z_eff with those of Clementi-Raimondi.

## Misconceptions it helps to address

| Student idea | Correct idea | How to show it |
| --- | --- | --- |
| “The electron moves around the surface of the orbital” | The orbital tells where the electron is likely to be found; there is no trajectory | **Points**: each point is a measured position, with no path from one to the next |
| “The orbital has an edge: outside it there is no electron” | The probability falls off gradually and never reaches zero; the surface is drawn at a chosen percentage | Move “Enclosed probability” from 90 to 99 %: the surface grows |
| “The two colours of a p orbital are + and − charges” | The colour is the sign of ψ (the phase); the probability ψ² is positive in both lobes | Switch from Isosurface to Density: both lobes are the same |
| “The electron in a p orbital jumps from one lobe to the other through the nucleus” | In the nodal plane the probability is zero, but the electron is not a little ball that travels | **Points** in the 2p: there are no points in the nodal plane and they appear in both lobes |
| “The Bohr radius is the fixed distance between the electron and the nucleus” | It is the most probable distance in the 1s; the electron can be closer or further away | Radial plot of the 1s: peak at 1 a₀ and a wide curve |
| “The 2s is just a bigger 1s” | The 2s has a radial node and an inner part of opposite sign | “Cut · Half” and “Radial nodes” on the 2s |
| “A full d subshell is flower-shaped” | The sum of the five orientations is spherical | m “all” in Density |
| “The orbitals of a heavy atom are like those of hydrogen” | The nucleus pulls harder and the inner electrons shield it: each orbital has its own size | Atom view, “Scale · H”, and the list of Z_eff |

## Simplifications worth knowing

1. **One electron, no relativity.** The Orbital view is the exact solution for one electron and a fixed nucleus of charge Z, without spin-orbit coupling or relativistic corrections. That is why the energy depends only on *n*.
2. **Real orbitals, not complex ones.** The viewer draws the real combinations (pₓ, d_xy…) of the spherical harmonics with +m and −m. Orbitals with a definite m (complex) do not have those lobes: they will come in a later version.
3. **The Atom view is approximate.** Each electron is described with a Slater-type orbital: the angular part of hydrogen and a radial part with an effective charge. It reproduces size and shells well, but a Slater orbital has no radial nodes. The panel marks it as “approximate”.
4. **Two sets of Z_eff.** Slater’s rules are empirical and simple; the Clementi-Raimondi values come from more accurate calculations. The atomic radius drawn is the one calculated by Clementi, Raimondi and Reinhardt, which does not match the bonding radii in data tables.
5. **Isosurface at a percentage.** 90 % is a convention. With another value the orbital looks bigger or smaller, but its shape is the same.
6. **Points with a limited life.** Unless they are accumulated, each point lasts a few seconds so that the cloud does not saturate. They are positions sampled one at a time, not a film of the electron.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/orbitales/) follows the predict, observe and explain scheme. Each activity links to the viewer already set up, so it works in the computer room, with tablets or as homework. It can be downloaded in Word and LibreOffice to adapt it.

| Year group | Activities | Suggested time |
| --- | --- | --- |
| Ages 17–18 | Activities 1 to 6 and Apply what you have learnt | One 50–55 minute lesson |
| Ages 16–17 | Activities 1, 2 and 4, and Apply what you have learnt (1 and 2) | Half a lesson |

The “Before you start” table collects six prior ideas. It is best not to correct it at the beginning: students come back to it in “Review your ideas”.

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: there is no trajectory; each point is a measured position (activity 1). b) False: the surface encloses a percentage and the probability outside is not zero (activity 1). c) False: the colour is the sign of ψ (activity 3). d) False: it is the most probable distance, not the only one (activity 2). e) False: the 2s has a radial node and an inner part (activity 2). f) False: with more nuclear charge the orbital shrinks (activity 5) |
| Activity 1 | The points appear at random, closer together near the nucleus, with no path from one to the next. When accumulated they form a spherical cloud, dense at the centre. The 90 % surface grows when changed to 99 %: the orbital has no edge, the surface is a choice |
| Activity 2 | 1s: peak at 1.00 a₀ (52.9 pm), no nodes, −13.6 eV. 2s: peak at 5.24 a₀, one radial node at 2.00 a₀, −3.40 eV. 3s: peak at 13.1 a₀, two nodes (1.90 and 7.10 a₀), −1.51 eV. As n increases the orbital grows, the energy approaches 0 and there are n − 1 radial nodes. The peak of the 1s matches the Bohr radius, but the curve is wide |
| Activity 3 | 2p: a nodal plane and two lobes of opposite sign; 0 radial nodes and 1 angular (total 1). 3p: 1 radial and 1 angular (total 2). 3d: two planes (or two cones in the 3d_z²); 0 radial and 2 angular (total 2). Radial nodes n − l − 1 and angular l; n − 1 in total. In Density both lobes of the p are the same: the colour was the sign of ψ, not a charge |
| Activity 4 | Three p orientations, five d and seven f (2l + 1). With “all” in Density the sum is spherical. That is why 6, 10 and 14 electrons fit: two per orbital (Pauli) |
| Activity 5 | H: 1 a₀ and −13.6 eV. He⁺: 0.500 a₀ and −54.4 eV. Li²⁺: 0.333 a₀ and −122 eV. The radius is divided by Z and the energy is multiplied by Z²: the nucleus pulls the electron harder |
| Activity 6 | In potassium the 4s has Z_eff = 2.20 (Slater) and the 1s, 18.7: the inner electrons shield the nucleus. The radial distribution has four peaks, one per shell (K, L, M, N). The 4s reaches much further than the rest and sets the size of the atom (calculated radius 243 pm). In hydrogen the 4s would peak at 24.6 a₀ (1303 pm); in potassium it peaks at 6.22 a₀ with Slater and 4.58 a₀ with Clementi-Raimondi |
| Apply what you have learnt | 1) 4f: n = 4, l = 3; 0 radial nodes and 3 angular; 7 orientations. 2) 3p: 1 radial node and 1 angular; −1.51 eV in hydrogen. 3) The 2s of Li²⁺ (Z = 3): most probable radius 5.24/3 ≈ 1.75 a₀ and energy −3.40 · 9 ≈ −30.6 eV. 4) Because the inner electrons shield it: the 3s electron of sodium feels an effective charge of 2.20, not 11 |
