# Guia docent: simulació d’espectres atòmics

## Fitxa ràpida

La simulació mostra que un àtom només absorbix i emet fotons d’energies concretes, quan rep llum o xocs d’electrons, i en construïx l’espectre. A Catalunya el seu ús principal és a Química de 1r de Batxillerat i a Química de 2n de Batxillerat, on el currículum anomena els espectres d’emissió i d’absorció, amb aplicació a 4t d’ESO.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-espectros](https://jrgrijota.github.io/simulacion-espectros/) |
| Cursos | Química de 1r de Batxillerat i Química de 2n de Batxillerat (ús principal), 4t d’ESO; repàs puntual a Física de 2n de Batxillerat |
| Matèria | Física i Química; Química i Física al batxillerat |
| Durada orientativa | 15–20 minuts d’explicació amb la simulació projectada |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res |
| Coneixements previs | Idea d’àtom amb electrons en nivells, espectre visible i colors; al batxillerat, E = h·f i l’electronvolt |
| Accessibilitat | Quatre temes a «Ajustos» (SimulaCiencia, Fosc, Clar i Alt contrast), pantalla completa, teclat (barra espaiadora per aturar, L per netejar, D per disparar) i missatges que llegixen els lectors de pantalla |
| Versió anterior | La versió clàssica continua disponible des de l’avís «Versió renovada · obre l’anterior» fins a l’1 de març de 2027; les fitxes d’activitats fan servir l’escena nova |

## Com funciona la simulació

La pantalla és una escena amb tres parts. A l’esquerra, l’experiment del mode triat (làmpada, canó d’electrons o tub de descàrrega, amb l’ampolla de gas i el prisma) i, a sota, els seus comandaments. Al centre, el model de Bohr: un àtom o, al tub, els àtoms del gas. A la dreta, el tauler d’estat. A baix, l’espectroscopi. A la capçalera, el carril de modes «Fotons», «Col·lisió» i «Gas ionitzat» (en pantalles estretes, «Gas»); a sota, el carril «Element» amb «Hidrogen» (4 nivells), «Heli» (3), «Sodi» (3) i «Neó» (5) i els botons «⏸ Pausa» i «Netejar». «Netejar» esborra els espectres i els comptadors i deixa l’àtom en el nivell inferior; canviar de mode o d’element també ho fa.

| Mode | Què controla el docent | Què mostra |
| --- | --- | --- |
| Fotons | Font: «Llum blanca» (inicial) o «Un sol color». Amb «Un sol color», «Longitud d'ona» de 380 a 780 nm, en passos de 2 nm (inicial 550 nm). Després, «Un fotó» o «Contínua» (inicial). Amb «Un fotó», «▸ Dispara» (també prement la làmpada o amb la tecla D). Amb «Contínua», «Flux de fotons»: «Lent» (inicial), «Pausat», «Mitjà», «Ràpid» o «Màxim» | Una làmpada envia fotons a l’àtom. Amb llum blanca arriben de qualsevol longitud d’ona entre 380 i 780 nm i s’absorbixen els que cauen a menys de 18 nm d’una línia; amb un sol color només s’absorbix el que coincidix amb el salt. Si s’absorbix, l’etiqueta diu «Absorbix 656 nm» i l’electró puja d’òrbita; si no, «PASSA DE LLARG» |
| Col·lisió | «Energia de l'electró» de 0,5 a 6,0 eV, en passos de 0,1 (inicial 3,0 eV). «Un electró» (inicial) o «Feix continu». Amb «Un electró», «▸ Dispara» (també prement el canó o amb D). Amb «Feix continu», «Freqüència de tret» de «Lenta» a «Màxima» (inicial «Mitjana») | Un electró del canó xoca amb l’àtom. Si porta almenys l’energia d’un salt, «EXCITAT»: cedix esta energia i continua amb la que li sobra. Si no, «XOC SENSE SALT» i rebota. A «Nivells d'energia», cada nivell marca «✓ hi arriba» o «✗ no hi arriba» |
| Gas ionitzat | «Energia dels electrons» d’1 a 8 eV, en passos de 0,2 (inicial 5,0 eV). «Quantitat de gas» de «Molt diluïda» a «Molt densa» (de 4 a 20 àtoms; inicial «Mitjana», 10 àtoms) | Un tub de descàrrega que creuen electrons. Exciten àtoms, que brillen i emeten. L’etiqueta diu «BRILLA» o, si l’energia no arriba al primer salt, «SENSE LLUM». Un comptador indica «Excitats: 4 de 10 · fotons: 12» i, sobre cada ratlla visible de l’espectroscopi, el nombre de fotons emesos |

Cinc elements sostenen l’explicació:

- **L’experiment.** Làmpada de llum blanca o d’un sol color, canó d’electrons o tub de descàrrega; després, una ampolla amb el gas (que en la realitat seria invisible, i així ho retola l’escena) i un prisma que obre la llum en colors. Amb un sol color, la lectura de la làmpada marca la longitud d’ona; al canó i al tub, la lectura marca l’energia dels electrons.
- **El model de Bohr.** Nucli i òrbites retolades amb el nom de cada nivell (n=2, 3s, E₁…). El fotó es dibuixa com un paquet d’ona del color de la seua longitud d’ona (gris si és infraroig), l’electró és blau i un cercle discontinu envolta el que acaba de saltar.
- **El tauler d’estat.** Una etiqueta de color («Absorbix 656 nm», «EMET 1879 nm · IR», «EXCITAT», «PASSA DE LLARG», «XOC SENSE SALT», «EN REPÒS», «BRILLA», «SENSE LLUM») i una o dues frases que l’expliquen amb nivells i energies. A sota, «Nivells d'energia» («l'altura és energia, no distància»): cada nivell amb la seua energia en eV, un punt per a l’electró i una fletxa amb el «ΔE» i la «λ» de l’últim salt. Al peu, «Absorbits: 3 · emesos: 2» o, al gas, «Excitats: 4 de 10 · fotons: 12».
- **Veure salts.** El botó, a baix a la dreta del tauler, obre «Salts de l'hidrogen» (o de l’element triat): una taula amb cada salt (n=2 ↔ n=3), el seu ΔE en eV, la seua longitud d’ona i el seu tipus (visible, UV o IR), més una nota sobre l’element.
- **L’espectroscopi.** A «Fotons» té dues bandes: a dalt, «absorció · de cara», la llum que travessa el gas, amb ratlles fosques allà on l’àtom s’ha quedat fotons; a baix, «emissió · de costat», la llum que l’àtom emet en qualsevol direcció, amb ratlles brillants. A «Col·lisió» i «Gas ionitzat» només hi ha «emissió». Als costats, les caixes «UV» i «IR» (fins a 3000 nm) recullen les ratlles que no es veuen; en pantalles estretes s’escriuen sota la regla. Les ratlles s’apaguen a poc a poc (perden la meitat de la seua brillantor en uns 77 s), tret de quan hi ha pausa.

El botó «?» obre «Per què cada àtom té els seus colors?», amb les fórmules E = h · f = h · c / λ, ΔE = E_sup − E_inf i E (eV) = 1240 / λ (nm) i les idees clau (absorció, emissió, xocs, el prisma i el model de Bohr). La roda dentada d’«Ajustos» dona la pantalla completa i els quatre temes.

### Segells, reptes i àlbum d’empremtes

Tres segells aparixen a l’escena quan passa alguna cosa que merix una pausa. Cadascun surt una sola vegada per element i visita: en recarregar la pàgina tornen a estar disponibles.

| Segell | Quan aparix | Què mostra |
| --- | --- | --- |
| «Coincidixen!» | A «Fotons» amb llum blanca, un àtom emet una ratlla visible just on l’espectroscopi té una ratlla fosca d’absorció | L’àtom absorbix i emet els mateixos colors. De cara falta esta llum; de costat, sobra. Amb el flux «Màxim» surt gairebé sempre en 5–15 s |
| «SALTA!» | A «Col·lisió», un electró excita l’àtom i li sobren 0,3 eV o menys | El que costa el salt: a un electró li basta tenir almenys esta energia; un fotó l’hauria de portar justa. Amb hidrogen surt a 2,0 eV; amb sodi, a 2,1 eV |
| «EMPREMTA DE L'HIDROGEN!» (o de l’heli, del sodi o del neó) | A «Gas ionitzat», ja han sortit totes les ratlles visibles de l’element: 3 a l’hidrogen, 2 a l’heli, 1 al sodi i 4 al neó | Cada element té la seua empremta. A 5,0 eV tarda de 5 a 15 s amb l’hidrogen, l’heli i el sodi, i de 8 a 45 s amb el neó |

El botó «★ Reptes» desplega cinc reptes amb un anell de progrés i un «Àlbum d'empremtes». El que s’ha aconseguit es guarda només al navegador de l’equip; «↺ Esborrar el que he aconseguit» el buida, amb confirmació.

| Repte | Com s’aconseguix |
| --- | --- |
| «Amb llum d'un sol color, fes que l'hidrogen absorbisca les seues tres ratlles visibles» | Fotons, hidrogen, «Un sol color»: 656, 486 i 434 nm, en qualsevol ordre |
| «Dispara 100 fotons seguits d'un color que l'hidrogen no absorbisca cap vegada» | Fotons, hidrogen, «Un sol color» i «Contínua» amb una longitud d’ona que no coincideixi amb cap salt (per exemple, 550 nm). Si es canvia de longitud d’ona o l’àtom absorbix un fotó, el compte torna a 0 |
| «Encén el sodi amb l'electró de menys energia possible» | Col·lisió, sodi, 2,1 eV (el primer salt costa 2,10 eV) |
| «Aconseguix que el sodi emeta una llum que no es veu (infraroig)» | El sodi emet 819 nm: a Col·lisió a partir de 3,7 eV o a Gas ionitzat a partir de 3,8 eV |
| «Gas misteriós: encerta-ne tres seguits per la seua empremta» | «? Prova un gas misteriós» passa a Gas ionitzat (amb almenys 4 eV) i amaga el nom del gas, el color del nucli, l’escala de nivells i la taula de salts. L’alumnat mira les ratlles i prem l’element que creu que és. Encertar fa pujar la ratxa («Ratxa: 1 de 3»); fallar la deixa a 0. «✕ Sortir del repte» l’abandona |

L’«Àlbum d'empremtes» (botó «Veure l'àlbum») té una tira per element amb les seues 10 ratlles visibles (3 de l’hidrogen, 2 de l’heli, 1 del sodi i 4 del neó). Cada ratlla s’hi enganxa la primera vegada que un àtom l’emet, en qualsevol mode.

## Ús a cada curs

A 4t d’ESO la simulació servix per donar contingut als models atòmics. A Química de 1r de Batxillerat és l’eina central per relacionar la interacció amb la radiació i l’estructura electrònica. A Química de 2n de Batxillerat dona suport als espectres atòmics i al pas des del model de Bohr. Al bloc de 1r a 3r d’ESO no hi ha sabers on encaixi, més enllà de la llum com a transferència d’energia.

Els sabers i els criteris d’avaluació citats són els del currículum de Catalunya: Decret 175/2022 (DOGC núm. 8762, de 29 de setembre de 2022) per a l’ESO i Decret 171/2022 (DOGC núm. 8758, de 22 de setembre de 2022) per al batxillerat. A l’ESO, els sabers de 1r, 2n i 3r formen un sol bloc i cada centre decidix en quin curs treballa cada saber; 4t té el seu propi bloc. Al batxillerat, Física i Química són matèries separades des de 1r. Està previst que a partir del curs 2026-27 la Física i la Química de 1r de Batxillerat es fusionin en una sola matèria, «Física i Química»; quan se’n publiqui el currículum caldrà revisar l’apartat de 1r.

### 4t d’ESO: nivells d’energia i color de la llum

*15–16 anys · 10th grade als EUA · Year 11 al Regne Unit*

**Sabers.** La matèria: «Reconeixement dels principals models atòmics i dels constituents dels àtoms per establir la relació amb els avenços de la física i de la química més rellevants de la història recent» i «Relació, a partir de la seua configuració electrònica, de la distribució dels elements a la taula periòdica amb les seues propietats fisicoquímiques més importants…». Les destreses científiques bàsiques: «Ús de diversos entorns i recursos d’aprenentatge científic, com ara el laboratori o els entorns virtuals…».

**Criteris d’avaluació.** 1.1 (analitzar conceptes i fenòmens interpretant informació en diferents formats, com models i esquemes) i 6.1 (interpretar la ciència com un procés en construcció, tant amb perspectiva històrica com a través de les línies de recerca actuals).

El currículum català de 4t no anomena els espectres ni els nivells d’energia; entren en el «reconeixement dels principals models atòmics». La llum com a transferència d’energia és al bloc de 1r a 3r («Experimentació amb materials d’ús quotidià de fenòmens de transferència d’energia en forma de llum i so»).

**Objectius.** Reconèixer que l’electró només ocupa nivells d’energia concrets. Associar absorbir amb pujar de nivell i emetre amb baixar-ne. Relacionar el color de la llum amb l’energia del salt. Entendre l’espectre com l’empremta de cada element.

**Seqüència d’explicació (15–20 min).**

1. Fotons amb hidrogen. Prémer «Un sol color» i «Un fotó» (l’escena comença amb «Llum blanca» i «Contínua») i deixar 550 nm. Disparar amb «▸ Dispara» o prement la làmpada. El fotó passa de llarg: l’etiqueta diu «PASSA DE LLARG» i explica que porta 2,25 eV i que cap salt de l’àtom costa això. Preguntar per què l’àtom no l’aprofita.
2. Pujar la longitud d’ona a 656 nm i disparar. L’etiqueta diu «Absorbix 656 nm», explica que és el salt de n=2 a n=3 (1,89 eV) i l’electró puja a l’òrbita següent. A «Nivells d'energia», una fletxa marca «ΔE = 1,89 eV».
3. Esperar uns 3–5 s: l’etiqueta diu «EMET 656 nm» i l’àtom emet un fotó en qualsevol direcció. La línia vermella aparix a «emissió · de costat» de l’espectroscopi. Concloure que l’àtom retorna l’energia com a llum del mateix color.
4. Repetir-ho amb 486 nm (2,55 eV) i 434 nm (2,86 eV), esperant que l’àtom baixe abans de cada tret (o amb «Netejar»). Assenyalar que la llum més blava o violeta correspon a salts més grans. De vegades la baixada es fa en diversos passos: «EMET 1879 nm · IR» i després «EMET 656 nm»; el fotó infraroig no es veu, però es marca a la caixa «IR».
5. Passar a «Gas ionitzat» a 5,0 eV. Aparixen les tres línies visibles de l’hidrogen i, al cap d’uns segons, el segell «EMPREMTA DE L'HIDROGEN!». Canviar l’element a sodi (línia groga de 589 nm, fanals antics) i a neó (vermells i taronges dels rètols lluminosos). Cada element dona un espectre diferent.

### Química de 1r de Batxillerat: espectres i estructura electrònica

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers.** Enllaç químic i estructura de la matèria: «Organització de l’estructura electrònica dels àtoms i anàlisi de la interacció amb la radiació electromagnètica: explicació de la posició d’un element a la taula periòdica i de la similitud en les propietats dels elements químics de cada grup en situacions reals».

**Criteris d’avaluació.** 1.1 (aplicar els models, les lleis i les teories científiques en l’anàlisi de fenòmens fisicoquímics) i 3.3 (emprar diferents formats per interpretar i expressar informació sobre un procés fisicoquímic).

El currículum català de 1r no anomena els espectres atòmics; entren en l’«anàlisi de la interacció amb la radiació electromagnètica». Aparixen amb nom propi a Química de 2n de Batxillerat.

**Objectius.** Calcular l’energia d’un fotó amb E = h·c / λ. Relacionar cada línia amb una diferència d’energia entre nivells. Distingir l’excitació per fotons (energia exacta) de l’excitació per xoc (energia mínima). Aplicar la conservació de l’energia a les cascades.

**Seqüència d’explicació (15–20 min).**

1. Fotons amb hidrogen i «Un sol color» a 656 nm. Obrir «Veure salts» i comprovar el ΔE de n=2 ↔ n=3. Calcular a la pissarra l’energia d’un fotó de 656 nm: E = 6,63·10⁻³⁴ · 3,00·10⁸ / 656·10⁻⁹ = 3,03·10⁻¹⁹ J = 1,89 eV. Comprovar que coincidix amb la taula.
2. Posar 600 nm (amb les fletxes del teclat sobre el lliscador) i disparar: l’etiqueta diu «PASSA DE LLARG» i que porta 2,07 eV, que no correspon a cap salt. Posar 486 nm: s’absorbix i l’electró puja al nivell de 2,55 eV.
3. Observar la desexcitació des de 2,55 eV. Si baixa en dos passos, emet 1879 nm (0,66 eV) i 656 nm (1,89 eV). Sumar: 0,66 + 1,89 = 2,55 eV. L’energia es conserva.
4. Mode «Col·lisió» amb hidrogen i «Un electró». Amb 1,5 eV surt «XOC SENSE SALT»: no arriba al primer salt (1,89 eV) i els tres nivells marquen «✗ no hi arriba». Amb 2,0 eV, «EXCITAT» i el segell «SALTA!»: cedix 1,89 eV i continua amb 0,1 eV. Amb 3,0 eV arriba als tres nivells, excita el de 2,86 eV i continua amb 0,1 eV. Comparar-ho amb el fotó, que necessita l’energia justa.
5. «Gas ionitzat» amb sodi a 3,0 eV: només aparix la línia de 589 nm (2,10 eV) i, en ser l’única visible, el segell «EMPREMTA DEL SODI!». A 3,6 eV encara no n’hi ha més: calen 3,62 eV. A 3,8 eV els xocs arriben al nivell 3d i aparix també 819 nm a la caixa «IR». Comprovar que 2,10 + 1,52 = 3,62 eV. No hi ha línia directa 3d → 3s: este salt està prohibit i l’àtom baixa sempre per 3p.
6. Tancar amb l’espectre d’absorció. Tornar a «Fotons» amb hidrogen, «Llum blanca», «Contínua» i «Flux de fotons» a «Màxim». L’àtom retira del feix just els fotons de 434, 486 i 656 nm: en pocs segons aparixen ratlles fosques en estes posicions a «absorció · de cara» i, just a sota, les ratlles brillants d’«emissió · de costat», amb el segell «Coincidixen!». Preguntar per què de costat sobra la llum que de cara falta.

### Química de 2n de Batxillerat: del model de Bohr a l’espectre de l’hidrogen

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Enllaç químic i estructura de la matèria › Espectres atòmics i tècniques espectroscòpiques: «Caracterització dels espectres atòmics com a evidència experimental responsable de la necessitat de la revisió del model atòmic…» i «Interpretació dels espectres d’emissió i absorció dels elements i de la seua contribució en el coneixement de l’Univers. Relació amb l’estructura electrònica de l’àtom». Enllaç químic i estructura de la matèria › Principis quàntics de l’estructura atòmica: «Relació entre el fenomen dels espectres atòmics i la quantització de l’energia. Del model de Bohr als models mecano-quàntics: necessitat d’una estructura electrònica a diferents nivells…».

**Criteris d’avaluació.** 5.5 (representar i visualitzar els conceptes de química que presentin més dificultats amb eines digitals, incloent-hi experiències de laboratori virtual) i 6.1 (explicar i raonar els conceptes fonamentals de la química aplicant conceptes, lleis i teories d’altres disciplines, especialment de la física).

El currículum català no anomena els postulats de Bohr ni la sèrie de Balmer; entren en el pas «del model de Bohr als models mecano-quàntics».

**Objectius.** Interpretar l’espectre visible de l’hidrogen com la sèrie de Balmer. Lligar els postulats de Bohr amb el que es veu. Mostrar la quantització amb llindars d’energia. Reconèixer les limitacions del model en àtoms amb diversos electrons.

**Seqüència d’explicació (15–20 min).**

1. Assenyalar els rètols de l’hidrogen: els nivells de la simulació són n = 2, 3, 4 i 5, amb energies mesurades des de n = 2. El fonamental, n = 1, queda fora del model.
2. Comprovar-ho amb E_n = −13,6 / n² eV: E₃ − E₂ = 1,89 eV, E₄ − E₂ = 2,55 eV i E₅ − E₂ = 2,86 eV. Coincidixen amb «Nivells d'energia». Amb la fórmula de Balmer surten 656, 486 i 434 nm.
3. «Gas ionitzat» amb hidrogen a 2,0 eV: només aparix la línia de 656 nm. Pujar a 2,6 eV: aparix també 486 nm. A 3,0 eV aparix 434 nm. Prémer «Netejar» abans de cada canvi i esperar uns 30 s: cada línia té un llindar, l’energia està quantitzada.
4. Assenyalar les línies IR de 1879 i 1278 nm a la caixa «IR». Corresponen a salts que acaben a n = 3, la sèrie de Paschen.
5. Tornar a «Fotons» amb «Llum blanca», «Contínua» i «Màxim». Les ratlles fosques d’«absorció · de cara» queden just a sobre de les línies d’«emissió · de costat» i aparix «Coincidixen!»: les longituds d’ona absorbides són les mateixes que les emeses. Relacionar els dos espectres del mateix element i la seua utilitat per conèixer la composició de les estrelles.
6. Canviar a sodi. Les etiquetes 3s i 3p remeten a subnivells que Bohr no explica. Fer-ho servir per presentar les limitacions del model i la necessitat dels nombres quàntics.

### Física de 2n de Batxillerat: repàs puntual

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

No hi ha un saber específic d’espectres. La simulació pot donar suport a Física relativista, quàntica, nuclear i de partícules, en tractar «Les limitacions de la física clàssica…» i l’«Estudi qualitatiu i quantitatiu de l’efecte fotoelèctric…». Amb hidrogen, «Un sol color» a 550 nm i «Contínua» al «Flux de fotons» «Màxim», cap fotó no s’absorbix (i es completa el repte dels 100 fotons). L’analogia amb l’efecte fotoelèctric és directa: importa l’energia de cada fotó, no quants n’arriben.

## Concepcions alternatives que ajuda a corregir

La simulació ataca sobretot la idea que l’energia de la llum és contínua i depèn només de la seua intensitat. Cada fila indica la idea prèvia freqüent i com desmuntar-la amb la simulació.

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Si arriba molta llum, l’àtom acabarà absorbint» | Cada fotó només s’absorbix si la seua energia coincidix amb un salt | Hidrogen, «Un sol color» a 550 nm, «Contínua» i «Flux de fotons» «Màxim»: tots passen de llarg. A 656 nm, s’absorbixen |
| «L’electró pot tenir qualsevol energia» | L’energia de l’àtom està quantitzada | «Nivells d'energia» amb hidrogen: només 0; 1,89; 2,55 i 2,86 eV. A 600 nm el fotó passa de llarg |
| «La llum vermella té més energia que la blava» | L’energia del fotó creix en baixar λ | Hidrogen: 656 nm correspon a 1,89 eV i 434 nm a 2,86 eV. Veure-ho a «Veure salts» |
| «L’àtom retorna el mateix fotó a l’instant, com un mirall» | Queda excitat una estona i emet en qualsevol direcció, de vegades en diversos passos | Hidrogen a 486 nm: al cap d’uns segons pot emetre 1879 nm i després 656 nm, en direccions diferents |
| «Si un àtom absorbix un color, ja no el pot emetre» o «absorbix uns colors i en emet d’altres» | Absorbix i emet els mateixos colors; de cara falta esta llum i de costat sobra | Hidrogen, «Llum blanca», «Contínua» i «Màxim»: ratlles fosques a «absorció · de cara» i brillants a «emissió · de costat» a les mateixes posicions («Coincidixen!») |
| «Un electró necessita l’energia justa, igual que un fotó» | Per xoc basta una energia igual o més gran que el salt; l’electró continua amb la que li sobra | Col·lisió amb hidrogen a 2,0 eV: «EXCITAT» i «SALTA!»; a 3,0 eV arriba a tres nivells. A 1,5 eV, «XOC SENSE SALT» |
| «La làmpada brilla perquè el gas s’escalfa o crema» | Els xocs d’electrons exciten els àtoms i estos emeten en desexcitar-se | «Gas ionitzat» amb hidrogen a 1,0 eV: «SENSE LLUM», hi ha electrons però cap àtom s’excita. Pujar a 2,0 eV: «BRILLA» amb la llum de 656 nm |
| «Tots els gasos donen la mateixa llum» | Cada element té el seu espectre, com una empremta | «Gas ionitzat» a 5,0 eV: canviar entre hidrogen, heli, sodi i neó. Cadascun acaba amb el seu segell «EMPREMTA DE…!». Després, «? Prova un gas misteriós» |
| «Només existix la llum que veiem» | Hi ha emissions ultraviolades i infraroges | «Gas ionitzat» amb sodi a 3,8 eV: aparix 819 nm a la caixa «IR». Amb hidrogen a 5,0 eV, 1879 i 1278 nm |

## Simplificacions que convé conèixer

La simulació prioritza la idea «nivells discrets, salts amb energia concreta» i per això simplifica els àtoms i els temps. Convé conèixer estes llicències per no reforçar idees incorrectes sense voler.

1. **L’hidrogen comença a n = 2.** Els nivells són de n = 2 a n = 5 i valen 0; 1,89; 2,55 i 2,86 eV, mesurats des de n = 2: les línies són les de Balmer. El fonamental, n = 1, queda fora, i la nota de «Veure salts» ho avisa. A 4t d’ESO n’hi ha prou de parlar de «nivell inferior».
2. **Energies positives i pocs nivells.** Totes les energies es mesuren des del nivell inferior, amb valor 0, i no hi ha energies negatives ni ionització. Cada àtom té entre 3 i 5 nivells. A 2n de Batxillerat convé recordar que E_n = −13,6 / n² eV.
3. **El nivell inferior no sempre és el fonamental.** A l’heli i al neó, el nivell E₁ ja és un estat excitat. Des del fonamental real caldrien uns 20 eV. Al sodi els nivells són 3s, 3p i 3d, amb energies reals; el salt 3s ↔ 3d està prohibit i no aparix. Per al batxillerat, cal presentar-los com a models de nivells, no com a dades exactes.
4. **Marge d’absorció.** Amb «Llum blanca» s’absorbix qualsevol fotó a menys de 18 nm d’una línia: amb hidrogen, 640 nm també s’absorbix com si fos 656 nm. Amb «Un sol color» el marge és de només 2 nm, de manera que cal posar la longitud d’ona exacta (el lliscador avança de 2 en 2 nm). Les línies reals són molt més estretes. A més, només s’absorbixen fotons visibles i només des del nivell inferior: un àtom ja excitat deixa passar els fotons fins que baixa.
5. **Cascada a l’atzar i temps lents.** L’àtom passa 1,3–2,7 s excitat i després 2 s a cada nivell abans d’emetre (al tub, 0,7–1,7 s excitat i 2 s per nivell; després d’emetre, cada àtom descansa 2 s). El salt de l’electró entre òrbites, en canvi, dura una dècima de segon. Des de cada nivell baixa a qualsevol d’inferior amb transició permesa, amb la mateixa probabilitat (al sodi, des de 3d només a 3p). A la realitat la vida mitjana ronda els nanosegons i unes transicions són molt més probables que altres.
6. **Xocs simplificats.** A «Col·lisió», l’electró excita el nivell més alt que assolix, cedix just esta energia i continua més a poc a poc amb la que li sobra; si no arriba a cap salt, rebota amb la mateixa energia. Només xoca amb l’àtom si este és lliure, al nivell inferior. A «Gas ionitzat» cada xoc possible excita amb una probabilitat del 40 % i l’electró es frena, però continua cap a l’ànode. L’«Energia dels electrons» és la de cada electró, no la tensió real d’una làmpada.
7. **Òrbites com planetes.** L’electró gira en òrbites circulars dibuixades sense escala (els radis de l’hidrogen van de 68 a 168 unitats del dibuix). A Bohr els radis creixen amb n². A 2n de Batxillerat convé contrastar-ho amb la idea d’orbital.
8. **Espectres que s’esborren sols.** Les ratlles dels espectres i de les caixes UV i IR perden la meitat de la seua brillantor en uns 77 s; en pausa es congelen. L’espectre d’absorció només aparix a «Fotons» i només recull ratlles visibles. A «Gas ionitzat», els comptadors de fotons sobre cada ratlla no s’apaguen: només es posen a zero amb «Netejar» o en canviar la «Quantitat de gas».
9. **Caixa IR limitada a 3000 nm.** Les línies de 4003 nm de l’hidrogen i de 3444 i 6889 nm del neó s’emeten però no es dibuixen. Només aparixen a «Veure salts».
10. **Segells i reptes.** Els segells surten una vegada per element i visita. El que s’ha aconseguit als reptes i a l’àlbum es guarda al navegador de l’equip, de manera que en un ordinador compartit es barreja el progrés de diversos alumnes: «↺ Esborrar el que he aconseguit» el reinicia.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/espectros/) seguix l’esquema prediu, observa i explica. Cada activitat porta un enllaç a la simulació ja preparada, de manera que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| 4t d’ESO | Abans de començar, activitats 1 a 4, preguntes 3 i 4 d’Aplica el que has après, Revisa les teues idees i Autoavaluació | Una sessió |
| Química de 1r de Batxillerat | Abans de començar, activitats 1 a 6 (la 7 és opcional), Aplica el que has après, Revisa les teues idees i Autoavaluació | Una sessió de 50–55 minuts, o dues |
| Química de 2n de Batxillerat | Activitats 3, 5 i 6 i Per ampliar | Una sessió |

La taula d’«Abans de començar» recull cinc idees prèvies sobre la llum i els àtoms. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees». L’activitat 7 (el gas misteriós) servix de tancament o de tasca per a casa, després de l’activitat 4. Algunes activitats porten temps d’espera (l’àtom triga uns 5 s a tornar a baix i les ratlles del gas, de 10 a 40 s a sortir): convé avisar l’alumnat.

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | Totes falses. a) Només absorbix les longituds d’ona dels seus salts (activitat 1). b) Només ocupa certs nivells (activitat 1). c) Importa l’energia de cada fotó, no quants n’arriben (activitat 1). d) Cada element té el seu espectre (activitat 4). e) La blava en porta més (activitat 3) |
| Activitat 1 | 550 nm (verd): no, «PASSA DE LLARG». 600 nm (taronja): no. 656 nm (vermell): sí, n = 2 → 3, 1,89 eV. 486 nm (blau verdós): sí, n = 2 → 4, 2,55 eV. 434 nm (violeta): sí, n = 2 → 5, 2,86 eV. L’electró només pot passar a nivells concrets; el fotó ha de portar exactament esta diferència d’energia |
| Activitat 2 | No: als 3–5 s baixa i emet un fotó. 656: emet 656 nm en qualsevol direcció; línia vermella a «emissió · de costat». 486: emet 486 nm o, en dos passos, 1879 nm (IR, caixa «IR») i 656 nm. 0,66 + 1,89 = 2,55 eV: es conserva l’energia |
| Activitat 3 | 656 nm, vermell, n = 2 ↔ 3, 1,89 eV. 486 nm, blau verdós, n = 2 ↔ 4, 2,55 eV. 434 nm, violeta, n = 2 ↔ 5, 2,86 eV. Com menor és la longitud d’ona, més energia, com diu E = h · c / λ |
| Activitat 4 | Hidrogen: 656, 486 i 434 nm (vermell dominant). Heli: 588 i 447 nm (groc i blau). Sodi: 589 nm (groc). Neó: 703, 639, 585 i 454 nm (vermells i taronges). Cada element té nivells diferents i emet línies diferents: identificant-les se sap quins elements hi ha a la llum d’una estrella |
| Activitat 5 | 1,5 eV: «XOC SENSE SALT», cap nivell («✗ no hi arriba»), l’electró rebota amb 1,5 eV. 2,0 eV: «EXCITAT» i «SALTA!»; arriba al nivell d’1,89 eV i continua amb 0,1 eV. 3,0 eV: arriba als nivells d’1,89, 2,55 i 2,86 eV, excita el més alt i continua amb 0,1 eV. L’electró no necessita l’energia exacta: basta que en tinga almenys la del salt, i s’endú la resta |
| Activitat 6 | Ratlles fosques a 656, 486 i 434 nm, just a sobre de les línies brillants; segell «Coincidixen!». L’àtom absorbix i emet en els mateixos salts entre els mateixos nivells: de cara falta esta llum, i de costat sobra |
| Activitat 7 | Resposta oberta. Pistes: 656, 486 i 434 nm, hidrogen; 588 i 447 nm, heli; només 589 nm, sodi; 703, 639, 585 i 454 nm, neó. L’heli i el sodi tenen una ratlla groga gairebé igual (588 i 589 nm): es distingixen per la de 447 nm de l’heli i per l’infraroig (1851 nm a l’heli, 819 nm al sodi). No cal esperar totes les ratlles |
| Aplica el que has après | 1) E = 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / 656 · 10⁻⁹ = 3,03 · 10⁻¹⁹ J = 1,89 eV. 2) λ = h · c / E = 1,99 · 10⁻²⁵ / (2,10 · 1,60 · 10⁻¹⁹) ≈ 592 nm, groc: el sodi (589 nm). 3) El sodi emet gairebé només a 589 nm (groc) i el neó té les línies visibles més intenses al vermell i al taronja. 4) La seua energia (2,07 eV) no coincidix amb cap salt: tant se val quants n’arriben |
| Per ampliar | 1) E₃ − E₂ = 13,6 · (1/4 − 1/9) = 1,89 eV; E₄ − E₂ = 2,55 eV; E₅ − E₂ = 2,86 eV. Coincidixen. 2) 656 nm aparix amb 2,0 eV (el primer valor del lliscador per sobre d’1,89 eV), 486 nm amb 2,6 eV (2,55 eV) i 434 nm amb 3,0 eV (2,86 eV): cada línia té un llindar perquè l’energia està quantitzada |
