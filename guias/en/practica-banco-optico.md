# Teacher guide: lab practical «Optical bench: the converging lens»

## Quick reference

A simulated lab practical in which, on a one-metre optical bench, students use a screen to find the image that a converging lens forms of an illuminated letter R, measure the distances on the bench ruler and obtain the **focal length** and the **power** of the lens from the straight line of the reciprocals of the distances. With the room light off and **fog**, students can see where the light goes: the light leaving each point of the R spreads out, the lens brings it back together at a point (the image) and, past that point, it spreads out again. This cannot be seen on a real bench without smoke or in a three-ray diagram. Its main use is in Bachillerato 2 Physics, with a version for ESO 4.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-banco-optico](https://simulaciencia.es/en/simulations/practica-banco-optico/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-banco-optico](https://simulaciencia.es/en/lab-sheets/practica-banco-optico/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | Bachillerato 2 Physics (main use) and ESO 4 |
| Subject | Physics and Chemistry, Physics |
| Suggested length | One 50-minute lesson with the Guided level; another with the Open level and the lab sheet |
| Grouping | Individually or in pairs, with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, a calculator and graph paper for the Open level |
| Prior knowledge | For ESO, that light travels in straight lines and bends when it changes medium. For Bachillerato, the thin lens equation and the DIN sign convention |
| Accessibility | It works with a mouse, a finger or the keyboard: with the focus on a rider, the arrow keys move it 1 mm (with Shift, 1 cm) |

## How the practical works

On the bench there is a lamp with a slide showing the letter **R**, a converging lens and a screen, each on its own **rider** with a red pointer, and a millimetre ruler along the profile. The slide and the lamp are fixed; the lens and the screen are dragged. Touching a rider makes the **6× magnified view** show its pointer on the ruler. The **«The screen, looking towards the lamp»** box shows the image face-on.

Buttons: **Room light**, **Fog**, **Card** (covers the top half of the lens), **Textbook rays** (Bachillerato) and **Look through the lens** (virtual image). A **«The glass, edge-on»** view shows that the light bends at both faces of the glass.

**The image does not jump from blurred to sharp.** There are a few millimetres over which it looks equally good, more the further away it forms. That is why students write down the first and last marks at which it looks sharp and take the midpoint. This is the only thing that makes the measurements vary: there is no hidden noise.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow ten steps with an on-screen notebook. Lenses A, B and C | A technician checks each value: whether what was written down is what the rider's pointer shows, whether the screen really is at the edge of the sharp zone and whether a ruler mark has been confused with a distance |
| Open (with lab sheet) | They follow the student lab sheet with their numbered lens (1 to 30) | Nothing. The teacher marks with the key in this guide |

The ten steps of the Guided level are:

1. Read which ruler mark the R is at.
2. Put the lens 20.0 cm from the R.
3. Find the sharp image with the screen: first and last sharp marks.
4. Look at what the image is like; then, light off and fog.
5. Repeat with four more distances, between 14 and 36 cm.
6. Cover the top half of the lens with the card.
7. Bring the lens to 7 cm from the R and look through the lens.
8. Plot 1/d<sub>i</sub> against 1/d<sub>o</sub> (in Bachillerato, 1/s′ against 1/s) and draw the line.
9. Calculate the focal length and the power.
10. Challenge. ESO: predict where the image will form with the lens at 18.0 cm. Bachillerato: Bessel's method with the screen fixed at 50.0 cm.

In ESO distances are written as positive (d<sub>o</sub>, d<sub>i</sub>) and the line with slope −1 is placed by eye: 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/f. In Bachillerato the DIN convention is used (s negative), 1/s′ − 1/s = 1/f′, and the line is fitted by least squares.

### Mistakes with consequences

| Mistake | What happens |
| --- | --- |
| Writing down the ruler mark as if it were the distance | All the distances are wrong unless the R is at zero. The technician spots it; on paper, the line does not give a slope of −1 |
| Taking the first sharp position instead of the midpoint | d<sub>i</sub> comes out a few millimetres short, more so with the lens close to the R |
| Reading the rider without the magnified view | An error of a few millimetres |
| Looking for an image with the lens closer than f | There is no image on the screen: it is virtual and is seen by looking through the lens |
| Using the distances in cm when calculating the power | P comes out a hundred times too small: the power in dioptres needs f in metres |

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-banco-optico/?nivel=libre |
| `lente=N` | Lens: 1 to 30 at the Open level, A, B or C at the Guided level | …/practica-banco-optico/?nivel=libre&lente=7 |
| `fijo=1` | Does not allow the lens to be changed | …/practica-banco-optico/?nivel=libre&lente=7&fijo=1 |
| `curso=eso` or `bach` | ESO: positive distances and line by eye. Bachillerato: DIN convention, least squares and Bessel | …/practica-banco-optico/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` or `contraste` | Visual theme (light, dark or high contrast) | …/practica-banco-optico/?tema=claro |

## Key to the lenses

For marking the Open level. The 30 focal lengths range from 7.5 to 10.4 cm, in steps of one millimetre, and no two are the same; all the lenses are in the same mount, with no focal length written on them. The table also gives where the image forms with the lens 18.0 cm from the R (ESO challenge) and the two positions of the lens, measured from the R, that give a sharp image with the screen at 50.0 cm (Bessel's method). With a good line, f comes out within about 2 mm.

| Lens | f (cm) | P (D) | d<sub>i</sub> with d<sub>o</sub> = 18.0 cm (cm) | Lens, for Bessel (cm from the R) |
| --- | --- | --- | --- | --- |
| 1 | 8.9 | 11.2 | 17.6 | 11.6 and 38.4 |
| 2 | 7.8 | 12.8 | 13.8 | 9.7 and 40.3 |
| 3 | 10.2 | 9.8 | 23.5 | 14.3 and 35.7 |
| 4 | 8.4 | 11.9 | 15.8 | 10.7 and 39.3 |
| 5 | 9.6 | 10.4 | 20.6 | 13.0 and 37.0 |
| 6 | 7.5 | 13.3 | 12.9 | 9.2 and 40.8 |
| 7 | 9.2 | 10.9 | 18.8 | 12.2 and 37.8 |
| 8 | 10.0 | 10.0 | 22.5 | 13.8 and 36.2 |
| 9 | 8.1 | 12.3 | 14.7 | 10.2 and 39.8 |
| 10 | 8.7 | 11.5 | 16.8 | 11.2 and 38.8 |
| 11 | 10.4 | 9.6 | 24.6 | 14.8 and 35.2 |
| 12 | 7.9 | 12.7 | 14.1 | 9.8 and 40.2 |
| 13 | 9.4 | 10.6 | 19.7 | 12.6 and 37.4 |
| 14 | 8.5 | 11.8 | 16.1 | 10.9 and 39.1 |
| 15 | 9.8 | 10.2 | 21.5 | 13.4 and 36.6 |
| 16 | 7.6 | 13.2 | 13.2 | 9.3 and 40.7 |
| 17 | 9.1 | 11.0 | 18.4 | 12.0 and 38.0 |
| 18 | 10.3 | 9.7 | 24.1 | 14.5 and 35.5 |
| 19 | 8.2 | 12.2 | 15.1 | 10.3 and 39.7 |
| 20 | 8.8 | 11.4 | 17.2 | 11.4 and 38.6 |
| 21 | 9.7 | 10.3 | 21.0 | 13.2 and 36.8 |
| 22 | 7.7 | 13.0 | 13.5 | 9.5 and 40.5 |
| 23 | 10.1 | 9.9 | 23.0 | 14.0 and 36.0 |
| 24 | 8.6 | 11.6 | 16.5 | 11.0 and 39.0 |
| 25 | 9.3 | 10.8 | 19.2 | 12.4 and 37.6 |
| 26 | 8.0 | 12.5 | 14.4 | 10.0 and 40.0 |
| 27 | 9.9 | 10.1 | 22.0 | 13.6 and 36.4 |
| 28 | 8.3 | 12.0 | 15.4 | 10.5 and 39.5 |
| 29 | 9.5 | 10.5 | 20.1 | 12.8 and 37.2 |
| 30 | 9.0 | 11.1 | 18.0 | 11.8 and 38.2 |

The Guided-level lenses are A (f = 9.6 cm, 10.4 D), B (9.0 cm, 11.1 D) and C (8.4 cm, 11.9 D).

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: how a lens forms images

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Content.** The Madrid curriculum for ESO 4 does not mention lenses; the practical fits in Block A, «Basic scientific skills» («Measurement and its error. Analysis of experimental data», «Appropriate use of laboratory equipment and measuring instruments»), and in Block E, «Light and sound as waves that transfer energy».

**Suggestion (50 min), with `curso=eso`.** Opening question: «If I cover half the lens, what happens to the image?». Guided level in pairs with the fog and the card; the line with slope −1 by eye and the challenge of predicting where the image will form.

### Bachillerato 2 Physics: thin lenses

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Content.** Block C, «Vibrations and waves»: «Image formation in media and objects with different refractive indices. Optical systems: thin lenses, plane and curved mirrors. Technological applications: the microscope and the telescope».

**Suggestion.** Guided level with `curso=bach`: DIN convention, least-squares fit of 1/s′ against 1/s, the intercept as 1/f′ and the power in dioptres. The «textbook rays» overlaid on the real light, and the card that stops some of them: the image is still there. Bessel's method as a second independent measurement of f′. In another lesson, the Open level with the lab sheet.

## Assessment

| Criterion | What to look for |
| --- | --- |
| Procedure | Reads the R, the lens and the screen with the rider's pointer; writes down the first and last sharp positions |
| Data | Distances to the millimetre, worked out by subtracting marks, and their reciprocals in m⁻¹ |
| Graph | Line with slope −1 (ESO) or fitted line (Bachillerato), with labelled axes |
| Result | f within about 2 mm of the key and the power in dioptres correctly calculated |
| Conclusion | Describes the image (real, inverted, larger or smaller) and explains what happens when half the lens is covered |

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «If I cover half the lens, I get half the image» | The image is still whole, but dimmer: each part of the lens forms the complete image | Card over the top half |
| «Without a screen there is no image» | The light comes together in the same place even if there is no screen | Fog with the screen moved away |
| «The image is formed by three rays» | The three rays are a way of drawing it; light arrives through the whole lens | Textbook rays and a card that blocks some of them |
| «The image is only upside down» | It is rotated half a turn: also left to right | The R is not symmetrical; the box says where it is viewed from |
| «The further away the screen, the bigger and sharper the image» | Past the crossing point, the screen picks up blurs | Move the screen away with fog |
| «That close there is no image» | There is a virtual image, seen by looking through the lens | Lens at 7 cm and «Look through the lens» |

## Simplifications worth knowing

1. **Thin lens** without aberrations: all points of the R come into focus at the same time.
2. **Sharp zone.** The image is taken as sharp while the spot of light from each point measures less than 1.6 mm.
3. **Fixed slide** on the bench; only the lens and the screen move.
4. **Three-quarter view.** A single projection for the whole scene; distances are read on the ruler, not on the computer screen.
