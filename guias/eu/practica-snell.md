# Irakaslearen gida: «Errefrakzioa: Snell-en legea» laborategiko praktika

## Laburpena

Laborategiko praktika simulatua. Bertan, 650 nm-ko laser gorri batek **disko optiko** graduatu baten gainean (Ø 260 mm, 1°-ko eskala) jarritako metakrilatozko erdizilindro bat zeharkatzen du. Diskoa biratuz, ikasleek intzidentzia- eta errefrakzio-angeluak neurtzen dituzte, zer mantentzen den konstante aurkitzen dute, angelu limitea bilatzen dute eta errefrakzio-indizea bi bidetatik kalkulatzen dute. **«Ikusten ez dena»** aukerarekin, argi-uhinak, oso handituta, aurpegi laua zeharkatzen du: gailurrak metakrilatoaren barruan elkartzen dira eta uhinak biratu egiten du. Ez da proiektatutako azalpen bat, ikasle edo bikote bakoitzak egiten duen praktika baizik: simulazioak ez du angelurik ematen, eskalan irakurri behar da. Erabilera nagusia DBHko 4. mailan eta Batxilergoko 2. mailako Fisikan du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/practica-snell](https://simulaciencia.es/eu/simulazioak/practica-snell/) |
| Ikaslearen gidoia | [simulaciencia.es/eu/gidoiak/practica-snell](https://simulaciencia.es/eu/gidoiak/practica-snell/), Word eta LibreOffice formatuetan egokitu ahal izateko, eta PDFn |
| Mailak | DBHko 4. maila eta Batxilergoko 2. mailako Fisika |
| Ikasgaia | Fisika eta Kimika, Fisika |
| Iraupena, gutxi gorabehera | 50 minutuko saio bat maila gidatuarekin; beste bat maila librearekin eta gidoiarekin |
| Taldekatzea | Banaka edo binaka, talde bakoitzeko ordenagailu edo tableta batekin |
| Materiala | Nabigatzailea, ezer instalatu gabe. Gidoia, inprimatuta edo digitalean, eta kalkulagailu zientifikoa (sinua eta arkusinua) |
| Aurretiko ezagutzak | Angeluak garraiagailuarekin neurtzea eta sinu funtzioa |
| Irisgarritasuna | Saguarekin, hatzarekin edo teklatuarekin erabiltzen da (fokua objektu bakoitzean); diskoak gradu erdiz gradu erdi biratzen du |

## Nola dabilen praktika

Mahaian hauek daude: laser gorri bat bere pila-kutxarekin eta etengailuarekin, kirten batetik biratzen den disko optiko graduatu bat, A erdizilindroa (metakrilatoa) eta beste pieza batzuk dituen oinarri bat, eta eskalaren **5 aldiz handitutako ikuspegi** bat, irakurri nahi den izpira eramaten dena. **Gelako argia** itzalita, izpiak diskoaren gainean eta metakrilatoaren barruan ikusten dira; airean ez da sorta ikusten.

- **Bi angeluak normaletik zenbatzen dira** (0-ko marra gorria), ez aurpegi lautik.
- Izpi **islatua** bere benetako distirarekin marrazten da (Fresnel): % 4 30°-tan, eta hazten doa angelu limitea igarota argi guztia eraman arte.
- Erdizilindroari **buelta eman** dakioke, argia aurpegi kurbatutik sar dadin eta angelu limitea aurkitzeko.

### Bi maila

| Maila | Zer egiten duten ikasleek | Zer egiaztatzen duen simulazioak |
| --- | --- | --- |
| Gidatua (urratsez urrats) | Hamar urrats jarraitzen dituzte pantailako koaderno batekin. A erdizilindroa (metakrilatoa, n = 1,49) eta, azken erronkarako, B pieza (beira, n = 1,52) | Teknikari batek balio bakoitza berrikusten du eta detektatzen du, adibidez, gainazaletik neurtutako angelua (90° − r) |
| Librea (gidoiarekin) | Ikaslearen gidoia jarraitzen dute metakrilatoarekin eta beren pieza zenbakidunarekin (1etik 20ra), indize ezezagunekoa | Ezer ez. Irakasleak zuzentzen du gida honetako gakoarekin |

Maila gidatuko hamar urratsak hauek dira:

1. Erdizilindroa jarri.
2. Diskoa 0°-tan: argia desbideratzen da?
3. Diskoa 10°-z 10° biratu 70° arte eta errefrakzio-angelua irakurri.
4. Neurriak alderatu: zer mantentzen da berdin errenkada batetik bestera?
5. Itzultzen den argiari begiratu: islatuaren angelua.
6. «Ikusten ez dena» piztu.
7. Errefrakzio-indizea kalkulatu: DBHn, sin i / sin r zatiduren batez bestekoa; Batxilergoan, sin i sin r-ren aurrean zuzenaren malda.
8. Erdizilindroari buelta eman eta L angelu limitea bilatu.
9. n = 1 / sin L kalkulatu eta 7. urratsarekin alderatu.
10. Erronka: B piezaren indizea neurtu, aukeratutako metodoarekin.

### Ondorioak dituzten akatsak

| Akatsa | Zer gertatzen den |
| --- | --- |
| Angelua aurpegi lautik neurtzea | 90° − r idazten da: zatidurak absurdoak ateratzen dira. Teknikariak detektatzen du |
| Handitutako ikuspegirik gabe irakurtzea | 1°-rainoko errorea angelu bakoitzean |
| sin i / sin r beharrean i / r kalkulatzea | Zatidura angeluarekin hazten da: ez da konstantea |
| Kalkulagailua radianetan | Sinuak zentzurik gabe ateratzen dira (baita negatiboak ere) |
| Angelu limitea argia aurpegi lautik sartzen dela bilatzea | Ez dago islapen osorik: erdizilindroari buelta eman behar zaio |

### Praktika prestatuta banatzea

| Parametroa | Eragina | Adibidea |
| --- | --- | --- |
| `nivel=libre` edo `guiada` | Maila librea edo gidatua irekitzen du | simulaciencia.es/eu/simulazioak/practica-snell/?nivel=libre |
| `pieza=N` | Pieza: `M` (metakrilatoa) edo 1etik 20ra maila librean | …/practica-snell/?nivel=libre&pieza=7 |
| `fijo=1` | Ez du uzten piezaz aldatzen | …/practica-snell/?nivel=libre&pieza=7&fijo=1 |
| `curso=eso` edo `bach` | DBH: zatiduren batez bestekoa. Batxilergoa: sin i–sin r zuzenaren malda | …/practica-snell/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` edo `contraste` | Gai bisuala (argia, iluna edo kontraste handikoa) | …/practica-snell/?tema=claro |

## Piezen gakoa

Maila librea zuzentzeko. Indizeak 650 nm-tan, 1,41etik 1,72ra, bi berdinik gabe. Errefrakzio-angeluak ematen dira i = 30° eta 60° direnean, eta angelu limitea, L = arcsin (1 / n). Angeluak ± 0,5°-rekin irakurtzen direnez, n-k ± 0,02ren barruan atera behar du.

| Pieza | n | r, i = 30° denean | r, i = 60° denean | L angelu limitea |
| --- | --- | --- | --- | --- |
| M (metakrilatoa) | 1,49 | 19,6° | 35,5° | 42,2° |
| 1 | 1,41 | 20,8° | 37,9° | 45,2° |
| 2 | 1,44 | 20,3° | 37,0° | 44,0° |
| 3 | 1,46 | 20,0° | 36,4° | 43,2° |
| 4 | 1,47 | 19,9° | 36,1° | 42,9° |
| 5 | 1,50 | 19,5° | 35,3° | 41,8° |
| 6 | 1,51 | 19,3° | 35,0° | 41,5° |
| 7 | 1,53 | 19,1° | 34,5° | 40,8° |
| 8 | 1,54 | 18,9° | 34,2° | 40,5° |
| 9 | 1,55 | 18,8° | 34,0° | 40,2° |
| 10 | 1,56 | 18,7° | 33,7° | 39,9° |
| 11 | 1,57 | 18,6° | 33,5° | 39,6° |
| 12 | 1,58 | 18,4° | 33,2° | 39,3° |
| 13 | 1,59 | 18,3° | 33,0° | 39,0° |
| 14 | 1,61 | 18,1° | 32,5° | 38,4° |
| 15 | 1,62 | 18,0° | 32,3° | 38,1° |
| 16 | 1,64 | 17,8° | 31,9° | 37,6° |
| 17 | 1,65 | 17,6° | 31,7° | 37,3° |
| 18 | 1,67 | 17,4° | 31,2° | 36,8° |
| 19 | 1,69 | 17,2° | 30,8° | 36,3° |
| 20 | 1,72 | 16,9° | 30,2° | 35,5° |

Maila gidatuko erronkako B pieza beira da: n = 1,52, r = 19,2° i = 30° denean eta L = 41,1°.

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko Fisika eta Kimikako LOMLOE curriculumekoak dira, geuk itzuliak.

### DBHko 4. maila: argiaren errefrakzioa

*15–16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** Madrilgo curriculumak DBHko 4. mailan argia E blokean lantzen du («Argia eta soinua energia transferitzen duten uhin gisa»); praktikak batez ere A blokea lantzen du, «Oinarrizko trebetasun zientifikoak»: «Neurria eta haren errorea. Datu esperimentalen analisia».

**Proposamena (50 min), `curso=eso`-rekin.** Hasierako galdera: «Argia beti desbideratzen da ingurunez aldatzean?». Maila gidatua binaka: 0°-tan argia zuzen ateratzen da, taula i / r-rekin (hazten dena) eta sin i / sin r-rekin (hazten ez dena), «Ikusten ez dena» eta angelu limitea zuntz optiko gisa.

### Batxilergoko 2. mailako Fisika: errefrakzioaren legeak

*17–18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

**Oinarrizko jakintzak.** C blokea, «Bibrazioak eta uhinak»: «Argiaren hedapen-abiadura. Errefrakzio-indizea», «Fenomeno argitsuak: argiaren islapena eta errefrakzioa eta haien legeak».

**Proposamena.** `curso=bach`-ekin, sin i sin r-ren aurrean jatorritik pasatzen den n maldako zuzena, indizea bi bidetatik (malda eta angelu limitea), uhin-luzera metakrilatoaren barruan (650 / 1,49 = 436 nm) eta argiaren abiadura bertan (c / n = 2,0 · 10⁸ m/s). Beste saio batean, maila librea pieza zenbakidunarekin.

## Ebaluazioa

| Irizpidea | Zer begiratzen den |
| --- | --- |
| Prozedura | Angeluak normaletik neurtuta handitutako ikuspegiarekin; erdizilindroa zentratuta; erdizilindroari buelta emanda angelu limiterako |
| Datuak | Angeluak gradu erdiarekin, sinuak hiru zifrarekin |
| Emaitza | n gakoaren ± 0,02ren barruan bi bideetatik |
| Ondorioa | Azaltzen du zer mantentzen den konstante eta zergatik desbideratzen den argia normalerantz metakrilatoan sartzean |

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Angelua gainazaletik neurtzen da» | Normaletik neurtzen da | Teknikariak 90° − r detektatzen du |
| «Argia beti desbideratzen da ingurunez aldatzean» | 0°-tan zuzen ateratzen da | 2. urratsa |
| «Errefraktatutako angelua intzidentearekiko proportzionala da» | Konstantea sin i / sin r da | i / r zutabea hazi egiten da; sin i / sin r, ez |
| «Edo sartu edo islatu: dena edo ezer ez» | Beti dago islatu ahul bat, angeluarekin hazten dena | Islatua bere benetako distirarekin |
| «Material dentso batean argia azkarrago doa» edo «kolorez aldatzen da» | Motelago doa eta uhin-luzera laburtu egiten zaio; kolorea (maiztasuna) ez da aldatzen | «Ikusten ez dena»: gailurrak elkartu egiten dira |
| «Islapen osoan argia barruan geratzen da» | Osorik ateratzen da aurpegi kurbatutik | Izpi islatua angelu limitea igarota |

## Ezagutzea komeni diren sinplifikazioak

1. **Argi monokromatikoa**, 650 nm-koa: ez dago dispertsiorik.
2. **Erdizilindro perfektua eta zentratua:** argiak aurpegi kurbatua desbideratu gabe zeharkatzen du, beti normaletik.
3. **Fresnel-en islapena** argi polarizatu gaberako.
4. **Diskoa gradu erdiz gradu erdi.** Neurriak eskalaren irakurketagatik bakarrik dabiltza dantzan (± 0,5°).
5. **«Ikusten ez dena»** uhinaren marrazki oso handitua da, ez eskalan.
