# Teacher guide: atomic nucleus simulation

## Quick reference

The atomic nucleus simulation brings radioactivity and nuclear energy together in four modes with the same screen layout: the model on the left, a graph drawn to scale in the centre and «The calculation» and «Think and check» on the right. In **Decays**, the nucleus gives off α, β⁻, β⁺ or γ, the nuclear equation completes itself and each emission is a jump on the chart of nuclides, all the way along the series from uranium-238 to lead-206. In **Half-life**, a sample of nuclei that decay truly at random is compared with the law, and samples are dated with carbon-14 or uranium-238. In **Binding energy**, a balance shows the mass defect and the binding energy per nucleon curve explains why fusion and fission release energy. In **Chain reaction**, the core of a reactor with control rods and a moderator. The data are real (AME2020 and NUBASE2020, 3557 nuclides). Its main use is Bachillerato 2 Physics, with a version for ESO 4.

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/nucleo](https://simulaciencia.es/en/simulations/nucleo/) |
| Year groups | Bachillerato 2 Physics (main use); ESO 4 with the ESO level |
| Subject | Physics and Chemistry, Physics |
| Suggested length | 15–20 minutes per mode with the simulation projected; the activity worksheet fills one or two lessons |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install |
| Prior knowledge | Structure of the atom, atomic and mass numbers, isotopes. For Bachillerato, E = m · c² and exponential functions |
| Accessibility | Large buttons and numbers written on the graph. «The calculation» and «Think and check» can be hidden. The whole page scales to the window; on phones the panels stack |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

### Decays

You choose a nucleus and press α, β⁻, β⁺ or γ. The nuclear equation completes itself (with the Soddy-Fajans rules) and the nucleus jumps on the N–Z chart: α moves two squares down on each axis, β⁻ swaps a neutron for a proton. The nucleus’s real emission is marked with a green outline; the others work as an exercise. «What it really does» goes along the series from uranium-238 to lead-206. The **«What stops it?»** strip puts sheets of paper, aluminium and lead in front of the source. A challenge, **«Complete the equation»**, asks for the atomic and mass numbers of the daughter nucleus. With `nivel=eso` the language and the questions are adapted to ESO 4.

### Half-life

A sample of 16 to 10 000 nuclei of carbon-14, iodine-131, cobalt-60 or uranium-238. Each nucleus is truly drawn at random: with few nuclei the curve strays from the law, with many it sticks to it. Runs can be repeated and overlaid, the activity can be shown, and **«real 1 µg»** shows the becquerels of a real sample. **«Date a sample»** offers wood from a ship, a bone, a rock and a dinosaur bone (with a catch: a rock was never alive and the dinosaur is too old for carbon-14), and a meteorite with uranium-238.

### Binding energy

A balance compares the mass of the separate protons and neutrons with that of the nucleus: some mass is missing (the mass defect), and that mass is the binding energy, E = Δm · c². The binding energy per nucleon curve, also drawn as a valley, peaks near iron-56 and nickel-62. **Fusion** (deuterium + tritium) and **fission** (uranium-235) are calculated from masses and from binding energies: the products are lower down in the valley.

### Chain reaction

A close-up fission (uranium-235 + n → uranium-236 → two fragments + 2 or 3 neutrons + energy) and the core of a reactor. The **control rods** absorb neutrons; the **moderator** (water) slows them down so that they cause fissions. The factor k and the fissions per generation say whether the reaction dies out (k < 1), keeps going (k = 1) or runs away (k > 1); if it runs away, the reactor shuts itself down. Situations: Start up, Steady power, Shut down and A single nucleus.

### Sharing the simulation ready set up

| Example | What it opens |
| --- | --- |
| `?modo=desint&nuc=C14&nivel=eso` | Decays with carbon-14, ESO level |
| `?modo=semivida&iso=C14&n=400&t=1.4` | Half-life with 400 C-14 nuclei, at 1.4 half-lives |
| `?modo=semivida&iso=C14&datar=madera` | Dating the wood from a ship |
| `?modo=enlace&A=56&ver=fision&valle=1` | Binding energy, fission, curve as a valley |
| `?modo=cadena&sit=arrancar&barras=30` | Reactor starting up, rods at 30 % |

Other parameters: `laminas`, `fuente`, `reto` (Decays); `sem`, `real` (Half-life); `Z` (Binding energy); `agua=0` (Chain reaction, no moderator).

## Use in each year group

The curriculum content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: radioactivity and nuclear energy

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

The Madrid ESO 4 curriculum does not name nuclear energy explicitly; it fits into block E, “Energy in our world”, and into atomic structure and isotopes. With `nivel=eso`: what α, β and γ radiation are and what stops them, what half-life is with carbon-14, and how a nuclear power station works (fission, chain reaction, control rods). About 30 minutes.

### Bachillerato 2 Physics: nuclear physics

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Curriculum content.** Block D, “Relativistic, quantum, nuclear and particle physics”: “Natural radioactivity and other nuclear processes. Types of radiation and radioactive decay. Soddy-Fajans rules. Atomic nuclei and stability of isotopes. The atomic nucleus: nuclear forces and binding energy. Nuclear reactions. Laws of radioactive decay. Activity of a radioactive sample. Effects of radiation. Risks and applications in engineering, technology and health. Dating of fossils and nuclear medicine”.

**Suggestion (two lessons).**

1. **Decays (20 min).** Soddy-Fajans rules with the N–Z chart; the uranium-238 series (8 α and 6 β⁻).
2. **Half-life (30 min).** The randomness of each nucleus against the law; N = N₀ · e^(−λt), λ = ln 2 / T; activity; dating.
3. **Binding energy (25 min).** Mass defect of helium-4; the curve; why the fusion of light nuclei and the fission of heavy ones release energy.
4. **Chain reaction (15 min).** Factor k, rods and moderator.

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| “After one half-life the sample weighs half as much” | The mass hardly changes: the nuclei are transformed (C-14 becomes N-14) | «Think and check» in Half-life |
| “After two half-lives there is nothing left” | A quarter is left; the law is exponential | The curve at 2 half-lives |
| “You can tell when a nucleus will decay” | Each nucleus is down to chance; only a large sample follows the law | A sample of 16 nuclei against 10 000 |
| “Heating a sample speeds up decay” | Half-life does not depend on temperature or pressure | «Think and check» |
| “Alpha radiation is always the most dangerous” | Outside the body skin or paper stops it; inside the body it is the most damaging | «What stops it?» and its question |
| “Carbon-14 can date dinosaurs and rocks” | Only things that were once alive, and up to about 50 000 years | The catches in «Date a sample» |
| “In fission the nucleus breaks apart in one go” | U-235 captures a neutron, U-236 forms and then splits | The close-up fission |
| “Nuclear energy comes from mass that disappears completely” | It is released as kinetic energy of the fragments, which heats the water | The fission calculation |
| “What comes out of cooling towers is radioactive smoke” | It is water vapour | «Think and check» in Chain reaction |
| “Radioactivity is always artificial” | There is natural radioactivity; the body contains about 3000 Bq of C-14 | The help |

## Simplifications worth knowing

1. **Textbook half-lives.** C-14 5730 years and U-238 4.47 · 10⁹ years (NUBASE gives 5700 and 4.46 · 10⁹), as in textbooks.
2. **Nuclear mass** calculated as atomic mass minus the mass of the electrons, without the small binding energy of the electrons.
3. **Simple reactor.** The factor k depends only on the rods and the moderator; there are no poisons, temperature effects or delayed neutrons.
4. **Shortened decay series.** The main branch is followed.
5. **Colours as a code.** Protons and neutrons are drawn with colours they do not have.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/nucleo/) follows the predict, observe and explain scheme. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice format to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| ESO 4 | Activities 1, 2 and 5 and Apply what you have learnt (1 and 2) | One 50-minute lesson |
| Bachillerato 2 | Activities 1 to 5, Apply what you have learnt and Going further | Two lessons |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: the mass hardly changes (activity 2). b) False: a quarter is left (activity 2). c) False: paper stops it, but inside the body it is very damaging (activity 1). d) False: C-14 is only useful for remains of living things less than about 50 000 years old (activity 3). e) True: the products are lower down the curve (activity 4) |
| Activity 1 | U-238 gives off α: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. C-14 gives off β⁻: ¹⁴₆C → ¹⁴₇N + e⁻ + antineutrino. α: A − 4, Z − 2. β⁻: A stays the same, Z + 1. Paper stops α; aluminium stops β; lead reduces γ |
| Activity 2 | After 1 half-life half is left; after 2, a quarter; after 3, an eighth. With 16 nuclei the curve strays a long way from the law; with 10 000 it almost matches. The mass of the sample hardly changes: C-14 turns into N-14 |
| Activity 3 | Wood: 25 %, two half-lives, 2 · 5730 = 11 460 years. Bone: 70 %, about 2950 years (t = 5730 · log₂(1/0.70)). Rock: not possible, it was never alive. Dinosaur: too old, no C-14 left. Meteorite: 50 % of U-238, 4.47 · 10⁹ years |
| Activity 4 | The helium-4 nucleus has less mass than its 2 separate protons and 2 separate neutrons: about 0.030 u, which is about 28 MeV, 7.1 MeV per nucleon. The peak of the curve, about 8.8 MeV per nucleon, is at iron-56 and nickel-62. The fusion of light nuclei and the fission of heavy ones lead to more stable nuclei and release energy |
| Activity 5 | With the rods in, k < 1 and the reaction dies out; pulling them out raises k; at k = 1 the power is steady; with k > 1 it runs away and the reactor shuts itself down. With no moderator the neutrons are too fast and hardly cause any fissions |
| Apply what you have learnt | 1) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. 2) 8 days is one half-life of I-131: 50 mg is left; after 24 days (3 half-lives), 12.5 mg. 3) From U-238 to Pb-206: A drops by 32, so 8 α; Z drops by 16 from the α and must drop by only 10, so there are 6 β⁻. 4) λ = ln 2 / 5730 = 1.21 · 10⁻⁴ years⁻¹ |
| Going further | 1) Δm = 2 · 1.00728 + 2 · 1.00866 − 4.00151 = 0.0304 u; E = 0.0304 · 931.5 = 28.3 MeV. 2) A U-235 fission releases about 200 MeV, about 0.85 MeV per nucleon; D + T fusion, 17.6 MeV, about 3.5 MeV per nucleon: fusion releases more per unit mass. 3) A = λ · N; with 1 µg of C-14 (4.3 · 10¹⁶ nuclei), λ = ln 2 / (5730 · 3.16 · 10⁷ s) = 3.8 · 10⁻¹² s⁻¹ and A ≈ 1.6 · 10⁵ Bq |
