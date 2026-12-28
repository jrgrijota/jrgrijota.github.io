# Irakaslearen gida: erreakzioen energiaren simulazioa

## Laburpena

Erreakzioen energiaren simulazioak termokimika eskalan marraztutako mailak eta bideak bihurtzen ditu: igotzeak energia xurgatzen du (laranja) eta jaisteak askatu egiten du (urdina). Lau modu ditu. **Entalpia eta loturak** moduan, loturak banan-banan hausten eta eratzen dira, eta entalpia-eskailera eskalan marrazten da balantzea ΔH-n itxi arte. **Hessen legea** moduan, emandako erreakzioak alderantzikatu eta biderkatu egiten dira helburuko erreakzioa batu arte. **Born-Haber** moduan, gatz baten eraketa-zikloa urratsez urrats egiten da sare-energia aurkitzeko. **Gibbs** moduan, tenperatura-kontrol batek ΔH, −T · ΔS eta ΔG geziak erakusten ditu, eta berezkotasuna aldatzen den puntua. Erabilera nagusia Batxilergoko 1. mailan (entalpia eta Hess) eta Batxilergoko 2. mailako Kimikan (Born-Haber eta Gibbs) du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/energia-reacciones](https://simulaciencia.es/eu/simulazioak/energia-reacciones/) |
| Mailak | Batxilergoko 1. maila (Entalpia eta loturak, Hessen legea) eta Batxilergoko 2. mailako Kimika (guztiak) |
| Ikasgaia | Fisika eta Kimika, Kimika |
| Iraupena, gutxi gorabehera | 15–20 minutu modu bakoitzeko simulazioa proiektatuta; jarduera-fitxak saio baterako edo birako ematen du |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Erreakzioak doitzea, lotura kobalentea, ionizazio-energia eta afinitate elektronikoa (Born-Haberrerako) |
| Irisgarritasuna | Botoi handiak, urratsak banan-banan eta zenbakiak idatzita dituzten diagramak, begiz neurtu beharrik gabe. «Kalkulua» eta «Pentsatu eta egiaztatu» ezkuta daitezke, diagramari leku gehiago uzteko |

Txertatu zure ikasgela birtualean: [Moodle, Google Sites, Teams eta besteetarako urratsak](https://simulaciencia.es/eu/txertatu/)

## Nola dabilen simulazioa

Modu guztietan, eskuinean, **Kalkulua** atalak batuketa idazten du bere zenbakiekin, eta **Pentsatu eta egiaztatu** atalak aukera anitzeko galderak egiten ditu, azalpenarekin. Energia guztiak idatzita dagoen prozesuaren ΔH gisa idazten dira.

### Entalpia eta loturak

Sei erreakzio: H₂ + Cl₂, metanoaren errekuntza, uraren eraketa, N₂ + O₂, amoniakoaren sintesia eta etenoaren hidrogenazioa. Sakatu egiten da erreaktiboen lotura bakoitza hausteko (eskailera igo egiten da, laranja) eta produktuen lotura bakoitza eratzeko (jaitsi egiten da, urdina). Balantzea ixtean ΔH agertzen da, ingurunearen termometro bat (exotermikoetan berotu egiten dena) eta datu esperimentalarekiko konparazioa, guztiz bat ez datorren zergatik azaltzen duen ohar batekin. Ur likidoarekin (kondentsatzeko botoia), zenbat gehiago askatzen den ikusten da.

Lotura-energiak (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 432, O=O 498, N≡N 945, N=O 631, C–H 413, O–H 463, C=O 799, N–H 391, C–C 348, C=C 614.

### Hessen legea

Helburuko erreakzio bat eta emandako bi edo hiru erreakzio. Datu bakoitza **alderantzika** daiteke (ΔH-ren zeinua aldatzen da) eta **biderka** daiteke, batuta helburuko erreakzioa eman arte; soberan dauden espezieak marratu egiten dira. Problemak: C → CO, metanoa eratzea, grafitoa → diamantea, metanoa erretzea eraketa-entalpiekin eta termita. Diagramak bi bideak marrazten ditu, eta ΔH bidearen menpe ez dagoela erakusten du.

### Born-Haber

Zikloa urratsez urrats NaCl, KCl, LiF, MgO eta CaCl₂-rako: metalaren sublimazioa, ez-metalaren disoziazioa, ionizazio-energiak, afinitate elektronikoak eta sare-energia, eraketa-entalpiaren aurrean. Ezezaguna sare-energia edo afinitate elektronikoa izan daiteke.

### Gibbs

Bost prozesu: izotzaren urtzea, kareharria deskonposatzea, amoniakoaren sintesia, propanoaren errekuntza eta ozonoaren eraketa. Tenperatura-kontrol bat kelvinetan eta hiru gezi: ΔH, −T · ΔS eta haien batura ΔG. ΔG T-ren arabera adierazten duen grafikoak berezkotasuna aldatzen den tenperatura markatzen du, benetako adibideekin (izozkailua, kare-labea, erreaktore industriala, garra).

### Simulazioa prestatuta banatu

Esteka-botoiak simulazioa dagoen bezala irekitzen duen helbide bat kopiatzen du. Parametroak:

| Parametroa | Balioak |
| --- | --- |
| `modo` | `entalpia`, `hess`, `born`, `gibbs` |
| Entalpia | `r` (`hcl`, `metano`, `agua`, `no`, `nh3`, `eteno`), `paso`, `cond=1`, `comp=1` |
| Hess | `p` (`co`, `ch4`, `diamante`, `fmetano`, `termita`), `c` (koefizienteak; negatiboa = alderantzikatua), `o` (erabilera-ordena) |
| Born-Haber | `sal` (`NaCl`, `KCl`, `LiF`, `MgO`, `CaCl2`), `inc=AE`, `paso` |
| Gibbs | `p` (`hielo`, `caliza`, `nh3`, `propano`, `ozono`), `T` (K-tan) |
| Komunak | `cuenta=0`, `preguntas=0` |

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko LOMLOE curriculumekoak dira, geuk itzuliak.

### Batxilergoko 1. maila: entalpia eta Hessen legea

*16–17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** B multzoa, «Erreakzio kimikoak»: erreakzio kimikoen energia, erreakzio exotermikoak eta endotermikoak eta Hessen legea.

**Proposamena (50 min).**

1. **Hasierako galdera (5 min).** «Lotura bat hausteak energia xurgatzen ala askatzen du?». Askok askatzen duela diote.
2. **H₂ + Cl₂ (10 min).** Hautsi eta eratu, urratsez urrats. ΔH = 679 − 864 = −185 kJ, ia esperimentala.
3. **Metanoaren errekuntza (10 min).** Ura gas gisa eta gero likido gisa. Zergatik ez duen batez besteko energiekin egindako kalkuluak balio zehatza ematen.
4. **Hessen legea (20 min).** C → CO eta metanoa eratzea, binaka: alderantzikatu, biderkatu eta batu.
5. **Itxiera (5 min).** ΔH hasieraren eta amaieraren menpe bakarrik dago.

### Batxilergoko 2. mailako Kimika: Born-Haber eta berezkotasuna

*17–18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

**Oinarrizko jakintzak.** A multzoa, 4. atala: «[…] kristalen eraketan parte hartzen duen energia» (Born-Haberren zikloa). B multzoa: termokimika, entalpia, entropia eta Gibbsen energia, eta erreakzioen berezkotasuna.

**Proposamena (bi saio).** Born-Haber NaCl-rekin eta MgO-rekin: zergatik den MgO-ren sarea ia bost aldiz egonkorragoa (2+ eta 2− kargak, ioi txikiak), eta zergatik merezi duen magnesioaren bigarren ionizazioa eta oxigenoaren bigarren afinitatea ordaintzea, positiboak baitira. Gibbs: izotza eta kareharria (endotermikoak, berezkoak tenperatura altuan), amoniakoa (exotermikoa, berezkoa tenperatura baxuan) eta ozonoa (inoiz ez berezkoa).

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Loturak hausteak energia askatzen du» | Hausteak beti xurgatzen du; eratzeak askatzen du | Eskailera igo egiten da (laranja) haustean |
| «Energia loturetan gordetzen da eta haiek haustean askatzen da» | Hausten direnak baino lotura indartsuagoak eratzean askatzen da | Metanoaren errekuntzaren balantzea |
| «Lotura-energiekin egindako kalkuluak balio zehatza ematen du» | Batez besteko balioak erabiltzen ditu; datu esperimentala beste bat da | Esperimentalarekiko konparazioa eta haren oharra |
| «Erreakzio bat alderantzikatzen badut, ΔH ez da aldatzen» | Zeinua aldatzen du | Alderantzikatu Hessen legean |
| «Bide luzeago batetik gehiago askatzen da» | ΔH hasierako eta amaierako egoeren menpe bakarrik dago | Hessen diagramako bi bideak |
| «ΔH negatiboak berezkoa dela esan nahi du» | ΔG = ΔH − T · ΔS da erabakitzen duena | Izotza 25 °C-an urtzen da ΔH > 0 izan arren |
| «Berezkoa azkarra da» | Berezkoak ez du ezer esaten abiadurari buruz | Propanoa: ΔG < 0 beti, baina txinparta bat behar da |
| «Afinitate elektroniko guztiek energia askatzen dute» | Oxigenoaren bigarren afinitateak 744 kJ/mol xurgatzen ditu | MgO-ren Born-Haber |
| «ΔH kJ-tan eta ΔS J/K-tan ken daitezke» | Unitate berberetara pasatu behar da | «Pentsatu eta egiaztatu» ataleko galdera Gibbsen |

## Jakin beharreko sinplifikazioak

1. **Datu biribilduak**, CRC Handbook-etik (97. arg.), 25 °C-an eta baldintza estandarretan.
2. **Batez besteko lotura-energiak**, molekula diatomikoenak izan ezik; horiek atomo gaseosoen eraketa-entalpietatik ateratzen dira.
3. **ΔH eta ΔS konstanteak** tenperaturarekin Gibbs moduan. Horregatik aldatzen da kareharria 846 °C-an eta ez benetako labe baten 900 °C-etan (gainera, CO₂-aren presioarekin lan egiten du).
4. **Ingurunearen termometroa**, gutxi gorabeherakoa: erreakzioaren 0,1 mol, 1 kg ur berotzen.
5. **Born-Haber gatz-mol bakoitzeko**, balio biribilduekin; CaCl₂-an afinitatea bi kloroena da.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/energia-reacciones/) iragarri, behatu eta azaldu eskemari jarraitzen dio. Jarduera bakoitzak simulazio prestatura estekatzen du. Word eta LibreOffice formatuetan deskarga daiteke, egokitzeko.

| Maila | Jarduerak | Iraupena, gutxi gorabehera |
| --- | --- | --- |
| Batxilergoko 1. maila | 1.etik 3.era bitarteko jarduerak eta Aplikatu ikasitakoa (1etik 3ra) | 50 minutuko saio bat |
| Batxilergoko 2. maila | 3.etik 5.era bitarteko jarduerak, Aplikatu ikasitakoa (4 eta 5) eta Gehiago jakiteko | 50 minutuko saio bat |

### Ebazpenak

| Atala | Ebazpena |
| --- | --- |
| Hasi aurretik | a) Gezurra: hausteak xurgatzen du (1. jarduera). b) Gezurra: zeinua aldatzen du (3. jarduera). c) Gezurra: ez dago bidearen menpe (3. jarduera). d) Gezurra: izotza 25 °C-an urtzen da ΔH > 0 izanik (5. jarduera). e) Gezurra: loturak eratzean askatzen da (1. jarduera) |
| 1. jarduera | H–H eta Cl–Cl hautsi: +436 + 243 = +679 kJ. 2 H–Cl eratu: −2 · 432 = −864 kJ. ΔH = −185 kJ, exotermikoa; esperimentala −184,6 kJ. Eratzeak hausteak kostatu zuena baino gehiago askatzen du |
| 2. jarduera | Hautsi: 4 · 413 + 2 · 498 = 2648 kJ. Eratu: 2 · 799 + 4 · 463 = 3450 kJ. ΔH = −802 kJ (esperimentala −802,5). Ur likidoarekin beste 88 kJ askatzen dira: −890,5 kJ. Kalkuluak batez besteko energiak erabiltzen ditu, eta, oro har, ez da zehatza |
| 3. jarduera | C(grafitoa) + O₂ → CO₂, −393,5 kJ, dagoen bezala. CO + ½ O₂ → CO₂ alderantzikatuta: CO₂ → CO + ½ O₂, +283,0 kJ. Batura: C + ½ O₂ → CO, ΔH = −110,5 kJ. Ezin da zuzenean neurtu, beti eratzen baita CO₂ pixka bat |
| 4. jarduera | NaCl: −411 = 108 + 121 + 496 − 349 + U; U = −787 kJ/mol. MgO: −602 = 147 + 249 + 738 + 1451 − 141 + 744 + U; U = −3790 kJ/mol. MgO-ren sarea ia bost aldiz egonkorragoa da: karga bikoitzak eta ioi txikiak. Energia horrek bigarren ionizazioa eta bigarren afinitatea konpentsatzen ditu |
| 5. jarduera | Izotza: ΔH = +6,01 kJ, ΔS = +22,0 J/K; T = 6,01 / 0,0220 = 273 K-tan aldatzen da (0 °C). Kareharria: 179 / 0,160 = 1119 K (846 °C). Amoniakoa: ΔH = −91,8 kJ, ΔS = −198 J/K; berezkoa 464 K-tik behera. Ozonoa: ΔH > 0 eta ΔS < 0, inoiz ez berezkoa |
| Aplikatu ikasitakoa | 1) Hautsi 945 + 3 · 436 = 2253 kJ; eratu 6 · 391 = 2346 kJ; ΔH = −93 kJ (esperimentala −91,8). 2) Hautsi 2 · 436 + 498 = 1370 kJ; eratu 4 · 463 = 1852 kJ; ΔH = −482 kJ. 3) ΔH = −393,5 − (−395,4) = +1,9 kJ: grafitoa → diamantea endotermikoa da. 4) ΔG = 179 − 298 · 0,160 = +131 kJ: 25 °C-an ez da deskonposatzen. 5) T = 6,01 / 0,022 = 273 K |
| Gehiago jakiteko | 1) ΔH = −1675,7 − (−824,2) = −851,5 kJ. 2) ΔG(1300 K) = 179 − 1300 · 0,160 = −29 kJ: berezkoa labean. 3) Berezkoa da, baina aktibazio-energia handia da: txinparta bat behar da |
