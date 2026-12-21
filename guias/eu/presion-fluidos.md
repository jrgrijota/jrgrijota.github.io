# Irakaslearen gida: fluidoetako presioaren simulazioa

## Laburpena

Fluidoetako presioaren simulazioak, alboko ebakidura batean eta ideia komun bakar batekin, hau erakusten du: geldi dagoen fluido batean presioa sakoneraren araberakoa baino ez da, eta norabide guztietan berdin bultzatzen du. Hiru modu ditu. **Ur azpian**: zunda batek eskalan marraztutako urpekaritza-igerileku bat zeharkatzen du, zati zabal batekin, 40 m-ko putzu batekin eta alboko haitzulo batekin, eta presioa atm-tan eta kPa-tan neurtzen du. **Prentsa hidraulikoa**: tailerreko jasogailu bat ebakiduran, pisuak enbolo txikian, autoa handian eta manometro bat; indarrean irabazten dena ibilbidean galtzen da. **Aireak pisua du**: Torricelliren esperimentua, merkurio-hodia itsas mailan, Madrilen, Teiden eta Everesten. Erabilera nagusia DBHko 4. maila da.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/presion-fluidos](https://simulaciencia.es/eu/simulazioak/presion-fluidos/) |
| Mailak | DBHko 4. maila (erabilera nagusia); Batxilergoko 1. maila errepaso gisa |
| Ikasgaia | Fisika eta Kimika |
| Iraupena, gutxi gorabehera | 15 minutu modu bakoitzeko simulazioa proiektatuta; jarduera-fitxak saio baterako ematen du |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Indarra, pisua (P = m · g), azalera, dentsitatea eta unitate-aldaketa |
| Irisgarritasuna | Lau gai bisual engranajean (SimulaCiencia, Iluna, Argia eta Kontraste handia) eta pantaila osoa. Graduatzaileak teklatuarekin. Neurtutako balioak pantaila-irakurgailuarekin iragartzen dira |

Txertatu zure ikasgela birtualean: [Moodle, Google Sites, Teams eta besteetarako urratsak](https://simulaciencia.es/eu/txertatu/)

## Nola dabilen simulazioa

Gezi **arrosak**: presioa, guztiak tamaina berekoak puntu baten inguruan, fluidoak norabide guztietan berdin bultzatzen duelako. Gezi **horiak**: indarrak, beren balioarekin.

### Ur azpian

Urpekaritza-igerileku bat eskalan (6 m-ko zati zabala, 14 m-ko erlaitza, 40 m-ko putzua eta 20 m-ko alboko haitzuloa; pertsonak 1,8 m neurtzen ditu). Zunda arrastatu egiten da, edo «Zundaren sakonera» graduatzailearekin mugitzen da (lasterbideak: gainazala, igerilekua 3 m, haitzuloa 20 m, hondoa 39 m).

- **Presio osoa · Likidoarena bakarrik**: osoak gaineko airearen 1 atm gehitzen du; urpekaritzako manometroek uraren presioa bakarrik adierazi ohi dute.
- **📌 Marka utzi** sakonera bereko bi puntu alderatzeko; **⟳ Zunda biratu** edozein orientaziotan gauza bera adierazten duela ikusteko.
- **Zutabe baliokidea**: presioa altuera horretako likido-zutabe baten pisuaren baliokidea da, nahiz eta justu gainean harkaitza egon, haitzuloan bezala.
- **Likidoa**: ura (1000 kg/m³), itsasoko ura (1025), olioa (920), glizerina (1260) eta likido misteriotsu bat.
- Presioa-sakonera grafikoa: zuzen bat.

### Prentsa hidraulikoa

Jasogailu baten eskema, eskalarik gabe. Enbolo txikiak 8 cm-ko diametroa du; handiak, 16tik 80 cm-ra. Handiaren gainean, moto bat (300 kg), auto bat (1200 kg) edo furgoneta bat (2400 kg). Pisuak (0tik 96 kg-ra) txikian jartzen dira. Manometroak pisuek gehitzen duten presioa adierazten du. **Ponpatu** sakatuta, txikia jaitsi eta handia igotzen da, enbolada bakoitzeko kontagailuarekin; koadro batek dio «indarrean irabazten duzuna ibilbidean galtzen duzu».

### Aireak pisua du

Torricelliren hodia, 90 cm-koa, merkurioz beteta hasten da. Kubetaren gainean iraultzean, zutabea 760 mm-ra jaisten da. **Altitudea** alda daiteke (itsasoa 760 mm, Madril 702 mm, Teide 480 mm, Everest 253 mm, 1981ean neurtuak), hodia **makurtu**, **hodi zabala** erabili edo **airea atera** huts-kanpai batekin. Urarekin edo olioarekin planoa urruntzen da: hodiak 12 m inguru neurtu beharko luke.

### Erronkak

1. Uretan, aurkitu presio osoa gainazalekoa baino hiru aldiz handiagoa den sakonera.
2. Utzi marka bat putzuan eta eraman zunda haitzulora, sakonera berean. Gauza bera adierazten dute?
3. Likido misteriotsuarekin, aurkitu zein sakoneratan dauden 2 atm. Ura baino dentsoagoa ala ez hain dentsoa da?
4. Eutsi furgonetari 24 kg pisu bakarrik erabiliz.
5. Igo autoa 10 cm ponpatuz. Zenbat enbolada behar dira?
6. Irauli hodia eta eraman Everestera. Zenbat neurtzen du merkurio-zutabeak?
7. Makurtu hodia goian hutsik geratu arte.

### Simulazioa prestatuta banatu

| Parametroa | Eragina |
| --- | --- |
| `modo=agua`, `prensa` edo `aire` | Hiru moduetako bat irekitzen du |
| `liquido=` | `agua`, `mar`, `aceite`, `glicerina` edo `misterio` |
| `h=` (0tik 39ra), `x=` | Zundaren sakonera eta posizio horizontala, m-tan |
| `presion=liquido` | Likidoaren presioa bakarrik |
| `flechas=0`, `columna=1` | Geziak kentzen ditu edo zutabe baliokidea erakusten du |
| `carga=` | `moto`, `coche` edo `furgoneta` |
| `pesas=` (0tik 120ra), `d=` (16tik 80ra) | Pisuak kg-tan eta enbolo handiaren diametroa cm-tan |
| `tubo=` | `mercurio`, `agua` edo `aceite` |
| `vuelta=1`, `altitud=`, `inclinar=`, `ancho=1`, `vacio=1` | Hodia irauliz, altitudea m-tan, makurdura gradutan, hodi zabala, airerik gabe |
| `retos=1` | Erronken panela irekitzen du |

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko Fisika eta Kimikako LOMLOE curriculumekoak dira, geuk itzuliak.

### DBHko 4. maila: presio hidrostatikoa, Pascal eta Torricelli

*15–16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa, «Elkarrekintza»: «Indarrak eta presioa fluidoetan: indarren eta presioaren eraginak likidoetan eta gasetan, deskribatzen dituzten oinarrizko printzipioak aztertuz. Presioaren kontzeptua. Presio hidrostatikoa. Presio atmosferikoa. Arkimedesen printzipioa eta Pascalen printzipioa. Atmosferaren fisika».

**Helburuak.** Presio hidrostatikoa p = d · g · h erabiliz kalkulatzea. Azaltzea sakoneraren eta dentsitatearen araberakoa baino ez dela, ez ontziaren formaren edo likido-kantitatearen araberakoa. Pascalen printzipioa prentsari aplikatzea. Torricelliren esperimentua eta presioa altitudearekin nola txikitzen den azaltzea.

**Proposamena (50 minutuko bi saio edo luze bat).**

1. **Hasierako galdera (5 min).** «Presio handiagoa dago igerileku zabal baten hondoan ala sakonera bereko putzu estu batenean?».
2. **Ur azpian (20 min).** Sakonera, marka eta haitzuloa; zunda biratu; zutabe baliokidea; likido misteriotsua.
3. **Prentsa (15 min).** Zergatik eusten dioten 12 kg-k auto bati 80 cm-ko enboloarekin; emboladak eta lana.
4. **Aireak pisua du (15 min).** Hodia irauli, Everestera igo, makurtu eta airea atera.

### Batxilergoko 1. maila

Errepaso azkar gisa fluidoen estatikarekin hastean, edo prentsako lana energiaren kontserbazioarekin lotzeko.

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Presioak beherantz bakarrik bultzatzen du» | Norabide guztietan bultzatzen du | Zunda biratu: gauza bera adierazten du |
| «Zenbat eta ur gehiago, orduan eta presio handiagoa» | Sakonera bakarrik da kontuan hartzekoa | Marka putzuan eta zati zabalean, sakonera berean |
| «Haitzuloan, harkaitza gainean dagoenez, presioa txikiagoa da» | Beste edozein puntutan sakonera horretan dagoen bera da | 2. erronka |
| «Prentsak energia biderkatzen du» | Indarra biderkatzen du ibilbidearen truke: lana bera da | Autoa igotzeko emboladak |
| «Hutsak xurgatu egiten du» | Hutsak ez du ezer tiratzen: kanpoko aireak bultzatzen du | «Airea atera»: zutabea jaisten da |
| «Hodia makurtzen badut, zutabea laburragoa da» | Altuera bertikalak 760 mm izaten jarraitzen du | Hodia makurtu |
| «Aireak ez du pisurik» | Atmosfera osoko aire-zutabe batek 760 mm merkuriok adina pisatzen du | Torricelli itsas mailan |

## Jakin beharreko sinplifikazioak

1. **g = 9,8 m/s²** eta dentsitateak 20 °C-tan. 1 atm = 101 325 Pa = 760 mmHg.
2. **Likido konprimaezinak.** Dentsitatea ez da aldatzen sakonerarekin.
3. **Prentsa eskalarik eta marruskadurarik gabe.** Ez dira marrazten enbolo txikia betetzen duten balbulak eta biltegia.
4. **Batez besteko atmosfera.** Presioak altitudearekin nazioarteko atmosfera estandarra jarraitzen du, Everesten izan ezik, non neurtutako balioa erabiltzen den (253 mmHg, batez besteko atmosferan baino gehiago).
5. **Ur-zutabe ideala.** Urarekin, simulazioak 10,3 m ematen ditu; errealitatean pixka bat gutxiago ateratzen da, goian ez delako guztiz hutsik geratzen, ur-lurruna baizik.
6. **Partikula-ereduak** asko handituak eta sinplifikatuak.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/presion-fluidos/) iragarri, behatu eta azaldu eskemari jarraitzen dio. Jarduera bakoitzak simulazio prestatura estekatzen du. Word eta LibreOffice formatuetan deskarga daiteke, egokitzeko.

| Maila | Jarduerak | Iraupena, gutxi gorabehera |
| --- | --- | --- |
| DBHko 4. maila | 1etik 6rako jarduerak, erronkak eta Aplikatu ikasitakoa | 50 minutuko saio bat edo bi |

### Ebazpenak

| Atala | Ebazpena |
| --- | --- |
| Hasi aurretik | a) Gezurra: norabide guztietan bultzatzen du (1. jarduera). b) Gezurra: sakonera bakarrik da kontuan hartzekoa (2. jarduera). c) Gezurra: lana bera da (4. jarduera). d) Gezurra: kanpoko aireak bultzatzen du (6. jarduera). e) Egia (5. jarduera) |
| 1. jarduera | Uretan 10 m-ra: likidoarena bakarrik, 98 kPa (0,97 atm); osoa, 199 kPa (1,97 atm). Zunda biratzean gauza bera adierazten du: presioak norabide guztietan berdin bultzatzen du. 20 m-ra, likidoaren 196 kPa: 10 m-tan baino bi aldiz gehiago |
| 2. jarduera | 20 m-ra, putzuak eta haitzuloak gauza bera adierazten dute. Presioa sakoneraren araberakoa baino ez da, ez inguruan zenbat ur dagoen edo justu gainean zer dagoen. 3 atm guztira 20,7 m-ra (1. erronka) |
| 3. jarduera | Likido misteriotsuak 1 atm gehitzen du 6,5 m-ro, 10,3 m-ro beharrean: 10,3 / 6,5 = 1,6 aldiz dentsoagoa da, 1600 kg/m³ inguru. 2 atm 6,5 m inguruan |
| 4. jarduera | Enbolo txikia Ø 8 cm; 80 cm-ko handiarekin azalera 100 aldiz handiagoa da. Autoari (1200 kg) 12 kg-rekin eusten zaio eta manometroak 23 kPa inguru adierazten ditu; 40 cm-ko enboloarekin (25 aldiz) 48 kg behar dira eta 94 kPa inguru. Furgonetari (2400 kg), 24 kg-rekin eta 80 cm-ko enboloarekin. 40 cm-ko enboloarekin (25 aldiz), enbolada bakoitzak autoa 1 cm igotzen du: 10 enbolada 10 cm-rako eta 100 1 m-rako; indarra 25ez biderkatzen da eta ibilbidea 25ez zatitzen |
| 5. jarduera | Itsasoa 760 mm, Madril 702 mm, Teide 480 mm, Everest 253 mm. Igotzean aire gutxiago dago gainean eta gutxiago pisatzen du. Urarekin, 10,3 m inguru: ura merkurioa baino 13,6 aldiz gutxiago dentsoa da |
| 6. jarduera | Makurtzean, merkurioak hoditik aurrera egiten du, baina altuera bertikalak 760 mm izaten jarraitzen du; hodi zabalarekin ere bai. Inguruko airea ateratzean, zutabea jaisten da kubetarekin berdindu arte: kanpoko aireak eusten zion |
| Aplikatu ikasitakoa | 1) p = 1025 · 9,8 · 30 = 301 000 Pa = 301 kPa; guztira 402 kPa, 4 atm inguru. 2) 1 atm = 101 325 Pa; h = 101 325 / (1000 · 9,8) = 10,3 m. 3) F₂ = F₁ · S₂ / S₁ = 200 · 50 = 10 000 N. 4) p = 13 600 · 9,8 · 0,760 = 101 300 Pa |
