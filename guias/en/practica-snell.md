# Teacher guide: lab practical «Refraction: Snell's law»

## Quick reference

A simulated lab practical in which a 650 nm red laser passes through a semicircular acrylic block placed on a graduated **optical disc** (Ø 260 mm, 1° scale). By turning the disc, students measure the angles of incidence and refraction, discover what stays constant, find the critical angle and calculate the refractive index in two ways. With **«What you can't see»**, the light wave, greatly magnified, crosses the flat face: the crests bunch up inside the acrylic and the wave turns. It is not a demonstration to project, but a practical that each student or pair carries out: the simulation does not give any angle; it has to be read on the scale. Its main use is in ESO 4 and Bachillerato 2 Physics.

| Item | Details |
| --- | --- |
| Link | [simulaciencia.es/en/simulations/practica-snell](https://simulaciencia.es/en/simulations/practica-snell/) |
| Student lab sheet | [simulaciencia.es/en/lab-sheets/practica-snell](https://simulaciencia.es/en/lab-sheets/practica-snell/), in Word and LibreOffice to adapt it, and in PDF |
| Year groups | ESO 4 and Bachillerato 2 Physics |
| Subject | Physics and Chemistry, Physics |
| Suggested length | One 50-minute lesson with the Guided level; another with the Open level and the lab sheet |
| Grouping | Individually or in pairs, with one computer or tablet per group |
| Materials | A browser, nothing to install. The lab sheet, printed or digital, and a scientific calculator (sine and inverse sine) |
| Prior knowledge | Measuring angles with a protractor and the sine function |
| Accessibility | It works with a mouse, a finger or the keyboard (focus on each object); the disc turns in half-degree steps |

## How the practical works

On the bench there is a red laser with its battery box and switch, a graduated optical disc turned by a knob, a holder with semicircular block A (acrylic) and other blocks, and a **5× magnified view** of the scale that is moved to the ray to be read. With the **room light** off, the rays can be seen on the disc and inside the acrylic; in the air the beam cannot be seen.

- **Both angles are measured from the normal** (the red 0 line), not from the flat face.
- The **reflected** ray is drawn with its real brightness (Fresnel): 4 % at 30°, increasing until it takes all the light beyond the critical angle.
- The block can be **turned round** so that the light enters through the curved face, to find the critical angle.

### Two levels

| Level | What students do | What the simulation checks |
| --- | --- | --- |
| Guided (step by step) | They follow ten steps with an on-screen notebook. Block A (acrylic, n = 1.49) and, for the final challenge, block B (glass, n = 1.52) | A technician checks each value and spots, for example, an angle measured from the surface (90° − r) |
| Open (with lab sheet) | They follow the student lab sheet with the acrylic and their numbered block (1 to 20), of unknown index | Nothing. The teacher marks with the key in this guide |

The ten steps of the Guided level are:

1. Place the semicircular block.
2. Disc at 0°: is the light deflected?
3. Turn the disc in 10° steps up to 70° and read the angle of refraction.
4. Compare the measurements: what stays the same from one row to the next?
5. Look at the light that comes back: the angle of the reflected ray.
6. Switch on «What you can't see».
7. Calculate the refractive index: in ESO, the mean of the quotients sin i / sin r; in Bachillerato, the slope of the sin i against sin r line.
8. Turn the block round and find the critical angle C.
9. Calculate n = 1 / sin C and compare it with step 7.
10. Challenge: measure the index of block B, using whichever method students choose.

### Mistakes with consequences

| Mistake | What happens |
| --- | --- |
| Measuring the angle from the flat face | 90° − r is written down: the quotients come out absurd. The technician spots it |
| Reading without the magnified view | An error of up to 1° in each angle |
| Calculating i / r instead of sin i / sin r | The quotient increases with the angle: it is not constant |
| Calculator in radians | The sines make no sense (they can even be negative) |
| Looking for the critical angle with the light entering through the flat face | There is no total internal reflection: the block has to be turned round |

### Handing out the practical ready to use

| Parameter | Effect | Example |
| --- | --- | --- |
| `nivel=libre` or `guiada` | Opens the Open or the Guided level | simulaciencia.es/en/simulations/practica-snell/?nivel=libre |
| `pieza=N` | Block: `M` (acrylic) or 1 to 20 at the Open level | …/practica-snell/?nivel=libre&pieza=7 |
| `fijo=1` | Does not allow the block to be changed | …/practica-snell/?nivel=libre&pieza=7&fijo=1 |
| `curso=eso` or `bach` | ESO: mean of the quotients. Bachillerato: slope of the sin i–sin r line | …/practica-snell/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` or `contraste` | Visual theme (light, dark or high contrast) | …/practica-snell/?tema=claro |

## Key to the blocks

For marking the Open level. Indices at 650 nm, from 1.41 to 1.72, no two the same. The table gives the angles of refraction for i = 30° and 60° and the critical angle, C = arcsin (1 / n). As the angles are read to ± 0.5°, n should come out within ± 0.02.

| Block | n | r with i = 30° | r with i = 60° | Critical angle C |
| --- | --- | --- | --- | --- |
| M (acrylic) | 1.49 | 19.6° | 35.5° | 42.2° |
| 1 | 1.41 | 20.8° | 37.9° | 45.2° |
| 2 | 1.44 | 20.3° | 37.0° | 44.0° |
| 3 | 1.46 | 20.0° | 36.4° | 43.2° |
| 4 | 1.47 | 19.9° | 36.1° | 42.9° |
| 5 | 1.50 | 19.5° | 35.3° | 41.8° |
| 6 | 1.51 | 19.3° | 35.0° | 41.5° |
| 7 | 1.53 | 19.1° | 34.5° | 40.8° |
| 8 | 1.54 | 18.9° | 34.2° | 40.5° |
| 9 | 1.55 | 18.8° | 34.0° | 40.2° |
| 10 | 1.56 | 18.7° | 33.7° | 39.9° |
| 11 | 1.57 | 18.6° | 33.5° | 39.6° |
| 12 | 1.58 | 18.4° | 33.2° | 39.3° |
| 13 | 1.59 | 18.3° | 33.0° | 39.0° |
| 14 | 1.61 | 18.1° | 32.5° | 38.4° |
| 15 | 1.62 | 18.0° | 32.3° | 38.1° |
| 16 | 1.64 | 17.8° | 31.9° | 37.6° |
| 17 | 1.65 | 17.6° | 31.7° | 37.3° |
| 18 | 1.67 | 17.4° | 31.2° | 36.8° |
| 19 | 1.69 | 17.2° | 30.8° | 36.3° |
| 20 | 1.72 | 16.9° | 30.2° | 35.5° |

Block B for the Guided-level challenge is glass: n = 1.52, r = 19.2° with i = 30° and C = 41.1°.

## Use in each year group

The curriculum content quoted is from the LOMLOE Physics and Chemistry curriculum of the Community of Madrid (Spain), in our own translation.

### ESO 4: refraction of light

*Ages 15–16 · Year 11 in the UK · 10th grade in the US*

**Content.** The Madrid curriculum for ESO 4 deals with light in Block E («Light and sound as waves that transfer energy»); the practical works mainly on Block A, «Basic scientific skills»: «Measurement and its error. Analysis of experimental data».

**Suggestion (50 min), with `curso=eso`.** Opening question: «Is light always deflected when it changes medium?». Guided level in pairs: the light at 0° goes straight through, the table with i / r (which increases) and sin i / sin r (which does not), «What you can't see» and the critical angle as an optical fibre.

### Bachillerato 2 Physics: the laws of refraction

*Ages 17–18 · Year 13 in the UK · 12th grade in the US*

**Content.** Block C, «Vibrations and waves»: «Speed of propagation of light. Refractive index», «Light phenomena: reflection and refraction of light and their laws».

**Suggestion.** With `curso=bach`, the sin i against sin r line through the origin with slope n, the index in two ways (slope and critical angle), the wavelength inside the acrylic (650 / 1.49 = 436 nm) and the speed of light in it (c / n = 2.0 · 10⁸ m/s). In another lesson, the Open level with the numbered block.

## Assessment

| Criterion | What to look for |
| --- | --- |
| Procedure | Angles measured from the normal with the magnified view; block centred; block turned round for the critical angle |
| Data | Angles to half a degree, sines to three figures |
| Result | n within ± 0.02 of the key by both methods |
| Conclusion | Explains what stays constant and why the light bends towards the normal when it enters the acrylic |

## Misconceptions it helps to correct

| Students’ idea | Correct idea | How to show it |
| --- | --- | --- |
| «The angle is measured from the surface» | It is measured from the normal | The technician spots 90° − r |
| «Light always bends when it changes medium» | At 0° it goes straight through | Step 2 |
| «The angle of refraction is proportional to the angle of incidence» | What stays constant is sin i / sin r | The i / r column increases; sin i / sin r does not |
| «It either goes in or is reflected: all or nothing» | There is always a weak reflected ray, which grows with the angle | The reflected ray with its real brightness |
| «In a dense material light travels faster» or «it changes colour» | It travels more slowly and its wavelength gets shorter; the colour (the frequency) does not change | «What you can't see»: the crests bunch up |
| «In total internal reflection the light stays inside» | It all comes out through the curved face | The reflected ray beyond the critical angle |

## Simplifications worth knowing

1. **Monochromatic light** at 650 nm: there is no dispersion.
2. **Perfect, centred semicircular block:** the light crosses the curved face without deflecting, always along the normal.
3. **Fresnel reflectance** for unpolarised light.
4. **Disc in half-degree steps.** The measurements vary only because of reading the scale (± 0.5°).
5. **«What you can't see»** is a greatly magnified drawing of the wave, not to scale.
