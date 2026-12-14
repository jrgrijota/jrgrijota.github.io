# Guia docent: visor «Orbitals atòmics»

## Fitxa ràpida

«Orbitals atòmics» és un visor de laboratori per veure la forma, la mida i l’estructura interna dels orbitals. A la vista **Orbital** dibuixa la solució exacta de l’equació de Schrödinger per a un electró i un nucli de càrrega Z (H, He⁺, Li²⁺…), de l’1s al 6f, sense malles ni dibuixos fets per endavant: la funció es calcula a cada píxel. Es pot veure com a **isosuperfície** amb el signe de ψ en color, com a **densitat** o com a **punts** que aparixen un a un en posicions sortejades amb la probabilitat real. Un **tall** obre l’orbital per veure’n els nodes, i les gràfiques de probabilitat radial es llegixen sobre el mateix visor. A la vista **Àtom** es tria un element de l’H al Kr i se’n veuen els orbitals ocupats amb la càrrega nuclear efectiva, per entendre per què el 4s marca la mida del potassi. Té dos nivells: **Batxillerat** i **Universitat**, que afegix les fórmules de R(r) i Y(θ, φ), la funció radial i el radi mitjà. El seu ús principal és la Química de 2n de Batxillerat.

| Dada | Detall |
| --- | --- |
| Enllaç | [jrgrijota.github.io/simulacion-orbitales](https://jrgrijota.github.io/simulacion-orbitales/?lang=va) |
| Cursos | Química de 2n de Batxillerat (aplicació a Física i Química de 1r de Batxillerat i als primers cursos d’universitat) |
| Matèria | Química |
| Durada orientativa | 15–20 minuts d’explicació amb el visor projectat; la fitxa d’activitats dona per a una sessió |
| Material | Projector o pissarra digital; funciona al navegador, també al mòbil i a la tauleta, sense instal·lar res. «Mode projecció» dona tota l’amplada al visor i desa els comandaments en un calaix «Controls» |
| Coneixements previs | Model de Bohr i espectres, nombres quàntics i configuració electrònica |
| Accessibilitat | L’orbital es gira arrossegant o amb les fletxes del teclat i s’apropa amb la roda o amb + i −; tots els comandaments es fan servir amb el teclat. Lletra gran pensada per llegir-se des del fons de l’aula. El botó «Enllaç» copia una adreça que obre el visor tal com està, per posar-la a la fitxa o a l’aula virtual |

## Com funciona la simulació

A dalt es tria la vista (**Orbital** o **Àtom**) i el nivell (**Batxillerat** o **Universitat**). A l’esquerra hi ha els comandaments, al centre el visor i a la dreta l’explicació, les gràfiques i les dades.

**Vista Orbital.** Quatre comandaments fixen l’orbital: *n* (nivell, de 1 a 6), *l* (forma: s, p, d, f), *m* (orientació) i Z (càrrega nuclear, de 1 a 10). A Universitat els rètols passen a «principal», «secundari» i «real». S’hi fan servir els orbitals reals que surten als llibres (pₓ, d_xy, d_z²…). A l’orientació, el valor **«tots»** mostra alhora les 2l+1 orientacions del subnivell, com si fos ple.

| Representació | Què mostra |
| --- | --- |
| Isosuperfície | La superfície que conté un percentatge de la probabilitat de trobar l’electró (90 % per defecte; es canvia de 10 a 99 %). Amb «Fase», el color és el signe de ψ: taronja positiu i blau negatiu. No és la càrrega |
| Densitat | ψ² com un núvol: més intens on és més probable trobar l’electró |
| Punts | Cada punt és una posició sortejada amb probabilitat ψ², com una mesura d’on és l’electró. Els punts aparixen i s’apaguen; amb «Acumula posicions» es queden i un comptador diu quants n’hi ha. No són una trajectòria |

**Tall.** «Meitat» treu la meitat de l’orbital que mira a la càmera pel pla xy, xz o yz, i «Tascó» en treu una quarta part. Sobre el pla es dibuixa ψ amb corbes de nivell: les línies fosques són nodes. «Nodes radials» dibuixa les esferes on ψ s’anul·la.

**Tauler dret.** La gràfica de **probabilitat radial** (r²R² a Universitat) diu a quina distància del nucli és més probable trobar l’electró. En passar-hi el dit o el ratolí, el radi es marca al visor. A sota hi ha l’energia Eₙ, els nodes radials i angulars (amb la seua posició) i el radi més probable en a₀ i en pm. A Universitat s’hi afegixen les fórmules de R(r) i de Y(θ, φ), la gràfica de R(r), el radi mitjà ⟨r⟩ i la degeneració. ⤢ amplia cada gràfica.

**Vista Àtom.** Es tria un element de l’H al Kr. El tauler esquerre en dona la configuració i la llista d’orbitals ocupats amb la seua càrrega nuclear efectiva Z_ef, calculada amb les regles de Slater o amb els valors de Clementi-Raimondi. En triar un subnivell se’n veu l’orbital al visor. L’«Escala» el compara amb la mida de l’àtom (cercle del radi atòmic) o amb el mateix orbital a l’hidrogen. A la dreta, la **distribució radial de l’àtom** mostra un màxim per capa (K, L, M, N) i el subnivell triat en color.

**Per a la classe.** «Fons» blanc per projectar a aules amb molta llum. «Exporta» desa la vista en PNG o les corbes radials en CSV (amb punt o amb coma decimal per a Excel) i copia una cita de l’eina. **«Enllaç»** copia una adreça que obre el visor tal com està. També s’escriu a mà: `?n=2&l=1`, `?n=3&l=2&k=-1` (els cinc d alhora), `?rep=puntos&acum=1`, `?corte=mitad&plano=xz`, `?vista=atomo&el=K&sub=4s`, `?nivel=uni` o `?fondo=blanco`.

## Ús a cada curs

A la Comunitat Valenciana, el model mecanoquàntic i el concepte d’orbital són sabers de la Química de 2n de Batxillerat; a la Química de 1r el visor servix per passar de l’òrbita de Bohr a l’orbital. Els sabers citats són els del currículum de la Comunitat Valenciana.

### Química de 2n de Batxillerat: el model mecanoquàntic de l’àtom

*17–18 anys · 12th grade als EUA · Year 13 al Regne Unit*

**Sabers.** Bloc «Enllaç químic i estructura de la matèria › Principis quàntics de l’estructura atòmica»: «Explicacions i aplicació del principi d’incertesa de Heisenberg i de la doble naturalesa ona-corpuscle de l’electró i de la naturalesa probabilística del concepte d’orbital», «Relació entre el fenomen dels espectres atòmics i la quantització de l’energia. Del model de Bohr als models mecano-quàntics: necessitat d’una estructura electrònica a diferents nivells…» i «Identificació dels nombres quàntics i aplicació del principi d’exclusió de Pauli. Construcció de l’estructura electrònica de l’àtom…».

**Objectius.** Explicar què és un orbital com a regió de probabilitat i no com a trajectòria. Relacionar n amb la mida i l’energia, l amb la forma i m amb l’orientació. Comptar els nodes radials (n − l − 1) i angulars (l) d’un orbital. Llegir una gràfica de probabilitat radial. Explicar l’efecte de la càrrega nuclear i de l’apantallament en la mida dels orbitals.

**Seqüència d’explicació (15–20 min).**

1. Començar amb l’1s a **Punts** i sense dir res. Els punts aparixen un a un: cadascun és una mesura de la posició de l’electró. Preguntar on en cauen més. Prémer «Acumula posicions» i veure com surt el núvol. Un orbital és això: on és probable trobar l’electró.
2. Passar a **Isosuperfície**: l’esfera conté el 90 % d’estos punts. Moure «Probabilitat continguda» a 99 %: creix, perquè l’orbital no té vora. Llegir la gràfica radial: el màxim és a 1 a₀ = 52,9 pm, el radi de Bohr.
3. Pujar *n* a 2 i 3 amb *l* = 0. L’orbital creix, l’energia puja cap a 0 (−13,6; −3,40; −1,51 eV) i aparixen nodes radials. Amb «Tall · Meitat» es veuen les capes de dins del 3s, i amb «Nodes radials», les seues esferes.
4. Amb *n* = 2, passar a *l* = 1: el 2p té un pla nodal i dos lòbuls de signe contrari. Canviar *m*: pₓ, p_y, p_z. Insistir que el color és el signe de ψ, no la càrrega.
5. Amb *n* = 3, *l* = 2, recórrer els cinc d i posar «tots». Després passar a **Densitat**: la suma dels cinc és esfèrica. Un subnivell ple no té cap direcció preferida.
6. Pujar Z a 2 (He⁺): l’1s s’encongix a la meitat i l’energia es multiplica per quatre (−54,4 eV). El nucli atreu més.
7. Tancar amb la vista **Àtom** al potassi: el 4s, amb una Z_ef baixa, s’estén molt més que els orbitals interns i marca la mida de l’àtom. Amb «Escala · H» es compara amb el 4s de l’hidrogen.

### Física i Química de 1r de Batxillerat: del model de Bohr a l’orbital

*16–17 anys · 11th grade als EUA · Year 12 al Regne Unit*

**Sabers.** Bloc «Enllaç químic i estructura de la matèria»: «Organització de l’estructura electrònica dels àtoms i anàlisi de la interacció amb la radiació electromagnètica: explicació de la posició d’un element a la taula periòdica i de la similitud en les propietats dels elements químics de cada grup en situacions reals.»

A 1r n’hi ha prou amb la vista Orbital a Batxillerat i les representacions Punts i Isosuperfície. Servix per passar de l’òrbita de Bohr a l’orbital: el radi de Bohr de l’hidrogen surt com el radi més probable de l’1s, però l’electró no és en una circumferència. I per donar forma a les lletres s, p i d de la configuració electrònica: quantes orientacions té cada subnivell i per això quants electrons hi caben (2, 6 i 10).

### Universitat: química general i química física

Al nivell Universitat es poden comprovar les fórmules de R(r) i Y(θ, φ) amb la gràfica, comparar el radi més probable amb el radi mitjà ⟨r⟩ (a l’1s, 1 a₀ i 1,5 a₀), localitzar els cons nodals del 3d_z² (54,7° i 125,3°) i exportar les corbes en CSV per treballar-les en un full de càlcul. La vista Àtom permet discutir el model d’orbitals de Slater i comparar-ne les Z_ef amb les de Clementi-Raimondi.

## Concepcions alternatives que ajuda a corregir

| Idea de l’alumnat | Idea correcta | Com mostrar-ho |
| --- | --- | --- |
| «L’electró fa voltes per la superfície de l’orbital» | L’orbital diu on és probable trobar l’electró; no hi ha trajectòria | **Punts**: cada punt és una posició mesurada, sense camí entre l’un i l’altre |
| «L’orbital té una vora: a fora no hi ha electró» | La probabilitat baixa a poc a poc i no arriba a zero; la superfície es dibuixa en un percentatge triat | Moure «Probabilitat continguda» de 90 a 99 %: la superfície creix |
| «Els dos colors d’un orbital p són càrregues + i −» | El color és el signe de ψ (la fase); la probabilitat ψ² és positiva als dos lòbuls | Passar d’Isosuperfície a Densitat: els dos lòbuls són iguals |
| «L’electró d’un orbital p salta d’un lòbul a l’altre passant pel nucli» | Al pla nodal la probabilitat és zero, però l’electró no és una boleta que viatja | **Punts** al 2p: no hi ha punts al pla nodal i n’aparixen als dos lòbuls |
| «El radi de Bohr és la distància fixa de l’electró al nucli» | És la distància més probable a l’1s; l’electró pot ser més a prop o més lluny | Gràfica radial de l’1s: màxim a 1 a₀ i corba ampla |
| «El 2s és un 1s més gran» | El 2s té un node radial i una part interna de signe contrari | «Tall · Meitat» i «Nodes radials» al 2s |
| «Un subnivell d ple té forma de flor» | La suma de les cinc orientacions és esfèrica | m «tots» a Densitat |
| «Els orbitals d’un àtom pesant són com els de l’hidrogen» | El nucli atreu més i els electrons interns apantallen: cada orbital té la seua mida | Vista Àtom, «Escala · H», i la llista de Z_ef |

## Simplificacions que convé conèixer

1. **Un electró, sense relativitat.** La vista Orbital és la solució exacta d’un electró i un nucli fix de càrrega Z, sense espín-òrbita ni correccions relativistes. Per això l’energia només depèn de *n*.
2. **Orbitals reals, no complexos.** Es dibuixen les combinacions reals (pₓ, d_xy…) dels harmònics esfèrics amb +m i −m. Els orbitals amb m definit (complexos) no tenen estos lòbuls: es veuran en una versió posterior.
3. **La vista Àtom és aproximada.** Cada electró es descriu amb un orbital de tipus Slater: la part angular de l’hidrogen i una part radial amb una càrrega efectiva. Reproduïx bé la mida i les capes, però un orbital de Slater no té nodes radials. El tauler ho marca com a «aproximat».
4. **Dos jocs de Z_ef.** Les regles de Slater són empíriques i senzilles; els valors de Clementi-Raimondi surten de càlculs més precisos. El radi atòmic que es dibuixa és el calculat per Clementi, Raimondi i Reinhardt, que no coincidix amb els radis d’enllaç de les taules.
5. **Isosuperfície d’un percentatge.** El 90 % és una convenció. Amb un altre valor l’orbital es veu més gran o més petit, però la forma és la mateixa.
6. **Punts amb vida limitada.** Si no s’acumulen, cada punt dura uns segons perquè el núvol no se saturi. Són posicions sortejades d’una en una, no una pel·lícula de l’electró.

## Fitxa d’activitats de l’alumnat

La [fitxa d’activitats](https://simulaciencia.es/va/fitxes/orbitales/) seguix l’esquema prediu, observa i explica. Cada activitat enllaça amb el visor ja preparat, així que funciona a l’aula d’informàtica, amb tauletes o com a tasca a casa. Es descarrega en Word i LibreOffice per adaptar-la.

| Curs | Activitats | Durada orientativa |
| --- | --- | --- |
| Química de 2n de Batxillerat | Activitats 1 a 6 i Aplica el que has après | Una sessió de 50–55 minuts |
| Física i Química de 1r de Batxillerat | Activitats 1, 2 i 4, i Aplica el que has après (1 i 2) | Mitja sessió |

La taula d’«Abans de començar» recull sis idees prèvies. Convé no corregir-la al principi: l’alumnat hi torna a «Revisa les teues idees».

### Solucions

| Apartat | Solució |
| --- | --- |
| Abans de començar | a) Falsa: no hi ha trajectòria; cada punt és una posició mesurada (activitat 1). b) Falsa: la superfície conté un percentatge i a fora la probabilitat no és zero (activitat 1). c) Falsa: el color és el signe de ψ (activitat 3). d) Falsa: és la distància més probable, no l’única (activitat 2). e) Falsa: el 2s té un node radial i una part interna (activitat 2). f) Falsa: amb més càrrega nuclear l’orbital s’encongix (activitat 5) |
| Activitat 1 | Els punts aparixen a l’atzar, més junts a prop del nucli, sense camí entre l’un i l’altre. En acumular-los surt un núvol esfèric, dens al centre. La superfície del 90 % creix en passar a 99 %: l’orbital no té vora, la superfície és una elecció |
| Activitat 2 | 1s: màxim a 1,00 a₀ (52,9 pm), sense nodes, −13,6 eV. 2s: màxim a 5,24 a₀, un node radial a 2,00 a₀, −3,40 eV. 3s: màxim a 13,1 a₀, dos nodes (1,90 i 7,10 a₀), −1,51 eV. En pujar n l’orbital creix, l’energia s’acosta a 0 i hi ha n − 1 nodes radials. El màxim de l’1s coincidix amb el radi de Bohr, però la corba és ampla |
| Activitat 3 | 2p: un pla nodal i dos lòbuls de signe contrari; 0 nodes radials i 1 angular (total 1). 3p: 1 radial i 1 angular (total 2). 3d: dos plans (o dos cons al 3d_z²); 0 radials i 2 angulars (total 2). Nodes radials n − l − 1 i angulars l; en total n − 1. A Densitat els dos lòbuls del p són iguals: el color era el signe de ψ, no una càrrega |
| Activitat 4 | Tres orientacions p, cinc d i set f (2l + 1). Amb «tots» a Densitat la suma és esfèrica. Per això hi caben 6, 10 i 14 electrons: dos per orbital (Pauli) |
| Activitat 5 | H: 1 a₀ i −13,6 eV. He⁺: 0,500 a₀ i −54,4 eV. Li²⁺: 0,333 a₀ i −122 eV. El radi es dividix per Z i l’energia es multiplica per Z²: el nucli atreu més l’electró |
| Activitat 6 | Al potassi el 4s té Z_ef = 2,20 (Slater) i l’1s, 18,7: els electrons interns apantallen el nucli. La distribució radial té quatre màxims, un per capa (K, L, M, N). El 4s arriba molt més lluny que la resta i marca la mida de l’àtom (radi calculat 243 pm). A l’hidrogen el 4s tindria el màxim a 24,6 a₀ (1303 pm); al potassi és a 6,22 a₀ amb Slater i a 4,58 a₀ amb Clementi-Raimondi |
| Aplica el que has après | 1) 4f: n = 4, l = 3; 0 nodes radials i 3 angulars; 7 orientacions. 2) 3p: 1 node radial i 1 angular; −1,51 eV a l’hidrogen. 3) El 2s del Li²⁺ (Z = 3): radi més probable 5,24/3 ≈ 1,75 a₀ i energia −3,40 · 9 ≈ −30,6 eV. 4) Perquè els electrons interns apantallen: l’electró 3s del sodi sent una càrrega efectiva de 2,20, no d’11 |
