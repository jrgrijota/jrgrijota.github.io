// Cómo poner una simulación en cada plataforma: los pasos del diálogo «Insertar» de
// cada simulación y de la página /insertar-en-tu-aula/.
//
// Comprobado en noviembre de 2026 con la documentación oficial y el código de cada
// plataforma (revisar si cambian sus menús):
// - Moodle 4.x: una Página y un Área de texto y medios se muestran sin limpiar el
//   HTML (mod/page/view.php y format_module_intro() con noclean), así que el iframe
//   se conserva, salvo que la administración active «limpiar contenido en todas
//   partes» (forceclean). El código fuente del editor TinyMCE está en los menús
//   Ver y Herramientas; en el editor antiguo, Atto, es el botón HTML.
// - Google Sites: Insertar → Insertar → Insertar código → Siguiente → Insertar → Publicar
//   (support.google.com/sites/answer/90569).
// - Teams: desde julio de 2024, las pestañas «Sitio web» del Teams nuevo (escritorio
//   y web) abren la página en el navegador en vez de mostrarla dentro (MC708500), así
//   que en Teams se comparte el enlace.
// - Classroom: no admite insertar páginas; los adjuntos son Drive, Enlace, Archivo y
//   YouTube (support.google.com/edu/classroom/answer/9849192).
//
// Textos en los siete idiomas. Los nombres de menús y botones en en, ca, va, eu, gl y pt
// siguen la interfaz de cada plataforma en ese idioma (revisar si cambian).
//
// kind: 'code' copia el código de inserción; 'link', el enlace.

export const PLATFORMS = [
  {
    id: 'moodle',
    name: { es: 'Moodle', en: 'Moodle', ca: 'Moodle', va: 'Moodle', pt: 'Moodle', eu: 'Moodle', gl: 'Moodle' },
    kind: 'code',
    steps: [
      {
        es: 'En tu curso, activa el <b>Modo de edición</b> y, en el tema que quieras, pulsa <b>Añadir una actividad o un recurso</b>. Elige <b>Página</b>, o <b>Área de texto y medios</b> si la quieres ver directamente en la página del curso.',
        en: 'In your course, turn on <b>Edit mode</b> and, in the section you want, click <b>Add an activity or resource</b>. Choose <b>Page</b>, or <b>Text and media area</b> if you want it to show directly on the course page.',
        ca: 'Al teu curs, activa el <b>Mode d’edició</b> i, al tema que vulguis, prem <b>Afegeix una activitat o un recurs</b>. Tria <b>Pàgina</b>, o <b>Àrea de text i mitjans</b> si la vols veure directament a la pàgina del curs.',
        va: 'Al teu curs, activa el <b>Mode d’edició</b> i, al tema que vulgues, prem <b>Afegeix una activitat o un recurs</b>. Tria <b>Pàgina</b>, o <b>Àrea de text i mitjans</b> si la vols veure directament a la pàgina del curs.',
        pt: 'No seu curso, ative o <b>Modo de edição</b> e, no tópico que quiser, clique em <b>Adicionar uma atividade ou recurso</b>. Escolha <b>Página</b>, ou <b>Área de texto e mídia</b> se quiser que apareça direto na página do curso.',
        eu: 'Zure ikastaroan, aktibatu <b>Edizio modua</b> eta, nahi duzun gaian, sakatu <b>Gehitu jarduera edo baliabidea</b>. Aukeratu <b>Orria</b>, edo <b>Testu- eta multimedia-eremua</b> ikastaroaren orrian zuzenean ikusi nahi baduzu.',
        gl: 'No teu curso, activa o <b>Modo de edición</b> e, no tema que queiras, preme <b>Engadir unha actividade ou un recurso</b>. Escolle <b>Páxina</b>, ou <b>Área de texto e multimedia</b> se a queres ver directamente na páxina do curso.',
      },
      {
        es: 'En el editor de texto, abre el menú <b>Ver</b> o <b>Herramientas</b> y elige <b>Código fuente</b>. Si tu Moodle usa el editor antiguo (Atto), despliega la barra de botones y pulsa <b>HTML</b>.',
        en: 'In the text editor, open the <b>View</b> or <b>Tools</b> menu and choose <b>Source code</b>. If your Moodle uses the old editor (Atto), expand the toolbar and click <b>HTML</b>.',
        ca: 'A l’editor de text, obre el menú <b>Visualitza</b> o <b>Eines</b> i tria <b>Codi font</b>. Si el teu Moodle fa servir l’editor antic (Atto), desplega la barra de botons i prem <b>HTML</b>.',
        va: 'A l’editor de text, obri el menú <b>Visualitza</b> o <b>Eines</b> i tria <b>Codi font</b>. Si el teu Moodle fa servir l’editor antic (Atto), desplega la barra de botons i prem <b>HTML</b>.',
        pt: 'No editor de texto, abra o menu <b>Exibir</b> ou <b>Ferramentas</b> e escolha <b>Código-fonte</b>. Se o seu Moodle usa o editor antigo (Atto), expanda a barra de botões e clique em <b>HTML</b>.',
        eu: 'Testu-editorean, ireki <b>Ikusi</b> edo <b>Tresnak</b> menua eta aukeratu <b>Iturburu-kodea</b>. Zure Moodlek editore zaharra (Atto) erabiltzen badu, zabaldu botoi-barra eta sakatu <b>HTML</b>.',
        gl: 'No editor de texto, abre o menú <b>Ver</b> ou <b>Ferramentas</b> e escolle <b>Código fonte</b>. Se o teu Moodle usa o editor antigo (Atto), desprega a barra de botóns e preme <b>HTML</b>.',
      },
      {
        es: 'Pega el código, cierra la ventana del código con <b>Guardar</b> y pulsa <b>Guardar cambios y mostrar</b>.',
        en: 'Paste the code, close the code window with <b>Save</b> and click <b>Save and display</b>.',
        ca: 'Enganxa el codi, tanca la finestra del codi amb <b>Desa</b> i prem <b>Desa i mostra</b>.',
        va: 'Enganxa el codi, tanca la finestra del codi amb <b>Desa</b> i prem <b>Desa i mostra</b>.',
        pt: 'Cole o código, feche a janela do código com <b>Salvar</b> e clique em <b>Salvar e mostrar</b>.',
        eu: 'Itsatsi kodea, itxi kodearen leihoa <b>Gorde</b> sakatuta eta sakatu <b>Gorde eta erakutsi</b>.',
        gl: 'Pega o código, pecha a xanela do código con <b>Gardar</b> e preme <b>Gardar e mostrar</b>.',
      },
    ],
    note: {
        es: 'Si al guardar la simulación desaparece, tu Moodle está configurado para quitar el contenido de otras webs. Pide a quien lo administra que lo permita o, mientras tanto, añade el enlace como recurso <b>URL</b>.',
        en: 'If the simulation disappears when you save, your Moodle is set up to remove content from other websites. Ask your administrator to allow it or, in the meantime, add the link as a <b>URL</b> resource.',
        ca: 'Si en desar la simulació desapareix, el teu Moodle està configurat per treure el contingut d’altres webs. Demana a qui l’administra que ho permeti o, mentrestant, afegeix l’enllaç com a recurs <b>URL</b>.',
        va: 'Si en desar la simulació desapareix, el teu Moodle està configurat per treure el contingut d’altres webs. Demana a qui l’administra que ho permeta o, mentrestant, afegeix l’enllaç com a recurs <b>URL</b>.',
        pt: 'Se o simulador sumir ao salvar, o seu Moodle está configurado para remover conteúdo de outros sites. Peça a quem o administra que permita ou, enquanto isso, adicione o link como recurso <b>URL</b>.',
        eu: 'Gordetzean simulazioa desagertzen bada, zure Moodle beste webguneetako edukia kentzeko konfiguratuta dago. Eskatu administratzaileari baimentzeko edo, bitartean, gehitu esteka <b>URL</b> baliabide gisa.',
        gl: 'Se ao gardar a simulación desaparece, o teu Moodle está configurado para quitar o contido doutras webs. Pídelle a quen o administra que o permita ou, mentres tanto, engade a ligazón como recurso <b>URL</b>.',
      },
  },
  {
    id: 'sites',
    name: { es: 'Google Sites', en: 'Google Sites', ca: 'Google Sites', va: 'Google Sites', pt: 'Google Sites', eu: 'Google Sites', gl: 'Google Sites' },
    kind: 'code',
    steps: [
      {
        es: 'Abre tu sitio en el ordenador. En el panel de la derecha, pestaña <b>Insertar</b>, pulsa <b>Insertar</b> (el icono <b>&lt;&gt;</b>).',
        en: 'Open your site on a computer. In the right-hand panel, <b>Insert</b> tab, click <b>Embed</b> (the <b>&lt;&gt;</b> icon).',
        ca: 'Obre el teu lloc a l’ordinador. Al tauler de la dreta, pestanya <b>Insereix</b>, prem <b>Insereix</b> (la icona <b>&lt;&gt;</b>).',
        va: 'Obri el teu lloc a l’ordinador. Al tauler de la dreta, pestanya <b>Insereix</b>, prem <b>Insereix</b> (la icona <b>&lt;&gt;</b>).',
        pt: 'Abra o seu site no computador. No painel da direita, guia <b>Inserir</b>, clique em <b>Incorporar</b> (o ícone <b>&lt;&gt;</b>).',
        eu: 'Ireki zure gunea ordenagailuan. Eskuineko panelean, <b>Txertatu</b> fitxan, sakatu <b>Kapsulatu</b> (<b>&lt;&gt;</b> ikonoa).',
        gl: 'Abre o teu sitio no ordenador. No panel da dereita, lapela <b>Inserir</b>, preme <b>Inserir</b> (a icona <b>&lt;&gt;</b>).',
      },
      {
        es: 'Elige <b>Insertar código</b>, pega el código y pulsa <b>Siguiente</b> y después <b>Insertar</b>.',
        en: 'Choose <b>Embed code</b>, paste the code and click <b>Next</b> and then <b>Insert</b>.',
        ca: 'Tria <b>Insereix codi</b>, enganxa el codi i prem <b>Següent</b> i després <b>Insereix</b>.',
        va: 'Tria <b>Insereix codi</b>, enganxa el codi i prem <b>Següent</b> i després <b>Insereix</b>.',
        pt: 'Escolha <b>Incorporar código</b>, cole o código e clique em <b>Avançar</b> e depois em <b>Inserir</b>.',
        eu: 'Aukeratu <b>Kapsulatu kodea</b>, itsatsi kodea eta sakatu <b>Hurrengoa</b> eta gero <b>Txertatu</b>.',
        gl: 'Escolle <b>Inserir código</b>, pega o código e preme <b>Seguinte</b> e despois <b>Inserir</b>.',
      },
      {
        es: 'Arrastra las esquinas del recuadro para que la simulación se vea grande y pulsa <b>Publicar</b>.',
        en: 'Drag the corners of the box so the simulation looks big, and click <b>Publish</b>.',
        ca: 'Arrossega les cantonades del requadre perquè la simulació es vegi gran i prem <b>Publica</b>.',
        va: 'Arrossega les cantonades del requadre perquè la simulació es veja gran i prem <b>Publica</b>.',
        pt: 'Arraste os cantos do quadro para o simulador ficar grande e clique em <b>Publicar</b>.',
        eu: 'Arrastatu laukiaren ertzak simulazioa handi ikus dadin eta sakatu <b>Argitaratu</b>.',
        gl: 'Arrastra as esquinas do recadro para que a simulación se vexa grande e preme <b>Publicar</b>.',
      },
    ],
  },
  {
    id: 'web',
    name: { es: 'Web o blog', en: 'Website or blog', ca: 'Web o blog', va: 'Web o blog', pt: 'Site ou blog', eu: 'Webgunea edo bloga', gl: 'Web ou blog' },
    kind: 'code',
    steps: [
      {
        es: 'En <b>WordPress</b>, añade un bloque <b>HTML personalizado</b>. En <b>Blogger</b>, cambia de la <b>Vista de redacción</b> a la <b>Vista HTML</b>. En otras webs, busca la opción de insertar código o HTML.',
        en: 'In <b>WordPress</b>, add a <b>Custom HTML</b> block. In <b>Blogger</b>, switch from <b>Compose view</b> to <b>HTML view</b>. On other sites, look for the option to embed code or HTML.',
        ca: 'A <b>WordPress</b>, afegeix un bloc d’<b>HTML personalitzat</b>. A <b>Blogger</b>, canvia de la <b>Visualització de redacció</b> a la <b>Visualització HTML</b>. En altres webs, busca l’opció d’inserir codi o HTML.',
        va: 'A <b>WordPress</b>, afegeix un bloc d’<b>HTML personalitzat</b>. A <b>Blogger</b>, canvia de la <b>Visualització de redacció</b> a la <b>Visualització HTML</b>. En altres webs, busca l’opció d’inserir codi o HTML.',
        pt: 'No <b>WordPress</b>, adicione um bloco <b>HTML personalizado</b>. No <b>Blogger</b>, mude da <b>Visualização de escrita</b> para a <b>Visualização HTML</b>. Em outros sites, procure a opção de inserir código ou HTML.',
        eu: '<b>WordPress</b>en, gehitu <b>HTML pertsonalizatua</b> bloke bat. <b>Blogger</b>en, aldatu <b>Idazketa-ikuspegitik</b> <b>HTML ikuspegira</b>. Beste webgune batzuetan, bilatu kodea edo HTMLa txertatzeko aukera.',
        gl: 'En <b>WordPress</b>, engade un bloque de <b>HTML personalizado</b>. En <b>Blogger</b>, cambia da <b>Vista de redacción</b> á <b>Vista HTML</b>. Noutras webs, busca a opción de inserir código ou HTML.',
      },
      {
        es: 'Pega el código donde quieras que aparezca la simulación.',
        en: 'Paste the code where you want the simulation to appear.',
        ca: 'Enganxa el codi on vulguis que aparegui la simulació.',
        va: 'Enganxa el codi on vulgues que aparega la simulació.',
        pt: 'Cole o código onde quiser que o simulador apareça.',
        eu: 'Itsatsi kodea simulazioa agertzea nahi duzun lekuan.',
        gl: 'Pega o código onde queiras que apareza a simulación.',
      },
      {
        es: 'Pulsa <b>Actualizar</b> o <b>Publicar</b> y comprueba que se ve.',
        en: 'Click <b>Update</b> or <b>Publish</b> and check that it shows.',
        ca: 'Prem <b>Actualitza</b> o <b>Publica</b> i comprova que es veu.',
        va: 'Prem <b>Actualitza</b> o <b>Publica</b> i comprova que es veu.',
        pt: 'Clique em <b>Atualizar</b> ou <b>Publicar</b> e confira se ele aparece.',
        eu: 'Sakatu <b>Eguneratu</b> edo <b>Argitaratu</b> eta egiaztatu ikusten dela.',
        gl: 'Preme <b>Actualizar</b> ou <b>Publicar</b> e comproba que se ve.',
      },
    ],
    note: {
        es: 'En WordPress.com, algunos planes quitan el código de otras webs al guardar. Si te pasa, pon el enlace.',
        en: 'On WordPress.com, some plans strip code from other websites when you save. If that happens, use the link.',
        ca: 'A WordPress.com, alguns plans treuen el codi d’altres webs en desar. Si et passa, posa-hi l’enllaç.',
        va: 'A WordPress.com, alguns plans treuen el codi d’altres webs en desar. Si et passa, posa-hi l’enllaç.',
        pt: 'No WordPress.com, alguns planos removem o código de outros sites ao salvar. Se isso acontecer, use o link.',
        eu: 'WordPress.com-en, plan batzuek beste webguneetako kodea kentzen dute gordetzean. Hori gertatzen bazaizu, jarri esteka.',
        gl: 'En WordPress.com, algúns plans quitan o código doutras webs ao gardar. Se che pasa, pon a ligazón.',
      },
  },
  {
    id: 'teams',
    name: { es: 'Teams', en: 'Teams', ca: 'Teams', va: 'Teams', pt: 'Teams', eu: 'Teams', gl: 'Teams' },
    kind: 'link',
    lead: {
        es: 'Teams ya no muestra páginas de otras webs dentro de la aplicación: desde 2024, las pestañas de tipo «Sitio web» las abren en el navegador. Lo más sencillo es compartir el enlace.',
        en: 'Teams no longer shows pages from other websites inside the app: since 2024, “Website” tabs open them in the browser. The simplest thing is to share the link.',
        ca: 'Teams ja no mostra pàgines d’altres webs dins de l’aplicació: des del 2024, les pestanyes de tipus «Lloc web» les obren al navegador. El més senzill és compartir l’enllaç.',
        va: 'Teams ja no mostra pàgines d’altres webs dins de l’aplicació: des del 2024, les pestanyes de tipus «Lloc web» les obren al navegador. El més senzill és compartir l’enllaç.',
        pt: 'O Teams não mostra mais páginas de outros sites dentro do aplicativo: desde 2024, as guias do tipo “Site” as abrem no navegador. O mais simples é compartilhar o link.',
        eu: 'Teamsek jada ez ditu beste webguneetako orriak aplikazioaren barruan erakusten: 2024az geroztik, «Webgunea» motako fitxek nabigatzailean irekitzen dituzte. Errazena esteka partekatzea da.',
        gl: 'Teams xa non mostra páxinas doutras webs dentro da aplicación: desde 2024, as lapelas de tipo «Sitio web» ábrenas no navegador. O máis sinxelo é compartir a ligazón.',
      },
    steps: [
      {
        es: 'Copia el enlace con el botón <b>Copiar enlace</b>.',
        en: 'Copy the link with the <b>Copy link</b> button.',
        ca: 'Copia l’enllaç amb el botó <b>Copia l’enllaç</b>.',
        va: 'Copia l’enllaç amb el botó <b>Copia l’enllaç</b>.',
        pt: 'Copie o link com o botão <b>Copiar link</b>.',
        eu: 'Kopiatu esteka <b>Kopiatu esteka</b> botoiarekin.',
        gl: 'Copia a ligazón co botón <b>Copiar ligazón</b>.',
      },
      {
        es: 'Pégalo en una publicación del canal de tu clase o adjúntalo a una tarea.',
        en: 'Paste it in a post in your class channel or attach it to an assignment.',
        ca: 'Enganxa’l en una publicació del canal de la teva classe o adjunta’l a una tasca.',
        va: 'Enganxa’l en una publicació del canal de la teua classe o adjunta’l a una tasca.',
        pt: 'Cole-o em uma publicação do canal da sua turma ou anexe-o a uma tarefa.',
        eu: 'Itsatsi zure klaseko kanaleko argitalpen batean edo erantsi zeregin bati.',
        gl: 'Pégaa nunha publicación da canle da túa clase ou anéxaa a unha tarefa.',
      },
      {
        es: 'Al pulsarlo, la simulación se abre en el navegador, a pantalla completa.',
        en: 'When clicked, the simulation opens in the browser, full screen.',
        ca: 'En prémer-lo, la simulació s’obre al navegador, a pantalla completa.',
        va: 'En prémer-lo, la simulació s’obre al navegador, a pantalla completa.',
        pt: 'Ao clicar nele, o simulador abre no navegador, em tela cheia.',
        eu: 'Sakatzean, simulazioa nabigatzailean irekitzen da, pantaila osoan.',
        gl: 'Ao premela, a simulación ábrese no navegador, a pantalla completa.',
      },
    ],
  },
  {
    id: 'classroom',
    name: { es: 'Classroom', en: 'Classroom', ca: 'Classroom', va: 'Classroom', pt: 'Classroom', eu: 'Classroom', gl: 'Classroom' },
    kind: 'link',
    lead: {
        es: 'Classroom no permite insertar páginas web: solo enlazarlas. La simulación se abre en una pestaña nueva, a pantalla completa.',
        en: 'Classroom does not let you embed web pages, only link to them. The simulation opens in a new tab, full screen.',
        ca: 'Classroom no permet inserir pàgines web: només enllaçar-les. La simulació s’obre en una pestanya nova, a pantalla completa.',
        va: 'Classroom no permet inserir pàgines web: només enllaçar-les. La simulació s’obre en una pestanya nova, a pantalla completa.',
        pt: 'O Classroom não permite incorporar páginas da web, só colocar o link. O simulador abre em uma nova guia, em tela cheia.',
        eu: 'Classroomek ez du web-orriak txertatzen uzten, estekatzen bakarrik. Simulazioa fitxa berri batean irekitzen da, pantaila osoan.',
        gl: 'Classroom non permite inserir páxinas web: só ligalas. A simulación ábrese nunha lapela nova, a pantalla completa.',
      },
    steps: [
      {
        es: 'En <b>Trabajo de clase</b>, pulsa <b>Crear</b> y elige <b>Material</b> o <b>Tarea</b>.',
        en: 'In <b>Classwork</b>, click <b>Create</b> and choose <b>Material</b> or <b>Assignment</b>.',
        ca: 'A <b>Treball de classe</b>, prem <b>Crea</b> i tria <b>Material</b> o <b>Tasca</b>.',
        va: 'A <b>Treball de classe</b>, prem <b>Crea</b> i tria <b>Material</b> o <b>Tasca</b>.',
        pt: 'Em <b>Atividades</b>, clique em <b>Criar</b> e escolha <b>Material</b> ou <b>Atividade</b>.',
        eu: '<b>Ikasgelako lanak</b> atalean, sakatu <b>Sortu</b> eta aukeratu <b>Materiala</b> edo <b>Zeregina</b>.',
        gl: 'En <b>Traballo de clase</b>, preme <b>Crear</b> e escolle <b>Material</b> ou <b>Tarefa</b>.',
      },
      {
        es: 'En los adjuntos, pulsa <b>Enlace</b>, pega el enlace y pulsa <b>Añadir enlace</b>.',
        en: 'In the attachments, click <b>Link</b>, paste the link and click <b>Add link</b>.',
        ca: 'Als adjunts, prem <b>Enllaç</b>, enganxa l’enllaç i prem <b>Afegeix l’enllaç</b>.',
        va: 'Als adjunts, prem <b>Enllaç</b>, enganxa l’enllaç i prem <b>Afegeix l’enllaç</b>.',
        pt: 'Nos anexos, clique em <b>Link</b>, cole o link e clique em <b>Adicionar link</b>.',
        eu: 'Eranskinetan, sakatu <b>Esteka</b>, itsatsi esteka eta sakatu <b>Gehitu esteka</b>.',
        gl: 'Nos anexos, preme <b>Ligazón</b>, pega a ligazón e preme <b>Engadir ligazón</b>.',
      },
      {
        es: 'Pulsa <b>Publicar</b> (o <b>Asignar</b>, si es una tarea).',
        en: 'Click <b>Post</b> (or <b>Assign</b>, if it is an assignment).',
        ca: 'Prem <b>Publica</b> (o <b>Assigna</b>, si és una tasca).',
        va: 'Prem <b>Publica</b> (o <b>Assigna</b>, si és una tasca).',
        pt: 'Clique em <b>Postar</b> (ou <b>Criar atividade</b>, se for uma atividade).',
        eu: 'Sakatu <b>Argitaratu</b> (edo <b>Esleitu</b>, zeregina bada).',
        gl: 'Preme <b>Publicar</b> (ou <b>Asignar</b>, se é unha tarefa).',
      },
    ],
  },
];
