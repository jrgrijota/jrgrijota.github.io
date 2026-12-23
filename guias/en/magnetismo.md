# Teacher guide: magnetism simulation

## Quick reference

The magnetism simulation takes place on a physics table seen from above, with one shared idea: the magnetic field cannot be seen, but iron filings, compasses and moving charges give it away. It has four modes. **Magnets**: a magnet on a card with filings and compasses, which can be dragged, rotated and broken; two magnets that attract or repel each other, a hidden magnet, the horseshoe and the Earth. **Current magnetises**: Ørsted’s experiment, with a wire carrying a current surrounded by compasses that compete with the Earth’s field; two wires, a loop and a coil. **Moving charges**: the fine-beam tube, the mass spectrometer and the velocity selector. **Induction**: a magnet going in and out of a coil with a galvanometer, two coils on an iron core and a generator with a bulb. Its main use is ESO 3 (Magnets and Current magnetises, without formulas) and Bachillerato 2 Physics (everything).

| Item | Detail |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/magnetismo](https://simulaciencia.es/en/simulations/magnetismo/) |
| Year groups | ESO 3 and Bachillerato 2 Physics |
| Subject | Physics and Chemistry, Physics |
| Suggested length | 15–20 minutes per mode with the simulation projected; the activity worksheet fills one or two lessons |
| Materials | Projector or interactive whiteboard; it runs in a browser, also on phones and tablets, with nothing to install |
| Prior knowledge | For ESO 3, none. For Bachillerato 2, the vector product, circular motion and electric current |
| Accessibility | Four visual themes in the gear menu (SimulaCiencia, Dark, Light and High contrast), full screen and «No formulas». N in red and S in blue, always with its letter |

Embed it in your virtual classroom: [steps for Moodle, Google Sites, Teams and more](https://simulaciencia.es/en/embed/)

## How the simulation works

Colours: N in red and S in blue (they are not + and − charges), field lines in purple, current in amber and forces in yellow. **Filings** packed close together show a strong field; they show the direction of the field but not its sense: that is given by the red tip of the **compasses** (their N pole).

### Magnets

- Situations: **One**, **Two that attract**, **Two that repel** and **Hidden** (a magnet under the card that has to be found).
- Shapes: bar, horseshoe, fridge magnet and the Earth (with its model: the field is created by currents in the liquid iron of the core; near the geographic North Pole there is a magnetic S pole).
- **✂ Break the magnet**: each piece comes out with its own N and S.
- Filings, compasses and field lines (closed: they leave the N, enter at the S and continue inside from S to N).
- A tray of objects to see what a magnet attracts and a magnifying glass with the **domain** model.

### Current magnetises

Ørsted’s experiment. ⊙ is current coming up towards you and ⊗, current going down into the table (conventional current). Conductor: one wire, two wires (with their forces), a loop or a 12-turn coil. **Current** from 0 to 20 A (open, battery 1 A, power supply 6 A, high 20 A). The Earth’s field (26 µT) competes with the wire’s and can be switched off. The filings only line up with a high current and **«✊ Tap»**. A «seen from the side» box shows the right-hand rule. B–distance graph.

### Moving charges

- **Beam tube:** electrons accelerated (200 V) in a 1 mT field follow a circle of radius 4.8 cm. An electron at rest feels no force.
- **Mass spectrometer:** natural neon (²⁰Ne⁺ and ²²Ne⁺) and a negative ion (¹⁹F⁻) that curves the other way.
- **Velocity selector:** only ions with v = E / B pass through undeflected, with a histogram.

The magnetic force (yellow) is always perpendicular to the velocity (green): it curves the path but does not change the speed.

### Induction

- **Magnet and coil:** a magnet goes in and out of a 200-turn coil with a centre-zero galvanometer (mA). Magnet speed from 0 to 0.80 m/s. «Coil poles» shows Lenz’s law. «Move the coil» shows that only relative motion matters.
- **Two coils** on an iron core, with a battery (there is only a current when the switch is closed and opened) or slow alternating current; turns of the second coil from 50 to 400.
- **Generator** with a bulb: at 1.0 turns per second it glows dimly; at 2.5, well; at 3.2, it blows. «The brighter it is, the harder to turn». Graphs of emf and flux.

### Challenges

1. There is a magnet hidden under the card. Move the large compass right over its N.
2. With two magnets that repel, find the point where the compass does not know where to point.
3. Place the large compass where the wire and the Earth are level: the needle shows 45°.
4. Make the electron beam go round in circles of radius 3.0 cm.
5. Adjust B so that neon-22 lands in the detector slot.
6. Pull the magnet out of the coil with «Coil poles» on. What pole does the coil make?
7. Turn the generator just enough for the bulb to glow well for 3 seconds without blowing.

### Sharing the simulation ready set up

| Parameter | Effect |
| --- | --- |
| `modo=` | `imanes`, `corriente`, `cargas` or `induccion` |
| `formulas=0` | No formulas, for ESO 3 |
| Magnets | `situacion=uno\|atraen\|repelen\|escondido`, `forma=barra\|herradura\|nevera\|tierra`, `giro`, `partido`, `limaduras`, `brujulas`, `lineas` |
| Current | `conductor=hilo\|dos\|espira\|bobina`, `corriente=0…20`, `invertida`, `tierra=0`, `limaduras`, `lineas` |
| Charges | `experimento=tubo\|espectro\|selector`, `B`, `U`, `ion=natural\|ne20\|ne22\|f19`, `invertido`, `canon=0`, `flechas=0` |
| Induction | `experimento=iman\|dos\|gen`, `v`, `mueve=bobina`, `espiras`, `alimentacion=alterna`, `vueltas`, `bombilla=0`, `lineas`, `polos` |
| `retos=1` | Opens the challenges panel |

## Use in each year group

The curriculum content quoted is from the LOMLOE curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 3: magnets and electromagnets

*Ages 14–15 · Year 10 in the UK · 9th grade in the US*

**Curriculum content.** Block D, «Interaction»: «Gravitational, electrical and magnetic phenomena: simple experiments that show their relationship with the forces of nature».

**Suggestion (50 min), with `formulas=0`.**

1. **Opening question (5 min).** «If I break a magnet in half, will I have an N piece and an S piece?»
2. **Magnets (20 min).** Filings and compasses; two magnets; breaking the magnet; which objects it attracts; the Earth as a magnet.
3. **The hidden magnet (5 min).** Challenge 1, in pairs.
4. **Current magnetises (15 min).** Ørsted: when the circuit is closed, the compass moves. Reversing the current. The coil as an electromagnet.
5. **Induction, qualitative (5 min).** Pushing the magnet into the coil and pulling it out: this is how a dynamo works.

### Bachillerato 2 Physics: the electromagnetic field

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Curriculum content.** Block B, «Electromagnetic field»: «Motion of charges in uniform electric and/or magnetic fields», «Magnetic fields produced by wires carrying electric current in different geometric configurations: straight wires, loops, solenoids […]. Lorentz force. […] Interaction between straight parallel conductors», «Field lines […] magnets and wires carrying current», «Magnetic flux. Generation of induced electromotive force: how motors, generators and transformers work […]. Faraday-Henry law. Lenz’s law. Generation of alternating current».

**Suggestion (two or three lessons).** Field of a wire (B = μ₀ · I / (2π · r)) and the distance at which it equals the Earth’s; force between two wires. Lorentz force with the beam tube (r = m · v / (q · B)), the spectrometer and the selector. Faraday and Lenz with the coil, the transformer with the two coils and the generator.

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «If I break a magnet, I separate the N from the S» | Each piece has its N and its S; there are no single poles | ✂ Break the magnet and the magnifying glass with domains |
| «The geographic North Pole is a magnetic N» | It is a magnetic S pole: it attracts the red tip | The Earth and its model |
| «A magnet attracts any metal» | Only iron, nickel, cobalt and their alloys | The tray of objects |
| «A magnet attracts bits of paper, like a rubbed balloon» | That is electrical attraction | «Think and check» |
| «Field lines start at the N and end at the S» | They are closed: inside they go from S to N | Field lines dashed inside |
| «N and S are + and − charges» | They are magnetic poles; there are no magnetic charges | Colours with their letter and the help |
| «A charge at rest in a magnetic field feels a force» | Only if it moves | The electron at rest in the beam tube |
| «The magnetic force speeds charges up» | It is perpendicular to the velocity: it changes the direction, not the speed | Beam tube with v and F arrows |
| «A magnet at rest inside a coil gives a current» | There is only a current if the flux changes | Magnet stopped: the galvanometer reads zero |
| «A transformer works with a battery» | Only when the switch is closed and opened | Two coils with a battery compared with alternating current |

## Simplifications worth knowing

1. **Top view.** Everything is seen from above; the lab cable that goes up a metre is drawn shorter.
2. **Filings with a threshold.** They only line up with large fields (more than about 260 µT, or 55 µT with tapping), as in reality; with 6 A hardly any circles can be seen.
3. **Earth’s field** of 26 µT horizontal.
4. **The loop** is calculated exactly; the coil, as a sum of loops.
5. **Generator and bulb** with approximate values (3.5 V bulb that blows above 4.4 V rms).
6. **Galvanometer direction.** It depends on how the wires are connected; what matters is that when the magnet is pulled out it goes the opposite way from when it is pushed in.

## Student activity worksheet

The [activity worksheet](https://simulaciencia.es/en/worksheets/magnetismo/) follows the predict, observe and explain pattern. Each activity links to the simulation ready set up. It can be downloaded in Word and LibreOffice format to adapt it.

| Year group | Activities | Suggested length |
| --- | --- | --- |
| ESO 3 | Activities 1 to 3 and Apply what you have learnt (1 and 2) | One 50-minute lesson |
| Bachillerato 2 | Activities 3 to 5, Apply what you have learnt (3 and 4) and Going further | One or two lessons |

### Answers

| Section | Answer |
| --- | --- |
| Before you start | a) False: each piece has N and S (activity 1). b) False: it is a magnetic S (activity 1). c) False: only iron, nickel, cobalt and their alloys (activity 1). d) True (activity 2). e) False: only if the magnet moves (activity 5) |
| Activity 1 | Filings packed more closely near the poles. When the magnet is broken, each piece has its N and its S. Attracted: nail, paper clip, steel screw, nickel; not attracted: aluminium, copper, plastic, paper. The geographic North Pole is a magnetic S: it attracts the red tip (N) of the compass |
| Activity 2 | With the circuit open the compasses point north; when it is closed, those near the wire turn and line up in circles around the wire. When the current is reversed they turn half a turn. The distant ones still point almost north, because the Earth wins. A current creates a magnetic field |
| Activity 3 | With 6 A, B = 2 · 10⁻⁷ · 6 / r; it equals 26 µT at r = 4.6 cm; there the needle shows 45°. At 2 cm, 60 µT; at 10 cm, 12 µT. B ∝ 1 / r |
| Activity 4 | 200 V and 1 mT: r = 4.8 cm. When B increases, the radius decreases; when U increases, it increases. For r = 3.0 cm with 200 V, B ≈ 1.6 mT. The force is perpendicular to the velocity: the speed does not change. The electron at rest feels no force |
| Activity 5 | When the magnet is pushed in the needle goes one way; when it is pulled out, the other way; at rest, zero. Faster, more current. The coil makes a pole that opposes the motion: N when the N approaches (repels) and S when it moves away (attracts). Lenz’s law |
| Apply what you have learnt | 1) Two N poles facing: they repel; N and S: they attract. 2) With the circuit open there is no current and no field from the wire. 3) B = 2 · 10⁻⁷ · 10 / 0.05 = 4.0 · 10⁻⁵ T = 40 µT. 4) v = E / B = 2.0 · 10⁴ / 0.10 = 2.0 · 10⁵ m/s |
| Going further | 1) v = √(2 · e · U / m) = √(2 · 1.6 · 10⁻¹⁹ · 200 / 9.11 · 10⁻³¹) = 8.4 · 10⁶ m/s; r = m · v / (e · B) = 4.8 cm. 2) r ∝ m: ²²Ne⁺ follows a radius 22 / 20 = 1.1 times larger. 3) With 400 turns on the second coil, the output voltage is double: V₂ / V₁ = N₂ / N₁ |
