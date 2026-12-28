# Guia docent: simulació del nucli atòmic

## Fitxa ràpida

La simulació del nucli atòmic reuneix la radioactivitat i l’energia nuclear en quatre modes amb la mateixa pantalla: el model a l’esquerra, una gràfica a escala al centre i «El càlcul» i «Pensa i comprova» a la dreta. A **Desintegracions**, el nucli emet α, β⁻, β⁺ o γ, l’equació nuclear es completa sola i cada emissió és un salt al mapa de nuclis, fins a recórrer la sèrie de l’urani-238 al plom-206. A **Semidesintegració**, una mostra de nuclis que es desintegren a l’atzar, de debò, es compara amb la llei, i es daten mostres amb carboni-14 o urani-238. A **Energia d’enllaç**, una balança ensenya el defecte de massa i la corba d’energia d’enllaç per nucleó explica per què la fusió i la fissió alliberen energia. A **Reacció en cadena**, el nucli d’un reactor amb barres de control i moderador. Les dades són reals (AME2020 i NUBASE2020, 3557 nuclis). El seu ús principal és la Física de 2n de Batxillerat, amb una versió per a 4t d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [simulaciencia.es/ca/simulacions/nucleo](https://simulaciencia.es/ca/simulacions/nucleo/) |
| Cursos | Física de 2n de Batxillerat (ús principal); 4t d’ESO amb el nivell ESO |
| Matèria | Física i Química, Física |
| Durada orientativa | 15–20 minuts per mode amb la simulació projectada; la fitxa d’activitats dona per a una o dues sessions |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Estructura de l’àtom, nombre atòmic i màssic, isòtops. Per a Batxillerat, E = m · c² i funcions exponencials |
| Accessibilitat | Botons grans i nombres escrits a la gràfica. «El càlcul» i «Pensa i comprova» es poden amagar. Tota la pàgina s’escala a la finestra; al mòbil els taulers s’apilen |

Insereix-la a la teva aula virtual: [passos per a Moodle, Google Sites, Teams i més](https://simulaciencia.es/ca/inserir/)

## Com funciona la simulació

### Desintegracions

Es tria un nucli i es prem α, β⁻, β⁺ o γ. L’equació nuclear es completa sola (amb les lleis de Soddy i Fajans) i el nucli salta al mapa N–Z: l’α baixa dues caselles a cada eix, la β⁻ canvia un neutró per un protó. L’emissió real del nucli va marcada amb contorn verd; les altres valen com a exercici. «El que fa de veritat» recorre la sèrie de l’urani-238 fins al plom-206. La franja **«Què l’atura?»** posa làmines de paper, alumini i plom davant de la font. Un repte, **«Completa l’equació»**, demana el nombre atòmic i el màssic del nucli fill. Amb `nivel=eso` el llenguatge i les preguntes s’adapten a 4t d’ESO.

### Semidesintegració

Una mostra de 16 a 10 000 nuclis de carboni-14, iode-131, cobalt-60 o urani-238. Cada nucli se sorteja de debò: amb pocs nuclis la corba s’allunya de la llei, amb molts s’hi enganxa. Es poden repetir temptatives i superposar-les, veure l’activitat i passar a **«1 µg real»** per veure els becquerels d’una mostra de debò. **«Datar una mostra»** proposa fusta d’un vaixell, un os, una roca i un os de dinosaure (amb trampa: una roca no ha estat mai viva i el dinosaure és massa antic per al carboni-14), i un meteorit amb urani-238.

### Energia d’enllaç

Una balança compara la massa dels protons i neutrons solts amb la del nucli: hi falta massa (defecte de massa), i aquesta massa és l’energia d’enllaç, E = Δm · c². La corba d’energia d’enllaç per nucleó, també dibuixada com a vall, té el màxim prop del ferro-56 i el níquel-62. **Fusió** (deuteri + triti) i **fissió** (urani-235) es calculen per masses i per energies d’enllaç: els productes són més avall a la vall.

### Reacció en cadena

Una fissió de prop (urani-235 + n → urani-236 → dos fragments + 2 o 3 neutrons + energia) i el nucli d’un reactor. Les **barres de control** absorbeixen neutrons; el **moderador** (aigua) els frena perquè provoquin fissions. El factor k i les fissions per generació diuen si la reacció s’apaga (k < 1), es manté (k = 1) o es descontrola (k > 1); si es descontrola, el reactor s’atura sol. Situacions: Engegar, Potència estable, Aturada i Un sol nucli.

### Repartir la simulació ja preparada

| Exemple | Què obre |
| --- | --- |
| `?modo=desint&nuc=C14&nivel=eso` | Desintegracions amb el carboni-14, nivell ESO |
| `?modo=semivida&iso=C14&n=400&t=1.4` | Semidesintegració amb 400 nuclis de C-14, a 1,4 períodes |
| `?modo=semivida&iso=C14&datar=madera` | Datar la fusta d’un vaixell |
| `?modo=enlace&A=56&ver=fision&valle=1` | Energia d’enllaç, fissió, corba com a vall |
| `?modo=cadena&sit=arrancar&barras=30` | Reactor engegant, barres al 30 % |

Altres paràmetres: `laminas`, `fuente`, `reto` (Desintegracions); `sem`, `real` (Semidesintegració); `Z` (Energia d’enllaç); `agua=0` (Reacció en cadena, sense moderador).

## Ús a cada curs

Els sabers citats són els del currículum LOMLOE de la Comunitat de Madrid, en traducció pròpia.

### 4t d’ESO: radioactivitat i energia nuclear

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

El currículum de Madrid de 4t d’ESO no anomena l’energia nuclear de manera explícita; encaixa al bloc E, «L’energia al nostre món», i en l’estructura atòmica i els isòtops. Amb `nivel=eso`: què són les radiacions α, β i γ i què les atura, què és el període de semidesintegració amb el carboni-14 i com funciona una central nuclear (fissió, reacció en cadena, barres de control). Uns 30 minuts.

### Física de 2n de Batxillerat: física nuclear

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers bàsics.** Bloc D, «Física relativista, quàntica, nuclear i de partícules»: «Radioactivitat natural i altres processos nuclears. Tipus de radiacions i desintegració radioactiva. Lleis de Soddy i Fajans. Nuclis atòmics i estabilitat dels isòtops. El nucli atòmic: forces nuclears i energia d’enllaç. Reaccions nuclears. Lleis de la desintegració radioactiva. Activitat en una mostra radioactiva. Efectes de les radiacions. Riscos i aplicacions en el camp de l’enginyeria, la tecnologia i la salut. Datació de fòssils i medicina nuclear».

**Proposta (dues sessions).**

1. **Desintegracions (20 min).** Lleis de Soddy i Fajans amb el mapa N–Z; la sèrie de l’urani-238 (8 α i 6 β⁻).
2. **Semidesintegració (30 min).** L’atzar de cada nucli davant de la llei; N = N₀ · e^(−λt), λ = ln 2 / T; activitat; datació.
3. **Energia d’enllaç (25 min).** Defecte de massa de l’heli-4; la corba; per què la fusió de nuclis lleugers i la fissió de pesants alliberen energia.
4. **Reacció en cadena (15 min).** Factor k, barres i moderador.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Després d’un període la mostra pesa la meitat» | La massa gairebé no canvia: els nuclis es transformen (el C-14 passa a N-14) | «Pensa i comprova» de Semidesintegració |
| «Després de dos períodes no en queda res» | En queda una quarta part; la llei és exponencial | La corba a 2 períodes |
| «Es pot saber quan es desintegra un nucli» | Cada nucli és atzar; només la mostra gran segueix la llei | Mostra de 16 nuclis davant de 10 000 |
| «Escalfar una mostra accelera la desintegració» | El període no depèn de la temperatura ni de la pressió | «Pensa i comprova» |
| «La radiació α és sempre la més perillosa» | Fora del cos l’atura la pell o un paper; dins del cos és la més nociva | «Què l’atura?» i la seva pregunta |
| «El carboni-14 serveix per datar dinosaures i roques» | Només éssers que han estat vius i fins a uns 50 000 anys | Les trampes de «Datar una mostra» |
| «En la fissió el nucli es trenca de cop» | L’U-235 captura un neutró, es forma U-236 i després es parteix | La fissió de prop |
| «L’energia nuclear surt de la massa que desapareix del tot» | S’allibera com a energia cinètica dels fragments, que escalfa l’aigua | El càlcul de la fissió |
| «El que surt de les torres de refrigeració és fum radioactiu» | És vapor d’aigua | «Pensa i comprova» de Reacció en cadena |
| «La radioactivitat és sempre artificial» | Hi ha radioactivitat natural; al cos hi ha uns 3000 Bq de C-14 | L’ajuda |

## Simplificacions que convé conèixer

1. **Períodes dels llibres.** C-14 5730 anys i U-238 4,47 · 10⁹ anys (NUBASE dona 5700 i 4,46 · 10⁹), com als llibres de text.
2. **Massa nuclear** calculada com a massa atòmica menys la dels electrons, sense la petita energia d’enllaç dels electrons.
3. **Reactor senzill.** El factor k depèn només de les barres i del moderador; no hi ha verins, temperatura ni neutrons retardats.
4. **Sèrie radioactiva resumida.** Es recorre la branca principal.
5. **Colors com a codi.** Protons i neutrons es dibuixen amb colors que no tenen.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/ca/fitxes/nucleo/) segueix l’esquema prediu, observa i explica. Cada activitat enllaça a la simulació ja preparada. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 4t d’ESO | Activitats 1, 2 i 5 i Aplica el que has après (1 i 2) | Una sessió de 50 minuts |
| 2n de Batxillerat | Activitats 1 a 5, Aplica el que has après i Per ampliar | Dues sessions |

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: la massa gairebé no canvia (activitat 2). b) Falsa: en queda una quarta part (activitat 2). c) Falsa: l’atura un paper, però dins del cos és molt nociva (activitat 1). d) Falsa: el C-14 només serveix per a restes d’éssers vius de menys d’uns 50 000 anys (activitat 3). e) Vertadera: els productes són més avall a la corba (activitat 4) |
| Activitat 1 | L’U-238 emet α: ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. El C-14 emet β⁻: ¹⁴₆C → ¹⁴₇N + e⁻ + antineutrí. α: A − 4, Z − 2. β⁻: A igual, Z + 1. L’α l’atura el paper; la β, l’alumini; la γ s’atenua amb plom |
| Activitat 2 | Després d’1 període en queda la meitat; després de 2, un quart; després de 3, un vuitè. Amb 16 nuclis la corba s’allunya molt de la llei; amb 10 000 gairebé coincideix. La massa de la mostra gairebé no canvia: el C-14 es converteix en N-14 |
| Activitat 3 | Fusta: 25 %, dos períodes, 2 · 5730 = 11 460 anys. Os: 70 %, uns 2950 anys (t = 5730 · log₂(1/0,70)). Roca: no es pot, no ha estat mai viva. Dinosaure: massa antic, no queda C-14. Meteorit: 50 % d’U-238, 4,47 · 10⁹ anys |
| Activitat 4 | El nucli d’heli-4 té menys massa que els seus 2 protons i 2 neutrons solts: uns 0,030 u, que són uns 28 MeV, 7,1 MeV per nucleó. El màxim de la corba, uns 8,8 MeV per nucleó, és al ferro-56 i al níquel-62. La fusió de nuclis lleugers i la fissió de pesants porten a nuclis més estables i alliberen energia |
| Activitat 5 | Amb les barres a dins k < 1 i la reacció s’apaga; traient-les k puja; a k = 1 la potència és estable; amb k > 1 es descontrola i el reactor s’atura sol. Sense moderador els neutrons van massa ràpid i gairebé no provoquen fissions |
| Aplica el que has après | 1) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂He. 2) 8 dies són un període de l’I-131: en queden 50 mg; després de 24 dies (3 períodes), 12,5 mg. 3) De l’U-238 al Pb-206: A baixa 32, 8 α; Z baixa 16 per les α i ha de baixar només 10, així que hi ha 6 β⁻. 4) λ = ln 2 / 5730 = 1,21 · 10⁻⁴ anys⁻¹ |
| Per ampliar | 1) Δm = 2 · 1,00728 + 2 · 1,00866 − 4,00151 = 0,0304 u; E = 0,0304 · 931,5 = 28,3 MeV. 2) Una fissió d’U-235 allibera uns 200 MeV, uns 0,85 MeV per nucleó; la fusió D + T, 17,6 MeV, uns 3,5 MeV per nucleó: la fusió n’allibera més per unitat de massa. 3) A = λ · N; amb 1 µg de C-14 (4,3 · 10¹⁶ nuclis), λ = ln 2 / (5730 · 3,16 · 10⁷ s) = 3,8 · 10⁻¹² s⁻¹ i A ≈ 1,6 · 10⁵ Bq |
