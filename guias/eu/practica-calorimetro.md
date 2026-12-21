# Irakaslearen gida: «Metal baten bero espezifikoa» laborategiko praktika

## Laburpena

Laborategiko praktika simulatua. Bertan, ikasleek **metal ezezaguneko zilindro bat** berotzen dute ur irakinetan, ur hotza duen **kalorimetro** batera eramaten dute, oreka-tenperatura neurtzen dute eta metalaren **bero espezifikoa** kalkulatzen dute nahasteen metodoaren bidez, hormako taularekin zer metal den jakiteko. Ez da proiektatzeko azalpen bat, ikasle edo bikote bakoitzak egiten duen praktika baizik: simulazioak ez du balio eginik ematen, tresnak itzalita hasten dira eta prozedura-akats bakoitzak laborategian izango lukeen ondorioa du. Erabilera nagusia DBHko 4. mailan eta Batxilergoko 1. mailan du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/practica-calorimetro](https://simulaciencia.es/eu/simulazioak/practica-calorimetro/) |
| Ikaslearen gidoia | [simulaciencia.es/eu/gidoiak/practica-calorimetro](https://simulaciencia.es/eu/gidoiak/practica-calorimetro/), Word eta LibreOffice formatuetan egokitu ahal izateko, eta PDFn |
| Mailak | DBHko 4. maila eta Batxilergoko 1. maila |
| Ikasgaia | Fisika eta Kimika |
| Iraupena, gutxi gorabehera | 50 minutuko saio bat: 15 bat neurtzeko eta gainerakoa kalkulatzeko eta eztabaidatzeko |
| Taldekatzea | Banaka edo binaka, talde bakoitzeko ordenagailu edo tableta batekin |
| Materiala | Nabigatzailea, ezer instalatu gabe. Gidoia, inprimatuta edo digitalean, eta kalkulagailua |
| Aurretiko ezagutzak | Tenperatura eta beroa, Q = m · c · ΔT, gramoetatik kilogramoetara pasatzea |
| Irisgarritasuna | Saguarekin, hatzarekin edo teklatuarekin erabiltzen da (fokua objektu bakoitzean). Abisuak pantaila-irakurgailuarekin irakurtzen dira |

## Nola dabilen praktika

Mahaian hauek daude: horman zintzilik dauden **betaurrekoak** (haiek gabe ezin da ezer hartu), 0,1 g-ko balantza bat, ur distilatuzko garbiketa-botila bat, ur-ontzi bat duen plaka berotzaile bat, beirazko termometro bat (1 °C-ko marrak) bere euskarriarekin, kortxozko tapoia eta nahasgailua dituen kalorimetro bat, zundadun termometro digital bat (0,1 °C) eta bere haritik zintzilik dagoen metalezko zilindroa. Horman, bero espezifikoen taula.

**Dena materialaren gaineko keinuekin egiten da:**

- Zilindroa bere haritik zintzilik eramaten da; kulunka azkar batekin (edo S teklarekin) tantak askatzen ditu.
- Ura diferentziaz pisatzen da: botila platerera, TARA, ura kalorimetrora bota (botila ahoaren gainean sakatuta mantenduz) eta botila berriro pisatu.
- Tapoia ukitu egiten da kentzeko eta jartzeko; nahasgailuaren eskulekua igo eta jaitsi egiten da.
- Begia bainuko termometroaren zutabearen amaieraraino arrastatzen da (paralaxia).
- Denbora **hamar aldiz azkarrago** doa, zilindro beroa airean doan bitartean izan ezik: bainuko 5 minutuak benetako 30 segundo dira.

### Bi maila

| Maila | Zer egiten duten ikasleek | Zer egiaztatzen duen simulazioak |
| --- | --- | --- |
| Gidatua (urratsez urrats) | Zortzi urrats jarraitzen dituzte, mahaiaren egoeraren arabera aldatzen diren argibideekin. Balio bakoitza bere unitatearekin idazten dute, eta kalkuluak leiho batean egiten dituzte: datu bakoitza formulako bere hutsunera eramaten dute, eta praktikak emaitzaren zifra esanguratsuak azaltzen ditu. A (aluminioa), B (altzairua) eta C (letoia) zilindroak | Teknikari batek neurri bakoitzaren baldintzak, balioa, zifrak eta unitatea berrikusten ditu (zorroztasunez: «gr», «gradu» edo «ºc» ez dira onartzen) eta, amaieran, zer akats ikusi dituen eta emaitzan zenbat pisatzen duten esaten du |
| Librea (gidoiarekin) | Ikaslearen gidoia jarraitzen dute, beren zilindro zenbakidunarekin (1etik 30era) | Ezer ez. Irakasleak zuzentzen du gida honetako gakoarekin |

Maila gidatuaren zortzi urratsak hauek dira: zilindro lehorra pisatu; 5 minutuz ur irakinetan zintzilikatu; 150 g ur inguru pisatu kalorimetroan eta haren tenperatura irakurri; ur irakinaren tenperatura irakurri; zilindroa kalorimetrora eraman, azkar eta tantarik gabe; tapatu, nahastu eta tenperatura altuena irakurri; irabazitako beroa eta bero espezifikoa kalkulatu; metala taularekin identifikatu. Koadernoak neurriak eta kurba dituen CSV bat esportatzen du.

DBHn, zundak berak marrazten du tenperatura-kurba. Batxilergoan, puntuak HOLD-ekin idazten dira, eta grafiko handituak erregela bat du nahasketaren unera arte estrapolatzeko.

### Praktikaren datu finkoak

| Datua | Balioa |
| --- | --- |
| Kalorimetroaren ur-baliokidea | 12 g (ontzian grabatuta) |
| Uraren bero espezifikoa | 4180 J/(kg · K) |
| Gelako presioa | 94,2 kPa |
| Uraren irakite-tenperatura | 97,9 °C |
| Zilindro guztien diametroa | 25,2 mm |

### Ondorioak dituzten akatsak

Akats bat ere ez da zarata ezkutua: bakoitzak mahaian ikusten den kausa bat du. Gidatuan, teknikariak amaieran izendatzen ditu, ehunekotan duten eraginarekin.

| Akatsa | Zer ikusten den | Eragina c-n |
| --- | --- | --- |
| Ur irakineko tantak zilindroari itsatsita | Tantak metalean eta astintzeko abisua | Igo egiten da. A zilindroan, % 6,5 gramoko |
| Eramatean berandu ibiltzea | Kronometroa benetako abiadurara pasatzen da eta metalak lurruna botatzen du | Jaitsi egiten da: 8 s inguru airean, % 2; 15 s, % 3,6 |
| 5 minutu baino lehen ateratzea | Abisuak bainu-denbora markatzen du | Jaitsi egiten da |
| 100 °C dela suposatzea | Termometroak 97,9 °C markatzen ditu | % 3 inguru jaisten da |
| Ez nahastea | Ur epelaren uhinak metalaren ondoan; zundak behean neurtzen du | Jaitsi egiten da |
| Ahoa tapoirik gabe uztea | Aho irekiaren abisua | Pixkanaka jaisten da |
| Zilindroa goitik askatzea | Zipriztinak tapakiaren gainean | Igo egiten da: idatzitakoa baino ur gutxiago dago |
| Paralaxia bainua irakurtzean | Begia ez dago zutabearen parean | Igo edo jaitsi egiten da, irakurketan 1 °C arte |
| Kalorimetroaren 12 g-ak ahaztea | Kalkuluan bakarrik | % 7 jaisten da, 150 g urekin |

Bi hutsegitek ez dute jarraitzen uzten zuzendu arte. Piztu berri den balantzak gramo-hamarren batzuk markatzen ditu platera hutsik dagoela, eta TARArekin kendu behar dira pisatu aurretik. Eta zilindroa busti dagoela pisatzeak berriro hastera behartzen du.

### Praktika prestatuta banatzea

| Parametroa | Eragina | Adibidea |
| --- | --- | --- |
| `nivel=libre` edo `guiada` | Maila librea edo gidatua irekitzen du | simulaciencia.es/eu/simulazioak/practica-calorimetro/?nivel=libre |
| `cilindro=N` | Zilindroa: 1etik 30era maila librean, A, B edo C gidatuan | …/practica-calorimetro/?nivel=libre&cilindro=7 |
| `fijo=1` | Ez du zilindroa aldatzen uzten | …/practica-calorimetro/?nivel=libre&cilindro=7&fijo=1 |
| `curso=eso` edo `bach` | Batxilergoan, kurba HOLD-ekin idazten da eta estrapolatu egiten da | …/practica-calorimetro/?nivel=guiada&curso=bach |
| `tema=claro`, `oscuro` edo `contraste` | Gai bisuala (argia, iluna edo kontrastea) | …/practica-calorimetro/?tema=claro |

Maila librean 30 zilindroak berdin marrazten dira, nikelatuak, itxurak metala sala ez dezan.

## Zilindroen gakoa

Zenbakiak ez du metala esaten: ordena nahastuta dago eta beti bera da. Gelako tenperatura pixka bat aldatzen da zilindro batetik bestera, eta botilako ura tenperatura berean dago.

| Zilindroa | Metala | Masa (g) | Altuera (mm) | Taulako c, J/(kg·K) | Gela (°C) |
| --- | --- | --- | --- | --- | --- |
| A | Aluminioa | 71,3 | 53 | 897 | 21,3 |
| B | Altzairua | 156,6 | 40 | 470 | 21,3 |
| C | Letoia | 169,6 | 40 | 380 | 21,3 |
| 1 | Letoia | 148,4 | 35 | 380 | 20,5 |
| 2 | Zinka | 106,8 | 30 | 388 | 20,9 |
| 3 | Aluminioa | 60,6 | 45 | 897 | 21,3 |
| 4 | Zinka | 160,3 | 45 | 388 | 21,7 |
| 5 | Kobrea | 134,1 | 30 | 385 | 22,1 |
| 6 | Kobrea | 156,4 | 35 | 385 | 20,5 |
| 7 | Zinka | 142,4 | 40 | 388 | 20,9 |
| 8 | Eztainua | 145,8 | 40 | 228 | 21,3 |
| 9 | Kobrea | 223,4 | 50 | 385 | 21,7 |
| 10 | Aluminioa | 72,7 | 54 | 897 | 22,1 |
| 11 | Aluminioa | 56,6 | 42 | 897 | 20,5 |
| 12 | Zinka | 124,6 | 35 | 388 | 20,9 |
| 13 | Letoia | 212,0 | 50 | 380 | 21,3 |
| 14 | Eztainua | 182,3 | 50 | 228 | 21,7 |
| 15 | Kobrea | 201,1 | 45 | 385 | 22,1 |
| 16 | Altzairua | 195,8 | 50 | 470 | 20,5 |
| 17 | Altzairua | 137,0 | 35 | 470 | 20,9 |
| 18 | Letoia | 190,8 | 45 | 380 | 21,3 |
| 19 | Altzairua | 176,2 | 45 | 470 | 21,7 |
| 20 | Zinka | 178,1 | 50 | 388 | 22,1 |
| 21 | Altzairua | 156,6 | 40 | 470 | 20,5 |
| 22 | Altzairua | 117,5 | 30 | 470 | 20,9 |
| 23 | Aluminioa | 64,6 | 48 | 897 | 21,3 |
| 24 | Eztainua | 200,5 | 55 | 228 | 21,7 |
| 25 | Kobrea | 178,8 | 40 | 385 | 22,1 |
| 26 | Eztainua | 164,1 | 45 | 228 | 20,5 |
| 27 | Letoia | 169,6 | 40 | 380 | 20,9 |
| 28 | Letoia | 127,2 | 30 | 380 | 21,3 |
| 29 | Eztainua | 127,6 | 35 | 228 | 21,7 |
| 30 | Aluminioa | 68,7 | 51 | 897 | 22,1 |

150 g urekin eta akatsik gabe, Gidatuko zilindroen oreka-tenperatura 27,0 °C (A), 27,9 °C (B) eta 27,0 °C (C) izango litzateke.

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko Fisika eta Kimikako LOMLOE curriculumekoak dira, geuk itzuliak.

### DBHko 4. maila: beroa energia-transferentzia gisa

*15–16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** E blokea, «Energia»: «Energia-transferentziak: lana eta beroa, indarrekin edo tenperatura-diferentziarekin lotutako sistemen arteko energia-transferentzia moduak», «Beroaren eragina gorputzetan». A blokea: «Neurria eta haren errorea», «Laborategiko materiala eta neurgailuak behar bezala erabiltzea».

**Proposamena (50 min), `curso=eso`-rekin.** Hasierako galdera: «98 °C-ko metal bat 21 °C-ko uretan sartzen badut, zer tenperaturatan geratuko da nahastea?» (askok batez bestekoa esaten dute). Maila gidatua A zilindroarekin, gelako pantailan edo binaka, eta gero maila librea, bikote bakoitzarentzat zilindro desberdin batekin. Bateratzea: gela osoaren balioak eta zer metal bereizten diren.

### Batxilergoko 1. maila: energia-balantzea eta ziurgabetasuna

*16–17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** F blokea, «Energia»: «Sistema baten aldagai termodinamikoak baldintzen arabera: jasaten dituen tenperatura-aldaketak eta ingurunearekin gertatzen diren energia-transferentziak zehaztea. Beroa bi gorputzen arteko energia-transferentziaren mekanismo gisa».

`curso=bach`-ekin, tenperatura-kurba HOLD-ekin idazten da 15 s-tik behin, eta jaitsierako zatia nahasketaren uneraino estrapolatzen da. Tenperatura-igoeraren ziurgabetasuna lantzen da (± 0,2 °C, ± % 3 inguru 6 edo 7 °C-ko igoerarekin) eta taulako balioekiko bateragarritasuna.

## Ebaluazioa

| Irizpidea | Zer begiratzen den |
| --- | --- |
| Neurriak | Masak gramo-hamarren batekin. Digitalaren tenperaturak hamarren batekin. Bainukoa, gehienez gradu erdiarekin: 98,0 °C onartzen da eta 97,9 °C ez |
| Unitateak | Balio bakoitzak berea darama. Bero espezifikoa J/(kg · K)-tan edo J/(g · °C)-tan onartzen da, zenbakia koherentea bada |
| Emaitza | Teknika garbiarekin eta 150 g urekin, tenperatura-igoera 6 eta 8 °C artekoa da, eta emaitza taulako balioaren % 4tik behera geratzen da. Probetan, aluminioa 865 eta 880 J/(kg · K) artean atera zen (taula: 897) |
| Zifra esanguratsuak | Uraren tenperatura-igoerak 2 zifra esanguratsu ditu; beraz, bero espezifikoa 2rekin ematen da: adibidez, 870 J/(kg · K). Irabazitako beroan zifra bat gehiago gordetzen da, tarteko emaitza delako |

### Gidoiko galderen erantzunak

1. Bateragarriak dira taulako balioa ikaslearen tartearen barruan duten metalak. Aluminioa, altzairua eta eztainua berez bereizten dira.
2. Zinka (388), kobrea (385) eta letoia (380) ezin dira neurri honekin bereizi: ziurgabetasuna baino gutxiago desberdintzen dira. Erabakitzeko beste propietate bat beharko litzateke, dentsitatea adibidez: kobrea 8,96 g/cm³, letoia 8,50 g/cm³ eta zinka 7,14 g/cm³.
3. Urak metalak baino energia askoz gehiago behar du gradu bat aldatzeko: masa gehiago dago eta haren bero espezifikoa 5 eta 18 aldiz handiagoa da. Batez bestekoa biek bero-ahalmen bera izango balute bakarrik aterako litzateke.
4. Tantek metalarena ez den beroa daramate eta emaitza igo egiten da. Berandu ibiltzen bada, metala idatzitakoa baino hotzago sartzen da eta emaitza jaitsi egiten da.
5. Nahastu gabe, ur epela goian geratzen da, metalaren ondoan, eta zundak beheko ur hotza neurtzen du: irakurketa baxua ateratzen da.
6. Estrapolazioak oreka-tenperatura hamarren bat edo bi igotzen du, eta bero espezifikoa % 1 eta % 3 artean. C zilindroarekin egindako proba batean, 26,9tik 27,0 °C-ra eta 372tik 378 J/(kg · K)-ra pasatu zen.

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Nahastea batez besteko tenperaturan geratzen da» | Bakoitzaren masaren eta bero espezifikoaren araberakoa da | Ura 6 edo 8 °C igotzen da eta metala 70 jaisten da |
| «Ura beti 100 °C-tan irakiten da» | Presioaren araberakoa da: hemen, 94,2 kPa-etan, 97,9 °C-tan irakiten du | Bainuko termometroa |
| «Beroa eta tenperatura gauza bera dira» | Beroa igarotzen den energia da; tenperaturak nora igarotzen den esaten du | Uraren ΔT bera metal desberdinekin bero desberdinak ematen ditu |
| «Ontziak ez du axola» | Ontzia, nahasgailua eta zunda ere berotu egiten dira: 12 g ur baliokide | Ahazteak emaitza % 7 jaisten du |
| «Antzeko metalak beti bereizten dira bero espezifikoaren bidez» | Zinka, kobrea eta letoia ziurgabetasuna baino gutxiago desberdintzen dira | Maila gidatuko azken galdera |

## Ezagutzea komeni diren sinplifikazioak

1. **Taulako bero espezifikoak.** Metal bakoitzak hormako taulako balioa du zehazki, tenperaturarekin aldatu gabe.
2. **Galera sinpleak.** Metalak beroa galtzen du airean eramaten den bitartean, eta tapatutako kalorimetroak oso gutxi galtzen du (12 000 s-ko denbora-konstantea); tapoirik gabe, gehiago.
3. **Ur geruzatua.** Ur epela goian geratzen da nahastu arte: bi geruzako eredu bat da, ez fluidoen simulazio bat.
4. **Denbora bizkortua.** Hamar aldiz azkarrago, zilindro beroa eramaten den bitartean izan ezik.
