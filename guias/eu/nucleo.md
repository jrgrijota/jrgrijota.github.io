# Irakaslearen gida: nukleo atomikoaren simulazioa

## Laburpena

Nukleo atomikoaren simulazioak erradioaktibitatea eta energia nuklearra biltzen ditu lau modutan, pantaila berarekin: eredua ezkerrean, eskalako grafiko bat erdian eta «Kalkulua» eta «Pentsatu eta egiaztatu» eskuinean. **Desintegrazioak** moduan, nukleoak α, β⁻, β⁺ edo γ igortzen du, ekuazio nuklearra bere kabuz osatzen da eta igorpen bakoitza jauzi bat da nukleoen mapan, uranio-238tik berun-206ra arteko seriea egin arte. **Erdibizitza** moduan, benetan zoriz desintegratzen diren nukleoen lagin bat legearekin konparatzen da, eta laginak datatzen dira karbono-14arekin edo uranio-238arekin. **Lotura-energia** moduan, balantza batek masa-defektua erakusten du, eta nukleoi bakoitzeko lotura-energiaren kurbak azaltzen du zergatik askatzen duten energia fusioak eta fisioak. **Kate-erreakzioa** moduan, erreaktore baten muina, kontrol-barrekin eta moderatzailearekin. Datuak benetakoak dira (AME2020 eta NUBASE2020, 3557 nukleo). Erabilera nagusia Batxilergoko 2. mailako Fisikan du, eta DBHko 4. mailarako bertsio bat du.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/nucleo](https://simulaciencia.es/eu/simulazioak/nucleo/) |
| Mailak | Batxilergoko 2. mailako Fisika (erabilera nagusia); DBHko 4. maila, DBH mailarekin |
| Ikasgaia | Fisika eta Kimika, Fisika |
| Iraupena, gutxi gorabehera | 15–20 minutu modu bakoitzeko simulazioa proiektatuta; jarduera-fitxak saio baterako edo birako ematen du |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Atomoaren egitura, zenbaki atomikoa eta masikoa, isotopoak. Batxilergorako, E = m · c² eta funtzio esponentzialak |
| Irisgarritasuna | Botoi handiak eta zenbakiak grafikoan idatzita. «Kalkulua» eta «Pentsatu eta egiaztatu» ezkuta daitezke. Orri osoa leihora egokitzen da; mugikorrean panelak bata bestearen gainean jartzen dira |

Txertatu zure ikasgela birtualean: [Moodle, Google Sites, Teams eta besteetarako urratsak](https://simulaciencia.es/eu/txertatu/)

## Nola dabilen simulazioa

### Desintegrazioak

Nukleo bat aukeratzen da eta α, β⁻, β⁺ edo γ sakatzen da. Ekuazio nuklearra bere kabuz osatzen da (Soddy eta Fajansen legeekin) eta nukleoak jauzi egiten du N–Z mapan: α-k bi lauki jaisten du ardatz bakoitzean, β⁻-k neutroi bat protoi batekin trukatzen du. Nukleoaren benetako igorpena ingerada berdearekin markatuta dago; besteak ariketa gisa balio dute. «Benetan egiten duena» aukerak uranio-238tik berun-206ra arteko seriea egiten du. **«Zerk gelditu?»** zerrendak paper-, aluminio- eta berun-xaflak jartzen ditu iturriaren aurrean. Erronka batek, **«Osatu ekuazioa»**, nukleo umearen zenbaki atomikoa eta masikoa eskatzen ditu. `nivel=eso` parametroarekin hizkera eta galderak DBHko 4. mailara egokitzen dira.

### Erdibizitza

Karbono-14, iodo-131, kobalto-60 edo uranio-238ko 16tik 10 000ra arteko nukleoen lagin bat. Nukleo bakoitza benetan zozkatzen da: nukleo gutxirekin kurba legetik urruntzen da; askorekin, itsatsi egiten zaio. Saiakerak errepikatu eta gainjarri daitezke, aktibitatea ikusi eta **«benetako 1 µg»** aukerara pasatu, benetako lagin baten becquerelak ikusteko. **«Lagin bat datatu»** aukerak itsasontzi baten egurra, hezur bat, harkaitz bat eta dinosauro-hezur bat proposatzen ditu (tranpa batekin: harkaitz bat ez da inoiz bizirik egon eta dinosauroa zaharregia da karbono-14rako), eta uranio-238a duen meteorito bat.

### Lotura-energia

Balantza batek protoi eta neutroi askeen masa nukleoarenarekin konparatzen du: masa falta da (masa-defektua), eta masa hori lotura-energia da, E = Δm · c². Nukleoi bakoitzeko lotura-energiaren kurbak, haran gisa ere marraztuta, maximoa burdina-56aren eta nikel-62aren ondoan du. **Fusioa** (deuterioa + tritioa) eta **fisioa** (uranio-235a) masen bidez eta lotura-energien bidez kalkulatzen dira: produktuak beherago daude haranean.

### Kate-erreakzioa

Fisio bat hurbiletik (uranio-235 + n → uranio-236 → bi zati + 2 edo 3 neutroi + energia) eta erreaktore baten muina. **Kontrol-barrek** neutroiak xurgatzen dituzte; **moderatzaileak** (urak) moteldu egiten ditu, fisioak eragin ditzaten. k faktoreak eta belaunaldi bakoitzeko fisioek esaten dute erreakzioa itzaltzen den (k < 1), mantentzen den (k = 1) edo kontroletik ateratzen den (k > 1); kontroletik ateratzen bada, erreaktorea bere kabuz gelditzen da. Egoerak: Abiarazi, Potentzia egonkorra, Geldituta eta Nukleo bakarra.

### Simulazioa prestatuta banatu

| Adibidea | Zer irekitzen du |
| --- | --- |
| `?modo=desint&nuc=C14&nivel=eso` | Desintegrazioak karbono-14arekin, DBH maila |
| `?modo=semivida&iso=C14&n=400&t=1.4` | Erdibizitza C-14ko 400 nukleorekin, 1,4 erdibizitzatan |
| `?modo=semivida&iso=C14&datar=madera` | Itsasontzi baten egurra datatu |
| `?modo=enlace&A=56&ver=fision&valle=1` | Lotura-energia, fisioa, kurba haran gisa |
| `?modo=cadena&sit=arrancar&barras=30` | Erreaktorea abiatzen, barrak % 30ean |

Beste parametro batzuk: `laminas`, `fuente`, `reto` (Desintegrazioak); `sem`, `real` (Erdibizitza); `Z` (Lotura-energia); `agua=0` (Kate-erreakzioa, moderatzailerik gabe).

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko LOMLOE curriculumekoak dira, geuk itzuliak.

### DBHko 4. maila: erradioaktibitatea eta energia nuklearra

*15–16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

Madrilgo DBHko 4. mailako curriculumak ez du energia nuklearra esplizituki aipatzen; E multzoan sartzen da, «Energia gure munduan», eta egitura atomikoan eta isotopoetan. `nivel=eso` parametroarekin: zer diren α, β eta γ erradiazioak eta zerk gelditzen dituen, zer den erdibizitza karbono-14arekin, eta nola dabilen zentral nuklear bat (fisioa, kate-erreakzioa, kontrol-barrak). 30 minutu inguru.

### Batxilergoko 2. mailako Fisika: fisika nuklearra

*17–18 urte · 12th grade AEBn · Year 13 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa, «Fisika erlatibista, kuantikoa, nuklearra eta partikulena»: «Erradioaktibitate naturala eta beste prozesu nuklear batzuk. Erradiazio motak eta desintegrazio erradioaktiboa. Soddy eta Fajansen legeak. Nukleo atomikoak eta isotopoen egonkortasuna. Nukleo atomikoa: indar nuklearrak eta lotura-energia. Erreakzio nuklearrak. Desintegrazio erradioaktiboaren legeak. Lagin erradioaktibo baten aktibitatea. Erradiazioen ondorioak. Arriskuak eta aplikazioak ingeniaritzaren, teknologiaren eta osasunaren arloan. Fosilen datazioa eta medikuntza nuklearra».

**Proposamena (bi saio).**

1. **Desintegrazioak (20 min).** Soddy eta Fajansen legeak N–Z maparekin; uranio-238aren seriea (8 α eta 6 β⁻).
2. **Erdibizitza (30 min).** Nukleo bakoitzaren zoria legearen aurrean; N = N₀ · e^(−λt), λ = ln 2 / T; aktibitatea; datazioa.
3. **Lotura-energia (25 min).** Helio-4aren masa-defektua; kurba; zergatik askatzen duten energia nukleo arinen fusioak eta astunen fisioak.
4. **Kate-erreakzioa (15 min).** k faktorea, barrak eta moderatzailea.

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Erdibizitza baten ondoren laginak erdia pisatzen du» | Masa ia ez da aldatzen: nukleoak eraldatu egiten dira (C-14a N-14 bihurtzen da) | Erdibizitzako «Pentsatu eta egiaztatu» |
| «Bi erdibizitzaren ondoren ez da ezer geratzen» | Laurdena geratzen da; legea esponentziala da | Kurba 2 erdibizitzatan |
| «Jakin daiteke noiz desintegratuko den nukleo bat» | Nukleo bakoitza zoria da; lagin handiak bakarrik jarraitzen dio legeari | 16 nukleoko lagina eta 10 000koa |
| «Lagin bat berotzeak desintegrazioa azkartzen du» | Erdibizitza ez dago tenperaturaren ezta presioaren menpe | «Pentsatu eta egiaztatu» |
| «α erradiazioa da beti arriskutsuena» | Gorputzetik kanpo larruazalak edo paper batek gelditzen du; gorputzaren barruan da kaltegarriena | «Zerk gelditu?» eta haren galdera |
| «Karbono-14ak dinosauroak eta harkaitzak datatzeko balio du» | Bizirik egon diren izakientzat bakarrik, eta 50 000 urte ingurura arte | «Lagin bat datatu» ataleko tranpak |
| «Fisioan nukleoa kolpe batez hausten da» | U-235ak neutroi bat harrapatzen du, U-236 eratzen da eta gero zatitu egiten da | Fisioa hurbiletik |
| «Energia nuklearra erabat desagertzen den masatik dator» | Zatien energia zinetiko gisa askatzen da, eta horrek ura berotzen du | Fisioaren kalkulua |
| «Hozte-dorreetatik irteten dena ke erradioaktiboa da» | Ur-lurruna da | Kate-erreakzioko «Pentsatu eta egiaztatu» |
| «Erradioaktibitatea beti da artifiziala» | Erradioaktibitate naturala badago; gorputzean C-14ko 3000 Bq inguru daude | Laguntza |

## Jakin beharreko sinplifikazioak

1. **Liburuetako erdibizitzak.** C-14 5730 urte eta U-238 4,47 · 10⁹ urte (NUBASEk 5700 eta 4,46 · 10⁹ ematen ditu), testuliburuetan bezala.
2. **Masa nuklearra** masa atomikoa ken elektroien masa gisa kalkulatzen da, elektroien lotura-energia txikia kontuan hartu gabe.
3. **Erreaktore sinplea.** k faktorea barren eta moderatzailearen menpe dago bakarrik; ez dago pozoirik, tenperaturarik ezta neutroi atzeratururik.
4. **Serie erradioaktibo laburtua.** Adar nagusia egiten da.
5. **Koloreak kode gisa.** Protoiak eta neutroiak ez dituzten koloreekin marrazten dira.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/nucleo/) iragarri, behatu eta azaldu eskemari jarraitzen dio. Jarduera bakoitzak simulazio prestatura estekatzen du. Word eta LibreOffice formatuetan deskarga daiteke, egokitzeko.

| Maila | Jarduerak | Iraupena, gutxi gorabehera |
| --- | --- | --- |
| DBHko 4. maila | 1., 2. eta 5. jarduerak eta Aplikatu ikasitakoa (1 eta 2) | 50 minutuko saio bat |
| Batxilergoko 2. maila | 1.etik 5.era bitarteko jarduerak, Aplikatu ikasitakoa eta Gehiago jakiteko | Bi saio |

### Ebazpenak

| Atala | Ebazpena |
| --- | --- |
| Hasi aurretik | a) Gezurra: masa ia ez da aldatzen (2. jarduera). b) Gezurra: laurdena geratzen da (2. jarduera). c) Gezurra: paper batek gelditzen du, baina gorputzaren barruan oso kaltegarria da (1. jarduera). d) Gezurra: C-14ak 50 000 urte inguru baino gutxiagoko izaki bizidunen hondakinetarako bakarrik balio du (3. jarduera). e) Egia: produktuak beherago daude kurban (4. jarduera) |
| 1. jarduera | U-238ak α igortzen du: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. C-14ak β⁻ igortzen du: ¹⁴₆C → ¹⁴₇N + e⁻ + antineutrinoa. α: A − 4, Z − 2. β⁻: A berdin, Z + 1. α paperak gelditzen du; β, aluminioak; γ berunak ahultzen du |
| 2. jarduera | Erdibizitza 1en ondoren erdia geratzen da; 2ren ondoren, laurdena; 3ren ondoren, zortzirena. 16 nukleorekin kurba asko urruntzen da legetik; 10 000rekin ia bat dator. Laginaren masa ia ez da aldatzen: C-14a N-14 bihurtzen da |
| 3. jarduera | Egurra: % 25, bi erdibizitza, 2 · 5730 = 11 460 urte. Hezurra: % 70, 2950 urte inguru (t = 5730 · log₂(1/0,70)). Harkaitza: ezin da, ez da inoiz bizirik egon. Dinosauroa: zaharregia, ez da C-14rik geratzen. Meteoritoa: U-238aren % 50, 4,47 · 10⁹ urte |
| 4. jarduera | Helio-4aren nukleoak bere 2 protoi eta 2 neutroi askeek baino masa gutxiago du: 0,030 u inguru, hau da, 28 MeV inguru, 7,1 MeV nukleoi bakoitzeko. Kurbaren maximoa, 8,8 MeV inguru nukleoi bakoitzeko, burdina-56an eta nikel-62an dago. Nukleo arinen fusioak eta astunen fisioak nukleo egonkorragoetara eramaten dute eta energia askatzen dute |
| 5. jarduera | Barrak barruan daudela k < 1 da eta erreakzioa itzali egiten da; ateratzean k igo egiten da; k = 1 denean potentzia egonkorra da; k > 1 denean kontroletik ateratzen da eta erreaktorea bere kabuz gelditzen da. Moderatzailerik gabe neutroiak azkarregi doaz eta ia ez dute fisiorik eragiten |
| Aplikatu ikasitakoa | 1) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. 2) 8 egun I-131aren erdibizitza bat dira: 50 mg geratzen dira; 24 egunen ondoren (3 erdibizitza), 12,5 mg. 3) U-238tik Pb-206ra: A 32 jaisten da, 8 α; Z 16 jaisten da α-en ondorioz, eta 10 bakarrik jaitsi behar du; beraz, 6 β⁻ daude. 4) λ = ln 2 / 5730 = 1,21 · 10⁻⁴ urte⁻¹ |
| Gehiago jakiteko | 1) Δm = 2 · 1,00728 + 2 · 1,00866 − 4,00151 = 0,0304 u; E = 0,0304 · 931,5 = 28,3 MeV. 2) U-235aren fisio batek 200 MeV inguru askatzen ditu, 0,85 MeV inguru nukleoi bakoitzeko; D + T fusioak, 17,6 MeV, 3,5 MeV inguru nukleoi bakoitzeko: fusioak gehiago askatzen du masa-unitateko. 3) A = λ · N; C-14ko 1 µg-rekin (4,3 · 10¹⁶ nukleo), λ = ln 2 / (5730 · 3,16 · 10⁷ s) = 3,8 · 10⁻¹² s⁻¹ eta A ≈ 1,6 · 10⁵ Bq |
