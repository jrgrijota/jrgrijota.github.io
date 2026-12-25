# Irakaslearen gida: indarren eta Newtonen legeen simulazioa

## Laburpena

Indarren eta Newtonen legeen simulazioak bi eszena ditu. «Bultzatu eta balaztatu» moduan, pertsona batek egurrezko kutxa bat bultzatzen du kirol-pabilioi batean; ikasleek zorua (marruskadurarik gabea, izotza, egurra edo zementua), kutxaren masa eta bultzatzeko indarra aukeratzen dituzte, eta zirkulu batek kutxaren gainean eragiten duen indar bakoitza erakusten du, eskalan eta balioarekin, baita abiadura eta erresultantea ere. «Ekintza eta erreakzioa» moduan, izotz gaineko bi patinatzailek elkar bultzatzen dute, edo batek lotutako hesi bat bultzatzen du, eta ikusten da bi indarrak berdinak eta kontrakoak direla, baina gorputz desberdinen gainean eragiten dutela. Indarren eta abiaduraren grafikoak denboraren arabera beti ikusgai daude. Euskadin DBHko 4. mailako Fisika eta Kimikan erabiltzen da batez ere, curriculumak han kokatzen baititu eguneroko indarrak (pisua, normala eta marruskadura), eta DBHko 1.-2. mailetako Natura Zientziak irakasgaian Newtonen legeetarako; Batxilergoan dinamikaren errepasorako balio du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [jrgrijota.github.io/simulacion-fuerzas](https://jrgrijota.github.io/simulacion-fuerzas/?lang=eu) |
| Mailak | DBHko 4. maila, Fisika eta Kimika (erabilera nagusia); DBHko 1. eta 2. mailak, Natura Zientziak; errepasoa Batxilergoko 1. mailan |
| Irakasgaia | Fisika eta Kimika (DBHko 4. eta Batxilergoa), Natura Zientziak (DBHko 1.-2.) |
| Gutxi gorabeherako iraupena | 15-20 minutu azalpenerako, simulazioa proiektatuta; jarduera-fitxak saio bat edo bi eskatzen ditu |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe. Pantaila estuetan dena zutabe bakarrean pilatzen da; azaltzeko pantaila handi bat hobea da |
| Aurretiko ezagutzak | Indarraren kontzeptua eta haren unitatea (newtona), abiadura, azelerazioa abiaduraren aldaketa gisa, eta masaren eta pisuaren arteko aldea |
| Irisgarritasuna | Lau gai «Doikuntzak» engranajearen botoian (SimulaCiencia, Iluna, Argia eta Kontraste handia) eta pantaila osoa. «Pausa», urrats bat aurrera egiteko botoia eta «Erritmoa» ×1, ×½ eta ×¼, kamera geldoan ikusteko. Kontrol guztiak teklatuarekin erabil daitezke (← → indarra 10 N-ko urratsetan aldatzen dute, S kutxa askatzen du, E patinatzaileak elkar bultzatzera behartzen ditu, zuriune-barrak pausatzen du eta R berrabiarazten du) eta aldaketa garrantzitsuak pantaila-irakurgailuekin iragartzen dira. Estekaren botoiak simulazioa orain dagoen bezala irekitzen duen helbide bat kopiatzen du, fitxan edo ikasgela birtualean jartzeko |

## Nola dabil simulazioa

Pantaila eszena bat da. Ezkerrean, pabilioia, zoruan metro-zinta batekin, eta azpian, kontrolak. Koadrikula duen zirkulu batek, «Kutxaren gaineko indarrak» (edo «Patinatzaile bakoitzaren gainekoak»), gorputzaren gainean eragiten duena handitzen du. Eskuinean, goian, egoera-panelak zer gertatzen den esaten du etiketa eta esaldi batekin, eta ΣF erresultantea eta a = ΣF / m azelerazioa ematen ditu; azpian, «Indarrak denboraren arabera» eta «Abiadura denboraren arabera» grafikoak. Goiburuan daude izenburua, moduaren erreia, klaserako esteka, «?» (Nola irakurri eszena), «Erronkak» eta «Doikuntzak» engranajea. Testuinguru-errenkada batek zorua (edo kasua), «Pausa», urrats bat aurrera, erritmoa eta «Berrabiarazi» biltzen ditu.

Koloreek eszena osoan jarraitzen dute: **arrosa** zuk egiten duzun indarrarentzat, **laranja** marruskadurarentzat, **salmoia** pisuarentzat, **more argia** normalarentzat, **berdea** abiadurarentzat (indarra ez dena) eta gezi **hutsa** erresultantearentzat. Geziak eskalan daude (zirkuluko «50 N» barrak erreferentzia ematen du) eta x ardatza eskuinera doa.

| Modua | Kontrolak eta hasierako balioak | Zer ikusten da |
| --- | --- | --- |
| Bultzatu eta balaztatu | «Zorua»: Marruskadurarik gabe, Izotza, Egurra (hasierakoa) edo Zementua. «Zure indarra kutxaren gainean»: −300 N-tik 300 N-ra, 1 N-ko urratsetan, 0 N-tik hasita. «Askatu»-k zure indarra 0 N-ra jartzen du. «Kutxaren masa»: 10etik 100 kg-ra (hasierakoa 40 kg). «Pisua eta normala» (itzalita) eta «Arrastoa» (piztuta) etengailuak | Pertsonak aukeratutako indarrez bultzatzen du eta kutxa mugitzen da (edo ez). Zirkuluan: zure indarra, marruskadura, abiadura eta erresultantea; «Pisua eta normala» piztuta, bi indar horiek ere. Arrastoak kutxaren silueta uzten du 0,5 s bakoitzean eta marruskaduraren markak agertzen dira irristatzen denean |
| Ekintza eta erreakzioa | «Kasua»: «Bi patinatzaileen artean» (hasierakoa) edo «Hesiaren kontra». «A-ren masa» eta «B-ren masa» (20tik 120 kg-ra; hasierakoak 40 eta 80 kg; hesiarekin A bakarrik), «Bultzadaren indarra» (50etik 400 N-ra, hasierakoa 200 N). «Bultzatu elkar!» edo «Bultzatu hesia!» botoia; «Pisua eta normala» eta «Arrastoa» etengailuak | Patinatzaileak geldirik daude izotzean. Sakatzean, A-k eskuekin bultzatzen du 0,5 s-z. Zirkuluak indar bakoitza hartzen duenaren gainean erakusten du, egiten duenaren kolorearekin; grafikoek A-ren eta B-ren (edo hesiaren) gaineko indarra eta bakoitzaren abiadura ematen dute. Amaieran, zigilu batek «BERDINAK!» esaten du eta bakoitzaren indarra |

Zoruek marruskadura-koefiziente hauek dituzte, gutxi gorabeherakoak (egurra material bakoitzaren gainean): marruskadurarik gabe, μ = 0; izotza, μe = 0,05 eta μd = 0,03; egurra, μe = 0,40 eta μd = 0,30; zementua, μe = 0,60 eta μd = 0,50. Hemen μe koefiziente estatikoa da (kutxa geldirik) eta μd dinamikoa (kutxa irristatzen). Marruskadura estatikoak zure indarra berdintzen du μe · N gehienezko balioraino, eta irristatzean μd · N balio du, N = m · g eta g = 9,8 m/s² direlarik.

Azalpena sostengatzen duten elementuak:

- **Egoera-etiketa.** «GELDIRIK», «GELDI» (kutxa ez da mugitzen bultzatzen duzun arren), «AZELERATZEN», «ABIADURA KONSTANTEA», «BALAZTATZEN» eta «GELDITUTA», indarrak zenbakiekin azaltzen dituen esaldi batekin. «Ekintza eta erreakzioa» moduan, «PRESTUAK», «BULTZADA» eta «BANATU EGITEN DIRA» edo «URRUNTZEN DA». Bi zigilu garrantzitsuk une garrantzitsuak markatzen dituzte: «BERE KABUZ JARRAITZEN DU!» (marruskadurarik gabe eta bultzatu gabe) eta «BERDINAK!».
- **Erresultantearen gezi hutsa.** Abiadura nora aldatzen den esaten du, ez kutxa nora doan. Kutxa balaztatzen ari denean, abiaduraren kontrakoa seinalatzen du.
- **Grafikoak.** «Indarrak denboraren arabera» (zure indarra, marruskadura eta ΣF batura) eta «Abiadura denboraren arabera». Bakoitzaren ⤢ botoiak eszenaren gainean handitzen du eta Esc edo ✕ tekla sakatuta bueltatzen da. Atzeko kolore-zerrendek «bultzatzen duzu», «balaztatzen da» eta «bere kabuz jarraitzen du» tarteak markatzen dituzte.
- **«Pausa», urrats bat aurrera eta «Erritmoa».** Une batean gelditzeko, urrats bat aurreratzeko eta erdiko edo laurdeneko abiaduran errepikatzeko aukera ematen dute.
- **«Nola irakurri eszena» («?»).** Zirkulua eta zazpi ideia nagusi azaltzen ditu, eta «Pentsatu eta egiaztatu» izeneko hiru galdera zabalgarri ditu.
- **«Erronkak».** Nabigatzaile horretan bakarrik gordetzen diren bost erronka: «Gurutzaldi-abiadura» (egurrean, 3 s abiadura konstantean bultzatzen duzun bitartean), «Aparkatu lerroan» (kutxa 7,9 m eta 8,1 m artean gelditua uztea), «Abiarazte zaila» (50 kg mugitzea zementuaren gainean), «Balazta garbia» (izotzean, alderantziz bultzatuz balaztatzea, atzerantz itzuli gabe) eta «Hirukoitza azkarrago» (A-k B-ren abiaduraren hirukoitzarekin irtetea). «↺ Ezabatu lortutakoa» botoiak hustu egiten du.
- **Klaserako esteka.** 🔗 botoiak simulazioa modua, zorua, masa, indarra, erritmoa eta etengailuak orain dauden bezala irekitzen dituen helbide bat kopiatzen du.

## Maila bakoitzean nola erabili

Euskadin DBHko 1. eta 2. mailetako Natura Zientziak irakasgaian Newtonen legeak eta erresultantea lantzen dira, eta DBHko 4. mailako Fisika eta Kimikan eguneroko indarrak eta indarraren, masaren eta azelerazioaren arteko erlazioa. Aipatutako jakintzak Euskadiko curriculumekoak dira.

### DBHko 1.-2. mailak (Natura Zientziak): Newtonen legeak eta erresultantea

*12–14 urte · 7th eta 8th grade AEBetan · Year 8 eta 9 Erresuma Batuan*

**Oinarrizko jakintzak.** C multzoa, «Interakzioa» atala: «Newtonen legeen aplikazioa: indarren ekintzaren aurrean sistema materialek nola jokatzen duten ulertzea ahalbidetzen duten eguneroko egoeren edo laborategiko egoeren behaketa […].». A multzoa: «Ikaskuntza zientifikoko hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak […].».

**Helburuak.** Norabide bereko bi indarren erresultantea kalkulatzea. Erresultante nulua atsedenarekin edo abiadura konstantearekin lotzea (lehen legea) eta erresultante ez-nulua abiadura-aldaketarekin. a = ΣF / m aplikatzea (bigarren legea). Ekintza- eta erreakzio-indarrak berdinak eta kontrakoak direla eta gorputz desberdinen gainean eragiten dutela ezagutzea (hirugarren legea).

**Azalpen-segida (15-20 min).**

1. «Bultzatu eta balaztatu» modua, «Marruskadurarik gabe» zorua, 40 kg. Galdetu zer gertatuko den 100 N-ko indarrez bultzatu eta askatzen baduzu. Igo «Zure indarra» 100 N-ra: kutxak azeleratzen du, ΣF = 100 N eta a = 100 / 40 = 2,50 m/s². Sakatu «Askatu»: zure indarra 0 da, erresultantea 0 da eta zigiluak «BERE KABUZ JARRAITZEN DU!» esaten du. Indarrik gabe ez da gelditzen: lehen legea.
2. Aldatu «Egurra»ra eta askatu kutxa mugimenduan dagoela. Marruskadura agertzen da (0,30 · 392 = 118 N, atzerantz) eta kutxa balaztatzen da: a = −118 / 40 = −2,94 m/s². Erresultanteak, gezi hutsak, abiaduraren kontrakoa seinalatzen du. Izotzean, marruskadura 12 N baino ez da eta oso poliki-poliki balaztatzen da.
3. Egurrean, bultzatu 200 N-rekin. Panelak «Zure indarrak 82 N-ko aldeaz irabazten du» dio: ΣF = 200 − 118 = 82 N eta a = 2,06 m/s². Doitu indarra 118 N-ra: erresultantea zero bihurtzen da eta kutxak abiadura konstantean jarraitzen du. «Gurutzaldi-abiadura» erronka da.
4. Piztu «Pisua eta normala». Pisua 392 N da behera eta normala 392 N goraka: ezeztatu egiten dira kutxak ez duelako gora ez behera egiten. Igo masa 80 kg-ra: 784 N biak eta marruskadura ere igotzen da (235 N).
5. «Ekintza eta erreakzioa» modua, «Bi patinatzaileen artean», 40 eta 80 kg, 200 N. Galdetu nork irtengo duen azkarrago. Sakatu «Bultzatu elkar!»: A −2,50 m/s-ra irteten da eta B +1,25 m/s-ra. A-k, masaren erdiarekin, bikoitza azkarrago irteten da: a = F / m. «BERDINAK!» zigiluak 200 N eta 200 N dio, kontrako noranzkoetan.
6. Galdetu: bi indarrak berdinak eta kontrakoak badira, zergatik ez dute elkar ezeztatzen? Begiratu zirkuluari: gezi bakoitza patinatzaile desberdin baten gainean dago. Ezeztatzeko gorputz berean eragin beharko lukete.
7. «Hesiaren kontra»: A-k hesia bultzatzen du, hesiak A bultzatzen du indar berarekin eta A atzerantz irteten da −2,50 m/s-ra. Hesia ez da mugitzen zoruari lotuta dagoelako, ez indarrik jasotzen ez duelako.

### DBHko 4. maila (Fisika eta Kimika): pisua, normala eta marruskadura

*15–16 urte · 10th grade AEBetan · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Eguneroko inguruneko indar nagusiak: pisua, normala, marruskadura, tentsioa edo bultzada, eta haien erabilera hainbat agertokitan fenomeno fisikoak azaltzeko.». A multzoa: «Ikaskuntza zientifikoko hainbat ingurune eta baliabide, hala nola laborategia edo ingurune birtualak […].».

**Helburuak.** Marruskadura estatikoa (μe · N-raino) dinamikotik (μd · N) bereiztea. Euskarri baten gainean dagoen gorputz baten pisua eta normala kalkulatzea eta ekintza-erreakzio bikotea ez direla jakitea. ΣF-rekin eta a = ΣF / m-rekin, kutxa bat mugitzen den eta nola aurreikustea.

**Azalpen-segida (15-20 min).**

1. Egurra, 40 kg, «Pisua eta normala» piztuta. Galdetu: zer indar behar da kutxa mugitzeko? Igo indarra poliki-poliki. 100 N-rekin etiketak «GELDI» dio: marruskadura estatikoak zure indarra berdintzen du (100 N) eta erresultantea 0 da. Kutxa ez da mugitzen gehienezko balioa gainditu arte: μe · N = 0,40 · 392 = 157 N. 157 N-tik aurrera mugitzen da eta marruskadura 118 N-ra jaisten da.
2. Galdetu zergatik den zailagoa mugitzen hastea mugimenduari eusten baino: μe μd baino handiagoa da. Ikusi indarren grafikoan, non marruskadurak igoera-tarte bat duen eta gero jaisten den.
3. Aldatu zementura eta errepikatu 50 kg-rekin («Abiarazte zaila» erronka): N = 490 N, gehienezko marruskadura 294 N da eta, irristatzen hasita, 245 N. 300 N-rekin, ΣF = 55 N eta a = 1,1 m/s². Konparatu izotzarekin, non 20 N-rekin kutxa mugitzen den.
4. Zirkuluarekin argitu pisua eta normala biak kutxaren gainean eragiten dutela eta balio bera dutela bertikalean ez delako mugitzen. Ez dira ekintza eta erreakzioa: pisuaren bikotea kutxak Lurra erakartzen duen indarra da, eta normalarena, kutxak zorua bultzatzen duen indarra.
5. Bigarren legea: marruskadurarik gabe eta 200 N-rekin, aldatu masa 20tik 40ra eta 80 kg-ra. Azelerazioak 10, 5 eta 2,5 m/s² dira: masa bikoitza, azelerazioaren erdia.
6. «Balazta garbia» erronka: izotzean, kutxa mugimenduan dagoela, bultzatu alderantziz. Zure indarrak eta marruskadurak batera balaztatzen dute; garaiz askatu behar da atzerantz itzul ez dadin.
7. Galdetu nola bultzatzen duen patinik gabeko pertsona batek: zoruak haren oinak aurrerantz bultzatzen ditu (marruskadura estatikoa). «Hesiaren kontra» moduan aldea ikusten da: patinetan, helduleku hori gabe, bultzatzen duena atzerantz irteten da.

### Batxilergoko 1. maila: noizbehinkako errepasoa

*16–17 urte · 11th grade AEBetan · Year 12 Erresuma Batuan*

Simulazioa bertikaleko oreka eta horizontaleko dinamika irudi batekin errepasatzeko balio du. Jarduera erabilgarri bat marruskadura estatikoaren koefizientea neurtzea da: kutxa egurraren gainean dagoela, igo indarra 1 N-ko urratsetan kutxa mugitu arte (156 eta 157 N artean 40 kg-rekin) eta kalkulatu μe = Fmax / (m · g) = 157 / 392 = 0,40. Ikasleei ekuazioekin balaztatze-denbora eta -distantzia kalkulatzeko eta metro-zintarekin eta grafikoekin egiaztatzeko ere eska dakieke.

## Zuzentzen laguntzen dituen ideia okerrak

Simulazioak, batez ere, mugimenduari eusteko indarra behar dela dioen ideiari eta ekintzak eta erreakzioak elkar ezeztatzen dutela dioenari egiten die aurre. Errenkada bakoitzak ikasleen aurretiko ideia ohikoa eta simulazioarekin nola desmuntatu adierazten ditu.

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Zerbait abiadura konstantean mugitzeko, bultzatzen jarraitu behar da» | Indarrik gabe, gorputz batek abiadura konstantean jarraitzen du; balaztatzen bada, marruskaduragatik da | «Marruskadurarik gabe» zorua: kutxa mugimenduan askatu eta «BERE KABUZ JARRAITZEN DU!» ikusi; izotzarekin eta egurrarekin konparatu |
| «Abiadura zenbat eta handiagoa, orduan eta indar gehiago dago gorputzaren gainean» | Erresultanteak abiadura nola aldatzen den zehazten du, ez haren balioa | Kutxa abiadura konstantean egurrean (118 N), erresultantea zero da v = 5 m/s izan arren |
| «Erresultanteak mugitzen den tokirantz seinalatzen du» | Abiadura nora aldatzen den seinalatzen du; balaztatzean, kontrakoa | Kutxa egurrean askatu: gezi hutsak atzerantz seinalatzen du kutxa aurrera doan bitartean |
| «Bultzatu eta ez bada mugitzen, ez dago indarrik» | Indarra dago, baina marruskadura estatikoak berdintzen du | Egurra, 100 N: «GELDI», marruskadura 100 N eta erresultantea 0 |
| «Marruskadurak beti balio bera du» | Estatikoak zure indarrarekin batera gehitzen da gehienezko balio bateraino; dinamikoa txikiagoa da | Marruskaduraren grafikoa indarra 0tik 200 N-ra igotzean, egurrean |
| «Pisua eta normala ekintza eta erreakzioa dira» | Gorputz berean eragiten dute; pisuaren bikotea kutxak Lurra erakartzea da | «Pisua eta normala»: bi geziak kutxatik ateratzen dira; ekintza-erreakzio bikoteak beste moduan daude, gorputz desberdinetan |
| «Ekintza eta erreakzioa elkar ezeztatzen dute» | Berdinak eta kontrakoak dira, baina gorputz desberdinen gainean eragiten dute | «Bi patinatzaileen artean»: gezi bakoitza patinatzaile desberdin baten gainean; biak kontrako noranzkoetan irteten dira |
| «Gehiago bultzatzen duenak (edo handienak) indar handiagoa jasotzen du» | Bi indarrak beti berdinak dira; aldatzen dena azelerazioa da, a = F / m | 40 eta 80 kg-rekin, indarrak 200 N eta 200 N dira, baina abiadurak −2,50 eta +1,25 m/s |

## Ezagutzea komeni diren sinplifikazioak

1. **Dimentsio bakarra.** Mugimendu horizontala bakarrik aztertzen da; bertikalean pisua eta normala beti orekatzen dira (kutxak ez du hegan egiten, ez da hondoratzen eta ez da irauliz).
2. **Coulomben marruskadura.** Marruskadura estatikoak μe · N-raino irits daiteke eta dinamikoak μd · N balio du, abiaduraren eta ukipen-azaleraren mende egon gabe. Koefizienteak egurrarentzat balio hurbilduak dira, material bakoitzaren gainean.
3. **Pertsona ez da gorputz fisikoa.** Kutxa bultzatzen duen indarra kontrolak markatzen duena da; ez da simulatzen nola egiten duen, eta ez da marrazten zoruak oinen gainean egiten duen indarra, «Pentsatu eta egiaztatu» atalean azaltzen dena.
4. **0,5 s-ko bultzada.** «Ekintza eta erreakzioa» moduan indarra konstantea da 0,5 s-z eta gero zero da; benetan bultzada ez da hain garbia.
5. **Izotza eta patinak.** Patinen marruskadura ia nulua dela hartzen da eta hesia zoruari lotuta dago, beraz ez da mugitzen.
6. **Airerik gabe.** Ez da airearen erresistentzia kontuan hartzen.
7. **Erregistro mugatua.** Grafikoa 120 s-raino iristen da; gero «Berrabiarazi» sakatu behar da.
8. **g = 9,8 m/s².** Zenbakizko balioak koadernoan balio horrekin ebatzitako problema batenekin bat datoz.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/fuerzas/) iragarri, behatu eta azaldu eskema jarraitzen du. Jarduera bakoitzak simulazioa prestatuta irekitzen duen esteka bat du, beraz informatika-gelan, tabletekin edo etxeko lan gisa balio du. Word-en eta LibreOffice-n deskarga daiteke, egokitzeko.

| Maila | Jarduerak | Gutxi gorabeherako iraupena |
| --- | --- | --- |
| DBHko 1.-2. mailak | 1., 2., 5. eta 6. jarduerak, eta Aplikatu ikasitakoa (3 eta 4) | 50-55 minutuko saio bat |
| DBHko 4. maila | 1.etik 6.era jarduerak, Aplikatu ikasitakoa (1etik 4ra) eta erronkak | Saio bat edo bi |
| Batxilergoko 1. maila | 2. jarduera, Aplikatu ikasitakoa eta Gehiago jakiteko | Saio bat |

«Hasi aurretik» taulak bost aurretiko ideia biltzen ditu. Hobe da hasieran ez zuzentzea: ikasleak «Berrikusi zure ideiak» atalean itzultzen dira.

### Soluzioak

| Atala | Soluzioa |
| --- | --- |
| Hasi aurretik | a) Faltsua: zoru idealean abiadura berean jarraitzen du (1. jarduera). b) Faltsua: zure indarrak marruskadura estatikoaren gehienezko balioa gainditzen duenean mugitzen da (2. jarduera). c) Faltsua: pisua eta normala kutxa berean eragiten dute (3. jarduera). d) Faltsua: bi indarrak berdinak dira (5. jarduera). e) Faltsua: ez dute elkar ezeztatzen gorputz desberdinen gainean eragiten dutelako (5. jarduera) |
| 1. jarduera | Marruskadurarik gabe: ez da gelditzen, abiadura konstantean jarraitzen du eta ez dago indar horizontalik. Izotza: oso poliki-poliki balaztatzen da. Egurra: segundo gutxitan gelditzen da. Zementua: lehenago gelditzen da. Marruskadurak, abiaduraren kontrakoa seinalatzen duenak, balaztatzen du kutxa |
| 2. jarduera | 100 N-rekin eta 150 N-rekin kutxa ez da mugitzen eta marruskadurak zure indarra berdintzen du (100 N eta 150 N, erresultantea 0). 200 N-rekin mugitzen da: marruskadura 118 N, ΣF = 82 N, a = 2,06 m/s². Estatikoaren gehienezko balioa μe · N = 0,40 · 392 = 157 N da |
| 3. jarduera | 118 N-rekin erresultantea zero da eta kutxa abiadura konstantean doa. Pisuak eta normalak 392 N balio dute bakoitzak eta ezeztatu egiten dira. 80 kg-rekin, 784 N |
| 4. jarduera | Marruskadurarik gabe, 200 N-rekin: 20 kg → a = 10 m/s²; 40 kg → 5 m/s²; 80 kg → 2,5 m/s². Azelerazioa masaren alderantziz proportzionala da: a = F / m |
| 5. jarduera | 40 eta 80 kg-rekin: 200 N eta 200 N-ko indarrak; A −2,50 m/s-ra irteten da eta B +1,25 m/s-ra. 40 eta 40 kg-rekin: −2,50 eta +2,50 m/s. Indarrak beti berdinak dira; azelerazioa aldatzen da, a = F / m, horregatik masa txikiagokoa azkarrago irteten da |
| 6. jarduera | Hesiak A bultzatzen du 200 N-rekin; A −2,50 m/s-ra irteten da. Hesia ez da mugitzen zoruari lotuta dagoelako. Hesia bultzatzen duenak indar berdina eta kontrakoa jasotzen du |
| Aplikatu ikasitakoa | 1) N = 490 N; marruskadura dinamikoa 245 N; 300 N-rekin, ΣF = 55 N eta a = 55 / 50 = 1,1 m/s². 2) a = −0,03 · 9,8 = −0,29 m/s²; 4 m/s-tik gelditzeko 4 / 0,29 = 13,6 s behar ditu eta 4² / (2 · 0,29) = 27 m egiten ditu. 3) vA = −150 / 60 · 0,5 = −1,25 m/s eta vB = +150 / 40 · 0,5 = +1,88 m/s. 4) v = 200 / 50 · 0,5 = 2 m/s atzerantz |
| Gehiago jakiteko | 1) Kutxa 156 eta 157 N artean mugitzen da: μe = 157 / 392 = 0,40. 2) μd = 0,30 eta 200 N-rekin: a = (200 − 117,6) / 40 = 2,06 m/s²; 3 s-ra, v = 6,2 m/s eta x = 9,3 m. 3) 300 N-rekin, a = 4,56 m/s². 118 N-rekin, a = 0: marruskadura dinamikoa gainditzeko behar den indar zehatzak abiadura konstante mantentzen du |
