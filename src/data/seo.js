// Título y descripción para Google (el <title> y la meta description) de las
// simulaciones y de sus guías docentes, en español, inglés y portugués de Brasil.
//
// No cambian lo que se ve en la web (tarjetas, cabecera, H1): solo lo que sale en
// el resultado de búsqueda. Se escriben con las palabras que la gente busca de
// verdad, sacadas de Search Console («simulador cambios de estado», «atomic spectra
// simulation», «atomo interactivo», «enlaces quimicos interactivos»…).
//
// Pautas: título de unos 50-60 caracteres (Google añade « · SimulaCiencia» y corta
// hacia los 60), con la palabra «simulador»/«simulación» o «simulation» junto al tema;
// descripción de 120-160 caracteres que diga qué se hace en la simulación y para
// qué cursos. En portugués, con las palabras que se buscan en Brasil («simulador»,
// «estados físicos da matéria», «distribuição eletrônica»…). En catalán, valenciano, euskera y gallego se usan el título y la descripción del
// catálogo (src/data/simulations.js).
//
// `guideTitle` y `guideDescription` son los de la guía docente (/guias/<sim>/):
// sustituyen al resumen de la «Ficha rápida», que habla de la simulación y no del
// profesorado que busca cómo explicar el tema.
export const SIM_SEO = {
  'sim-arquimedes': {
    es: {
      title: 'Simulación del principio de Arquímedes: empuje y flotación',
      description: 'Simulación gratuita del principio de Arquímedes: mira cuándo un cuerpo flota o se hunde y compara su peso con el empuje, con materiales y líquidos reales.',
      guideTitle: 'Principio de Arquímedes: guía didáctica para 3.º y 4.º ESO',
      guideDescription: 'Cómo explicar el empuje y la flotación con una simulación: secuencia de clase, ideas previas del alumnado y simplificaciones. Gratis, en PDF y Word.',
    },
    en: {
      title: "Archimedes' Principle Simulation: Buoyancy and Upthrust",
      description: 'Free Archimedes’ principle simulation: see when an object floats or sinks and compare its weight with the upthrust, using real materials and liquids.',
      guideTitle: "Teaching Archimedes' Principle: Guide for Ages 14–16",
      guideDescription: 'How to teach buoyancy and upthrust with a free simulation: lesson sequence, common student misconceptions and simplifications. PDF and Word.',
    },
    pt: {
      title: "Simulador do princípio de Arquimedes: empuxo e flutuação",
      description: "Simulador grátis do princípio de Arquimedes: veja quando um corpo flutua ou afunda e compare o peso com o empuxo, com materiais e líquidos reais.",
      guideTitle: "Princípio de Arquimedes: guia do professor para o 9º ano e o Ensino Médio",
      guideDescription: "Como ensinar empuxo e flutuação com um simulador: sequência de aula, ideias prévias dos alunos e simplificações. Grátis, em PDF e Word.",
    },
  },
  'sim-densidad': {
    es: {
      title: 'Simulador de densidad: masa, volumen y balanza',
      description: 'Simulador de densidad gratis: compara corcho, agua, hielo o plomo, mira cuánta masa tiene cada litro y compruébalo en una balanza. Para 2.º a 4.º ESO.',
      guideTitle: 'Densidad: guía didáctica con simulación para 2.º a 4.º ESO',
      guideDescription: 'Cómo explicar la densidad con una simulación: masa, volumen y flotación, secuencia de clase e ideas previas del alumnado. Gratis, en PDF y Word.',
    },
    en: {
      title: 'Density Simulation: Compare Mass and Volume of Materials',
      description: 'Free density simulation: compare cork, water, ice or lead, see how much mass each litre has and check it on a two-pan balance. For ages 13–16.',
      guideTitle: 'Teaching Density with a Simulation: Guide for Ages 13–16',
      guideDescription: 'How to teach density with a free simulation: mass, volume and floating, a lesson sequence and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de densidade: massa, volume e balança",
      description: "Simulador de densidade grátis: compare cortiça, água, gelo ou chumbo, veja quanta massa tem cada litro e confira numa balança. Do 8º ano ao Ensino Médio.",
      guideTitle: "Densidade: guia do professor com simulador para o Ensino Fundamental",
      guideDescription: "Como ensinar densidade com um simulador: massa, volume e flutuação, sequência de aula e ideias prévias dos alunos. Grátis, em PDF e Word.",
    },
  },
  'sim-espectros': {
    es: {
      title: 'Simulador de espectros atómicos de emisión y absorción',
      description: 'Simulador gratuito de espectros de emisión y absorción: elige un elemento y mira qué salto del electrón produce cada línea. Para 4.º ESO y Bachillerato.',
      guideTitle: 'Espectros atómicos: guía didáctica para 4.º ESO y Bachillerato',
      guideDescription: 'Cómo explicar los espectros atómicos con una simulación: emisión, absorción y niveles de energía, secuencia de clase e ideas previas. En PDF y Word.',
    },
    en: {
      title: 'Interactive Atomic Spectra Simulation: Emission and Absorption',
      description: 'Free atomic spectra simulation: choose an element, see its emission and absorption lines and the electron transition behind each one. For ages 15–18.',
      guideTitle: 'Teaching Atomic Spectra: Simulation Guide for Ages 15–18',
      guideDescription: 'How to teach emission and absorption spectra and energy levels with a free simulation: lesson sequence and common misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de espectros atômicos de emissão e absorção",
      description: "Simulador grátis de espectros de emissão e absorção: escolha um elemento e veja qual salto do elétron produz cada linha. Para o Ensino Médio.",
      guideTitle: "Espectros atômicos: guia do professor para o Ensino Médio",
      guideDescription: "Como ensinar espectros atômicos com um simulador: emissão, absorção e níveis de energia, sequência de aula e ideias prévias. Em PDF e Word.",
    },
  },
  'sim-gases': {
    es: {
      title: 'Simulador de gases: teoría cinética y leyes de Boyle y Gay-Lussac',
      description: 'Simulador de gases con partículas: cambia presión, volumen y temperatura y comprueba las leyes de Boyle y de Gay-Lussac con la teoría cinética. Gratis.',
      guideTitle: 'Teoría cinética de los gases: guía didáctica para 2.º a 4.º ESO',
      guideDescription: 'Cómo explicar la presión y las leyes de los gases con una simulación de partículas: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: "Gas Laws Simulation: Kinetic Theory, Boyle and Gay-Lussac",
      description: 'Free particle simulation of a gas: change pressure, volume and temperature and test Boyle’s and Gay-Lussac’s laws with kinetic theory. For ages 13–16.',
      guideTitle: 'Teaching Kinetic Theory and Gas Laws: Guide for Ages 13–16',
      guideDescription: 'How to teach gas pressure and the gas laws with a free particle simulation: lesson sequence and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de gases: pressão, volume e temperatura",
      description: "Simulador grátis da teoria cinética dos gases: veja as moléculas colidirem com as paredes e verifique as leis de Boyle, Charles e Gay-Lussac. 9º ano e Ensino Médio.",
      guideTitle: "Teoria cinética dos gases: guia do professor com simulador",
      guideDescription: "Como ensinar pressão e leis dos gases com o modelo de partículas: sequência de aula, ideias prévias e simplificações. Grátis, em PDF e Word.",
    },
  },
  'sim-modelos': {
    es: {
      title: 'Simulador de modelos atómicos: Thomson y Rutherford',
      description: 'Simulador de modelos atómicos: lanza partículas alfa contra el átomo de Thomson y el de Rutherford y descubre por qué el átomo tiene núcleo. Gratis.',
      guideTitle: 'Modelos atómicos: guía didáctica con simulación para ESO',
      guideDescription: 'Cómo explicar el paso del modelo de Thomson al de Rutherford con una simulación del experimento: secuencia de clase e ideas previas. En PDF y Word.',
    },
    en: {
      title: "Atomic Models Simulation: Thomson vs Rutherford's Experiment",
      description: 'Free atomic models simulation: fire alpha particles at Thomson’s and Rutherford’s atoms and discover why the atom must have a nucleus. For ages 13–18.',
      guideTitle: 'Teaching Atomic Models: Rutherford Simulation Guide',
      guideDescription: 'How to teach the move from Thomson’s to Rutherford’s model with a free simulation of the experiment: lesson sequence and misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador do experimento de Rutherford: modelos atômicos",
      description: "Simulador grátis do experimento de Rutherford: lance partículas α contra uma lâmina de ouro e veja por que o modelo de Thomson foi abandonado. 9º ano e Ensino Médio.",
      guideTitle: "Modelos atômicos de Thomson e Rutherford: guia do professor",
      guideDescription: "Como ensinar a história dos modelos atômicos com o experimento de Geiger e Marsden: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-velocidad-reaccion': {
    es: {
      title: 'Simulador de velocidad de reacción y teoría de colisiones',
      description: 'Simulador de velocidad de reacción: cambia temperatura, concentración y catalizador y mira, choque a choque, por qué la reacción va más rápida. Gratis.',
      guideTitle: 'Velocidad de reacción: guía didáctica con simulación',
      guideDescription: 'Cómo explicar la velocidad de reacción y la teoría de colisiones con una simulación: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Reaction Rate Simulation: Collision Theory and Catalysts',
      description: 'Free reaction rate simulation: change temperature, concentration and catalyst and see, collision by collision, why the reaction speeds up.',
      guideTitle: 'Teaching Reaction Rate and Collision Theory: Simulation Guide',
      guideDescription: 'How to teach reaction rate and collision theory with a free simulation: lesson sequence and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de velocidade de reação e catalisadores",
      description: "Simulador grátis de cinética química: veja como temperatura, concentração e catalisador mudam a rapidez de uma reação, com a teoria das colisões. 9º ano e Ensino Médio.",
      guideTitle: "Velocidade de reação: guia do professor com simulador",
      guideDescription: "Como ensinar cinética química e teoria das colisões com um simulador: sequência de aula, ideias prévias e simplificações. Em PDF e Word.",
    },
  },
  'sim-atomo-real': {
    es: {
      title: 'Átomo interactivo: construye átomos, isótopos e iones',
      description: 'Simulador de átomo interactivo: une protones, neutrones y electrones, descubre isótopos e iones, mira desintegrarse un núcleo y compáralo a escala real. Para ESO.',
      guideTitle: 'Estructura del átomo: guía didáctica con simulación para ESO',
      guideDescription: 'Cómo explicar número atómico, isótopos, iones y el tamaño del núcleo con una simulación interactiva: secuencia de clase e ideas previas. En PDF y Word.',
    },
    en: {
      title: 'Build an Atom Simulation: Isotopes, Ions and the Nucleus',
      description: 'Free build-an-atom simulation: add protons, neutrons and electrons, discover isotopes and ions, watch a nucleus decay and compare it to scale. Ages 13–16.',
      guideTitle: 'Teaching Atomic Structure: Simulation Guide for Ages 13–16',
      guideDescription: 'How to teach atomic number, isotopes, ions and the size of the nucleus with a free interactive simulation: lesson sequence and misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador do átomo: prótons, nêutrons, elétrons e íons",
      description: "Simulador grátis do átomo: monte átomos, descubra isótopos e íons, veja um núcleo radioativo se transformar e compare núcleo e átomo em escala. 9º ano e Ensino Médio.",
      guideTitle: "Estrutura do átomo: guia do professor com simulador",
      guideDescription: "Como ensinar número atômico, isótopos e íons com um simulador: sequência de aula, ideias prévias dos alunos e simplificações. Em PDF e Word.",
    },
  },
  'sim-enlaces-quimicos': {
    es: {
      title: 'Enlaces químicos interactivos: iónico, covalente y metálico',
      description: 'Simulación de enlaces químicos: mira cómo los átomos ganan, comparten o ponen en común electrones en el enlace iónico, covalente y metálico. Gratis.',
      guideTitle: 'Enlace químico: guía didáctica con simulación para ESO y Bach.',
      guideDescription: 'Cómo explicar el enlace iónico, covalente y metálico con una simulación interactiva: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Chemical Bonding Simulation: Ionic, Covalent and Metallic',
      description: 'Free chemical bonding simulation: see how atoms gain, share or delocalise electrons in ionic, covalent and metallic bonds. For ages 14–17.',
      guideTitle: 'Teaching Chemical Bonding: Simulation Guide for Ages 14–17',
      guideDescription: 'How to teach ionic, covalent and metallic bonding with a free interactive simulation: lesson sequence and common misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de ligações químicas: iônica, covalente e metálica",
      description: "Simulador grátis de ligações químicas: forme ligações iônicas, covalentes e metálicas átomo por átomo e teste as propriedades da substância. 9º ano e Ensino Médio.",
      guideTitle: "Ligações químicas: guia do professor com simulador",
      guideDescription: "Como ensinar ligação iônica, covalente e metálica com um simulador: sequência de aula, ideias prévias e simplificações. Grátis, em PDF e Word.",
    },
  },
  'sim-orbitas': {
    es: {
      title: 'Simulador de órbitas y gravitación: Newton y Kepler',
      description: 'Simulador de órbitas: la bala de cañón de Newton, el Sistema Solar, las leyes de Kepler y las estrellas binarias. Gratis, para ESO y Bachillerato.',
      guideTitle: 'Órbitas y gravitación: guía didáctica con simulación',
      guideDescription: 'Cómo explicar la gravitación y las leyes de Kepler con una simulación de órbitas: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: "Orbits and Gravity Simulation: Newton's Cannon and Kepler's Laws",
      description: 'Free orbit simulation: Newton’s cannonball, the Solar System, Kepler’s laws and binary stars in one place. For ages 14–18.',
      guideTitle: 'Teaching Gravity and Orbits: Simulation Guide for Ages 14–18',
      guideDescription: 'How to teach gravitation and Kepler’s laws with a free orbit simulation: lesson sequence and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de órbitas e gravitação: leis de Kepler",
      description: "Simulador grátis de gravitação: ponha a bala de canhão de Newton em órbita e verifique as leis de Kepler no Sistema Solar e em estrelas duplas. Ensino Médio.",
      guideTitle: "Gravitação e leis de Kepler: guia do professor com simulador",
      guideDescription: "Como ensinar gravitação, órbitas e as leis de Kepler com um simulador: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-cambios-estado': {
    es: {
      title: 'Simulador de cambios de estado y diagrama de fases',
      description: 'Simulador de cambios de estado: calienta y enfría agua u otras sustancias, mira sus partículas y la curva de calentamiento y explora el diagrama de fases.',
      guideTitle: 'Cambios de estado: guía didáctica para 2.º a 4.º ESO',
      guideDescription: 'Cómo explicar los cambios de estado con una simulación: partículas, curva de calentamiento y diagrama de fases, con las ideas previas del alumnado.',
    },
    en: {
      title: 'Changes of State Simulation: Heating Curve and Phase Diagram',
      description: 'Free changes of state simulation: heat and cool water and other substances, watch the particles and the heating curve, and explore the phase diagram.',
      guideTitle: 'Teaching Changes of State: Simulation Guide for Ages 13–16',
      guideDescription: 'How to teach melting, boiling and heating curves with a free particle simulation, including phase diagrams and common misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de mudanças de estado físico da matéria",
      description: "Simulador grátis dos estados físicos da matéria: aqueça e resfrie uma substância, veja suas partículas e a curva de aquecimento e use o diagrama de fases.",
      guideTitle: "Estados físicos da matéria: guia do professor com simulador",
      guideDescription: "Como ensinar mudanças de estado com o modelo de partículas e a curva de aquecimento: sequência de aula e ideias prévias. Em PDF e Word.",
    },
  },
  'sim-ajuste-reaccion': {
    es: {
      title: 'Simulador para ajustar (balancear) reacciones químicas',
      description: 'Ajuste o balanceo de ecuaciones químicas: mira cómo se reordenan los átomos, comprueba la ley de Lavoisier en una balanza y halla el reactivo limitante.',
      guideTitle: 'Ajuste de reacciones: guía didáctica con simulación',
      guideDescription: 'Cómo explicar el ajuste de ecuaciones, la conservación de la masa y el reactivo limitante con una simulación: secuencia e ideas previas. En PDF y Word.',
    },
    en: {
      title: 'Balancing Chemical Equations Simulation',
      description: 'Free simulation for balancing chemical equations: watch the atoms rearrange, check conservation of mass on a balance and find the limiting reactant.',
      guideTitle: 'Teaching Balancing Equations: Simulation Guide for Ages 14–17',
      guideDescription: 'How to teach balancing equations, conservation of mass and limiting reactants with a free simulation: lesson sequence and misconceptions.',
    },
    pt: {
      title: "Simulador de balanceamento de equações químicas",
      description: "Simulador grátis de balanceamento de equações: veja os átomos se reorganizarem, verifique as leis de Lavoisier e Proust e encontre o reagente limitante.",
      guideTitle: "Balanceamento de equações: guia do professor com simulador",
      guideDescription: "Como ensinar balanceamento, conservação da massa e reagente limitante com um simulador: sequência de aula e ideias prévias. Em PDF e Word.",
    },
  },
  'sim-energia-mecanica': {
    es: {
      title: 'Simulador de energía mecánica: montaña rusa y péndulo',
      description: 'Simulador de energía mecánica: mira en una montaña rusa y en un péndulo cómo la energía potencial se convierte en cinética, echa una carrera de masas y comprueba qué hace el rozamiento. Gratis.',
      guideTitle: 'Energía mecánica: guía didáctica con simulación',
      guideDescription: 'Cómo explicar la energía cinética, la potencial y su conservación con una simulación de montaña rusa: secuencia e ideas previas. En PDF y Word.',
    },
    en: {
      title: 'Mechanical Energy Simulation: Roller Coaster and Pendulum',
      description: 'Free energy simulation: watch potential energy turn into kinetic energy on a roller coaster and a pendulum, race carts of different mass and see what friction does. For ages 14–17.',
      guideTitle: 'Teaching Kinetic and Potential Energy: Simulation Guide',
      guideDescription: 'How to teach kinetic and potential energy and their conservation with a free roller coaster simulation: lesson sequence and misconceptions.',
    },
    pt: {
      title: "Simulador de energia mecânica: montanha-russa e pêndulo",
      description: "Simulador grátis de energia mecânica: veja a energia potencial virar cinética numa montanha-russa e num pêndulo, com e sem atrito. 9º ano e Ensino Médio.",
      guideTitle: "Energia mecânica: guia do professor com simulador",
      guideDescription: "Como ensinar a conservação da energia mecânica com uma montanha-russa e um pêndulo: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-circuitos': {
    es: {
      title: 'Simulador de circuitos eléctricos: serie, paralelo y ley de Ohm',
      description: 'Simulador de circuitos eléctricos: monta bombillas o resistencias en serie y en paralelo, mide tensión e intensidad y comprueba la ley de Ohm. Gratis.',
      guideTitle: 'Circuitos eléctricos: guía didáctica para 2.º y 3.º ESO',
      guideDescription: 'Cómo explicar tensión, intensidad y la ley de Ohm con una simulación de circuitos: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: "Electric Circuits Simulation: Series, Parallel and Ohm's Law",
      description: 'Free electric circuits simulation: build series and parallel circuits with bulbs or resistors, measure voltage and current and check Ohm’s law.',
      guideTitle: 'Teaching Electric Circuits: Simulation Guide for Ages 13–15',
      guideDescription: 'How to teach voltage, current and Ohm’s law with a free circuit simulation: lesson sequence and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de circuitos elétricos: lei de Ohm, série e paralelo",
      description: "Simulador grátis de circuitos elétricos: monte circuitos em série e em paralelo, meça tensão e corrente, verifique a lei de Ohm e veja os elétrons no fio.",
      guideTitle: "Circuitos elétricos: guia do professor com simulador",
      guideDescription: "Como ensinar corrente, tensão, resistência e a lei de Ohm com um simulador: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-cinematica': {
    es: {
      title: 'Simulador de MRU y MRUA con gráficas x‑t, v‑t y a‑t',
      description: 'Simulador de gráficas del movimiento: MRU y MRUA con un coche en una pista, gráficas x‑t, v‑t y a‑t en vivo y 10 retos. Gratis, para 2.º, 3.º y 4.º ESO.',
      guideTitle: 'Gráficas del movimiento: guía didáctica con simulación para ESO',
      guideDescription: 'Cómo enseñar a leer gráficas x‑t y v‑t del MRU y del MRUA con una simulación: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Motion Graphs Simulation: Distance-Time and Velocity-Time',
      description: 'Free motion graphs simulation: a car on a track with live position-time, velocity-time and acceleration-time graphs, plus 10 graph-matching challenges. Ages 13–16.',
      guideTitle: 'Teaching Motion Graphs: Simulation Guide for Ages 13–16',
      guideDescription: 'How to teach distance-time and velocity-time graphs, constant velocity and acceleration with a free simulation: lesson sequence and misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de gráficos do movimento: MRU e MRUV",
      description: "Simulador grátis de cinemática: veja os gráficos x‑t, v‑t e a‑t do MRU e do MRUV desenhados enquanto o móvel avança, com 10 desafios. 9º ano e Ensino Médio.",
      guideTitle: "Gráficos do movimento (MRU e MRUV): guia do professor",
      guideDescription: "Como ensinar a ler gráficos posição × tempo e velocidade × tempo com um simulador: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-ondas': {
    es: {
      title: 'Simulador de ondas: transversales y longitudinales',
      description: 'Simulador de ondas con cuerda y muelle: ondas transversales y longitudinales, amplitud, longitud de onda y período. Gratis, para 4.º ESO y Bachillerato.',
      guideTitle: 'Ondas: guía didáctica con simulación para 4.º ESO y 2.º Bach.',
      guideDescription: 'Cómo explicar las ondas y sus magnitudes con una simulación de cuerda y muelle: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Waves Simulation: Transverse and Longitudinal Waves',
      description: 'Free waves simulation with a string and a spring: transverse and longitudinal waves, amplitude, wavelength and period. For ages 15–18.',
      guideTitle: 'Teaching Waves: Simulation Guide for Ages 15–18',
      guideDescription: 'How to teach transverse and longitudinal waves, wavelength and period with a free simulation: lesson sequence and misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de ondas: transversais, longitudinais e grandezas",
      description: "Simulador grátis de ondas numa corda e numa mola: distinga ondas transversais e longitudinais e meça amplitude, comprimento de onda e período. 9º ano e Ensino Médio.",
      guideTitle: "Ondas mecânicas: guia do professor com simulador",
      guideDescription: "Como ensinar ondas transversais e longitudinais e suas grandezas com um simulador: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-fuerzas': {
    es: {
      title: 'Simulador de fuerzas y leyes de Newton con rozamiento',
      description: 'Simulador de las leyes de Newton: empuja una caja sobre hielo, madera o cemento y mira las fuerzas, la resultante y la velocidad. Gratis, para 3.º y 4.º ESO.',
      guideTitle: 'Fuerzas y leyes de Newton: guía didáctica con simulación para ESO',
      guideDescription: 'Cómo enseñar las tres leyes de Newton y el rozamiento con una simulación: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Newton’s Laws and Friction Simulation',
      description: 'Free Newton’s laws simulation: push a box over ice, wood or concrete and watch the forces, the resultant and the velocity. Two skaters show action and reaction. Ages 14–16.',
      guideTitle: 'Teaching Newton’s Laws and Friction: Simulation Guide for Ages 14–16',
      guideDescription: 'How to teach Newton’s three laws and friction with a free simulation: lesson sequence and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de forças e leis de Newton com atrito",
      description: "Simulador grátis das leis de Newton: empurre uma caixa sobre gelo, madeira ou cimento e veja as forças, a resultante e a velocidade. Dois patinadores mostram ação e reação. Para o 9º ano e o Ensino Médio.",
      guideTitle: "Forças e leis de Newton: guia do professor com simulador",
      guideDescription: "Como ensinar as três leis de Newton e o atrito com um simulador: sequência de aula e ideias prévias dos alunos. Grátis, em PDF e Word.",
    },
  },
  'sim-configuracion-electronica': {
    es: {
      title: 'Simulador de configuración electrónica y diagrama de Moeller',
      description: 'Simulador de configuración electrónica: llena un átomo electrón a electrón, con Hund, Pauli y el diagrama de Moeller, y mira la tabla periódica. Gratis, para 4.º ESO y Bachillerato.',
      guideTitle: 'Configuración electrónica: guía didáctica con simulación para ESO y Bachillerato',
      guideDescription: 'Cómo enseñar la configuración electrónica, las reglas de Hund y Pauli y el orden de llenado con una simulación: secuencia de clase e ideas previas. En PDF y Word.',
    },
    en: {
      title: 'Electron Configuration Simulation: Hund, Pauli and Aufbau',
      description: 'Free electron configuration simulation: fill an atom electron by electron, see Hund’s rule, the Pauli principle and the Moeller diagram, and watch the periodic table. Ages 15–18.',
      guideTitle: 'Teaching Electron Configuration: Simulation Guide for Ages 15–18',
      guideDescription: 'How to teach electron configuration, Hund’s rule, the Pauli principle and filling order with a free simulation: lesson sequence and common misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de configuração eletrônica e diagrama de Pauling",
      description: "Simulador grátis de distribuição eletrônica: preencha um átomo elétron por elétron, com as regras de Hund e Pauli, íons e exceções, e veja a tabela periódica.",
      guideTitle: "Configuração eletrônica: guia do professor com simulador",
      guideDescription: "Como ensinar a distribuição eletrônica, as regras de Hund e Pauli e a tabela periódica com um simulador: sequência de aula e ideias prévias. Em PDF e Word.",
    },
  },
  'sim-orbitales': {
    es: {
      title: 'Visor de orbitales atómicos en 3D: s, p, d y f',
      description: 'Visor de orbitales atómicos calculados con la ecuación de Schrödinger: isosuperficie con fase, densidad y puntos, nodos, cortes y probabilidad radial. Del 1s al 6f y átomos de H a Kr. Gratis.',
      guideTitle: 'Orbitales atómicos: guía didáctica con simulación para Bachillerato',
      guideDescription: 'Cómo enseñar el concepto de orbital, los números cuánticos y los nodos con un visor 3D: secuencia de clase e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Atomic Orbital Viewer in 3D: s, p, d and f Orbitals',
      description: 'Free viewer of atomic orbitals calculated from the Schrödinger equation: isosurface with phase, density and points, nodes, cuts and radial probability. From 1s to 6f, atoms from H to Kr.',
      guideTitle: 'Teaching Atomic Orbitals: Simulation Guide for Ages 16–18',
      guideDescription: 'How to teach the orbital concept, quantum numbers and nodes with a 3D viewer: lesson sequence and common misconceptions. PDF and Word.',
    },
    pt: {
      title: "Orbitais atômicos em 3D: visualizador de s, p, d e f",
      description: "Visualizador grátis de orbitais atômicos calculados com a equação de Schrödinger: isossuperfície com fase, nuvem de densidade, nós e gráficos radiais. Ensino Médio e universidade.",
      guideTitle: "Orbitais atômicos: guia do professor com simulador",
      guideDescription: "Como ensinar orbitais, números quânticos e nós com um visualizador 3D: sequência de aula e ideias prévias. Grátis, em PDF e Word.",
    },
  },
  'sim-isomeros': {
    es: {
      title: 'Visor de isomería: isómeros en 3D y sus fórmulas',
      description: 'Visor de isomería para Bachillerato: compara dos isómeros con su modelo 3D y sus fórmulas semidesarrollada, desarrollada y esquemática. Cadena, posición, función, cis-trans y enantiómeros. Gratis.',
      guideTitle: 'Isomería: guía didáctica con simulación para Bachillerato',
      guideDescription: 'Cómo enseñar la isomería estructural y la estereoisomería (cis-trans y enantiómeros) con un visor 3D: secuencia de clase e ideas previas. En PDF y Word.',
    },
    en: {
      title: 'Isomerism Viewer: 3D Isomers and Their Formulas',
      description: 'Free isomerism viewer: compare two isomers with their 3D model and their condensed, displayed and skeletal formulas. Chain, position, functional group, cis-trans and enantiomers. Ages 16–18.',
      guideTitle: 'Teaching Isomerism: Simulation Guide for Ages 16–18',
      guideDescription: 'How to teach structural isomerism and stereoisomerism (cis-trans and enantiomers) with a 3D viewer: lesson sequence and common misconceptions. PDF and Word.',
    },
    pt: {
      title: "Visualizador de isomeria: isômeros em 3D e suas fórmulas",
      description: "Visualizador grátis de isomeria: compare dois isômeros com seu modelo 3D e as fórmulas condensada, estrutural e de bastão. Cadeia, posição, função, cis-trans e enantiômeros.",
      guideTitle: "Isomeria: guia do professor com simulador para o Ensino Médio",
      guideDescription: "Como ensinar isomeria plana e espacial (cis-trans e enantiômeros) com um visualizador 3D: sequência de aula e ideias prévias. Em PDF e Word.",
    },
  },
  'sim-caida-libre': {
    es: {
      title: 'Simulador de caída libre y tiro parabólico',
      description: 'Simulador de caída libre, tiro vertical y tiro parabólico con estela, vectores, gráficas y botón para quitar el aire. Gratis, para 4.º ESO y 1.º Bach.',
      guideTitle: 'Caída libre y tiro parabólico: guía didáctica para 4.º ESO y 1.º Bach.',
      guideDescription: 'Cómo explicar la caída libre y el tiro parabólico con una simulación: secuencia de clase, retos e ideas previas del alumnado. En PDF y Word.',
    },
    en: {
      title: 'Free Fall and Projectile Motion Simulation',
      description: 'Free simulation of free fall, vertical throws and projectile motion with a strobe trail, vectors, graphs and an air on/off switch. For ages 15–17.',
      guideTitle: 'Teaching Free Fall and Projectiles: Simulation Guide for Ages 15–17',
      guideDescription: 'How to teach free fall and projectile motion with a free simulation: lesson sequence, challenges and common student misconceptions. PDF and Word.',
    },
    pt: {
      title: "Simulador de queda livre e lançamento oblíquo",
      description: "Simulador grátis de queda livre, lançamento vertical e lançamento oblíquo com rastro, vetores, gráficos e botão para tirar o ar. Para o Ensino Médio.",
      guideTitle: "Queda livre e lançamento oblíquo: guia do professor",
      guideDescription: "Como ensinar queda livre e lançamento oblíquo com um simulador: sequência de aula, desafios e ideias prévias dos alunos. Em PDF e Word.",
    },
  },
};

export const simSeo = (sim, lang) => SIM_SEO[sim?.id]?.[lang] || null;
