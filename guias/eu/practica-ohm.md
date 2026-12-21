# Irakaslearen gida: «Ohmen legea polimetroarekin» laborategiko praktika

## Laburpena

Laborategiko praktika simulatua. Bertan, ikasleek erresistentzia baten kolore-kodea irakurtzen dute, zirkuitu bat muntatzen dute 0-12 V-ko iturri batekin, erresistentzia-euskarri batekin eta bi polimetrorekin (amperemetroa seriean eta voltmetroa paraleloan), tentsio- eta intentsitate-bikote bost neurtzen dituzte, R V–I zuzenaren maldatik lortzen dute eta ohmetroarekin egiaztatzen dute. Mahaian ez dago botoirik: kableak bornetik bornera arrastatzen dira eta hautagailuak biratu egiten dira. Akatsek arrastoa uzten dute: mA-ko fusiblea urtu egiten da amperemetroa paraleloan jartzen bada, eta 1/4 W-ko erresistentzia berotu eta erre egiten da bere potentziaren gainetik. Erabilera nagusia DBHko 3. mailan du, eta Batxilergoan sakontzeko aukera.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/practica-ohm](https://simulaciencia.es/eu/simulazioak/practica-ohm/) |
| Ikaslearen gidoia | [simulaciencia.es/eu/gidoiak/practica-ohm](https://simulaciencia.es/eu/gidoiak/practica-ohm/), Word eta LibreOffice formatuetan egokitu ahal izateko, eta PDFn |
| Mailak | DBHko 3. maila (erabilera nagusia); Batxilergoa, polimetroen ziurgabetasunarekin |
| Ikasgaia | Fisika eta Kimika |
| Iraupena, gutxi gorabehera | 50 minutuko saio bat |
| Taldekatzea | Banaka edo binaka, talde bakoitzeko ordenagailu edo tableta batekin |
| Materiala | Nabigatzailea, ezer instalatu gabe. Gidoia, inprimatuta edo digitalean, kalkulagailua eta paper milimetratua maila librerako |
| Aurretiko ezagutzak | Zirkuitua, tentsioa, intentsitatea eta erresistentzia; mA-tik A-ra pasatzea |
| Irisgarritasuna | Saguarekin, hatzarekin edo teklatuarekin erabiltzen da (fokua borne eta kontrol bakoitzean) |

## Nola dabilen praktika

Mahaian hauek daude: 0-12 V-ko elikadura-iturri bat bere kontrolarekin eta etengailuarekin, pintzak dituen erresistentzia-euskarri bat, hautagailu birakaria eta COM, VΩ eta mA borneak dituzten bi polimetro, koloretako kableak, erresistentziak dituen kaxa bat eta 5 handipeneko lupa bat kolore-kodea irakurtzeko. Maila librean, gainera, 6 V-ko linterna-bonbilla bat dago azken erronkarako.

- Kableak bornetik bornera arrastatzen dira.
- Polimetro bakoitzaren hautagailua funtziora eta eskalara biratzen da.
- Iturriaren kontrolak tentsioa igotzen du; iturria bere etengailuarekin pizten da.
- Erresistentzia berotu egiten da bere potentzia (1/4 W) gainditzen bada, eta azkenean erre egiten da.
- Urtutako polimetroa eta erretako erresistentzia teknikariaren apalera eramaten dira, eta hark berriak ematen ditu.

### Bi maila

| Maila | Zer egiten duten ikasleek | Zer egiaztatzen duen simulazioak |
| --- | --- | --- |
| Gidatua (urratsez urrats) | Zazpi urrats jarraitzen dituzte koaderno batekin. A (100 Ω), B (220 Ω) eta C (470 Ω) erresistentziak | Teknikariak koadernoa zuzentzen du eta muntaketa-akatsak idazten ditu txostenean (iturria piztuta aldatutako kableak, fusible urtua, erresistentzia erreta) |
| Librea (gidoiarekin) | Ikaslearen gidoia jarraitzen dute, beren erresistentzia zenbakidunarekin (1etik 30era); zuzendu gabeko orria, grafikoa eta CSVa. Azken erronka: 6 V-ko bonbilla | Ezer ez. Irakasleak zuzentzen du gida honetako gakoarekin |

Zazpi urratsak hauek dira: kolore-kodea irakurri; seriean muntatu iturria itzalita dagoela (iturria, amperemetroa mA eta COM borneetan, eta erresistentzia); voltmetroa paraleloan konektatu; hautagailuak eta borneak berrikusi eta piztu; V eta I-ren bost neurketa hartu 4 V gainditu gabe; V / I kalkulatu eta grafikoa egin; kolore-kodearekin alderatu eta R ohmetroarekin neurtu, iturria itzalita dagoela.

Batxilergoan, polimetro bakoitzaren ziurgabetasuna gehitzen da (V: % 0,5 + 2 digitu; I: % 1,2 + 2 digitu), eta R-rena.

### Ondorioak dituzten akatsak

| Akatsa | Zer gertatzen den |
| --- | --- |
| Amperemetroa erresistentziarekin paraleloan | Zirkuitulaburra amperemetrotik: mA-ko fusiblea urtu egiten da |
| Voltmetroa seriean | Ia ez da korronterik pasatzen: amperemetroak 0 markatzen du |
| Kablea borne okerrean edo hautagailua beste funtzio batean | Polimetroak ez du espero dena neurtzen |
| Eskala baxuegia | Eskalaz kanpo: altutik hasi eta jaitsi egiten da |
| 4 V gainditzea erresistentzia txikiekin | 1/4 W-ko erresistentzia berotu eta erre egiten da; 100 Ω-ekoarekin, 5 V ingurutik aurrera |
| Kableak iturria piztuta aldatzea | Txostenean idatzita geratzen da |
| Ohmetroarekin zirkuituaren barruan edo iturria piztuta neurtzea | Neurriak ez du balio |
| I mA-tan R kalkulatzean | R mila aldiz txikiagoa ateratzen da |

### Praktika prestatuta banatzea

| Parametroa | Eragina | Adibidea |
| --- | --- | --- |
| `nivel=libre` edo `guiada` | Maila librea edo gidatua irekitzen du | simulaciencia.es/eu/simulazioak/practica-ohm/?nivel=libre |
| `resistencia=N` | Erresistentzia: A, B edo C gidatuan; 1etik 30era librean | …/practica-ohm/?nivel=libre&resistencia=7 |
| `curso=eso` edo `bach` | Batxilergoa: polimetroen eta R-ren ziurgabetasuna | …/practica-ohm/?nivel=guiada&curso=bach |

## Erresistentzien gakoa

Maila librea zuzentzeko. Guztiak 1/4 W-koak dira. «Benetako balioa» piezak benetan duena da, eta neurtzean ateratzen dena (maldarekin edo ohmetroarekin); guztiak beren tolerantziaren barruan daude. 4,0 V-rekin dagoen intentsitatea eta 1/4 W gainditu aurreko tentsio maximoa (V = √(P · R)) ere ematen dira.

| Erresistentzia | Bandak | Balio nominala | Benetako balioa (Ω) | I 4,0 V-rekin (mA) | V maximoa (V) | Tolerantziaren barruan? |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | marroia, grisa, marroia, urrea | 180 ± 5 % | 176,3 | 22,7 | 6,6 | bai |
| 2 | laranja, zuria, marroia, urrea | 390 ± 5 % | 402,1 | 9,9 | 10,0 | bai |
| 3 | marroia, beltza, gorria, urrea | 1000 ± 5 % | 978,0 | 4,1 | 15,6 | bai |
| 4 | marroia, gorria, marroia, urrea | 120 ± 5 % | 122,9 | 32,5 | 5,5 | bai |
| 5 | urdina, grisa, marroia, urrea | 680 ± 5 % | 661,5 | 6,0 | 12,9 | bai |
| 6 | horia, morea, marroia, urrea | 470 ± 5 % | 484,6 | 8,3 | 11,0 | bai |
| 7 | gorria, morea, marroia, urrea | 270 ± 5 % | 263,8 | 15,2 | 8,1 | bai |
| 8 | marroia, berdea, marroia, urrea | 150 ± 5 % | 147,6 | 27,1 | 6,1 | bai |
| 9 | berdea, urdina, marroia, urrea | 560 ± 5 % | 571,2 | 7,0 | 11,9 | bai |
| 10 | grisa, gorria, marroia, urrea | 820 ± 5 % | 796,4 | 5,0 | 14,1 | bai |
| 11 | marroia, beltza, marroia, urrea | 100 ± 5 % | 102,7 | 38,9 | 5,1 | bai |
| 12 | laranja, laranja, marroia, zilarra | 330 ± 10 % | 351,4 | 11,4 | 9,4 | bai |
| 13 | gorria, gorria, marroia, urrea | 220 ± 5 % | 214,9 | 18,6 | 7,3 | bai |
| 14 | marroia, beltza, gorria, urrea | 1000 ± 5 % | 1031,0 | 3,9 | 16,1 | bai |
| 15 | marroia, beltza, marroia, urrea | 100 ± 5 % | 97,2 | 41,2 | 4,9 | bai |
| 16 | gorria, gorria, marroia, urrea | 220 ± 5 % | 226,4 | 17,7 | 7,5 | bai |
| 17 | laranja, laranja, marroia, urrea | 330 ± 5 % | 338,4 | 11,8 | 9,2 | bai |
| 18 | horia, morea, marroia, urrea | 470 ± 5 % | 458,3 | 8,7 | 10,7 | bai |
| 19 | urdina, grisa, marroia, urrea | 680 ± 5 % | 702,8 | 5,7 | 13,3 | bai |
| 20 | marroia, gorria, marroia, urrea | 120 ± 5 % | 117,4 | 34,1 | 5,4 | bai |
| 21 | laranja, zuria, marroia, urrea | 390 ± 5 % | 381,7 | 10,5 | 9,8 | bai |
| 22 | marroia, berdea, marroia, urrea | 150 ± 5 % | 153,9 | 26,0 | 6,2 | bai |
| 23 | berdea, urdina, marroia, urrea | 560 ± 5 % | 543,6 | 7,4 | 11,7 | bai |
| 24 | gorria, morea, marroia, urrea | 270 ± 5 % | 278,5 | 14,4 | 8,3 | bai |
| 25 | grisa, gorria, marroia, zilarra | 820 ± 10 % | 762,0 | 5,2 | 13,8 | bai |
| 26 | marroia, grisa, marroia, urrea | 180 ± 5 % | 184,8 | 21,6 | 6,8 | bai |
| 27 | marroia, beltza, gorria, urrea | 1000 ± 5 % | 1012,0 | 4,0 | 15,9 | bai |
| 28 | urdina, grisa, marroia, urrea | 680 ± 5 % | 668,9 | 6,0 | 12,9 | bai |
| 29 | laranja, zuria, marroia, urrea | 390 ± 5 % | 395,2 | 10,1 | 9,9 | bai |
| 30 | horia, morea, marroia, urrea | 470 ± 5 % | 476,1 | 8,4 | 10,9 | bai |

Maila gidatuko erresistentziak: A (marroia, beltza, marroia, urrea; 100 Ω ± % 5; benetakoa 101,3 Ω), B (gorria, gorria, marroia, urrea; 220 Ω; benetakoa 223,0 Ω) eta C (horia, morea, marroia, urrea; 470 Ω; benetakoa 462,5 Ω).

**Bonbillaren erronka (maila librea).** 6 V-ko eta 100 mA-ko linterna-bonbillak ez du Ohmen legea betetzen: wolframiozko harizpiaren erresistentzia handitu egiten da berotzean. Hotzean 8 Ω inguru neurtzen ditu ohmetroarekin; 1 V-rekin 34 mA inguru pasatzen dira (R ≈ 29 Ω) eta 6 V-rekin, 100 mA (R = 60 Ω). V–I grafikoa gorantz kurbatzen da.

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko Fisika eta Kimikako LOMLOE curriculumekoak dira, geuk itzuliak.

### DBHko 3. maila: Ohmen legea

*14–15 urte · 9th grade AEBn · Year 10 Erresuma Batuan*

**Oinarrizko jakintzak.** E blokea, «Energia»: «Materiaren izaera elektrikoa: gorputzen elektrizazioa eta zirkuitu elektrikoak. […] Elektrizitatea karga elektrikoen mugimendu gisa. Ohmen legea. Oinarrizko zirkuitu elektrikoak».

**Proposamena (50 min), `curso=eso`-rekin.** Hasierako galdera: «Nola konektatzen da amperemetro bat? Eta voltmetro bat?». Maila gidatua binaka, A erresistentziarekin. Bateratzea: zergatik da zuzenaren malda R? Erresistentzia bere tolerantziaren barruan dago? Beste saio batean, maila librea, ikasle bakoitzarentzat erresistentzia desberdin batekin, eta bonbillaren erronka.

### Batxilergoa: neurriak beren ziurgabetasunarekin

*16–18 urte · 11th eta 12th grade AEBn · Year 12 eta 13 Erresuma Batuan*

`curso=bach`-ekin, irakurketa bakoitzak polimetroaren ziurgabetasuna darama (V: % 0,5 + 2 digitu; I: % 1,2 + 2 digitu), R u(R)-rekin ematen da eta erabakitzen da neurtutako balioa bateragarria den balio nominalarekin eta haren tolerantziarekin. Zirkuituak eta datuen tratamendua errepasatzeko erabilgarria.

## Ebaluazioa

| Irizpidea | Zer begiratzen den |
| --- | --- |
| Muntaketa | Amperemetroa seriean (mA eta COM), voltmetroa paraleloan (VΩ eta COM), aldaketak iturria itzalita |
| Neurriak | Bost bikote banatuta, 4 V gainditu gabe, beren unitatearekin |
| Grafikoa | V I-ren aldean, I anperetan, jatorritik pasatzen den zuzena eta ondo kalkulatutako malda |
| Emaitza | R gakoko benetako balioaren % 2tik behera, eta tolerantziarekiko alderaketa |
| Ondorioa | Ohmen legeak zer dioen eta bonbillak zergatik ez duen betetzen azaltzen du |

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Korrontea erresistentzian gastatzen da» | Intentsitatea berdina da aurretik eta ondoren | Amperemetroa serieko edozein puntutan |
| «Amperemetroa voltmetroa bezala konektatzen da» | Amperemetroa seriean eta voltmetroa paraleloan | Amperemetroa paraleloan: fusiblea urtu egiten da |
| «Eroale guztiek betetzen dute Ohmen legea» | Ohmikoek bakarrik; bonbillak ez | Bonbillaren erronka |
| «Tentsio gehiago beti da hobea» | Erresistentzia batek potentzia maximo bat du | 1/4 W-koa berotu eta erre egiten da |
| «Kodearen balioa zehatza da» | Nominala da, tolerantzia batekin | Neurtutako benetako balioa nominalaren aldean |

## Ezagutzea komeni diren sinplifikazioak

1. **Zirkuitua analisi nodalaren bidez ebatzita**, aparatu bakoitzaren barne-erresistentziekin.
2. **Erresistentziak**, tenperaturarekin aldatzen ez den balio finkoarekin (erre arte).
3. **Bonbilla**, I = K · V<sup>0,6</sup> erabiliz, harizpiaren eredu sinple bat.
4. **Polimetroen ziurgabetasunak**, haien ohiko zehaztapenen arabera.
