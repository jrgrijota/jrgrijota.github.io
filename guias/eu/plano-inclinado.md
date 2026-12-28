# Irakaslearen gida: plano inklinatuaren simulazioa

## Laburpena

Plano inklinatuaren simulazioak trigonometria jartzen du erdigunean: 1 m-ko laborategiko arrapala bat bloke batekin, eta pisua bere bi osagaietan zatituta, Px = P · sin α arrapalan zehar eta Py = P · cos α haren kontra. Arrapalaren goiko muturra arrastatzean, indarrak (eskalan) eta osagaien grafikoa angeluaren arabera zuzenean aldatzen dira, eta bi triangelu antzekok, arrapalarenak eta pisuarenak, azaltzen dute zergatik doan sinu bat eta ez kosinu bat. Hiru modu ditu: **Pisua deskonposatu**, **Noiz irristatzen da?** (muga-angelua, tan α = μe, gainazal misteriotsu batekin ere) eta **Igo eta jaitsi** (blokea jaurti edo dinamometro batekin tiratu, abiadura-denbora grafikoarekin). Erabilera nagusia Batxilergoko 1. maila da, DBHko 4. mailan aplikazioa duela.

| Datua | Xehetasuna |
| --- | --- |
| Esteka | [simulaciencia.es/eu/simulazioak/plano-inclinado](https://simulaciencia.es/eu/simulazioak/plano-inclinado/) |
| Mailak | Batxilergoko 1. maila (erabilera nagusia) eta DBHko 4. maila |
| Ikasgaia | Fisika eta Kimika |
| Iraupena, gutxi gorabehera | 15–20 minutu modu bakoitzeko simulazioa proiektatuta; jarduera-fitxak saio baterako ematen du |
| Materiala | Proiektorea edo arbel digitala; nabigatzailean dabil, baita mugikorrean eta tabletan ere, ezer instalatu gabe |
| Aurretiko ezagutzak | Pisua, normala eta marruskadura; sinua, kosinua eta tangentea; Newtonen bigarren legea |
| Irisgarritasuna | Lau gai bisual engranajean (SimulaCiencia, Iluna, Argia eta Kontraste handia) eta pantaila osoa. Pausa, urratsez urratseko aurrerapena eta erritmoa, kamera geldoan ikusteko. Teklak: ← → angelua eta ↑ ↓ masa |

Txertatu zure ikasgela birtualean: [Moodle, Google Sites, Teams eta besteetarako urratsak](https://simulaciencia.es/eu/txertatu/)

## Nola dabilen simulazioa

1 m-ko arrapala bat bloke batekin. **Goiko muturra** (zirkulu ziana) arrastatzen da makurtzeko; 30°, 45° eta 60°-tan itsasten da, eta angelua idatz daiteke ere. Indarrak eskalan marrazten dira (eskala izenburuaren ondoan dago): pisua P (izokin-kolorea), normala N (lila) eta marruskadura Fr (laranja). **Pisuaren osagaiak** etenak dira: ez dira indar berriak, pisu bera baizik, bitan zatituta. P, N eta osagaiak blokearen erditik ateratzen dira, N eta Py berdinak eta aurkakoak direla ikusteko; marruskadura, ukipen-aurpegian.

- **Gainazala**: marruskadurarik gabe (leuna), egurra (μe = 0,40, μd = 0,30), goma (μe = 0,80, μd = 0,60) edo misteriotsua (orria irekitzen den bakoitzean aldatzen da).
- **Blokearen masa** 0,5etik 10 kg-ra.
- **Ardatzak**: bat ere ez, makurtuak edo horizontalak.
- **Bi triangelu antzeko**: arrapalarena (h altuera, b oinarria, L luzera) eta pisuarena (Px, Py, P), dagozkien aldeak kolore berean. **«Ikusi zergatik den α»** botoiak arrapalaren angelua 90° biratzen du, P eta Py-ren arteko angelua ere α dela ikusteko.

### Hiru moduak

| Modua | Zer egiten da |
| --- | --- |
| Pisua deskonposatu | Makurtu eta ikusi Px, Py, N eta marruskadura, osagaien grafikoa angeluaren arabera. Muga-kasuak: 0°-tan, Px = 0 eta N = P; 90°-tan, Px = P, N = 0 eta blokea aske erortzen da |
| Noiz irristatzen da? | Makurtu poliki. Blokea geldi dagoen bitartean, marruskadura estatikoak behar duena balio du, μe · N arte (panelak benetako balioa eta maximoa ematen ditu, parentesi artean). Muga-angelua gainditzean, tan α = μe, blokea dardarka hasten da eta «▶ Blokea askatu» sakatzean jaisten da; marruskadura μd · N-ra jaisten da eta «bat-batean» ateratzen da. Masak ez du eraginik |
| Igo eta jaitsi | Jaurti blokea arrapalan gora hasierako abiadura batekin (0tik 6 m/s-ra) edo tiratu arrapalaren paraleloko dinamometro batekin (0tik 60 N-ra). v-t grafikoa igoerako eta jaitsierako azelerazioarekin; x ardatza positiboa da arrapalan gora |

### Erronkak

1. Egiaztatu bi muga-kasuak: zer angelutan den Px 0 eta zer angelutan den pisu osoa.
2. Aurkitu normalak pisuaren erdia balio duen angelua.
3. Ikusi zergatik den α ere pisuaren triangeluko angelua.
4. Neurtu egurraren muga-angelua arrapala poliki makurtuz.
5. Neurtu gainazal misteriotsuaren μe.
6. Jaurti gomazko blokea arrapalan gora 30°-tan: jaisten da berriro?
7. Igo egurrezko blokea abiadura konstantean dinamometroarekin.
8. Jaurti blokea arrapalaren amaieran bertan gelditzeko, 3 cm baino gutxiagora.

### Simulazioa prestatuta banatu

| Parametroa | Eragina |
| --- | --- |
| `modo=` | `descomponer`, `desliza` edo `subir` |
| `a=` | Angelua gradutan |
| `sup=` | `lisa`, `madera`, `goma` edo `misteriosa` |
| `m=` | Masa kg-tan (0,5etik 10era) |
| `v=`, `f=` | Hasierako abiadura m/s-tan eta dinamometroaren indarra N-tan |
| `ejes=` | `ninguno`, `inclinados` edo `horizontales` |
| `descomponer=1` | Pisuaren osagaiak marrazten ditu |
| `ritmo=0.5`, `pausa=1`, `retos=1` | Kamera geldoa, pausan hasi, erronkak ireki |

## Maila bakoitzean nola erabili

Aipatutako oinarrizko jakintzak Madrilgo Erkidegoko Fisika eta Kimikako LOMLOE curriculumekoak dira, geuk itzuliak.

### DBHko 4. maila: indarrak eta haien deskonposizioa

*15–16 urte · 10th grade AEBn · Year 11 Erresuma Batuan*

**Oinarrizko jakintzak.** D multzoa: «Indarren izaera bektoriala: oinarrizko aljebra bektoriala erabiltzea indarrekin eragiketak grafikoki eta zenbakiz egiteko […]» eta «Eguneroko inguruneko indar nagusiak: pisua, normala, marruskadura, tentsioa edo bultzada ezagutzea».

**Pisua deskonposatu** eta muga-kasuak bakarrik, marruskadurarik gabe eta gero egurrarekin. Zergatik igotzen duen kamioi batek aldapa bat poliki eta zergatik den errazagoa zama bat arrapala batean gora bultzatzea altxatzea baino. 25 minutu inguru.

### Batxilergoko 1. maila: dinamika plano inklinatuan

*16–17 urte · 11th grade AEBn · Year 12 Erresuma Batuan*

**Oinarrizko jakintzak.** E multzoa, «Estatika eta dinamika»: Newtonen legeak, marruskadura-indarrak eta plano inklinatuetan duten aplikazioa.

**Proposamena (50 min).**

1. **Hasierako galdera (5 min).** «Arrapalan zeharreko osagaian, sinua doa ala kosinua?».
2. **Pisua deskonposatu (15 min).** Bi triangelu antzekoak eta «Ikusi zergatik den α». Muga-kasuak.
3. **Noiz irristatzen da? (15 min).** Egurraren muga-angelua (21,8°); 5 kg-ko bloke bat eta 1 kg-ko beste bat batera irristatzen dira; gainazal misteriotsuaren μe binaka.
4. **Igo eta jaitsi (15 min).** Igoerako eta jaitsierako azelerazioa marruskadurarekin; jaisten da berriro? Abiadura konstantean igotzeko indarra.

## Zuzentzen laguntzen dituen ideia okerrak

| Ikasleen ideia | Ideia zuzena | Nola erakutsi |
| --- | --- | --- |
| «Arrapala makurtzean, pisua txikitu egiten da» | Pisua ez da aldatzen; nola banatzen den aldatzen da | P gezia ez da aldatzen makurtzean |
| «Osagaiak pisuari gehitzen zaizkion indarrak dira» | Pisu bera dira, bitan zatituta | Gezi etenak eta laguntza |
| «Px beti doa kosinuarekin» | Zer angelu neurtzen den araberakoa da; α arrapalarena izanik, Px = P · sin α | Muga-kasuak eta «Ikusi zergatik den α» |
| «Normalak beti m · g balio du» | Arrapalan, N = P · cos α | 60°-tan, N pisuaren erdia da |
| «Normala pisuaren erreakzioa da» | Biek blokearen gainean eragiten dute; pisuaren erreakzioa blokeak Lurra erakartzen duen indarra da | Laguntza |
| «Marruskadura estatikoak beti μe · N balio du» | Behar duena balio du, maximo horretaraino | Panela, benetako balioarekin eta maximoarekin parentesi artean |
| «Bloke astunago bat lehenago irristatzen da» | Angelu berean irristatzen da: tan α = μe, masa desagertzen da | Masa aldatu «Noiz irristatzen da?» atalean |
| «Blokea gora jaurtitzen badut, beti jaisten da berriro» | tan α > μe bada bakarrik | 6. erronka gomarekin 30°-tan |

## Jakin beharreko sinplifikazioak

1. **Biratzen ez den blokea.** Bere mugimendurako berdin du indarrak non marrazten diren.
2. **Koefiziente orientagarriak.** Gainazalen akaberaren araberakoak dira. g = 9,8 m/s².
3. **Coulomben marruskadura.** Dinamikoa konstantea da eta ez dago abiaduraren mende. Muga-angelua gainditzean, blokea «Blokea askatu» sakatzean bakarrik jaisten da, balioak irakurri ahal izateko.
4. **1 m-ko arrapala.** Jaurtiketak arrapalaren luzerara mugatzen dira.

## Ikasleen jarduera-fitxa

[Jarduera-fitxak](https://simulaciencia.es/eu/fitxak/plano-inclinado/) iragarri, behatu eta azaldu eskemari jarraitzen dio. Jarduera bakoitzak simulazio prestatura estekatzen du. Word eta LibreOffice formatuetan deskarga daiteke, egokitzeko.

| Maila | Jarduerak | Iraupena, gutxi gorabehera |
| --- | --- | --- |
| DBHko 4. maila | 1. eta 2. jarduerak eta Aplikatu ikasitakoa (1) | Saio erdia |
| Batxilergoko 1. maila | 1etik 5erako jarduerak, erronkak eta Aplikatu ikasitakoa | 50 minutuko saio bat |

### Ebazpenak

| Atala | Ebazpena |
| --- | --- |
| Hasi aurretik | a) Gezurra: pisua ez da aldatzen (1. jarduera). b) Gezurra: N = P · cos α (2. jarduera). c) Gezurra: batera irristatzen dira (3. jarduera). d) Gezurra: behar duena balio du, μe · N arte (3. jarduera). e) Gezurra: tan α > μe bada bakarrik (4. jarduera) |
| 1. jarduera | 2 kg-rekin, P = 19,6 N beti. 0°-tan: Px = 0, Py = 19,6 N. 30°-tan: Px = 9,8 N, Py = 17,0 N. 60°-tan: Px = 17,0 N, Py = 9,8 N. 90°-tan: Px = 19,6 N, Py = 0. Px sinuak bezala hazten da eta Py kosinuak bezala jaisten. sin α = h / L = Px / P |
| 2. jarduera | 60°-tan normalak pisuaren erdia balio du: N = P · cos 60° = 0,5 · P. N eta Py berdinak eta aurkakoak dira; horregatik blokea ez da hondoratzen ezta arrapalatik bereizten ere |
| 3. jarduera | Egurra: 21,8°-tan hasten da, tan 21,8° = 0,40 = μe. 1 kg-rekin eta 5 kg-rekin, angelu berean: Px eta marruskadura maximoa berdin hazten dira masarekin. Irristatu aurretik marruskadurak Px balio du, ez μe · N. Gainazal misteriotsua: μe = neurtutako angeluaren tan |
| 4. jarduera | Goma 30°-tan: igo, gelditu eta bertan geratzen da, tan 30° = 0,58 < 0,80 delako (2 kg-rekin, Px = 9,8 N, 13,6 N-ko marruskadura maximoaren aurrean). Egurra 30°-tan 2,5 m/s-rekin: a = −9,8 · (0,5 + 0,30 · 0,866) = −7,4 m/s²-rekin igotzen da, 0,42 m egiten ditu eta a = 9,8 · (0,5 − 0,30 · 0,866) = 2,4 m/s²-rekin jaisten da berriro, tan 30° > 0,40 delako |
| 5. jarduera | Egurra, 30°, 2 kg: F = P · sin α + μd · P · cos α = 9,8 + 5,1 = 14,9 N. Indar horrekin erresultantea zero da eta blokea abiadura konstantean igotzen da |
| Aplikatu ikasitakoa | 1) P = 98 N; Px = 98 · sin 20° = 33,5 N; N = 98 · cos 20° = 92,1 N. 2) μe = tan 35° = 0,70. 3) a = 9,8 · (sin 40° − 0,2 · cos 40°) = 9,8 · (0,643 − 0,153) = 4,8 m/s². 4) Marruskadurarik gabe, a = −g · sin 30° = −4,9 m/s²; d = 3² / (2 · 4,9) = 0,92 m |
