# Guia docent: visor d’isomeria «Isòmers»

## Fitxa ràpida

«Isòmers» és un visor per comparar dues molècules amb la mateixa fórmula molecular. Dues finestres, A i B, mostren cada isòmer en quatre files alineades: el **model 3D**, amb la geometria calculada de la molècula, i les fórmules **semidesenvolupada**, **desenvolupada** i **esquelètica**. Una columna central diu, fila a fila, si aquella representació és igual (=) o diferent (≠) a A i a B, i així es veu quina fórmula cal per distingir cada tipus d’isomeria. Inclou 20 fórmules moleculars i 62 compostos: isòmers de cadena, de posició i de funció, isòmers cis-trans i enantiòmers. La capa **Polaritat** marca δ+ i δ− i dibuixa el moment dipolar de cada isòmer, per relacionar la geometria amb la polaritat i les propietats. El seu ús principal és la Química de 2n de Batxillerat; a 1r servix per relacionar les propietats amb el grup funcional.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-isomeros](https://jrgrijota.github.io/simulacion-isomeros/?lang=va) |
| Cursos | Química de 2n de Batxillerat (aplicació a Física i Química de 1r de Batxillerat) |
| Matèria | Química |
| Durada orientativa | 15–20 minuts d’explicació amb el visor projectat; la fitxa d’activitats dona per a una sessió |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. «Mode projecció» treu el tauler lateral i dona tota l’amplada a les dues finestres |
| Coneixements previs | Formulació orgànica (hidrocarburs, alcohols, èters, aldehids, cetones, àcids, èsters i amines), enllaç senzill i doble, i geometria tetraèdrica del carboni |
| Accessibilitat | Els models es giren arrossegant o amb les fletxes del teclat; tots els comandaments es fan servir amb el teclat i els avisos s’anuncien amb el lector de pantalla. Lletra gran pensada per llegir-se des del fons de l’aula. El botó «Enllaç» copia una adreça que obre el visor tal com és, per posar-la a la fitxa o a l’aula virtual |

## Com funciona la simulació

A dalt, la barra «Fórmula molecular» tria la família (C₄H₁₀, C₃H₈O, C₄H₈…). «Més famílies ▾» les ordena per tipus d’isomeria, com als llibres: **isomeria plana o estructural** (de cadena, de posició i de funció) i **isomeria espacial o estereoisomeria** (cis-trans o geomètrica, i enantiòmers o òptica). «Mostra tota la família» ensenya junts tots els isòmers d’aquella fórmula, amb el seu model i les seues fórmules, i permet posar-los a A o a B.

Cada finestra té un selector amb els isòmers de la família i el seu nom IUPAC (amb el nom comú quan n’hi ha). A sota hi ha les quatre files:

| Fila | Què mostra |
| --- | --- |
| Model 3D | La molècula en boles i varetes o en model compacte, amb la conformació més estable calculada. Es gira arrossegant; amb ⇄ les dues finestres giren alhora (en els enantiòmers, com a imatges especulars) |
| Semidesenvolupada | La fórmula que més es fa servir a classe, per exemple CH₃–CH(CH₃)–CH₃. Als anells es dibuixa amb CH i CH₂ a cada vèrtex |
| Desenvolupada | Tots els àtoms i tots els enllaços. En els cis-trans es dibuixa amb els angles de 120° del doble enllaç |
| Esquelètica | Només l’esquelet de carbonis i els heteroàtoms. En els enantiòmers, l’H del carboni asimètric (C*) es dibuixa amb falca |

La columna central diu quina fila canvia. En els isòmers estructurals canvien totes quatre. En els cis-trans, la semidesenvolupada és igual: cal dibuixar els angles per veure’ls. En els enantiòmers, la semidesenvolupada i la desenvolupada són iguals: només els distingixen el model 3D i les falques de l’esquelètica.

El tauler dret dona el tipus d’isomeria amb una explicació curta, una taula de propietats mesurades (en taronja les que canvien d’A a B) i els comandaments:

- **Model**: boles i varetes o compacte.
- **Destaca la diferència**: marca a les quatre files el grup que canvia de lloc o, en els enantiòmers, el C*.
- **Superposa B sobre A**: col·loca B en transparència a sobre d’A. Si coincidixen àtom a àtom, és la mateixa molècula; si no, són compostos diferents. En els enantiòmers, dos substituents del C* queden intercanviats.
- **Polaritat**: marca δ+ i δ− als enllaços polars, dibuixa cada moment d’enllaç (fletxa blanca) i el moment dipolar de la molècula (fletxa groga), i afegix μ a la taula. Les fletxes apunten cap a δ−, com se sol fer en Química; la IUPAC el definix al revés, de − a +. En el model compacte la molècula s’acolorix: vermell δ−, blau δ+. El μ és el mesurat en fase gasosa; si no hi ha mesura, surt amb ≈ el calculat. Amb μ = 0 es veu com els moments d’enllaç s’anul·len.
- **Gira l’enllaç**: l’enllaç marcat en violeta gira. Un enllaç senzill fa la volta i l’avís diu «Continua sent la mateixa molècula»; un doble enllaç força i no gira («El doble enllaç no gira: caldria trencar-lo»). Se’n tria un altre tocant-lo al model o amb ↻.

En passar el ratolí per un àtom o un grup es destaca a les quatre files alhora, i ⤢ amplia qualsevol fórmula a pantalla gran, amb A i B juntes.

**«Són isòmers?»** és el segon mode. Proposa 12 parelles, sense noms ni fórmula, i cal decidir si són la mateixa molècula, isòmers estructurals, isòmers cis-trans, enantiòmers o no són isòmers. No hi ha punts ni cronòmetre: està pensat per debatre a classe i comprovar-ho amb «Superposa». Hi ha paranys a propòsit: el butà en una altra postura, el 2-metilbutà dibuixat en mirall (continua sent el mateix, perquè no té C*) o dues molècules amb fórmula diferent.

**Enllaç per a classe.** El botó «Enllaç» copia una adreça que obre el visor amb la família, els dos isòmers, el model, el ressaltat, la superposició, la polaritat i l’enllaç triat. També es pot escriure a mà: `?f=C4H4O4`, `?f=C2H6O&a=etol&b=dme`, `?f=C3H6O3&dif=1&sup=1`, `?f=C2H2Cl2&pol=1`, `?modelo=compacto` o `?modo=reto`. Afegix-hi `&lang=va` perquè s’obri en català.

## Ús a cada curs

A la Comunitat Valenciana, la isomeria és un saber de la Química de 2n de Batxillerat; a la Química de 1r el visor servix per relacionar les propietats amb el grup funcional i practicar la formulació. Els sabers citats són els del currículum de la Comunitat Valenciana.

### Química de 2n de Batxillerat: isomeria estructural i espacial

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Bloc «Química orgànica › Isomeria»: «Utilització de fórmules moleculars i desenvolupades de compostos orgànics, amb relació a les seues propietats, orígens o usos. Diferents tipus d’isomeria estructural en compostos en relació amb la vida quotidiana i/o problemàtiques rellevants.» i «Utilització de models moleculars o tècniques de representació 3D de molècules. Isòmers espacials d’un compost i propietats en compostos en relació amb la vida quotidiana i/o problemàtiques rellevants.» Del bloc «Enllaç químic i estructura de la matèria › Enllaç químic i forces intermoleculars»: «Aplicació de les estructures de Lewis i teoria de RPECV per explicar i predir geometries de compostos moleculars i la seua polaritat amb relació al seu comportament en fenòmens de l’entorn quotidià» i «Relacions entre forces intermoleculars i propietats macroscòpiques de compostos moleculars».

**Objectius.** Reconèixer i classificar isòmers de cadena, de posició, de funció, cis-trans i enantiòmers. Saber quina fórmula cal per distingir cada tipus. Explicar per què el doble enllaç impedix la rotació i dona isòmers cis-trans. Identificar el carboni asimètric i relacionar la quiralitat amb l’activitat òptica. Relacionar les diferències d’estructura amb les de propietats. Relacionar la geometria amb la polaritat de la molècula, i la polaritat amb la temperatura d’ebullició.

**Seqüència d’explicació (15–20 min).**

1. C₄H₁₀: butà enfront de 2-metilpropà. Mateixa fórmula molecular (el requadre entre les finestres) i ≠ a les quatre files. Llegir les temperatures d’ebullició: la cadena ramificada és més compacta i bull abans. És la definició d’isòmer.
2. Amb el butà a A i a B, prémer «Gira l’enllaç C–C»: l’enllaç central fa la volta i la molècula continua sent la mateixa. Girar o doblegar no crea isòmers.
3. C₂H₆O: etanol enfront de metoximetà. Isòmers de funció: un alcohol líquid i un èter gasós, amb 100 °C de diferència en l’ebullició. Amb «Destaca la diferència», veure on és l’oxigen.
4. C₄H₁₀O o C₈H₁₀: isòmers de posició. Mateix esquelet i mateix grup en un altre lloc (butan-1-ol i butan-2-ol; o-, m- i p-xilè amb «Mostra tota la família»).
5. C₄H₄O₄: àcid maleic (Z) i fumàric (E). La semidesenvolupada és igual (=) i la desenvolupada només canvia pels angles. Prémer «Gira l’enllaç C=C»: no gira. Comparar les propietats: 150 °C de diferència en fondre’s i només el maleic dona anhídrid en escalfar-lo, perquè els seus dos –COOH queden a prop.
6. C₂H₂Cl₂: (Z)- i (E)-1,2-dicloroetè amb «Polaritat». Els dos moments C–Cl se sumen en el cis (μ = 1,9 D) i s’anul·len en el trans (μ = 0). El cis, polar, bull a 60 °C, i el trans, apolar, a 48 °C: la geometria decidix la polaritat, i la polaritat, les forces entre molècules.
7. C₃H₆O₃: àcid làctic (S) i (R). Encendre «Destaca la diferència» per veure el C* i els seus quatre substituents diferents. Amb ⇄ els models giren com a imatge especular. «Superposa B sobre A»: no coincidixen, com les dues mans. Les propietats físiques són iguals tret de la desviació de la llum polaritzada.
8. Tancar amb «Són isòmers?»: projectar unes quantes parelles i votar a mà alçada abans de comprovar-ho.

### Física i Química de 1r de Batxillerat: propietats i grup funcional

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers.** Bloc «Química orgànica»: «Identificació i comparació de propietats físiques i químiques generals dels compostos orgànics a partir de les estructures químiques dels seus grups funcionals: generalitats en les diferents sèries homòlogues i les seues aplicacions, en especial en contextos propers a l’alumnat i en situacions reals.» i «Utilització de les regles de la IUPAC per formular i anomenar correctament alguns compostos orgànics monofuncionals i polifuncionals (hidrocarburs, compostos oxigenats i compostos nitrogenats)».

A 1r el visor servix per practicar la formulació amb les tres fórmules alhora i per veure que la mateixa fórmula molecular pot donar substàncies molt diferents. Les parelles més útils són les de funció: etanol i metoximetà (C₂H₆O), propanal i propanona (C₃H₆O), àcid propanoic i etanoat de metil (C₃H₆O₂). En cadascuna, l’alumnat explica la diferència d’ebullició pels ponts d’hidrogen.

Amb «Polaritat» es veu que una molècula amb enllaços polars pot ser apolar: en el (E)-1,2-dicloroetè els dos moments C–Cl s’anul·len (μ = 0). I que la polaritat no ho explica tot: a C₃H₆O la propanona és més polar (2,9 D) que el prop-2-en-1-ol (1,6 D), però bull a 56 °C enfront de 97 °C, perquè només l’alcohol forma ponts d’hidrogen.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «Si canvia el dibuix, és un altre isòmer» | Girar un enllaç senzill o doblegar la cadena no canvia la molècula: són conformacions | «Gira l’enllaç» en el butà; parella 1 de «Són isòmers?» |
| «Amb la semidesenvolupada sempre es distingixen» | En els cis-trans i els enantiòmers la semidesenvolupada és igual | Columna central: «=» a la fila de la semidesenvolupada |
| «El doble enllaç gira com el senzill» | El doble enllaç no gira sense trencar-se; per això existixen els cis-trans | «Gira l’enllaç C=C» en el but-2-è o el dicloroetè |
| «Qualsevol molècula i la seua imatge especular són enantiòmers» | Només si no se superposen; una molècula sense C* coincidix amb la seua imatge | Parella 5 de «Són isòmers?» (2-metilbutà en mirall) i «Superposa» |
| «R desvia la llum cap a la dreta i S cap a l’esquerra» | Les lletres R i S surten d’una regla de noms; el sentit de la desviació es mesura | Taula: l’àcid (S)-làctic és dextrogir i la (R)-carvona levogira |
| «Els enantiòmers tenen propietats diferents, com els altres isòmers» | Tenen les mateixes propietats físiques tret de la desviació de la llum polaritzada i l’encaix amb altres molècules quirals | Taules del làctic, l’alanina i la carvona (fan una olor diferent) |
| «Els isòmers tenen propietats semblants perquè tenen els mateixos àtoms» | L’estructura mana: etanol líquid i metoximetà gas | Taula de C₂H₆O; cis i trans del maleic/fumàric |
| «Un cicle i una cadena amb els mateixos àtoms no poden ser isòmers» | El but-1-è i el ciclobutà són C₄H₈ | Família C₄H₈ i parella 12 |
| «Si una molècula té enllaços polars, és polar» | Els moments d’enllaç se sumen com a vectors i es poden anul·lar per la geometria | «Polaritat» en el (E)-1,2-dicloroetè: μ = 0 |
| «Com més polar, més alta la temperatura d’ebullició» | També compten els ponts d’hidrogen i la mida de la molècula | «Polaritat» a C₃H₆O: propanona 2,9 D i 56 °C; prop-2-en-1-ol 1,6 D i 97 °C |

## Simplificacions que convé conèixer

1. **Geometria calculada, una sola conformació.** Els models 3D es van calcular amb RDKit (conformacions ETKDG i camp de forces MMFF94) i mostren la conformació de menor energia de la molècula aïllada. Les molècules reals vibren i giren els seus enllaços senzills contínuament.
2. **Girar l’enllaç és un gir rígid.** L’animació fa girar una part de la molècula al voltant de l’enllaç sense recalcular energies; servix per veure que la molècula és la mateixa, no per estudiar la barrera de rotació.
3. **Benzè amb dobles enllaços alterns.** A les fórmules del benzè es dibuixen els dobles enllaços de Kekulé, tot i que els seus sis enllaços són iguals. L’ajuda ho diu.
4. **Classificació dels casos dubtosos.** Els llibres no coincidixen amb les amines primària, secundària i terciària ni amb els èsters (posició, funció o «metàmers»): el visor els anomena «isòmers estructurals». L’alquè enfront del cicloalcà (but-1-è i ciclobutà) surt com a «isomeria plana · oberta i tancada» i l’explicació avisa que alguns llibres l’anomenen de funció.
5. **No tots els isòmers de cada fórmula.** C₄H₁₀O té 7 isòmers estructurals i el visor n’inclou 5; la barra ho diu («5 dels seus 7 isòmers»). El butan-2-ol és quiral, però a la seua família no es marca el C* per no barrejar dues idees.
6. **Propietats de taules, arrodonides.** Provenen de taules de dades (CRC Handbook i PubChem). El sentit de la desviació de la llum polaritzada és el del compost pur.
7. **Sense compostos meso.** L’àcid tartàric i els compostos amb dos C* queden per a una versió posterior.
8. **Polaritat aproximada.** La direcció de les fletxes, el μ calculat (≈) i el color del model compacte surten d’un càlcul quàntic aproximat (GFN2-xTB) de la conformació que es veu: si es gira un enllaç, el dipol canvia. En alcohols i amines la fletxa és orientativa. El μ mesurat (fase gasosa; NSRDS-NBS 10 i stenutz.eu) és una mitjana de totes les conformacions.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/isomeros/) seguix l’esquema prediu, observa i explica. Cada activitat enllaça amb el visor ja preparat, així que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| Química de 2n de Batxillerat | Activitats 1 a 7, «Són isòmers?» i Aplica el que has après | Una sessió de 50–55 minuts |
| Física i Química de 1r de Batxillerat | Activitats 1 a 3, 7 i Aplica el que has après (1 i 2) | Mitja sessió |

La taula «Abans de començar» recull sis idees prèvies. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees».

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: girar un enllaç senzill no crea un isòmer (activitat 4). b) Falsa: en els cis-trans i els enantiòmers la semidesenvolupada és igual (activitats 5 i 6). c) Falsa: l’etanol és líquid i el metoximetà, gas (activitat 3). d) Falsa: el doble enllaç no gira sense trencar-se (activitat 5). e) Falsa: els enantiòmers tenen les mateixes propietats físiques tret de la desviació de la llum polaritzada (activitat 6). f) Falsa: els moments d’enllaç es poden anul·lar, com en el (E)-1,2-dicloroetè (activitat 7) |
| Activitat 1 | Pentà 36 °C, 2-metilbutà 28 °C, 2,2-dimetilpropà 9,5 °C (gas a 20 °C). Com més ramificada, més compacta és la molècula, menys superfície de contacte té amb les veïnes i més febles són les forces intermoleculars: bull abans. Són isòmers de cadena: canvien les quatre files |
| Activitat 2 | Butan-1-ol: el –OH al C1; butan-2-ol: al C2. Mateix esquelet i mateix grup en un altre lloc: isòmers de posició. Ebullició 118 °C i 99 °C. Els tres xilens també són de posició (1,2; 1,3; 1,4) |
| Activitat 3 | Etanol (alcohol, –OH) 78 °C, líquid; metoximetà (èter, –O–) −24 °C, gas. Isòmers de funció. L’etanol forma ponts d’hidrogen entre les seues molècules perquè té un H unit a l’O; l’èter no |
| Activitat 4 | L’enllaç C–C fa una volta completa i l’avís diu «Continua sent la mateixa molècula». Les tres fórmules no canvien: els àtoms continuen units igual. Les diferents postures són conformacions, no isòmers |
| Activitat 5 | El doble enllaç força i no gira: per passar de cis a trans caldria trencar-lo. Semidesenvolupada igual (=); desenvolupada diferent només pels angles; esquelètica diferent. Maleic: fon a 135 °C, molt soluble i dona anhídrid en escalfar-lo (els dos –COOH del mateix costat perden aigua entre ells). Fumàric: fon a 287 °C, poc soluble, no dona anhídrid |
| Activitat 6 | El C* és el carboni central, unit a H, –OH, –CH₃ i –COOH (quatre grups diferents). En superposar-les, dos substituents del C* queden intercanviats: no coincidixen, com les dues mans. Semidesenvolupada i desenvolupada iguals; només els distingixen el model 3D i les falques. Propietats iguals tret de la llum polaritzada: el (S) és dextrogir (+) i el (R), levogir (−). Però en la carvona el (R) és levogir: la lletra no prediu la desviació |
| Activitat 7 | Cis: μ = 1,9 D i 60 °C; trans: μ = 0 i 48 °C. En el trans els dos moments C–Cl apunten en sentits oposats i s’anul·len; en el cis se sumen. El cis és polar, les seues molècules s’atreuen més i bull a més temperatura. Propanona: 2,9 D i 56 °C; prop-2-en-1-ol: 1,6 D i 97 °C. L’alcohol forma ponts d’hidrogen (té un H unit a l’O), que pesen més que la polaritat |
| Són isòmers? | 1 mateixa molècula (una altra postura); 2 estructurals (cadena); 3 no són isòmers (C₃H₆O i C₃H₈O); 4 cis-trans; 5 mateixa molècula (imatge especular, sense C*); 6 estructurals (funció); 7 enantiòmers; 8 mateixa molècula (girada); 9 cis-trans; 10 estructurals (posició); 11 enantiòmers; 12 estructurals (alquè i cicloalcà) |
| Aplica el que has après | 1) C₄H₁₀O: butan-1-ol, butan-2-ol, 2-metilpropan-1-ol, 2-metilpropan-2-ol, etoxietà, 1-metoxipropà i 2-metoxipropà; el butan-2-ol té C*. 2) Propanal i propanona: funció (aldehid i cetona). 3) El but-1-è no té cis-trans: un dels carbonis del doble enllaç porta dos H. El but-2-è sí. 4) CHBrClF té un C* amb quatre substituents diferents; CH₂BrCl no, perquè porta dos H |
