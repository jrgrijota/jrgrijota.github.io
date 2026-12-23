// Única fuente de verdad del catálogo.
// La web NO descarga ni copia los archivos de las simulaciones: cada `url`
// apunta directamente a su despliegue independiente en GitHub Pages.
//
// `en`, `ca`, `va`, `eu`, `gl`, `pt`: título y descripción en inglés, catalán, valenciano, euskera, gallego y portugués de Brasil,
//            para /en/, /ca/, /eu/ y /gl/ (la simulación se abre con ?lang=en, ca, eu o gl).
// `courses`: cursos en los que la guía docente la propone como uso principal o
//            aplicación (no los de uso o repaso puntual). Alimentan el filtro.
// `responsive`: true  -> la simulación adapta su propio layout (móvil/tablet);
//                        el iframe ocupa el 100% y ella se reorganiza sola.
//               false -> layout rígido (~1270px); el Modo Laboratorio la escala
//                        proporcionalmente para encuadrarla sin recortes.
// `params`:  parámetros que la página de la simulación pasa de su dirección a la
//            simulación, para abrirla ya preparada (fichas del alumnado, guiones).
// `kind`:    'practica' para las prácticas de laboratorio simuladas (filtro «Tipo»,
//            su guion del alumnado en guiones/<nombre>.md); sin él, simulación.
// `langs`:   idiomas en los que está; sin él, en todos. Fuera de ellos no aparece
//            en el catálogo ni tiene página. (Ahora todas están en los cinco.)
export const simulations = [
  {
    id: 'sim-arquimedes',
    title: 'Principio de Arquímedes',
    description:
      "Suelta un bloque en un depósito: mira cuánto líquido aparta, de dónde sale el empuje y por qué flota o se hunde, con valores libres o con materiales y líquidos reales.",
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-arquimedes/',
    responsive: true,
    params: ['modo', 'masa', 'volumen', 'densidad', 'material', 'liquido', 'fuerzas', 'presion', 'retos', 'tema'],
    courses: ['3ESO', '4ESO'],
    en: {
      title: "Archimedes' Principle",
      description:
      "Drop a block into a tank: see how much liquid it displaces, where upthrust comes from and why it floats or sinks, with free values or real materials and liquids.",
    },
    ca: {
      title: "Principi d'Arquimedes",
      description:
      "Deixa caure un bloc en un dipòsit: mira quant líquid desplaça, d'on surt l'empenta i per què sura o s'enfonsa, amb valors lliures o amb materials i líquids reals.",
    },
    va: {
      title: "Principi d'Arquimedes",
      description:
      "Deixa caure un bloc en un dipòsit: mira quant líquid desplaça, d'on surt l'empenta i per què sura o s'enfonsa, amb valors lliures o amb materials i líquids reals.",
    },
    pt: {
      title: "Princípio de Arquimedes",
      description:
        "Solte um bloco num tanque: veja quanto líquido ele desloca, de onde vem o empuxo e por que flutua ou afunda, com valores livres ou com materiais e líquidos reais.",
    },
    eu: {
      title: 'Arkimedesen printzipioa',
      description:
      "Bota bloke bat depositu batera: ikusi zenbat likido desplazatzen duen, nondik datorren bultzada eta zergatik flotatzen edo hondoratzen den, balio libreekin edo benetako material eta likidoekin.",
    },
    gl: {
      title: 'Principio de Arquímedes',
      description:
      "Solta un bloque nun depósito: mira canto líquido despraza, de onde sae o empuxe e por que flota ou se afunde, con valores libres ou con materiais e líquidos reais.",
    },
  },
  {
    id: 'sim-densidad',
    title: 'Densidad',
    description:
      'Masa, volumen y densidad: compara materiales como el corcho, el agua o el plomo, mira cuánta masa tiene cada litro y compruébalo con una balanza de brazos.',
    tags: ['Física', 'Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-densidad/',
    responsive: true,
    params: ['modo', 'material', 'volumen', 'masa', 'comparar', 'a', 'b', 'valor', 'retos', 'tema'],
    courses: ['2ESO', '3ESO', '4ESO'],
    en: {
      title: 'Density',
      description:
        'Mass, volume and density: compare materials such as cork, water or lead, see how much mass each litre has and check it on a two-pan balance.',
    },
    ca: {
      title: 'Densitat',
      description:
        "Massa, volum i densitat: compara materials com el suro, l'aigua o el plom, mira quanta massa té cada litre i comprova-ho amb una balança de braços.",
    },
    va: {
      title: 'Densitat',
      description:
        "Massa, volum i densitat: compara materials com el suro, l'aigua o el plom, mira quanta massa té cada litre i comprova-ho amb una balança de braços.",
    },
    pt: {
      title: "Densidade",
      description:
        "Massa, volume e densidade: compare materiais como a cortiça, a água ou o chumbo, veja quanta massa tem cada litro e confira numa balança de dois pratos.",
    },
    eu: {
      title: 'Dentsitatea',
      description:
        'Masa, bolumena eta dentsitatea: alderatu kortxoa, ura edo beruna, ikusi litro bakoitzak zenbat masa duen eta egiaztatu beso-balantza batekin.',
    },
    gl: {
      title: 'Densidade',
      description:
        'Masa, volume e densidade: compara materiais como a cortiza, a auga ou o chumbo, mira canta masa ten cada litro e compróbao cunha balanza de brazos.',
    },
  },
  {
    id: 'sim-espectros',
    title: 'Espectros atómicos',
    description:
      "Una lámpara, un cañón de electrones y un tubo de gas con prisma y espectroscopio: descubre cómo el átomo de Bohr absorbe y emite solo unos colores, la huella de cada elemento.",
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-espectros/',
    responsive: true,
    params: ['modo', 'elemento', 'luz', 'onda', 'fotones', 'flujo', 'energia', 'disparo', 'voltaje', 'densidad', 'retos', 'tema'],
    courses: ['4ESO', '1BACH', '2BACH'],
    en: {
      title: 'Atomic Spectra',
      description:
      "A lamp, an electron gun and a gas tube with a prism and spectroscope: see how Bohr's atom absorbs and emits only certain colours, the fingerprint of each element.",
    },
    ca: {
      title: 'Espectres atòmics',
      description:
      "Una làmpada, un canó d’electrons i un tub de gas amb prisma i espectroscopi: descobreix com l’àtom de Bohr absorbeix i emet només uns colors, l’empremta de cada element.",
    },
    va: {
      title: 'Espectres atòmics',
      description:
      "Una làmpada, un canó d’electrons i un tub de gas amb prisma i espectroscopi: descobrix com l’àtom de Bohr absorbix i emet només uns colors, l’empremta de cada element.",
    },
    pt: {
      title: "Espectros atômicos",
      description:
        "Uma lâmpada, um canhão de elétrons e um tubo de gás com prisma e espectroscópio: descubra como o átomo de Bohr absorve e emite só algumas cores, a impressão digital de cada elemento.",
    },
    eu: {
      title: 'Espektro atomikoak',
      description:
      "Lanpara bat, elektroi-kanoi bat eta gas-hodi bat, prismarekin eta espektroskopioarekin: ikusi nola xurgatzen eta igortzen dituen Bohrren atomoak kolore jakin batzuk bakarrik, elementu bakoitzaren hatz-marka.",
    },
    gl: {
      title: 'Espectros atómicos',
      description:
      "Unha lámpada, un canón de electróns e un tubo de gas con prisma e espectroscopio: descubre como o átomo de Bohr absorbe e emite só unhas cores, a pegada de cada elemento.",
    },
  },
  {
    id: 'sim-gases',
    title: 'Cinética de gases',
    description:
      "Mira por dentro un globo y un cilindro con émbolo: las moléculas chocan contra las paredes y esos choques son la presión. Comprueba las leyes de Boyle, Charles, Gay-Lussac y Avogadro.",
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-gases/',
    responsive: true,
    params: ['recipiente', 'moleculas', 'particulas', 'temperatura', 'volumen', 'grafica', 'retos', 'tema'],
    courses: ['2ESO', '3ESO', '4ESO'],
    en: {
      title: 'Kinetic Theory of Gases',
      description:
      "Look inside a balloon and a cylinder with a piston: the molecules hit the walls and those collisions are the pressure. Test Boyle's, Charles's, Gay-Lussac's and Avogadro's laws.",
    },
    ca: {
      title: 'Cinètica dels gasos',
      description:
      "Mira per dins un globus i un cilindre amb èmbol: les molècules xoquen contra les parets i aquests xocs són la pressió. Comprova les lleis de Boyle, Charles, Gay-Lussac i Avogadro.",
    },
    va: {
      title: 'Cinètica dels gasos',
      description:
      "Mira per dins un globus i un cilindre amb èmbol: les molècules xoquen contra les parets i estos xocs són la pressió. Comprova les lleis de Boyle, Charles, Gay-Lussac i Avogadro.",
    },
    pt: {
      title: "Teoria cinética dos gases",
      description:
        "Olhe por dentro um balão e um cilindro com êmbolo: as moléculas colidem com as paredes e essas colisões são a pressão. Verifique as leis de Boyle, Charles, Gay-Lussac e Avogadro.",
    },
    eu: {
      title: 'Gasen zinetika',
      description:
      "Begiratu puxika baten eta enbolodun zilindro baten barrura: molekulek hormen kontra egiten dute talka eta talka horiek dira presioa. Egiaztatu Boyle, Charles, Gay-Lussac eta Avogadroren legeak.",
    },
    gl: {
      title: 'Cinética dos gases',
      description:
      "Mira por dentro un globo e un cilindro con émbolo: as moléculas chocan contra as paredes e eses choques son a presión. Comproba as leis de Boyle, Charles, Gay-Lussac e Avogadro.",
    },
  },
  {
    id: 'sim-modelos',
    title: 'Modelos atómicos',
    description:
      "Repite el experimento de Geiger y Marsden: lanza partículas α contra una lámina de metal y mira cómo sus destellos obligaron a pasar del modelo de Thomson al de Rutherford.",
    tags: ['Física', 'Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-modelos/',
    responsive: true,
    params: ['modelo', 'vista', 'z', 'lanzamiento', 'ritmo', 'velocidad', 'emision', 'retos', 'tema'],
    courses: ['2ESO', '3ESO', '4ESO', '2BACH'],
    en: {
      title: 'Atomic Models',
      description:
      "Repeat Geiger and Marsden's experiment: fire α particles at a metal foil and see how their flashes forced scientists to move from Thomson's model to Rutherford's.",
    },
    ca: {
      title: 'Models atòmics',
      description:
      "Repeteix l'experiment de Geiger i Marsden: llança partícules α contra una làmina de metall i mira com els seus espurneigs van obligar a passar del model de Thomson al de Rutherford.",
    },
    va: {
      title: 'Models atòmics',
      description:
      "Repetix l'experiment de Geiger i Marsden: llança partícules α contra una làmina de metall i mira com els seus espurneigs van obligar a passar del model de Thomson al de Rutherford.",
    },
    pt: {
      title: "Modelos atômicos",
      description:
        "Repita o experimento de Geiger e Marsden: lance partículas α contra uma lâmina de metal e veja como seus lampejos obrigaram a passar do modelo de Thomson ao de Rutherford.",
    },
    eu: {
      title: 'Eredu atomikoak',
      description:
      "Errepikatu Geigerren eta Marsdenen esperimentua: jaurti α partikulak metalezko xafla baten kontra eta ikusi nola behartu zuten haien distirek Thomsonen ereditik Rutherforden eredura igarotzera.",
    },
    gl: {
      title: 'Modelos atómicos',
      description:
      "Repite o experimento de Geiger e Marsden: lanza partículas α contra unha lámina de metal e mira como os seus chiscos obrigaron a pasar do modelo de Thomson ao de Rutherford.",
    },
  },
  {
    id: 'sim-velocidad-reaccion',
    title: 'Velocidad de reacción',
    description:
      "Cómo afectan temperatura, concentración, catalizador y forma de las moléculas a la rapidez de una reacción, con carreras de comparación y un modo choque que muestra por qué hacen falta energía y orientación.",
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-velocidad-reaccion/',
    responsive: true,
    params: ['modo', 'comparar', 'temperatura', 'catalizador', 'a', 'b', 'izquierda', 'derecha', 'energia', 'retos', 'tema'],
    courses: ['3ESO', '4ESO', '2BACH'],
    en: {
      title: 'Reaction Rate',
      description:
      "How temperature, concentration, catalysts and molecule shape change reaction rate, with comparison races and a collision mode showing why particles need enough energy and the right orientation.",
    },
    ca: {
      title: 'Velocitat de reacció',
      description:
      "Com afecten la temperatura, la concentració, el catalitzador i la forma de les molècules a la rapidesa d'una reacció, amb curses de comparació i un mode xoc que mostra per què calen energia i orientació.",
    },
    va: {
      title: 'Velocitat de reacció',
      description:
      "Com afecten la temperatura, la concentració, el catalitzador i la forma de les molècules a la rapidesa d'una reacció, amb curses de comparació i un mode xoc que mostra per què calen energia i orientació.",
    },
    pt: {
      title: "Velocidade de reação",
      description:
        "Como a temperatura, a concentração, o catalisador e a forma das moléculas afetam a rapidez de uma reação, com corridas de comparação e um modo colisão que mostra por que são necessárias energia e orientação.",
    },
    eu: {
      title: 'Erreakzio-abiadura',
      description:
      "Tenperaturak, kontzentrazioak, katalizatzaileak eta molekulen formak erreakzio-abiaduran duten eragina, konparazio-lasterketekin eta talka-moduarekin: zergatik behar diren energia eta orientazio egokia.",
    },
    gl: {
      title: 'Velocidade de reacción',
      description:
      "Como afectan a temperatura, a concentración, o catalizador e a forma das moléculas á rapidez dunha reacción, con carreiras de comparación e un modo choque que amosa por que fan falta enerxía e orientación.",
    },
  },
  {
    id: 'sim-atomo-real',
    title: 'El átomo por dentro',
    description:
      "Construye átomos con protones, neutrones y electrones: descubre qué es un elemento, un isótopo o un ion, mira un núcleo radiactivo transformarse y compara el núcleo con el átomo a escala real.",
    tags: ['Física', 'Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-atomo-real/',
    responsive: true,
    params: ['p', 'n', 'e', 'a', 'escala', 'aumento', 'electrones', 'vista', 'elemento', 'zoom', 'retos', 'tema'],
    courses: ['2ESO', '3ESO', '4ESO', '2BACH'],
    en: {
      title: 'Inside the Atom',
      description:
      "Build atoms from protons, neutrons and electrons: find out what makes an element, an isotope or an ion, watch a radioactive nucleus transform and compare the nucleus with the atom at real scale.",
    },
    ca: {
      title: "L'àtom per dins",
      description:
      "Construeix àtoms amb protons, neutrons i electrons: descobreix què és un element, un isòtop o un ió, mira com es transforma un nucli radioactiu i compara el nucli amb l'àtom a escala real.",
    },
    va: {
      title: "L'àtom per dins",
      description:
      "Construïx àtoms amb protons, neutrons i electrons: descobrix què és un element, un isòtop o un ió, mira com es transforma un nucli radioactiu i compara el nucli amb l'àtom a escala real.",
    },
    pt: {
      title: "O átomo por dentro",
      description:
        "Construa átomos com prótons, nêutrons e elétrons: descubra o que é um elemento, um isótopo ou um íon, veja um núcleo radioativo se transformar e compare o núcleo com o átomo em escala real.",
    },
    eu: {
      title: 'Atomoa barrutik',
      description:
      "Eraiki atomoak protoiekin, neutroiekin eta elektroiekin: aurkitu zer den elementu, isotopo edo ioi bat, ikusi nola eraldatzen den nukleo erradioaktibo bat eta konparatu nukleoa atomoarekin benetako eskalan.",
    },
    gl: {
      title: 'O átomo por dentro',
      description:
      "Constrúe átomos con protóns, neutróns e electróns: descubre que é un elemento, un isótopo ou un ión, mira como se transforma un núcleo radioactivo e compara o núcleo co átomo a escala real.",
    },
  },
  {
    id: 'sim-configuracion-electronica',
    title: 'Configuración electrónica',
    description:
      'Llena un átomo electrón a electrón en una escalera de energía y mira cómo se colorea la tabla periódica; con las reglas de menor energía, Hund y Pauli, iones y excepciones reales.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-configuracion-electronica/',
    responsive: true,
    params: ['modo', 'z', 'elemento', 'carga', 'vista', 'lento', 'ver', 'atomo', 'retos', 'tema'],
    courses: ['4ESO', '1BACH', '2BACH'],
    en: {
      title: 'Electron Configuration',
      description:
        'Fill an atom electron by electron on an energy ladder and watch the periodic table colour in; with the lowest-energy, Hund and Pauli rules, ions and real exceptions.',
    },
    ca: {
      title: 'Configuració electrònica',
      description:
        'Omple un àtom electró a electró en una escala d’energia i mira com s’acoloreix la taula periòdica; amb les regles de menor energia, Hund i Pauli, ions i excepcions reals.',
    },
    va: {
      title: 'Configuració electrònica',
      description:
        'Omple un àtom electró a electró en una escala d’energia i mira com s’acolorix la taula periòdica; amb les regles de menor energia, Hund i Pauli, ions i excepcions reals.',
    },
    pt: {
      title: "Configuração eletrônica",
      description:
        "Preencha um átomo elétron por elétron numa escada de energia e veja a tabela periódica se colorir; com as regras de menor energia, de Hund e de Pauli, íons e exceções reais.",
    },
    eu: {
      title: 'Konfigurazio elektronikoa',
      description:
        'Bete atomo bat elektroiz elektroi energia-eskailera batean eta ikusi nola koloreztatzen den taula periodikoa; energia txikieneko, Hunden eta Pauliren arauekin, ioiekin eta benetako salbuespenekin.',
    },
    gl: {
      title: 'Configuración electrónica',
      description:
        'Enche un átomo electrón a electrón nunha escada de enerxía e mira como se colorea a táboa periódica; coas regras de menor enerxía, Hund e Pauli, ións e excepcións reais.',
    },
  },
  {
    id: 'sim-orbitales',
    title: 'Orbitales atómicos',
    description:
      'Visor de orbitales calculados, no dibujados: isosuperficie con la fase, densidad o puntos sorteados con |ψ|², cortes con nodos y gráficas radiales. Del 1s al 6f y los átomos de H a Kr.',
    tags: ['Química', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-orbitales/',
    responsive: true,
    params: ['vista', 'nivel', 'n', 'l', 'k', 'Z', 'rep', 'p', 'exp', 'fase', 'ejes', 'nodos', 'fondo', 'corte', 'plano', 'cs', 'curvas', 'yaw', 'pitch', 'zoom', 'el', 'sub', 'ka', 'zef', 'esc', 'acum'],
    courses: ['1BACH', '2BACH'],
    en: {
      title: 'Atomic Orbitals',
      description:
        'A viewer of orbitals that are calculated, not drawn: isosurface with phase, density or points sampled from |ψ|², cuts showing nodes and radial plots. From 1s to 6f, and atoms from H to Kr.',
    },
    ca: {
      title: 'Orbitals atòmics',
      description:
        'Visor d’orbitals calculats, no dibuixats: isosuperfície amb la fase, densitat o punts sortejats amb |ψ|², talls amb els nodes i gràfiques radials. De l’1s al 6f i els àtoms d’H a Kr.',
    },
    va: {
      title: 'Orbitals atòmics',
      description:
        'Visor d’orbitals calculats, no dibuixats: isosuperfície amb la fase, densitat o punts sortejats amb |ψ|², talls amb els nodes i gràfiques radials. De l’1s al 6f i els àtoms d’H a Kr.',
    },
    pt: {
      title: "Orbitais atômicos",
      description:
        "Visualizador de orbitais calculados, não desenhados: isossuperfície com a fase, densidade ou pontos sorteados com |ψ|², cortes com nós e gráficos radiais. Do 1s ao 6f e os átomos de H a Kr.",
    },
    eu: {
      title: 'Orbital atomikoak',
      description:
        'Kalkulatutako orbitalen ikustailea, ez marraztuak: isogainazala fasearekin, dentsitatea edo |ψ|²-rekin zozketatutako puntuak, nodoak erakusten dituzten ebakidurak eta grafiko erradialak. 1s-tik 6f-ra, eta H-tik Kr-ra bitarteko atomoak.',
    },
    gl: {
      title: 'Orbitais atómicos',
      description:
        'Visor de orbitais calculados, non debuxados: isosuperficie coa fase, densidade ou puntos sorteados con |ψ|², cortes cos nós e gráficas radiais. Do 1s ao 6f e os átomos de H a Kr.',
    },
  },
  {
    id: 'sim-isomeros',
    title: 'Isómeros',
    description:
      'Compara dos isómeros fila a fila: modelo 3D de geometría calculada y fórmulas semidesarrollada, desarrollada y esquemática. Isomería de cadena, posición y función, cis-trans y enantiómeros.',
    tags: ['Química', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-isomeros/',
    responsive: true,
    params: ['f', 'a', 'b', 'dif', 'sup', 'pol', 'modelo', 'modo', 'ea', 'eb'],
    courses: ['1BACH', '2BACH'],
    en: {
      title: 'Isomers',
      description:
        'Compare two isomers row by row: 3D model with calculated geometry and condensed, displayed and skeletal formulas. Chain, position and functional group isomerism, cis-trans isomers and enantiomers.',
    },
    ca: {
      title: 'Isòmers',
      description:
        'Compara dos isòmers fila a fila: model 3D de geometria calculada i fórmules semidesenvolupada, desenvolupada i esquelètica. Isomeria de cadena, posició i funció, cis-trans i enantiòmers.',
    },
    va: {
      title: 'Isòmers',
      description:
        'Compara dos isòmers fila a fila: model 3D de geometria calculada i fórmules semidesenvolupada, desenvolupada i esquelètica. Isomeria de cadena, posició i funció, cis-trans i enantiòmers.',
    },
    pt: {
      title: "Isômeros",
      description:
        "Compare dois isômeros linha a linha: modelo 3D com geometria calculada e fórmulas condensada, estrutural plana e de bastão. Isomeria de cadeia, posição e função, cis-trans e enantiômeros.",
    },
    eu: {
      title: 'Isomeroak',
      description:
        'Konparatu bi isomero errenkadaz errenkada: geometria kalkulatuko 3D eredua eta formula erdigaratua, garatua eta eskeletikoa. Kate-, posizio- eta funtzio-isomeria, cis-trans isomeroak eta enantiomeroak.',
    },
    gl: {
      title: 'Isómeros',
      description:
        'Compara dous isómeros fila a fila: modelo 3D de xeometría calculada e fórmulas semidesenvolta, desenvolta e esquelética. Isomería de cadea, posición e función, cis-trans e enantiómeros.',
    },
  },
  {
    id: 'sim-enlaces-quimicos',
    title: 'Enlaces químicos',
    description:
      "Enlace iónico, covalente y metálico: forma enlaces átomo a átomo, mira la red del cristal y pon a prueba la sustancia: conducir, empujar, deformar o calentar. Con retos y álbum de compuestos.",
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-enlaces-quimicos/',
    responsive: true,
    params: ['modo', 'a', 'b', 'c', 'metal', 'cristal', 'retos', 'tema'],
    courses: ['3ESO', '4ESO', '1BACH'],
    en: {
      title: 'Chemical Bonding',
      description:
      "Ionic, covalent and metallic bonding: build bonds atom by atom, look at the crystal lattice and test the substance by conducting, pushing, deforming or heating it. With challenges and a compound album.",
    },
    ca: {
      title: 'Enllaços químics',
      description:
      "Enllaç iònic, covalent i metàl·lic: forma enllaços àtom a àtom, mira la xarxa del cristall i posa a prova la substància: conduir, empènyer, deformar o escalfar. Amb reptes i àlbum de compostos.",
    },
    va: {
      title: 'Enllaços químics',
      description:
      "Enllaç iònic, covalent i metàl·lic: forma enllaços àtom a àtom, mira la xarxa del cristall i posa a prova la substància: conduir, empènyer, deformar o escalfar. Amb reptes i àlbum de compostos.",
    },
    pt: {
      title: "Ligações químicas",
      description:
        "Ligação iônica, covalente e metálica: forme ligações átomo por átomo, veja a rede do cristal e ponha a substância à prova: conduzir, empurrar, deformar ou aquecer. Com desafios e álbum de compostos.",
    },
    eu: {
      title: 'Lotura kimikoak',
      description:
      "Lotura ionikoa, kobalentea eta metalikoa: sortu loturak atomoz atomo, ikusi kristalaren sarea eta probatu substantzia: eroan, bultzatu, deformatu edo berotu. Erronkekin eta konposatuen albumarekin.",
    },
    gl: {
      title: 'Enlaces químicos',
      description:
      "Enlace iónico, covalente e metálico: forma enlaces átomo a átomo, mira a rede do cristal e pon a proba a substancia: conducir, empurrar, deformar ou quentar. Con retos e álbum de compostos.",
    },
  },
  {
    id: 'sim-orbitas',
    title: 'Órbitas y gravitación',
    description:
      "Dispara la bala de Newton hasta ponerla en órbita y recorre las leyes de Kepler, el Sistema Solar y las estrellas dobles, con gráficas, ritmo de tiempo y retos.",
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-orbitas/',
    responsive: true,
    params: ['modo', 'velocidad', 'ejemplo', 'estela', 'ley', 'a', 'e', 'tierra', 'planeta', 'zoom', 'm1', 'm2', 'separacion', 'flechas', 'ritmo', 't', 'pausa', 'vectores', 'rotulos', 'retos', 'tema'],
    courses: ['3ESO', '4ESO', '1BACH', '2BACH'],
    en: {
      title: 'Orbits and Gravitation',
      description:
      "Fire Newton's cannonball until it orbits, then explore Kepler's laws, the Solar System and binary stars, with graphs, a time rate control and challenges.",
    },
    ca: {
      title: 'Òrbites i gravitació',
      description:
      "Dispara la bala de Newton fins a posar-la en òrbita i recorre les lleis de Kepler, el Sistema Solar i les estrelles binàries, amb gràfiques, ritme de temps i reptes.",
    },
    va: {
      title: 'Òrbites i gravitació',
      description:
      "Dispara la bala de Newton fins a posar-la en òrbita i recorre les lleis de Kepler, el Sistema Solar i les estrelles binàries, amb gràfiques, ritme de temps i reptes.",
    },
    pt: {
      title: "Órbitas e gravitação",
      description:
        "Dispare a bala de canhão de Newton até colocá-la em órbita e percorra as leis de Kepler, o Sistema Solar e as estrelas duplas, com gráficos, ritmo do tempo e desafios.",
    },
    eu: {
      title: 'Orbitak eta grabitazioa',
      description:
      "Jaurti Newtonen bala orbitan jarri arte eta ibili Keplerren legeetatik, Eguzki Sistematik eta izar bitarretatik, grafikoekin, denbora-erritmoarekin eta erronkekin.",
    },
    gl: {
      title: 'Órbitas e gravitación',
      description:
      "Dispara a bala de Newton ata poñela en órbita e percorre as leis de Kepler, o Sistema Solar e as estrelas binarias, con gráficas, ritmo de tempo e retos.",
    },
  },
  {
    id: 'sim-cambios-estado',
    title: 'Cambios de estado',
    description:
      'Calienta y enfría una sustancia viendo sus partículas y su curva de calentamiento, y mira con el diagrama de fases por qué el agua hierve a unos 72 °C en el Everest.',
    tags: ['Física', 'Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-cambios-estado/',
    responsive: true,
    params: ['modo', 'sustancia', 'potencia', 'placa', 'uniones', 'estelas', 'temperatura', 'presion', 'retos', 'tema'],
    courses: ['2ESO', '3ESO', '4ESO'],
    en: {
      title: 'Changes of State',
      description:
        'Heat and cool a substance while watching its particles and heating curve, and use the phase diagram to see why water boils at about 72 °C on Everest.',
    },
    ca: {
      title: "Canvis d'estat",
      description:
        "Escalfa i refreda una substància veient-ne les partícules i la corba d'escalfament, i mira amb el diagrama de fases per què l'aigua bull a uns 72 °C a l'Everest.",
    },
    va: {
      title: "Canvis d'estat",
      description:
        "Escalfa i refreda una substància veient-ne les partícules i la corba d'escalfament, i mira amb el diagrama de fases per què l'aigua bull a uns 72 °C a l'Everest.",
    },
    pt: {
      title: "Mudanças de estado físico",
      description:
        "Aqueça e resfrie uma substância vendo suas partículas e sua curva de aquecimento, e veja no diagrama de fases por que a água ferve a uns 72 °C no Everest.",
    },
    eu: {
      title: 'Egoera-aldaketak',
      description:
        'Berotu eta hoztu substantzia bat haren partikulak eta berotze-kurba ikusiz, eta aztertu fase-diagramarekin zergatik irakiten duen urak 72 °C-an Everesten.',
    },
    gl: {
      title: 'Cambios de estado',
      description:
        'Quenta e arrefría unha substancia vendo as súas partículas e a curva de quecemento, e descobre co diagrama de fases por que a auga ferve a uns 72 °C no Everest.',
    },
  },
  {
    id: 'sim-ajuste-reaccion',
    title: 'Ajuste de reacciones',
    description:
      'Ajusta ecuaciones viendo cómo se reordenan los átomos, comprueba en una balanza las leyes de Lavoisier y Proust y halla el reactivo limitante y el rendimiento.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-ajuste-reaccion/',
    responsive: true,
    params: ['modo', 'reaccion', 'escala', 'recuento', 'reactivo1', 'reactivo2', 'rendimiento'],
    courses: ['3ESO', '4ESO', '1BACH'],
    en: {
      title: 'Balancing Equations',
      description:
        "Balance equations by watching the atoms rearrange, check Lavoisier's and Proust's laws on a balance, and discover the limiting reactant and the yield.",
    },
    ca: {
      title: 'Ajust de reaccions',
      description:
        "Ajusta equacions veient com es reordenen els àtoms, comprova amb una balança les lleis de Lavoisier i Proust, i descobreix el reactiu limitant i el rendiment.",
    },
    va: {
      title: 'Ajust de reaccions',
      description:
        "Ajusta equacions veient com es reordenen els àtoms, comprova amb una balança les lleis de Lavoisier i Proust, i descobrix el reactiu limitant i el rendiment.",
    },
    pt: {
      title: "Balanceamento de reações",
      description:
        "Balanceie equações vendo como os átomos se reorganizam, verifique numa balança as leis de Lavoisier e Proust e encontre o reagente limitante e o rendimento.",
    },
    eu: {
      title: 'Erreakzioen doikuntza',
      description:
        'Doitu ekuazioak atomoen berrantolaketa ikusiz, egiaztatu balantzan Lavoisierren eta Prousten legeak, eta aurkitu erreaktibo mugatzailea eta errendimendua.',
    },
    gl: {
      title: 'Axuste de reaccións',
      description:
        'Axusta ecuacións vendo como se reordenan os átomos, comproba cunha balanza as leis de Lavoisier e Proust, e descobre o reactivo limitante e o rendemento.',
    },
  },
  {
    id: 'sim-energia-mecanica',
    title: 'Energía mecánica',
    description:
      'Montaña rusa y péndulo: mira cómo la energía potencial se convierte en cinética, echa una carrera entre vagonetas de distinta masa y descubre adónde va la energía con rozamiento.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-energia-mecanica/',
    responsive: true,
    params: ['modo', 'perfil', 'altura', 'velocidad', 'masa', 'longitud', 'angulo', 'gravedad', 'rozamiento', 'mu', 'b', 'vector', 'carrera', 'clavo', 'cero', 'posicion', 'lado', 'aire', 'ritmo', 'retos', 'tema'],
    courses: ['3ESO', '4ESO', '1BACH'],
    en: {
      title: 'Mechanical Energy',
      description:
        'Roller coaster and pendulum: watch potential energy turn into kinetic energy, race carts of different mass and find out where the energy goes with friction.',
    },
    ca: {
      title: 'Energia mecànica',
      description:
        "Muntanya russa i pèndol: mira com l'energia potencial es converteix en cinètica, fes una cursa entre vagonetes de massa diferent i descobreix on va l'energia amb fregament.",
    },
    va: {
      title: 'Energia mecànica',
      description:
        "Muntanya russa i pèndol: mira com l'energia potencial es convertix en cinètica, fes una cursa entre vagonetes de massa diferent i descobrix on va l'energia amb fregament.",
    },
    pt: {
      title: "Energia mecânica",
      description:
        "Montanha-russa e pêndulo: veja como a energia potencial se transforma em cinética, faça uma corrida entre carrinhos de massas diferentes e descubra para onde vai a energia com atrito.",
    },
    eu: {
      title: 'Energia mekanikoa',
      description:
        'Mendi errusiarra eta pendulua: ikusi nola bihurtzen den energia potentziala zinetiko, egin lasterketa bat masa desberdineko bagoneten artean eta aurkitu energia nora doan marruskadurarekin.',
    },
    gl: {
      title: 'Enerxía mecánica',
      description:
        'Montaña rusa e péndulo: mira como a enerxía potencial se converte en cinética, fai unha carreira entre vagonetas de distinta masa e descobre onde vai a enerxía con rozamento.',
    },
  },
  {
    id: 'sim-circuitos',
    title: 'Circuitos eléctricos',
    description:
      "Fuente de alimentación, bombillas o resistencias, amperímetros y voltímetro: comprueba la ley de Ohm, compara serie y paralelo y mira cómo se mueven los electrones dentro del cable.",
    tags: ['Física', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-circuitos/',
    responsive: true,
    params: ['modo', 'voltaje', 'r', 'receptores', 'r1', 'r2', 'r3', 'quitar', 'interruptor', 'receptor', 'vista', 'electrones', 'tema', 'retos'],
    courses: ['2ESO', '3ESO'],
    en: {
      title: 'Electric Circuits',
      description:
      "Power supply, bulbs or resistors, ammeters and a voltmeter: check Ohm's law, compare series and parallel and watch how the electrons move inside the wire.",
    },
    ca: {
      title: 'Circuits elèctrics',
      description:
      "Font d'alimentació, bombetes o resistències, amperímetres i voltímetre: comprova la llei d'Ohm, compara sèrie i paral·lel i mira com es mouen els electrons dins del cable.",
    },
    va: {
      title: 'Circuits elèctrics',
      description:
      "Font d'alimentació, bombetes o resistències, amperímetres i voltímetre: comprova la llei d'Ohm, compara sèrie i paral·lel i mira com es mouen els electrons dins del cable.",
    },
    pt: {
      title: "Circuitos elétricos",
      description:
        "Fonte de alimentação, lâmpadas ou resistores, amperímetros e voltímetro: verifique a lei de Ohm, compare série e paralelo e veja como os elétrons se movem dentro do fio.",
    },
    eu: {
      title: 'Zirkuitu elektrikoak',
      description:
      "Elikadura-iturria, bonbillak edo erresistentziak, amperemetroak eta voltmetroa: egiaztatu Ohm-en legea, konparatu seriea eta paraleloa eta ikusi nola mugitzen diren elektroiak kablearen barruan.",
    },
    gl: {
      title: 'Circuítos eléctricos',
      description:
      "Fonte de alimentación, lámpadas ou resistencias, amperímetros e voltímetro: comproba a lei de Ohm, compara serie e paralelo e mira como se moven os electróns dentro do cable.",
    },
  },
  {
    id: 'sim-ondas',
    title: 'Ondas',
    description:
      "Cuerda y muelle: distingue ondas transversales y longitudinales, mide amplitud, longitud de onda y período con regla y cronómetro, y comprueba que la onda transporta energía, no materia.",
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-ondas/',
    responsive: true,
    params: ['modo', 'onda', 'amplitud', 'f', 'v', 'ritmo', 'rotulos', 'bach', 'dx', 'retos', 'tema'],
    courses: ['4ESO', '2BACH'],
    en: {
      title: 'Waves',
      description:
      "A string and a spring: tell transverse from longitudinal waves, measure amplitude, wavelength and period with the ruler and the stopwatch, and check that a wave carries energy, not matter.",
    },
    ca: {
      title: 'Ones',
      description:
      "Corda i molla: distingeix ones transversals i longitudinals, mesura amplitud, longitud d'ona i període amb la regla i el cronòmetre, i comprova que l'ona transporta energia, no matèria.",
    },
    va: {
      title: 'Ones',
      description:
      "Corda i molla: distingix ones transversals i longitudinals, mesura amplitud, longitud d'ona i període amb la regla i el cronòmetre, i comprova que l'ona transporta energia, no matèria.",
    },
    pt: {
      title: "Ondas",
      description:
        "Corda e mola: distinga ondas transversais e longitudinais, meça amplitude, comprimento de onda e período com régua e cronômetro, e verifique que a onda transporta energia, não matéria.",
    },
    eu: {
      title: 'Uhinak',
      description:
      "Soka eta malgukia: bereizi zeharkako eta luzetarako uhinak, neurtu anplitudea, uhin-luzera eta periodoa erreglarekin eta kronometroarekin, eta egiaztatu uhinak energia daramala, ez materia.",
    },
    gl: {
      title: 'Ondas',
      description:
      "Corda e resorte: distingue ondas transversais e lonxitudinais, mide amplitude, lonxitude de onda e período coa regra e o cronómetro, e comproba que a onda leva enerxía, non materia.",
    },
  },
  {
    id: 'sim-cinematica',
    title: 'Gráficas del movimiento',
    description:
      "Un coche o una persona en una calle con cinta métrica y sus gráficas x‑t, v‑t y a‑t a la vista: MRU y MRUA, 10 gráficas para copiar, retos ★ y un modo para moverlo tú.",
    tags: ['Física', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-cinematica/',
    responsive: true,
    params: ['modo', 'tipo', 'ejemplo', 'x0', 'v', 'a', 'para', 'reto', 'tramos', 'seguir', 'movil', 'marcas', 'pendiente', 'area', 'anterior', 'pausar', 'vectores', 'velocidad', 'ritmo', 't', 'pausa', 'retos', 'tema'],
    courses: ['2ESO', '3ESO', '4ESO'],
    en: {
      title: 'Motion Graphs',
      description:
      "A car or a person on a street with a tape measure and live x‑t, v‑t and a‑t graphs: uniform and accelerated motion, 10 graphs to copy, ★ challenges and a mode to move it yourself.",
    },
    ca: {
      title: 'Gràfiques del moviment',
      description:
      "Un cotxe o una persona en un carrer amb cinta mètrica i les gràfiques x‑t, v‑t i a‑t a la vista: MRU i MRUA, 10 gràfiques per copiar, reptes ★ i un mode per moure’l tu.",
    },
    va: {
      title: 'Gràfiques del moviment',
      description:
      "Un cotxe o una persona en un carrer amb cinta mètrica i les gràfiques x‑t, v‑t i a‑t a la vista: MRU i MRUA, 10 gràfiques per copiar, reptes ★ i un mode per moure’l tu.",
    },
    pt: {
      title: "Gráficos do movimento",
      description:
        "Um carro ou uma pessoa numa rua com fita métrica e seus gráficos x‑t, v‑t e a‑t à vista: MRU e MRUV, 10 gráficos para reproduzir, desafios ★ e um modo para você mesmo mover.",
    },
    eu: {
      title: 'Mugimenduaren grafikoak',
      description:
      "Auto bat edo pertsona bat metro-zinta duen kale batean, eta haren x‑t, v‑t eta a‑t grafikoak ikusgai: MZU eta MZUA, kopiatzeko 10 grafiko, ★ erronkak eta zuk mugitzeko modua.",
    },
    gl: {
      title: 'Gráficas do movemento',
      description:
      "Un coche ou unha persoa nunha rúa con cinta métrica e as súas gráficas x‑t, v‑t e a‑t á vista: MRU e MRUA, 10 gráficas para copiar, retos ★ e un modo para movelo ti.",
    },
  },
  {
    id: 'sim-caida-libre',
    title: 'Caída libre y tiro parabólico',
    description:
      "Lanza objetos en la Tierra, la Luna, Marte o Júpiter, con y sin aire: estela, vectores, gráficas siempre a la vista y problemas para calcular y comprobar el resultado.",
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-caida-libre/',
    responsive: true,
    params: ['modo', 'h', 'v', 'angulo', 'objeto', 'lugar', 'aire', 'comparar', 'objeto2', 'soltar', 'conservar', 'vectores', 'componentes', 'estela', 'pausa', 'ocultar', 'velocidad', 'ritmo', 'reto', 'retos', 'tema'],
    courses: ['4ESO', '1BACH'],
    en: {
      title: 'Free Fall and Projectile Motion',
      description:
      "Launch objects on Earth, the Moon, Mars or Jupiter, with and without air: trail, vectors, graphs always in view and problems to work out and check your answer.",
    },
    ca: {
      title: 'Caiguda lliure i tir parabòlic',
      description:
      "Llança objectes a la Terra, la Lluna, Mart o Júpiter, amb aire i sense: estela, vectors, gràfiques sempre a la vista i problemes per calcular i comprovar el resultat.",
    },
    va: {
      title: 'Caiguda lliure i tir parabòlic',
      description:
      "Llança objectes a la Terra, la Lluna, Mart o Júpiter, amb aire i sense: estela, vectors, gràfiques sempre a la vista i problemes per calcular i comprovar el resultat.",
    },
    pt: {
      title: "Queda livre e lançamento oblíquo",
      description:
        "Lance objetos na Terra, na Lua, em Marte ou em Júpiter, com e sem ar: rastro, vetores, gráficos sempre à vista e problemas para calcular e conferir o resultado.",
    },
    eu: {
      title: 'Erorketa askea eta jaurtiketa parabolikoa',
      description:
      "Jaurti objektuak Lurrean, Ilargian, Martetan edo Jupiterren, airearekin eta airerik gabe: arrastoa, bektoreak, beti ikusgai dauden grafikoak eta emaitza kalkulatu eta egiaztatzeko problemak.",
    },
    gl: {
      title: 'Caída libre e tiro parabólico',
      description:
      "Lanza obxectos na Terra, na Lúa, en Marte ou en Xúpiter, con aire e sen el: estela, vectores, gráficas sempre á vista e problemas para calcular e comprobar o resultado.",
    },
  },
  {
    id: 'sim-practica-densidad',
    kind: 'practica',
    title: 'Densidad de un sólido',
    description:
      'Práctica de laboratorio: pesa una muestra desconocida, mide su volumen en una probeta, calcula su densidad e identifica el material. Nivel guiado y nivel libre.',
    tags: ['Física', 'Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-practica-densidad/',
    responsive: true,
    params: ['nivel', 'muestra', 'probeta'],
    courses: ['2ESO', '3ESO'],
    en: {
      title: "Density of a solid",
      description:
        "Lab practical: weigh an unknown sample, measure its volume in a measuring cylinder, calculate its density and identify the material. Guided and open levels.",
    },
    ca: {
      title: "Densitat d'un sòlid",
      description:
        "Pràctica de laboratori: pesa una mostra desconeguda, mesura el seu volum en una proveta, calcula la seva densitat i identifica el material. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Densitat d'un sòlid",
      description:
        "Pràctica de laboratori: pesa una mostra desconeguda, mesura el seu volum en una proveta, calcula la seua densitat i identifica el material. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Densidade de um sólido",
      description:
        "Prática de laboratório: pese uma amostra desconhecida, meça seu volume numa proveta, calcule sua densidade e identifique o material. Nível guiado e nível livre.",
    },
    eu: {
      title: "Solido baten dentsitatea",
      description:
        "Laborategiko praktika: pisatu lagin ezezagun bat, neurtu haren bolumena probeta batean, kalkulatu haren dentsitatea eta identifikatu materiala. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Densidade dun sólido",
      description:
        "Práctica de laboratorio: pesa unha mostra descoñecida, mide o seu volume nunha probeta, calcula a súa densidade e identifica o material. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-hooke',
    kind: 'practica',
    title: 'Ley de Hooke',
    description:
      'Práctica de laboratorio: cuelga pesas de un muelle, lee su alargamiento en la regla sin paralaje, dibuja la gráfica F–Δl, halla la constante k y usa el muelle para pesar un objeto misterioso. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-hooke/',
    responsive: true,
    params: ['nivel', 'curso', 'muelle'],
    courses: ['2ESO', '3ESO', '1BACH'],
    en: {
      title: "Hooke's Law",
      description:
        "Lab practical: hang weights from a spring, read its extension on the ruler without parallax, draw the F–Δl graph, find the constant k and use the spring to weigh a mystery object. Guided and open levels.",
    },
    ca: {
      title: "Llei de Hooke",
      description:
        "Pràctica de laboratori: penja pesos d'un moll, llegeix-ne l'allargament a la regla sense paral·laxi, dibuixa la gràfica F–Δl, troba la constant k i fes servir el moll per pesar un objecte misteriós. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Llei de Hooke",
      description:
        "Pràctica de laboratori: penja pesos d'un moll, llegix-ne l'allargament a la regla sense paral·laxi, dibuixa la gràfica F–Δl, troba la constant k i fes servir el moll per pesar un objecte misteriós. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Lei de Hooke",
      description:
        "Prática de laboratório: pendure massas numa mola, leia seu alongamento na régua sem paralaxe, desenhe o gráfico F–Δl, encontre a constante k e use a mola para pesar um objeto misterioso. Nível guiado e nível livre.",
    },
    eu: {
      title: "Hooke-ren legea",
      description:
        "Laborategiko praktika: zintzilikatu pisuak malguki batetik, irakurri bere luzapena erregelan paralaxerik gabe, marraztu F–Δl grafikoa, aurkitu k konstantea eta erabili malgukia objektu misteriotsu bat pisatzeko. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Lei de Hooke",
      description:
        "Práctica de laboratorio: colga pesas dun resorte, le o seu alongamento na regra sen paralaxe, debuxa a gráfica F–Δl, acha a constante k e usa o resorte para pesar un obxecto misterioso. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-boyle',
    kind: 'practica',
    title: 'Ley de Boyle-Mariotte',
    description:
      'Práctica de laboratorio: encierra aire en una jeringa, cambia su volumen con el émbolo, lee la presión en el manómetro y comprueba que P · V es constante. Nivel guiado y nivel libre.',
    tags: ['Física', 'Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-practica-boyle/',
    responsive: true,
    params: ['nivel', 'montaje', 'jeringa', 'manometro'],
    courses: ['3ESO', '4ESO'],
    en: {
      title: "Boyle's Law",
      description:
        "Lab practical: trap air in a syringe, change its volume with the plunger, read the pressure on the gauge and check that P · V is constant. Guided and open levels.",
    },
    ca: {
      title: "Llei de Boyle-Mariotte",
      description:
        "Pràctica de laboratori: tanca aire en una xeringa, canvia el seu volum amb l’èmbol, llegeix la pressió al manòmetre i comprova que P · V és constant. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Llei de Boyle-Mariotte",
      description:
        "Pràctica de laboratori: tanca aire en una xeringa, canvia el seu volum amb l’èmbol, llegix la pressió al manòmetre i comprova que P · V és constant. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Lei de Boyle-Mariotte",
      description:
        "Prática de laboratório: prenda ar numa seringa, mude seu volume com o êmbolo, leia a pressão no manômetro e verifique que P · V é constante. Nível guiado e nível livre.",
    },
    eu: {
      title: "Boyle-Mariotteren legea",
      description:
        "Laborategiko praktika: itxi airea xiringa batean, aldatu haren bolumena enboloarekin, irakurri presioa manometroan eta egiaztatu P · V konstantea dela. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Lei de Boyle-Mariotte",
      description:
        "Práctica de laboratorio: encerra aire nunha xiringa, cambia o seu volume co émbolo, le a presión no manómetro e comproba que P · V é constante. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-gay-lussac',
    kind: 'practica',
    title: 'Ley de Gay-Lussac',
    description:
      'Práctica de laboratorio: calienta aire encerrado en un matraz, lee la temperatura y la presión, comprueba que P / T es constante en kelvin y llega al cero absoluto. Nivel guiado y nivel libre.',
    tags: ['Física', 'Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-practica-gay-lussac/',
    responsive: true,
    params: ['nivel', 'curso', 'montaje', 'fijo'],
    courses: ['3ESO', '4ESO'],
    en: {
      title: "Gay-Lussac's Law",
      description:
        "Lab practical: heat air trapped in a flask, read the temperature and the pressure, check that P / T is constant in kelvin and reach absolute zero. Guided and open levels.",
    },
    ca: {
      title: "Llei de Gay-Lussac",
      description:
        "Pràctica de laboratori: escalfa aire tancat en un matràs, llegeix la temperatura i la pressió, comprova que P / T és constant en kelvin i arriba al zero absolut. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Llei de Gay-Lussac",
      description:
        "Pràctica de laboratori: escalfa aire tancat en un matràs, llegix la temperatura i la pressió, comprova que P / T és constant en kelvin i arriba al zero absolut. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Lei de Gay-Lussac",
      description:
        "Prática de laboratório: aqueça ar preso num balão, leia a temperatura e a pressão, verifique que P / T é constante em kelvin e chegue ao zero absoluto. Nível guiado e nível livre.",
    },
    eu: {
      title: "Gay-Lussacen legea",
      description:
        "Laborategiko praktika: berotu matraze batean itxitako airea, irakurri tenperatura eta presioa, egiaztatu P / T konstantea dela kelvinetan eta iritsi zero absolutura. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Lei de Gay-Lussac",
      description:
        "Práctica de laboratorio: quenta aire encerrado nun matraz, le a temperatura e a presión, comproba que P / T é constante en kelvin e chega ao cero absoluto. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-rayos',
    title: 'Rayos y tormentas',
    description:
      'Carga una nube de tormenta, mira un rayo a cámara lenta (líder, trazadores y descarga de retorno) y calcula a qué distancia está la tormenta con el trueno.',
    tags: ['Física', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-rayos/',
    responsive: true,
    params: ['modo', 'corriente', 'nube', 'camara', 'cargas', 'modelo', 'distancia', 'medir', 'sonido', 'ocultar', 'destellos', 'pausa', 'retos', 'tema'],
    courses: ['3ESO', '4ESO'],
    en: {
      title: "Lightning and storms",
      description:
        "Charge a storm cloud, watch a lightning strike in slow motion (leader, streamers and return stroke) and work out how far away the storm is from the thunder.",
    },
    ca: {
      title: "Llamps i tempestes",
      description:
        "Carrega un núvol de tempesta, mira un llamp a càmera lenta (líder, traçadors i descàrrega de retorn) i calcula a quina distància és la tempesta amb el tro.",
    },
    va: {
      title: "Llamps i tempestes",
      description:
        "Carrega un núvol de tempesta, mira un llamp a càmera lenta (líder, traçadors i descàrrega de retorn) i calcula a quina distància és la tempesta amb el tro.",
    },
    pt: {
      title: "Raios e tempestades",
      description:
        "Carregue uma nuvem de tempestade, veja um raio em câmera lenta (líder, traçadores e descarga de retorno) e calcule a que distância está a tempestade pelo trovão.",
    },
    eu: {
      title: "Tximistak eta ekaitzak",
      description:
        "Kargatu ekaitz-hodei bat, ikusi tximista bat kamera geldoan (liderra, trazatzaileak eta itzulerako deskarga) eta kalkulatu trumoiarekin zer distantziatara dagoen ekaitza.",
    },
    gl: {
      title: "Raios e treboadas",
      description:
        "Carga unha nube de treboada, mira un raio a cámara lenta (líder, trazadores e descarga de retorno) e calcula a que distancia está a treboada co trono.",
    },
  },
  {
    id: 'sim-propiedades-periodicas',
    title: 'Propiedades periódicas',
    description:
      'Radio atómico, radio iónico, energía de ionización, afinidad y electronegatividad explicados con la carga nuclear efectiva: dos átomos a escala y la cuenta de Slater.',
    tags: ['Química', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-propiedades-periodicas/',
    responsive: true,
    params: ['modo', 'z', 'elemento', 'comparar', 'electron', 'retos', 'tema'],
    courses: ['1BACH', '2BACH'],
    en: {
      title: "Periodic properties",
      description:
        "Atomic radius, ionic radius, ionisation energy, electron affinity and electronegativity explained with the effective nuclear charge: two atoms to scale and Slater's rules.",
    },
    ca: {
      title: "Propietats periòdiques",
      description:
        "Radi atòmic, radi iònic, energia d’ionització, afinitat i electronegativitat explicats amb la càrrega nuclear efectiva: dos àtoms a escala i el compte de Slater.",
    },
    va: {
      title: "Propietats periòdiques",
      description:
        "Radi atòmic, radi iònic, energia d’ionització, afinitat i electronegativitat explicats amb la càrrega nuclear efectiva: dos àtoms a escala i el compte de Slater.",
    },
    pt: {
      title: "Propriedades periódicas",
      description:
        "Raio atômico, raio iônico, energia de ionização, afinidade eletrônica e eletronegatividade explicados com a carga nuclear efetiva: dois átomos em escala e as regras de Slater.",
    },
    eu: {
      title: "Propietate periodikoak",
      description:
        "Erradio atomikoa, erradio ionikoa, ionizazio-energia, afinitatea eta elektronegatibotasuna, karga nuklear eraginkorrarekin azalduta: bi atomo eskalan eta Slaterren kontua.",
    },
    gl: {
      title: "Propiedades periódicas",
      description:
        "Raio atómico, raio iónico, enerxía de ionización, afinidade e electronegatividade explicados coa carga nuclear efectiva: dous átomos a escala e a conta de Slater.",
    },
  },
  {
    id: 'sim-tabla-periodica',
    title: 'La tabla de SimulaCiencia',
    description:
      'Tabla periódica para proyectar: toca un grupo, un periodo o un elemento y te explica por qué es así. Estado a cualquier temperatura, descubrimientos, usos y tablas históricas.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-tabla-periodica/',
    responsive: true,
    params: ['vista', 'bloques', 'metales', 't', 'anio', 'modo', 'grupo', 'periodo', 'z', 'elemento', 'dato', 'explica', 'tabla', 'fila', 'retos', 'tema'],
    courses: ['2ESO', '3ESO'],
    en: {
      title: "The SimulaCiencia table",
      description:
        "A periodic table to project: tap a group, a period or an element and it explains why it is like that. State at any temperature, discoveries, uses and historical tables.",
    },
    ca: {
      title: "La taula de SimulaCiencia",
      description:
        "Taula periòdica per projectar: toca un grup, un període o un element i t’explica per què és així. Estat a qualsevol temperatura, descobriments, usos i taules històriques.",
    },
    va: {
      title: "La taula de SimulaCiencia",
      description:
        "Taula periòdica per projectar: toca un grup, un període o un element i t’explica per què és així. Estat a qualsevol temperatura, descobriments, usos i taules històriques.",
    },
    pt: {
      title: "A tabela da SimulaCiencia",
      description:
        "Tabela periódica para projetar: toque em um grupo, um período ou um elemento e ela explica por que é assim. Estado físico a qualquer temperatura, descobertas, usos e tabelas históricas.",
    },
    eu: {
      title: "SimulaCienciaren taula",
      description:
        "Proiektatzeko taula periodikoa: ukitu talde bat, periodo bat edo elementu bat, eta zergatik den horrela azaltzen dizu. Egoera edozein tenperaturatan, aurkikuntzak, erabilerak eta taula historikoak.",
    },
    gl: {
      title: "A táboa de SimulaCiencia",
      description:
        "Táboa periódica para proxectar: toca un grupo, un período ou un elemento e explícache por que é así. Estado a calquera temperatura, descubrimentos, usos e táboas históricas.",
    },
  },
  {
    id: 'sim-efecto-invernadero',
    title: 'Efecto invernadero',
    description:
      'La Tierra vista desde la órbita: cambia el CO₂ del aire, sigue un fotón de infrarrojo y mira cómo se equilibra la energía que entra y la que sale. Con el experimento del tubo de Foote y Tyndall.',
    tags: ['Física', 'Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-efecto-invernadero/',
    responsive: true,
    params: ['modo', 'co2', 'uv', 'modelo', 'foton', 'gas', 'luz', 'cantidad', 'pausa', 'retos', 'tema'],
    courses: ['4ESO', '1BACH'],
    en: {
      title: "Greenhouse effect",
      description:
        "The Earth seen from orbit: change the CO₂ in the air, follow an infrared photon and watch how the energy coming in and going out balances. With Foote and Tyndall's tube experiment.",
    },
    ca: {
      title: "Efecte d’hivernacle",
      description:
        "La Terra vista des de l’òrbita: canvia el CO₂ de l’aire, segueix un fotó d’infraroig i mira com s’equilibra l’energia que entra i la que surt. Amb l’experiment del tub de Foote i Tyndall.",
    },
    va: {
      title: "Efecte d’hivernacle",
      description:
        "La Terra vista des de l’òrbita: canvia el CO₂ de l’aire, seguix un fotó d’infraroig i mira com s’equilibra l’energia que entra i la que ix. Amb l’experiment del tub de Foote i Tyndall.",
    },
    pt: {
      title: "Efeito estufa",
      description:
        "A Terra vista da órbita: mude o CO₂ do ar, siga um fóton infravermelho e veja como se equilibram a energia que entra e a que sai. Com o experimento do tubo de Foote e Tyndall.",
    },
    eu: {
      title: "Berotegi-efektua",
      description:
        "Lurra orbitatik ikusita: aldatu aireko CO₂-a, jarraitu infragorriko fotoi bati eta ikusi nola orekatzen diren sartzen eta ateratzen den energia. Foote eta Tyndallen hodiaren esperimentuarekin.",
    },
    gl: {
      title: "Efecto invernadoiro",
      description:
        "A Terra vista desde a órbita: cambia o CO₂ do aire, segue un fotón de infravermello e mira como se equilibra a enerxía que entra e a que sae. Co experimento do tubo de Foote e Tyndall.",
    },
  },
  {
    id: 'sim-mol',
    title: 'El mol: contar pesando',
    description:
      'Cuenta lentejas pesándolas, pesa un mol de cobre, sal o agua y guárdalo en el estante, y mira cuánto ocupa un mol de gas. Con la cuenta que une masa, moles y partículas.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-mol/',
    responsive: true,
    params: ['modo', 'sus', 't', 'p', 'n', 'masas', 'fijo'],
    courses: ['3ESO', '4ESO', '1BACH'],
    en: {
      title: "The mole: counting by weighing",
      description:
        "Count lentils by weighing them, weigh a mole of copper, salt or water and put it on the shelf, and see how much space a mole of gas takes up. With the calculation that links mass, moles and particles.",
    },
    ca: {
      title: "El mol: comptar pesant",
      description:
        "Compta llenties pesant-les, pesa un mol de coure, sal o aigua i desa’l al prestatge, i mira quant ocupa un mol de gas. Amb el compte que uneix massa, mols i partícules.",
    },
    va: {
      title: "El mol: comptar pesant",
      description:
        "Compta llenties pesant-les, pesa un mol de coure, sal o aigua i desa’l al prestatge, i mira quant ocupa un mol de gas. Amb el compte que uneix massa, mols i partícules.",
    },
    pt: {
      title: "O mol: contar pesando",
      description:
        "Conte lentilhas pesando-as, pese um mol de cobre, sal ou água e guarde-o na prateleira, e veja quanto espaço ocupa um mol de gás. Com a conta que liga massa, mols e partículas.",
    },
    eu: {
      title: "Mola: pisatuz zenbatu",
      description:
        "Zenbatu dilistak pisatuz, pisatu kobre, gatz edo ur mol bat eta gorde apalean, eta ikusi zenbat hartzen duen gas-mol batek. Masa, molak eta partikulak lotzen dituen kontuarekin.",
    },
    gl: {
      title: "O mol: contar pesando",
      description:
        "Conta lentellas pesándoas, pesa un mol de cobre, sal ou auga e gárdao no andel, e mira canto ocupa un mol de gas. Coa conta que une masa, moles e partículas.",
    },
  },
  {
    id: 'sim-energia-reacciones',
    title: 'Energía de las reacciones',
    description:
      'Rompe y forma enlaces y mira la escalera de entalpía a escala; suma reacciones con la ley de Hess, recorre el ciclo de Born-Haber y busca cuándo una reacción es espontánea.',
    tags: ['Química', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-energia-reacciones/',
    responsive: true,
    params: ['modo', 'r', 'paso', 'cond', 'comp', 'p', 'c', 'o', 'sal', 'inc', 'T', 'cuenta', 'preguntas'],
    courses: ['1BACH', '2BACH'],
    en: {
      title: "Energy in reactions",
      description:
        "Break and make bonds and see the enthalpy ladder to scale; add reactions with Hess's law, go round the Born-Haber cycle and find out when a reaction is spontaneous.",
    },
    ca: {
      title: "Energia de les reaccions",
      description:
        "Trenca i forma enllaços i mira l’escala d’entalpia a escala; suma reaccions amb la llei de Hess, recorre el cicle de Born-Haber i busca quan una reacció és espontània.",
    },
    va: {
      title: "Energia de les reaccions",
      description:
        "Trenca i forma enllaços i mira l’escala d’entalpia a escala; suma reaccions amb la llei de Hess, recorre el cicle de Born-Haber i busca quan una reacció és espontània.",
    },
    pt: {
      title: "Energia das reações",
      description:
        "Quebre e forme ligações e veja a escada de entalpia em escala; some reações com a lei de Hess, percorra o ciclo de Born-Haber e descubra quando uma reação é espontânea.",
    },
    eu: {
      title: "Erreakzioen energia",
      description:
        "Hautsi eta eratu loturak eta ikusi entalpia-eskailera eskalan; batu erreakzioak Hessen legearekin, egin Born-Haberren zikloa eta bilatu noiz den erreakzio bat berezkoa.",
    },
    gl: {
      title: "Enerxía das reaccións",
      description:
        "Rompe e forma enlaces e mira a escaleira de entalpía a escala; suma reaccións coa lei de Hess, percorre o ciclo de Born-Haber e busca cando unha reacción é espontánea.",
    },
  },
  {
    id: 'sim-nucleo',
    title: 'El núcleo atómico',
    description:
      'Desintegraciones α, β y γ en el mapa de núcleos, semivida con núcleos que se desintegran al azar, datación, energía de enlace y un reactor con barras de control.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-nucleo/',
    responsive: true,
    params: ['modo', 'nivel', 'valle', 'masas', 'nuc', 'dZ', 'dA', 'reto', 'fuente', 'laminas', 'iso', 'n', 't', 'sem', 'real', 'datar', 'A', 'Z', 'ver', 'sit', 'barras', 'agua'],
    courses: ['4ESO', '2BACH'],
    en: {
      title: "The atomic nucleus",
      description:
        "α, β and γ decay on the chart of nuclides, half-life with nuclei that decay at random, dating, binding energy and a reactor with control rods.",
    },
    ca: {
      title: "El nucli atòmic",
      description:
        "Desintegracions α, β i γ al mapa de nuclis, període de semidesintegració amb nuclis que es desintegren a l’atzar, datació, energia d’enllaç i un reactor amb barres de control.",
    },
    va: {
      title: "El nucli atòmic",
      description:
        "Desintegracions α, β i γ al mapa de nuclis, període de semidesintegració amb nuclis que es desintegren a l’atzar, datació, energia d’enllaç i un reactor amb barres de control.",
    },
    pt: {
      title: "O núcleo atômico",
      description:
        "Decaimentos α, β e γ na carta de nuclídeos, meia-vida com núcleos que decaem ao acaso, datação, energia de ligação e um reator com barras de controle.",
    },
    eu: {
      title: "Nukleo atomikoa",
      description:
        "α, β eta γ desintegrazioak nukleoen mapan, erdibizitza ausaz desintegratzen diren nukleoekin, datazioa, lotura-energia eta kontrol-barrak dituen erreaktore bat.",
    },
    gl: {
      title: "O núcleo atómico",
      description:
        "Desintegracións α, β e γ no mapa de núcleos, semivida con núcleos que se desintegran ao chou, datación, enerxía de enlace e un reactor con barras de control.",
    },
  },
  {
    id: 'sim-presion-fluidos',
    title: 'Presión en fluidos',
    description:
      'Baja una sonda al fondo de una piscina de buceo, levanta un coche con una prensa hidráulica y repite el experimento de Torricelli en el mar, en Madrid y en el Everest.',
    tags: ['Física', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-presion-fluidos/',
    responsive: true,
    params: ['modo', 'liquido', 'h', 'x', 'presion', 'columna', 'flechas', 'carga', 'd', 'pesas', 'tubo', 'vuelta', 'altitud', 'inclinar', 'ancho', 'vacio', 'retos', 'tema'],
    courses: ['4ESO'],
    en: {
      title: "Pressure in fluids",
      description:
        "Lower a probe to the bottom of a diving pool, lift a car with a hydraulic press and repeat Torricelli's experiment by the sea, in Madrid and on Everest.",
    },
    ca: {
      title: "Pressió en fluids",
      description:
        "Baixa una sonda al fons d’una piscina de busseig, aixeca un cotxe amb una premsa hidràulica i repeteix l’experiment de Torricelli al mar, a Madrid i a l’Everest.",
    },
    va: {
      title: "Pressió en fluids",
      description:
        "Baixa una sonda al fons d’una piscina de busseig, aixeca un cotxe amb una premsa hidràulica i repeteix l’experiment de Torricelli al mar, a Madrid i a l’Everest.",
    },
    pt: {
      title: "Pressão em fluidos",
      description:
        "Desça uma sonda até o fundo de uma piscina de mergulho, levante um carro com uma prensa hidráulica e repita o experimento de Torricelli no nível do mar, em Madri e no Everest.",
    },
    eu: {
      title: "Fluidoetako presioa",
      description:
        "Jaitsi zunda bat urpekaritza-igerileku baten hondoraino, altxatu auto bat prentsa hidrauliko batekin eta errepikatu Torricelliren esperimentua itsasoan, Madrilen eta Everesten.",
    },
    gl: {
      title: "Presión en fluídos",
      description:
        "Baixa unha sonda ao fondo dunha piscina de mergullo, levanta un coche cunha prensa hidráulica e repite o experimento de Torricelli no mar, en Madrid e no Everest.",
    },
  },
  {
    id: 'sim-plano-inclinado',
    title: 'Plano inclinado',
    description:
      'Inclina una rampa y mira cómo se reparte el peso con seno y coseno, encuentra el ángulo al que el bloque empieza a deslizar y súbelo o lánzalo con y sin rozamiento.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-plano-inclinado/',
    responsive: true,
    params: ['modo', 'sup', 'a', 'angulo', 'm', 'v', 'f', 'ejes', 'descomponer', 'retos', 'ritmo', 'pausa', 'tema'],
    courses: ['4ESO', '1BACH'],
    en: {
      title: "Inclined plane",
      description:
        "Tilt a ramp and see how the weight is split up with sine and cosine, find the angle at which the block starts to slide and push it up or launch it with and without friction.",
    },
    ca: {
      title: "Pla inclinat",
      description:
        "Inclina una rampa i mira com es reparteix el pes amb sinus i cosinus, troba l’angle en què el bloc comença a lliscar i puja’l o llança’l amb fregament i sense.",
    },
    va: {
      title: "Pla inclinat",
      description:
        "Inclina una rampa i mira com es repartix el pes amb sinus i cosinus, troba l’angle en què el bloc comença a lliscar i puja’l o llança’l amb fregament i sense.",
    },
    pt: {
      title: "Plano inclinado",
      description:
        "Incline uma rampa e veja como o peso se divide com seno e cosseno, encontre o ângulo em que o bloco começa a deslizar e suba-o ou lance-o com e sem atrito.",
    },
    eu: {
      title: "Plano inklinatua",
      description:
        "Inklinatu arrapala bat eta ikusi nola banatzen den pisua sinuarekin eta kosinuarekin, aurkitu blokea irristatzen hasten den angelua eta igo edo jaurti ezazu marruskadurarekin eta gabe.",
    },
    gl: {
      title: "Plano inclinado",
      description:
        "Inclina unha rampla e mira como se reparte o peso con seno e coseno, atopa o ángulo ao que o bloque empeza a esvarar e súbeo ou lánzao con e sen rozamento.",
    },
  },
  {
    id: 'sim-magnetismo',
    title: 'Magnetismo',
    description:
      'Imanes, la Tierra y las corrientes con limaduras y brújulas, electrones que giran en un campo magnético e inducción con un imán, una bobina y un generador.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-magnetismo/',
    responsive: true,
    params: ['modo', 'formulas', 'situacion', 'forma', 'giro', 'partido', 'limaduras', 'brujulas', 'lineas', 'conductor', 'corriente', 'invertida', 'tierra', 'experimento', 'B', 'U', 'ion', 'invertido', 'canon', 'flechas', 'v', 'mueve', 'espiras', 'alimentacion', 'vueltas', 'bombilla', 'polos', 'retos', 'tema'],
    courses: ['3ESO', '2BACH'],
    en: {
      title: "Magnetism",
      description:
        "Magnets, the Earth and currents with iron filings and compasses, electrons circling in a magnetic field, and induction with a magnet, a coil and a generator.",
    },
    ca: {
      title: "Magnetisme",
      description:
        "Imants, la Terra i els corrents amb llimadures i brúixoles, electrons que giren en un camp magnètic i inducció amb un imant, una bobina i un generador.",
    },
    va: {
      title: "Magnetisme",
      description:
        "Imants, la Terra i els corrents amb llimadures i brúixoles, electrons que giren en un camp magnètic i inducció amb un imant, una bobina i un generador.",
    },
    pt: {
      title: "Magnetismo",
      description:
        "Ímãs, a Terra e as correntes com limalha de ferro e bússolas, elétrons que giram em um campo magnético e indução com um ímã, uma bobina e um gerador.",
    },
    eu: {
      title: "Magnetismoa",
      description:
        "Imanak, Lurra eta korronteak burdin karrakekin eta iparrorratzekin, eremu magnetiko batean biraka dabiltzan elektroiak eta indukzioa iman, bobina eta sorgailu batekin.",
    },
    gl: {
      title: "Magnetismo",
      description:
        "Imáns, a Terra e as correntes con limaduras e compases, electróns que xiran nun campo magnético e indución cun imán, unha bobina e un xerador.",
    },
  },
  {
    id: 'sim-campos',
    title: 'Campos: gravedad y electricidad',
    description:
      'Dibuja el campo eléctrico de varias cargas y el gravitatorio de la Tierra y la Luna, mide campo y potencial punto a punto y lanza electrones entre dos placas.',
    tags: ['Física', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-campos/',
    responsive: true,
    params: ['modo', 'campo', 'fuentes', 'cargas', 'masas', 'lineas', 'rejilla', 'equi', 'mapa', 'r', 'particula', 'v', 'vel', 'g', 'ritmo', 'pausa', 'retos', 'tema'],
    courses: ['2BACH'],
    en: {
      title: "Fields: gravity and electricity",
      description:
        "Draw the electric field of several charges and the gravitational field of the Earth and the Moon, measure field and potential point by point and fire electrons between two plates.",
    },
    ca: {
      title: "Camps: gravetat i electricitat",
      description:
        "Dibuixa el camp elèctric de diverses càrregues i el gravitatori de la Terra i la Lluna, mesura camp i potencial punt a punt i llança electrons entre dues plaques.",
    },
    va: {
      title: "Camps: gravetat i electricitat",
      description:
        "Dibuixa el camp elèctric de diverses càrregues i el gravitatori de la Terra i la Lluna, mesura camp i potencial punt a punt i llança electrons entre dues plaques.",
    },
    pt: {
      title: "Campos: gravidade e eletricidade",
      description:
        "Desenhe o campo elétrico de várias cargas e o gravitacional da Terra e da Lua, meça campo e potencial ponto a ponto e lance elétrons entre duas placas.",
    },
    eu: {
      title: "Eremuak: grabitatea eta elektrizitatea",
      description:
        "Marraztu hainbat kargaren eremu elektrikoa eta Lurraren eta Ilargiaren eremu grabitatorioa, neurtu eremua eta potentziala puntuz puntu eta jaurti elektroiak bi plaken artean.",
    },
    gl: {
      title: "Campos: gravidade e electricidade",
      description:
        "Debuxa o campo eléctrico de varias cargas e o gravitatorio da Terra e a Lúa, mide campo e potencial punto a punto e lanza electróns entre dúas placas.",
    },
  },
  {
    id: 'sim-practica-pendulo',
    kind: 'practica',
    title: 'Péndulo simple',
    description:
      'Práctica de laboratorio: monta un péndulo, mide su longitud y cronometra tú diez oscilaciones. Comprueba si el periodo depende de la masa y de la amplitud, obtén g con la gráfica T²–L y mide sin regla un péndulo largo. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-pendulo/',
    responsive: true,
    params: ['nivel', 'curso', 'largo', 'fijo', 'tema'],
    courses: ['4ESO', '1BACH', '2BACH'],
    en: {
      title: "Simple pendulum",
      description:
        "Lab practical: set up a pendulum, measure its length and time ten oscillations yourself. Check whether the period depends on mass and amplitude, find g from the T²–L graph and measure a long pendulum without a ruler. Guided level and Open level.",
    },
    ca: {
      title: "Pèndol simple",
      description:
        "Pràctica de laboratori: munta un pèndol, mesura’n la longitud i cronometra tu mateix deu oscil·lacions. Comprova si el període depèn de la massa i de l’amplitud, obtén g amb la gràfica T²–L i mesura sense regle un pèndol llarg. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Pèndol simple",
      description:
        "Pràctica de laboratori: munta un pèndol, mesura’n la longitud i cronometra tu mateix deu oscil·lacions. Comprova si el període depèn de la massa i de l’amplitud, obtén g amb la gràfica T²–L i mesura sense regle un pèndol llarg. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Pêndulo simples",
      description:
        "Prática de laboratório: monte um pêndulo, meça seu comprimento e cronometre você mesmo dez oscilações. Verifique se o período depende da massa e da amplitude, obtenha g com o gráfico T²–L e meça sem régua um pêndulo longo. Nível guiado e nível livre.",
    },
    eu: {
      title: "Pendulu sinplea",
      description:
        "Laborategiko praktika: muntatu pendulu bat, neurtu haren luzera eta kronometratu zuk zeuk hamar oszilazio. Egiaztatu periodoa masaren eta anplitudearen araberakoa den, lortu g T²–L grafikoarekin eta neurtu pendulu luze bat erregelarik gabe. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Péndulo simple",
      description:
        "Práctica de laboratorio: monta un péndulo, mide a súa lonxitude e cronometra ti mesmo dez oscilacións. Comproba se o período depende da masa e da amplitude, obtén g coa gráfica T²–L e mide sen regra un péndulo longo. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-calorimetro',
    kind: 'practica',
    title: 'Calor específico de un metal',
    description:
      'Práctica de laboratorio: calienta un cilindro de metal desconocido en agua hirviendo, pásalo a un calorímetro, mide la temperatura de equilibrio y calcula su calor específico para averiguar qué metal es. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-calorimetro/',
    responsive: true,
    params: ['nivel', 'curso', 'cilindro', 'fijo', 'tema'],
    courses: ['4ESO', '1BACH'],
    en: {
      title: "Specific heat capacity of a metal",
      description:
        "Lab practical: heat a cylinder of an unknown metal in boiling water, move it into a calorimeter, measure the equilibrium temperature and calculate its specific heat capacity to find out which metal it is. Guided level and Open level.",
    },
    ca: {
      title: "Calor específica d’un metall",
      description:
        "Pràctica de laboratori: escalfa un cilindre de metall desconegut en aigua bullent, passa’l a un calorímetre, mesura la temperatura d’equilibri i calcula’n la calor específica per esbrinar quin metall és. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Calor específica d’un metall",
      description:
        "Pràctica de laboratori: escalfa un cilindre de metall desconegut en aigua bullent, passa’l a un calorímetre, mesura la temperatura d’equilibri i calcula’n la calor específica per esbrinar quin metall és. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Calor específico de um metal",
      description:
        "Prática de laboratório: aqueça um cilindro de metal desconhecido em água fervente, passe-o para um calorímetro, meça a temperatura de equilíbrio e calcule seu calor específico para descobrir qual é o metal. Nível guiado e nível livre.",
    },
    eu: {
      title: "Metal baten bero espezifikoa",
      description:
        "Laborategiko praktika: berotu metal ezezaguneko zilindro bat ur irakinetan, pasatu kalorimetro batera, neurtu oreka-tenperatura eta kalkulatu haren bero espezifikoa zein metal den jakiteko. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Calor específica dun metal",
      description:
        "Práctica de laboratorio: quenta un cilindro de metal descoñecido en auga fervendo, pásao a un calorímetro, mide a temperatura de equilibrio e calcula a súa calor específica para descubrir que metal é. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-mrua',
    kind: 'practica',
    title: 'MRUA con fotopuertas',
    description:
      'Práctica de laboratorio: un carrito baja por un carril inclinado y una fotopuerta mide el tiempo y la velocidad. Construye las gráficas x–t, x–t² y v–t, calcula la aceleración y coloca la fotopuerta para que tarde 1,500 s. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-mrua/',
    responsive: true,
    params: ['nivel', 'curso', 'rampa', 'fijo', 'tema'],
    courses: ['4ESO', '1BACH'],
    en: {
      title: "Uniformly accelerated motion with light gates",
      description:
        "Lab practical: a trolley rolls down an inclined track and a light gate measures the time and the speed. Build the x–t, x–t² and v–t graphs, calculate the acceleration and place the light gate so that it takes 1.500 s. Guided level and Open level.",
    },
    ca: {
      title: "MRUA amb fotoportes",
      description:
        "Pràctica de laboratori: un carretó baixa per un carril inclinat i una fotoporta en mesura el temps i la velocitat. Construeix les gràfiques x–t, x–t² i v–t, calcula l’acceleració i col·loca la fotoporta perquè trigui 1,500 s. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "MRUA amb fotoportes",
      description:
        "Pràctica de laboratori: un carretó baixa per un carril inclinat i una fotoporta en mesura el temps i la velocitat. Construix les gràfiques x–t, x–t² i v–t, calcula l’acceleració i col·loca la fotoporta perquè trigue 1,500 s. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "MRUV com fotossensores",
      description:
        "Prática de laboratório: um carrinho desce por um trilho inclinado e um fotossensor mede o tempo e a velocidade. Construa os gráficos x–t, x–t² e v–t, calcule a aceleração e posicione o fotossensor para que ele leve 1,500 s. Nível guiado e nível livre.",
    },
    eu: {
      title: "HZUA fotoateekin",
      description:
        "Laborategiko praktika: orga bat errail inklinatu batean behera doa eta fotoate batek denbora eta abiadura neurtzen ditu. Egin x–t, x–t² eta v–t grafikoak, kalkulatu azelerazioa eta jarri fotoatea 1,500 s behar izateko moduan. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "MRUA con fotoportas",
      description:
        "Práctica de laboratorio: un carriño baixa por un carril inclinado e unha fotoporta mide o tempo e a velocidade. Constrúe as gráficas x–t, x–t² e v–t, calcula a aceleración e coloca a fotoporta para que tarde 1,500 s. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-banco-optico',
    kind: 'practica',
    title: 'Banco óptico: la lente convergente',
    description:
      'Práctica de laboratorio: busca con una pantalla la imagen de una R iluminada, mide las distancias en el banco y obtén la distancia focal y la potencia de la lente. Con niebla se ve por dónde va la luz. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-banco-optico/',
    responsive: true,
    params: ['nivel', 'curso', 'lente', 'fijo', 'tema'],
    courses: ['4ESO', '2BACH'],
    en: {
      title: "Optical bench: the converging lens",
      description:
        "Lab practical: use a screen to find the image of an illuminated R, measure the distances on the bench and obtain the focal length and power of the lens. With fog you can see where the light goes. Guided level and Open level.",
    },
    ca: {
      title: "Banc òptic: la lent convergent",
      description:
        "Pràctica de laboratori: busca amb una pantalla la imatge d’una R il·luminada, mesura les distàncies al banc i obtén la distància focal i la potència de la lent. Amb boira es veu per on va la llum. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Banc òptic: la lent convergent",
      description:
        "Pràctica de laboratori: busca amb una pantalla la imatge d’una R il·luminada, mesura les distàncies al banc i obtén la distància focal i la potència de la lent. Amb boira es veu per on va la llum. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Banco óptico: a lente convergente",
      description:
        "Prática de laboratório: procure com um anteparo a imagem de um R iluminado, meça as distâncias no banco e obtenha a distância focal e a vergência da lente. Com névoa se vê por onde a luz passa. Nível guiado e nível livre.",
    },
    eu: {
      title: "Banku optikoa: lente konbergentea",
      description:
        "Laborategiko praktika: bilatu pantaila batekin R argiztatu baten irudia, neurtu distantziak bankuan eta lortu lentearen foku-distantzia eta potentzia. Lainoarekin argia nondik doan ikusten da. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Banco óptico: a lente converxente",
      description:
        "Práctica de laboratorio: busca cunha pantalla a imaxe dunha R iluminada, mide as distancias no banco e obtén a distancia focal e a potencia da lente. Con néboa vese por onde vai a luz. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-snell',
    kind: 'practica',
    title: 'Refracción: la ley de Snell',
    description:
      'Práctica de laboratorio: un láser atraviesa un semicilindro sobre un disco óptico graduado. Mide los ángulos de incidencia y de refracción, descubre qué se mantiene constante, encuentra el ángulo límite y calcula el índice de refracción. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-snell/',
    responsive: true,
    params: ['nivel', 'curso', 'pieza', 'fijo', 'tema'],
    courses: ['4ESO', '2BACH'],
    en: {
      title: "Refraction: Snell's law",
      description:
        "Lab practical: a laser passes through a semicircular block on a graduated optical disc. Measure the angles of incidence and refraction, find out what stays constant, find the critical angle and calculate the refractive index. Guided level and Open level.",
    },
    ca: {
      title: "Refracció: la llei de Snell",
      description:
        "Pràctica de laboratori: un làser travessa un semicilindre sobre un disc òptic graduat. Mesura els angles d’incidència i de refracció, descobreix què es manté constant, troba l’angle límit i calcula l’índex de refracció. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Refracció: la llei de Snell",
      description:
        "Pràctica de laboratori: un làser travessa un semicilindre sobre un disc òptic graduat. Mesura els angles d’incidència i de refracció, descobrix què es manté constant, troba l’angle límit i calcula l’índex de refracció. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Refração: a lei de Snell",
      description:
        "Prática de laboratório: um laser atravessa um semicilindro sobre um disco óptico graduado. Meça os ângulos de incidência e de refração, descubra o que se mantém constante, encontre o ângulo-limite e calcule o índice de refração. Nível guiado e nível livre.",
    },
    eu: {
      title: "Errefrakzioa: Snell-en legea",
      description:
        "Laborategiko praktika: laser batek disko optiko graduatu baten gaineko erdizilindro bat zeharkatzen du. Neurtu intzidentzia- eta errefrakzio-angeluak, aurkitu zer mantentzen den konstante, bilatu angelu limitea eta kalkulatu errefrakzio-indizea. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Refracción: a lei de Snell",
      description:
        "Práctica de laboratorio: un láser atravesa un semicilindro sobre un disco óptico graduado. Mide os ángulos de incidencia e de refracción, descobre que se mantén constante, atopa o ángulo límite e calcula o índice de refracción. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-valoracion',
    kind: 'practica',
    title: 'Valoración ácido-base',
    description:
      'Práctica de laboratorio: llena una bureta con NaOH, mide el ácido con una pipeta aforada y valóralo con fenolftaleína hasta el rosa pálido. En Bachillerato, la curva de pH de un vinagre con el pH-metro. Nivel guiado y nivel libre.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-valoracion/',
    responsive: true,
    params: ['nivel', 'curso', 'problema', 'fijo', 'tema'],
    courses: ['4ESO', '1BACH', '2BACH'],
    en: {
      title: "Acid–base titration",
      description:
        "Lab practical: fill a burette with NaOH, measure the acid with a volumetric pipette and titrate it with phenolphthalein to a pale pink. In Bachillerato, the pH curve of a vinegar with the pH meter. Guided level and Open level.",
    },
    ca: {
      title: "Valoració àcid-base",
      description:
        "Pràctica de laboratori: omple una bureta amb NaOH, mesura l’àcid amb una pipeta aforada i valora’l amb fenolftaleïna fins al rosa pàl·lid. Al Batxillerat, la corba de pH d’un vinagre amb el pH-metre. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Valoració àcid-base",
      description:
        "Pràctica de laboratori: omple una bureta amb NaOH, mesura l’àcid amb una pipeta aforada i valora’l amb fenolftaleïna fins al rosa pàl·lid. Al Batxillerat, la corba de pH d’un vinagre amb el pH-metre. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Titulação ácido-base",
      description:
        "Prática de laboratório: encha uma bureta com NaOH, meça o ácido com uma pipeta volumétrica e titule-o com fenolftaleína até o rosa-claro. No nível mais avançado, a curva de pH de um vinagre com o pHmetro. Nível guiado e nível livre.",
    },
    eu: {
      title: "Azido-base balorazioa",
      description:
        "Laborategiko praktika: bete bureta bat NaOH-z, neurtu azidoa pipeta aforatu batekin eta baloratu fenolftaleinarekin arrosa zurbila agertu arte. Batxilergoan, ozpin baten pH-kurba pH-metroarekin. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Valoración ácido-base",
      description:
        "Práctica de laboratorio: enche unha bureta con NaOH, mide o ácido cunha pipeta aforada e valórao con fenolftaleína ata o rosa pálido. En Bacharelato, a curva de pH dun vinagre co pH-metro. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-pila-daniell',
    kind: 'practica',
    title: 'Pila Daniell',
    description:
      'Práctica de laboratorio: lija las láminas, monta la pila de cinc y cobre con su puente salino y mídela con un polímetro. Mira qué cruza el hilo y qué cruza el puente. En Bachillerato, pilas con plata y potenciales de reducción. Nivel guiado y nivel libre.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-pila-daniell/',
    responsive: true,
    params: ['nivel', 'curso', 'fijo', 'tema'],
    courses: ['4ESO', '2BACH'],
    en: {
      title: "Daniell cell",
      description:
        "Lab practical: sand the strips, build the zinc and copper cell with its salt bridge and measure it with a multimeter. See what travels along the wire and what crosses the bridge. In Bachillerato, cells with silver and reduction potentials. Guided level and Open level.",
    },
    ca: {
      title: "Pila Daniell",
      description:
        "Pràctica de laboratori: llima les làmines, munta la pila de zinc i coure amb el seu pont salí i mesura-la amb un polímetre. Mira què travessa el fil i què travessa el pont. Al Batxillerat, piles amb plata i potencials de reducció. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Pila Daniell",
      description:
        "Pràctica de laboratori: llima les làmines, munta la pila de zinc i coure amb el seu pont salí i mesura-la amb un polímetre. Mira què travessa el fil i què travessa el pont. Al Batxillerat, piles amb plata i potencials de reducció. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Pilha de Daniell",
      description:
        "Prática de laboratório: lixe as placas, monte a pilha de zinco e cobre com sua ponte salina e meça-a com um multímetro. Veja o que passa pelo fio e o que atravessa a ponte. No nível mais avançado, pilhas com prata e potenciais de redução. Nível guiado e nível livre.",
    },
    eu: {
      title: "Daniell pila",
      description:
        "Laborategiko praktika: lixatu xaflak, muntatu zinkezko eta kobrezko pila bere zubi gaziarekin eta neurtu polimetro batekin. Ikusi zerk zeharkatzen duen haria eta zerk zubia. Batxilergoan, zilarrezko pilak eta erredukzio-potentzialak. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Pila Daniell",
      description:
        "Práctica de laboratorio: lixa as láminas, monta a pila de cinc e cobre coa súa ponte salina e mídea cun polímetro. Mira que cruza o fío e que cruza a ponte. En Bacharelato, pilas con prata e potenciais de redución. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-disolucion',
    kind: 'practica',
    title: 'Preparar una disolución',
    description:
      'Práctica de laboratorio: calcula y pesa el sulfato de cobre, disuélvelo, pásalo a un matraz aforado enjuagando tres veces, enrasa gota a gota y homogeneiza. Cada error deja huella. Nivel guiado y nivel libre.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-disolucion/',
    responsive: true,
    params: ['nivel', 'curso', 'encargo'],
    courses: ['3ESO', '4ESO', '1BACH'],
    en: {
      title: "Making a solution",
      description:
        "Lab practical: calculate and weigh the copper sulfate, dissolve it, transfer it to a volumetric flask rinsing three times, make up to the mark drop by drop and mix. Every mistake leaves a trace. Guided level and Open level.",
    },
    ca: {
      title: "Preparar una dissolució",
      description:
        "Pràctica de laboratori: calcula i pesa el sulfat de coure, dissol-lo, passa’l a un matràs aforat esbandint tres vegades, enrasa gota a gota i homogeneïtza. Cada error deixa empremta. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Preparar una dissolució",
      description:
        "Pràctica de laboratori: calcula i pesa el sulfat de coure, dissol-lo, passa’l a un matràs aforat esbandint tres vegades, enrasa gota a gota i homogeneïtza. Cada error deixa empremta. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Preparar uma solução",
      description:
        "Prática de laboratório: calcule e pese o sulfato de cobre, dissolva-o, passe-o para um balão volumétrico enxaguando três vezes, complete até o traço gota a gota e homogeneíze. Cada erro deixa marca. Nível guiado e nível livre.",
    },
    eu: {
      title: "Disoluzio bat prestatu",
      description:
        "Laborategiko praktika: kalkulatu eta pisatu kobre sulfatoa, disolbatu, pasatu matraze aforatu batera hiru aldiz garbituz, berdindu tantaz tanta eta homogeneizatu. Akats bakoitzak arrastoa uzten du. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Preparar unha disolución",
      description:
        "Práctica de laboratorio: calcula e pesa o sulfato de cobre, disólveo, pásao a un matraz aforado enxaugando tres veces, enrasa pinga a pinga e homoxeneiza. Cada erro deixa pegada. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-dilucion',
    kind: 'practica',
    title: 'Diluir una disolución',
    description:
      'Práctica de laboratorio: calcula cuánta madre necesitas, elige la pipeta aforada, llénala con el aspirador y enrásala, pásala al matraz y enrasa gota a gota. «Ver el soluto» muestra que el soluto se conserva. Nivel guiado y nivel libre.',
    tags: ['Química', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-disolucion/dilucion/',
    responsive: true,
    params: ['nivel', 'curso', 'encargo'],
    courses: ['3ESO', '4ESO', '1BACH'],
    en: {
      title: "Diluting a solution",
      description:
        "Lab practical: work out how much stock solution you need, choose the volumetric pipette, fill it with the pipette filler and bring it to the mark, transfer it to the flask and make up to the mark drop by drop. «Show the solute» shows that the solute is conserved. Guided level and Open level.",
    },
    ca: {
      title: "Diluir una dissolució",
      description:
        "Pràctica de laboratori: calcula quanta dissolució mare necessites, tria la pipeta aforada, omple-la amb l’aspirador i enrasa-la, passa-la al matràs i enrasa gota a gota. «Veure el solut» mostra que el solut es conserva. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Diluir una dissolució",
      description:
        "Pràctica de laboratori: calcula quanta dissolució mare necessites, tria la pipeta aforada, omple-la amb l’aspirador i enrasa-la, passa-la al matràs i enrasa gota a gota. «Veure el solut» mostra que el solut es conserva. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Diluir uma solução",
      description:
        "Prática de laboratório: calcule quanta solução-estoque você precisa, escolha a pipeta volumétrica, encha-a com o pipetador e acerte o menisco, passe-a para o balão e complete até o traço gota a gota. “Ver o soluto” mostra que o soluto se conserva. Nível guiado e nível livre.",
    },
    eu: {
      title: "Disoluzio bat diluitzea",
      description:
        "Laborategiko praktika: kalkulatu zenbat ama-disoluzio behar duzun, aukeratu pipeta aforatua, bete aspiragailuarekin eta berdindu, pasatu matrazera eta berdindu tantaz tanta. «Ikusi solutua» aukerak erakusten du solutua kontserbatu egiten dela. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Diluír unha disolución",
      description:
        "Práctica de laboratorio: calcula canta disolución nai necesitas, escolle a pipeta aforada, énchea co aspirador e enrásaa, pásaa ao matraz e enrasa pinga a pinga. «Ver o soluto» mostra que o soluto se conserva. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-arquimedes',
    kind: 'practica',
    title: 'Principio de Arquímedes',
    description:
      'Práctica de laboratorio: cuelga un cilindro de un dinamómetro, sumérgelo en un vaso de rebose y compara el empuje con el peso del líquido desalojado, recogido sobre una balanza. Calcula la densidad de un líquido problema. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-arquimedes/',
    responsive: true,
    params: ['nivel', 'curso', 'cilindro', 'liquido'],
    courses: ['4ESO', '1BACH'],
    en: {
      title: "Archimedes' principle",
      description:
        "Lab practical: hang a cylinder from a spring balance, lower it into a displacement can and compare the upthrust with the weight of the displaced liquid, collected on a balance. Calculate the density of an unknown liquid. Guided level and Open level.",
    },
    ca: {
      title: "Principi d’Arquimedes",
      description:
        "Pràctica de laboratori: penja un cilindre d’un dinamòmetre, submergeix-lo en un vas de vessament i compara l’empenta amb el pes del líquid desallotjat, recollit sobre una balança. Calcula la densitat d’un líquid problema. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Principi d’Arquimedes",
      description:
        "Pràctica de laboratori: penja un cilindre d’un dinamòmetre, submergeix-lo en un vas de vessament i compara l’empenta amb el pes del líquid desallotjat, recollit sobre una balança. Calcula la densitat d’un líquid problema. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Princípio de Arquimedes",
      description:
        "Prática de laboratório: pendure um cilindro em um dinamômetro, mergulhe-o em um recipiente de transbordamento e compare o empuxo com o peso do líquido deslocado, recolhido sobre uma balança. Calcule a densidade de um líquido desconhecido. Nível guiado e nível livre.",
    },
    eu: {
      title: "Arkimedesen printzipioa",
      description:
        "Laborategiko praktika: zintzilikatu zilindro bat dinamometro batetik, murgildu gainezka-ontzi batean eta alderatu bultzada balantza baten gainean jasotako likido kanporatuaren pisuarekin. Kalkulatu likido problema baten dentsitatea. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Principio de Arquímedes",
      description:
        "Práctica de laboratorio: colga un cilindro dun dinamómetro, mergúllao nun vaso de rebosamento e compara o empuxe co peso do líquido desaloxado, recollido sobre unha balanza. Calcula a densidade dun líquido problema. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-mezclas',
    kind: 'practica',
    title: 'Mezclas: disolver, saturar y separar',
    description:
      'Práctica de laboratorio: separa una mezcla de arena, sal y hierro con un imán, disolución, filtración y evaporación, comprueba el filtrado con un láser y cuadra las masas. Nivel guiado y nivel libre.',
    tags: ['Química', 'ESO'],
    url: 'https://simulaciencia.es/simulacion-practica-mezclas/',
    responsive: true,
    params: ['nivel', 'curso', 'mezcla', 'fijo'],
    courses: ['2ESO', '3ESO'],
    en: {
      title: "Mixtures: dissolve, saturate and separate",
      description:
        "Lab practical: separate a mixture of sand, salt and iron with a magnet, dissolving, filtration and evaporation, check the filtrate with a laser and make the masses add up. Guided level and Open level.",
    },
    ca: {
      title: "Mescles: dissoldre, saturar i separar",
      description:
        "Pràctica de laboratori: separa una mescla de sorra, sal i ferro amb un imant, dissolució, filtració i evaporació, comprova el filtrat amb un làser i quadra les masses. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Mescles: dissoldre, saturar i separar",
      description:
        "Pràctica de laboratori: separa una mescla de sorra, sal i ferro amb un imant, dissolució, filtració i evaporació, comprova el filtrat amb un làser i quadra les masses. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Misturas: dissolver, saturar e separar",
      description:
        "Prática de laboratório: separe uma mistura de areia, sal e ferro com um ímã, dissolução, filtração e evaporação, verifique o filtrado com um laser e feche o balanço das massas. Nível guiado e nível livre.",
    },
    eu: {
      title: "Nahasteak: disolbatu, saturatu eta bereizi",
      description:
        "Laborategiko praktika: bereizi hondarrez, gatzez eta burdinaz osatutako nahaste bat iman, disoluzio, iragazketa eta lurrunketaren bidez, egiaztatu iragazkina laser batekin eta egin masen kontuak. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Mesturas: disolver, saturar e separar",
      description:
        "Práctica de laboratorio: separa unha mestura de area, sal e ferro cun imán, disolución, filtración e evaporación, comproba o filtrado cun láser e cadra as masas. Nivel guiado e nivel libre.",
    },
  },
  {
    id: 'sim-practica-ohm',
    kind: 'practica',
    title: 'Ley de Ohm con polímetro',
    description:
      'Práctica de laboratorio: lee el código de colores, monta el circuito con el amperímetro en serie y el voltímetro en paralelo, mide V e I, obtén R de la recta y compruébala con el óhmetro. Reto: la bombilla. Nivel guiado y nivel libre.',
    tags: ['Física', 'ESO', 'Bachillerato'],
    url: 'https://simulaciencia.es/simulacion-practica-ohm/',
    responsive: true,
    params: ['nivel', 'curso', 'resistencia'],
    courses: ['3ESO', '1BACH'],
    en: {
      title: "Ohm's law with a multimeter",
      description:
        "Lab practical: read the colour code, build the circuit with the ammeter in series and the voltmeter in parallel, measure V and I, get R from the line and check it with the ohmmeter. Challenge: the light bulb. Guided level and Open level.",
    },
    ca: {
      title: "Llei d’Ohm amb multímetre",
      description:
        "Pràctica de laboratori: llegeix el codi de colors, munta el circuit amb l’amperímetre en sèrie i el voltímetre en paral·lel, mesura V i I, obtén R de la recta i comprova-la amb l’ohmímetre. Repte: la bombeta. Nivell guiat i nivell lliure.",
    },
    va: {
      title: "Llei d’Ohm amb multímetre",
      description:
        "Pràctica de laboratori: llegix el codi de colors, munta el circuit amb l’amperímetre en sèrie i el voltímetre en paral·lel, mesura V i I, obtén R de la recta i comprova-la amb l’ohmímetre. Repte: la bombeta. Nivell guiat i nivell lliure.",
    },
    pt: {
      title: "Lei de Ohm com multímetro",
      description:
        "Prática de laboratório: leia o código de cores, monte o circuito com o amperímetro em série e o voltímetro em paralelo, meça V e I, obtenha R pela reta e confira com o ohmímetro. Desafio: a lâmpada. Nível guiado e nível livre.",
    },
    eu: {
      title: "Ohmen legea polimetroarekin",
      description:
        "Laborategiko praktika: irakurri kolore-kodea, muntatu zirkuitua amperemetroa seriean eta voltmetroa paraleloan jarrita, neurtu V eta I, lortu R zuzenetik eta egiaztatu ohmetroarekin. Erronka: bonbilla. Maila gidatua eta maila librea.",
    },
    gl: {
      title: "Lei de Ohm con polímetro",
      description:
        "Práctica de laboratorio: le o código de cores, monta o circuíto co amperímetro en serie e o voltímetro en paralelo, mide V e I, obtén R da recta e compróbaa co ohmímetro. Reto: a lámpada. Nivel guiado e nivel libre.",
    },
  },
];

// Bloques temáticos: las tarjetas «Por temas» de la portada y las páginas /temas/<tema>/.
// Una simulación puede estar en más de un bloque. Al añadir una simulación, añádela
// también a su bloque.
export const TOPICS = [
  {
    id: 'movimiento',
    label: { es: 'Movimiento', en: 'Motion', ca: 'Moviment', va: 'Moviment', pt: 'Movimento', eu: 'Mugimendua', gl: 'Movemento' },
    sims: ['sim-cinematica', 'sim-caida-libre', 'sim-practica-mrua', 'sim-practica-pendulo'],
  },
  {
    id: 'fuerzas',
    label: { es: 'Fuerzas y gravitación', en: 'Forces and gravity', ca: 'Forces i gravitació', va: 'Forces i gravitació', pt: 'Forças e gravitação', eu: 'Indarrak eta grabitazioa', gl: 'Forzas e gravitación' },
    sims: ['sim-arquimedes', 'sim-practica-hooke', 'sim-orbitas', 'sim-plano-inclinado', 'sim-presion-fluidos', 'sim-practica-arquimedes', 'sim-campos'],
  },
  {
    id: 'energia',
    label: { es: 'Energía y electricidad', en: 'Energy and electricity', ca: 'Energia i electricitat', va: 'Energia i electricitat', pt: 'Energia e eletricidade', eu: 'Energia eta elektrizitatea', gl: 'Enerxía e electricidade' },
    sims: ['sim-energia-mecanica', 'sim-circuitos', 'sim-practica-ohm', 'sim-magnetismo', 'sim-rayos', 'sim-practica-calorimetro', 'sim-efecto-invernadero'],
  },
  {
    id: 'ondas',
    label: { es: 'Ondas y luz', en: 'Waves and light', ca: 'Ones i llum', va: 'Ones i llum', pt: 'Ondas e luz', eu: 'Uhinak eta argia', gl: 'Ondas e luz' },
    sims: ['sim-ondas', 'sim-espectros', 'sim-practica-banco-optico', 'sim-practica-snell'],
  },
  {
    id: 'materia',
    label: { es: 'La materia y sus estados', en: 'Matter and its states', ca: 'La matèria i els seus estats', va: 'La matèria i els seus estats', pt: 'A matéria e seus estados', eu: 'Materia eta haren egoerak', gl: 'A materia e os seus estados' },
    sims: ['sim-densidad', 'sim-practica-densidad', 'sim-cambios-estado', 'sim-gases', 'sim-practica-boyle', 'sim-practica-gay-lussac', 'sim-practica-mezclas', 'sim-practica-disolucion', 'sim-practica-dilucion', 'sim-mol'],
  },
  {
    id: 'atomo',
    label: { es: 'El átomo', en: 'The atom', ca: "L'àtom", va: "L'àtom", pt: 'O átomo', eu: 'Atomoa', gl: 'O átomo' },
    sims: ['sim-modelos', 'sim-atomo-real', 'sim-configuracion-electronica', 'sim-orbitales', 'sim-espectros', 'sim-tabla-periodica', 'sim-propiedades-periodicas', 'sim-nucleo'],
  },
  {
    id: 'reacciones',
    label: { es: 'Enlaces y reacciones', en: 'Bonds and reactions', ca: 'Enllaços i reaccions', va: 'Enllaços i reaccions', pt: 'Ligações e reações', eu: 'Loturak eta erreakzioak', gl: 'Enlaces e reaccións' },
    sims: ['sim-enlaces-quimicos', 'sim-isomeros', 'sim-ajuste-reaccion', 'sim-velocidad-reaccion', 'sim-energia-reacciones', 'sim-mol', 'sim-practica-valoracion', 'sim-practica-pila-daniell'],
  },
];

// Cursos, en orden, para el filtro y las tarjetas. En inglés se muestra el
// equivalente por edad en Reino Unido (Year) y EE. UU. (grade); `enTitle`
// recuerda el curso español en el tooltip.
export const COURSES = [
  { id: '2ESO', label: '2.º ESO', en: 'Year 9 (8th grade)', enTitle: 'ESO 2 in Spain · ages 13–14', ca: '2n ESO', va: '2n ESO', pt: '8º ano', eu: 'DBH 2.', gl: '2.º ESO' },
  { id: '3ESO', label: '3.º ESO', en: 'Year 10 (9th grade)', enTitle: 'ESO 3 in Spain · ages 14–15', ca: '3r ESO', va: '3r ESO', pt: '9º ano', eu: 'DBH 3.', gl: '3.º ESO' },
  { id: '4ESO', label: '4.º ESO', en: 'Year 11 (10th grade)', enTitle: 'ESO 4 in Spain · ages 15–16', ca: '4t ESO', va: '4t ESO', pt: '1ª série EM', eu: 'DBH 4.', gl: '4.º ESO' },
  { id: '1BACH', label: '1.º Bach.', en: 'Year 12 (11th grade)', enTitle: 'Bachillerato 1 in Spain · ages 16–17', ca: '1r Batx.', va: '1r Batx.', pt: '2ª série EM', eu: 'Batx. 1.', gl: '1.º Bach.' },
  { id: '2BACH', label: '2.º Bach.', en: 'Year 13 (12th grade)', enTitle: 'Bachillerato 2 in Spain · ages 17–18', ca: '2n Batx.', va: '2n Batx.', pt: '3ª série EM', eu: 'Batx. 2.', gl: '2.º Bach.' },
];

export function courseLabel(id, lang = 'es') {
  const c = COURSES.find((c) => c.id === id);
  return (lang === 'es' ? c?.label : c?.[lang]) || id;
}

// Título y descripción en el idioma de la página.
export function simTitle(sim, lang = 'es') {
  return sim[lang]?.title || sim.title;
}
export function simDescription(sim, lang = 'es') {
  return sim[lang]?.description || sim.description;
}

// Dirección de la simulación para el iframe y el código para insertar.
export function simUrl(sim, lang = 'es') {
  return lang === 'es' ? sim.url : `${sim.url}?lang=${lang}`;
}

// Las etiquetas se guardan en español (son también el valor de los filtros).
const TAGS = {
  en: { Física: 'Physics', Química: 'Chemistry' },
  ca: { Física: 'Física', Química: 'Química' },
  va: { Física: 'Física', Química: 'Química' },
  pt: { Física: 'Física', Química: 'Química' },
  eu: { Física: 'Fisika', Química: 'Kimika' },
  gl: { Física: 'Física', Química: 'Química' },
};
export function tagLabel(tag, lang = 'es') {
  return TAGS[lang]?.[tag] || tag;
}

// Etapas: ya las cubre el filtro por curso, así que no se repiten como etiqueta.
const STAGE_TAGS = ['ESO', 'Bachillerato'];

// Lista ordenada y única de etiquetas de materia presentes en el catálogo (para los filtros).
export const allTags = [...new Set(simulations.flatMap((s) => s.tags))].filter((t) => !STAGE_TAGS.includes(t));

export function subjectTags(sim) {
  return sim.tags.filter((t) => !STAGE_TAGS.includes(t));
}

export function getSimulationById(id) {
  return simulations.find((s) => s.id === id) || null;
}

// Tipos de recurso del filtro «Tipo»: simulaciones y prácticas de laboratorio.
export const KINDS = [
  { id: 'simulacion', label: { es: 'Simulaciones', en: 'Simulations', ca: 'Simulacions', va: 'Simulacions', pt: 'Simuladores', eu: 'Simulazioak', gl: 'Simulacións' } },
  { id: 'practica', label: { es: 'Prácticas de laboratorio', en: 'Lab practicals', ca: 'Pràctiques de laboratori', va: 'Pràctiques de laboratori', pt: 'Práticas de laboratório', eu: 'Laborategiko praktikak', gl: 'Prácticas de laboratorio' } },
];

export const simKind = (sim) => sim.kind || 'simulacion';
export const isPractical = (sim) => simKind(sim) === 'practica';

// Documento del alumnado: en una práctica es el guion (guiones/<nombre>.md, solo
// en español); en una simulación, la ficha de actividades (fichas/<nombre>.md y
// fichas/<idioma>/<nombre>.md). Textos de la web en el idioma de la página.
const FICHA_TEXT = {
  es: { label: 'Ficha de actividades', the: 'la ficha de actividades', toc: 'En esta ficha de actividades', loading: 'Cargando la ficha de actividades…',
    adapt: 'Descárgala en Word o LibreOffice para adaptarla a tu clase antes de repartirla.',
    license: 'Ficha de actividades bajo licencia', licenseEnd: 'puedes adaptarla y compartirla citando la autoría y con la misma licencia.' },
  en: { label: 'Activity worksheet', the: 'the activity worksheet', toc: 'In this worksheet', loading: 'Loading the activity worksheet…',
    adapt: 'Download it in Word or LibreOffice format to adapt it to your class before handing it out.',
    license: 'Activity worksheet licensed under', licenseEnd: 'you may adapt and share it, crediting the author and keeping the same licence.' },
  ca: { label: 'Fitxa d’activitats', the: 'la fitxa d’activitats', toc: 'En aquesta fitxa d’activitats', loading: 'S’està carregant la fitxa d’activitats…',
    adapt: 'Descarrega-la en Word o LibreOffice per adaptar-la a la teva classe abans de repartir-la.',
    license: 'Fitxa d’activitats amb llicència', licenseEnd: 'la pots adaptar i compartir citant-ne l’autoria i amb la mateixa llicència.' },
  va: { label: 'Fitxa d’activitats', the: 'la fitxa d’activitats', toc: 'En esta fitxa d’activitats', loading: 'S’està carregant la fitxa d’activitats…',
    adapt: 'Descarrega-la en Word o LibreOffice per adaptar-la a la teua classe abans de repartir-la.',
    license: 'Fitxa d’activitats amb llicència', licenseEnd: 'la pots adaptar i compartir citant-ne l’autoria i amb la mateixa llicència.' },
  eu: { label: 'Jarduera-fitxa', the: 'jarduera-fitxa', toc: 'Jarduera-fitxa honetan', loading: 'Jarduera-fitxa kargatzen…',
    adapt: 'Deskargatu Word edo LibreOffice formatuan, banatu aurretik zure taldera egokitzeko.',
    license: 'Jarduera-fitxaren lizentzia', licenseEnd: 'egokitu eta partekatu dezakezu, egilea aipatuz eta lizentzia bera erabiliz.' },
  gl: { label: 'Ficha de actividades', the: 'a ficha de actividades', toc: 'Nesta ficha de actividades', loading: 'Cargando a ficha de actividades…',
    adapt: 'Descárgaa en Word ou LibreOffice para adaptala á túa clase antes de repartila.',
    license: 'Ficha de actividades baixo licenza', licenseEnd: 'podes adaptala e compartila citando a autoría e coa mesma licenza.' },
  pt: { label: 'Ficha de atividades', the: 'a ficha de atividades', toc: 'Nesta ficha de atividades', loading: 'Carregando a ficha de atividades…',
    adapt: 'Baixe em Word ou LibreOffice para adaptá-la à sua turma antes de distribuí-la.',
    license: 'Ficha de atividades sob licença', licenseEnd: 'você pode adaptá-la e compartilhá-la citando a autoria e com a mesma licença.' },
};
const GUION_TEXT = {
  es: { title: 'Guion de la práctica', label: 'Guion del alumnado', short: 'Guion', the: 'el guion', type: 'Guion de prácticas',
    toc: 'En este guion', loading: 'Cargando el guion…',
    adapt: 'Descárgalo en Word o LibreOffice para adaptarlo a tu clase antes de repartirlo.',
    license: 'Guion bajo licencia', licenseEnd: 'puedes adaptarlo y compartirlo citando la autoría y con la misma licencia.' },
  en: { title: 'Lab sheet', label: 'Student lab sheet', short: 'Lab sheet', the: 'the lab sheet', type: 'Lab sheet',
    toc: 'In this lab sheet', loading: 'Loading the lab sheet…',
    adapt: 'Download it in Word or LibreOffice format to adapt it to your class before handing it out.',
    license: 'Lab sheet licensed under', licenseEnd: 'you may adapt and share it, crediting the author and keeping the same licence.' },
  ca: { title: 'Guió de la pràctica', label: 'Guió de l’alumnat', short: 'Guió', the: 'el guió', type: 'Guió de pràctiques',
    toc: 'En aquest guió', loading: 'S’està carregant el guió…',
    adapt: 'Descarrega’l en Word o LibreOffice per adaptar-lo a la teva classe abans de repartir-lo.',
    license: 'Guió amb llicència', licenseEnd: 'el pots adaptar i compartir citant-ne l’autoria i amb la mateixa llicència.' },
  va: { title: 'Guió de la pràctica', label: 'Guió de l’alumnat', short: 'Guió', the: 'el guió', type: 'Guió de pràctiques',
    toc: 'En este guió', loading: 'S’està carregant el guió…',
    adapt: 'Descarrega’l en Word o LibreOffice per adaptar-lo a la teua classe abans de repartir-lo.',
    license: 'Guió amb llicència', licenseEnd: 'el pots adaptar i compartir citant-ne l’autoria i amb la mateixa llicència.' },
  eu: { title: 'Praktikaren gidoia', label: 'Ikaslearen gidoia', short: 'Gidoia', the: 'gidoia', type: 'Praktiken gidoia',
    toc: 'Gidoi honetan', loading: 'Gidoia kargatzen…',
    adapt: 'Deskargatu Word edo LibreOffice formatuan, banatu aurretik zure taldera egokitzeko.',
    license: 'Gidoiaren lizentzia', licenseEnd: 'egokitu eta partekatu dezakezu, egilea aipatuz eta lizentzia bera erabiliz.' },
  gl: { title: 'Guión da práctica', label: 'Guión do alumnado', short: 'Guión', the: 'o guión', type: 'Guión de prácticas',
    toc: 'Neste guión', loading: 'Cargando o guión…',
    adapt: 'Descárgao en Word ou LibreOffice para adaptalo á túa clase antes de repartilo.',
    license: 'Guión baixo licenza', licenseEnd: 'podes adaptalo e compartilo citando a autoría e coa mesma licenza.' },
  pt: { title: 'Roteiro da prática', label: 'Roteiro dos alunos', short: 'Roteiro', the: 'o roteiro', type: 'Roteiro de práticas',
    toc: 'Neste roteiro', loading: 'Carregando o roteiro…',
    adapt: 'Baixe em Word ou LibreOffice para adaptá-lo à sua turma antes de distribuí-lo.',
    license: 'Roteiro sob licença', licenseEnd: 'você pode adaptá-lo e compartilhá-lo citando a autoria e com a mesma licença.' },
};
export function studentDoc(sim, lang = 'es') {
  if (isPractical(sim)) return { ...(GUION_TEXT[lang] || GUION_TEXT.es), file: 'guion' };
  const t = FICHA_TEXT[lang] || FICHA_TEXT.es;
  return { ...t, title: t.label, short: t.label, file: 'ficha', type: t.label };
}

// ¿Está en este idioma? (Todas están en los cinco; `langs` queda para alguna futura.)
export const availableIn = (sim, lang = 'es') => !sim.langs || sim.langs.includes(lang);

// Catálogo de un idioma.
export const simulationsIn = (lang = 'es') => simulations.filter((s) => availableIn(s, lang));
