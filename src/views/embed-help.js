// «Insértala en tu aula virtual»: cómo poner las simulaciones dentro de Moodle, Google
// Sites o una web, y cómo compartirlas en Classroom y Teams, que no admiten insertar.
// Los pasos son los mismos del diálogo «Insertar» del laboratorio (data/platforms.js).
// En todos los idiomas de la web; el aviso legal, al que enlaza una respuesta, solo existe en español.
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';
import { PLATFORMS } from '../data/platforms.js';
import { homePath, pagePath } from '../paths.js';
import { getLang, L } from '../i18n.js';

const H2 = 'mt-10 mb-3 text-xl font-bold text-[#0f172a]';
const P = 'mb-3 leading-relaxed';
const A = 'text-[#0369a1] underline hover:text-[#075985]';

const step = (text, i) => `
  <li class="flex gap-3 leading-relaxed">
    <span aria-hidden="true" class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e0f2fe] text-xs font-bold text-[#0369a1]">${i + 1}</span>
    <span>${text}</span>
  </li>`;

const platformCard = (p) => `
  <section id="${p.id}" aria-labelledby="${p.id}-titulo" class="scroll-mt-20 rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm sm:p-6">
    <div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
      <h3 id="${p.id}-titulo" class="text-lg font-bold text-[#0f172a]">${L(p.name)}</h3>
      <span class="rounded-full px-2.5 py-0.5 text-xs font-bold ${p.kind === 'code' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#f1f5f9] text-[#475569]'}">${p.kind === 'code' ? L('Se puede insertar', 'Can be embedded', 'Es pot inserir', 'Txerta daiteke', 'Pódese inserir', 'Es pot inserir', 'Pode ser incorporado') : L('Solo con enlace', 'Link only', 'Només amb enllaç', 'Estekarekin bakarrik', 'Só con ligazón', 'Només amb enllaç', 'Só com link')}</span>
    </div>
    ${p.lead ? `<p class="${P}">${L(p.lead)}</p>` : ''}
    <ol class="flex flex-col gap-2.5">${p.steps.map((s, i) => step(L(s), i)).join('')}</ol>
    ${p.note ? `<p class="mt-4 rounded-md border border-[#fde68a] bg-[#fffbeb] px-3 py-2 text-sm leading-relaxed text-[#78350f]">${L(p.note)}</p>` : ''}
  </section>`;

export function renderEmbedHelp(root) {
  const lang = getLang();
  const home = homePath(lang);
  const legal = pagePath('legal', 'es');
  const code = (t) => `<code class="rounded bg-[#f1f5f9] px-1 font-mono text-sm">${t}</code>`;
  root.innerHTML = `
  <div class="min-h-screen bg-[#f8fafc]">
    ${siteHeaderMarkup()}

    <main class="mx-auto max-w-3xl px-4 py-10 text-[#334155]">
      <h1 class="text-3xl font-bold text-[#0f172a] sm:text-4xl">${L('Insértalas en tu aula virtual', 'Embed them in your virtual classroom', 'Insereix-les a la teva aula virtual', 'Txertatu zure ikasgela birtualean', 'Insíreas na túa aula virtual', 'Inserix-les a la teua aula virtual', 'Incorpore os simuladores no seu ambiente virtual')}</h1>
      <p class="mt-3 text-lg leading-relaxed">
        ${L(
          'Cualquier simulación de SimulaCiencia puede ir <strong>dentro</strong> de tu Moodle, tu Google Sites, tu web o tu blog: el alumnado la usa sin salir de la página, se ve y funciona igual que aquí y se actualiza sola cada vez que se mejora. Es gratis y no hace falta registrarse.',
          'Any SimulaCiencia simulation can go <strong>inside</strong> your Moodle, Google Sites, website or blog: students use it without leaving the page, it looks and works just as it does here, and it updates itself whenever it is improved. It is free and needs no sign-up.',
          'Qualsevol simulació de SimulaCiencia pot anar <strong>dins</strong> del teu Moodle, el teu Google Sites, la teva web o el teu blog: l’alumnat la fa servir sense sortir de la pàgina, es veu i funciona igual que aquí i s’actualitza sola cada vegada que es millora. És gratuït i no cal registrar-se.',
          'SimulaCienciaren edozein simulazio zure Moodle, Google Sites, webgune edo blogaren <strong>barruan</strong> joan daiteke: ikasleek orritik irten gabe erabiltzen dute, hemen bezala ikusten eta dabil, eta bere kabuz eguneratzen da hobetzen den bakoitzean. Doakoa da, eta ez da izena eman behar.',
          'Calquera simulación de SimulaCiencia pode ir <strong>dentro</strong> do teu Moodle, o teu Google Sites, a túa web ou o teu blog: o alumnado úsaa sen saír da páxina, vese e funciona igual ca aquí e actualízase soa cada vez que se mellora. É de balde e non fai falta rexistrarse.',
          'Qualsevol simulació de SimulaCiencia pot anar <strong>dins</strong> del teu Moodle, el teu Google Sites, la teua web o el teu blog: l’alumnat la fa servir sense eixir de la pàgina, es veu i funciona igual que ací i s’actualitza sola cada volta que es millora. És gratuït i no cal registrar-se.',
          'Qualquer simulador do SimulaCiencia pode ficar <strong>dentro</strong> do seu Moodle, do seu Google Sites, do seu site ou do seu blog: os alunos o usam sem sair da página, ele aparece e funciona igual a aqui e se atualiza sozinho sempre que é melhorado. É grátis e não precisa de cadastro.',
        )}
      </p>

      <div class="mt-6 grid gap-3 sm:grid-cols-2">
        <div class="rounded-xl border border-[#bae6fd] bg-[#f0f9ff] p-4">
          <p class="font-bold text-[#0f172a]">${L('Insertada', 'Embedded', 'Inserida', 'Txertatuta', 'Inserida', 'Inserida', 'Incorporado')}</p>
          <p class="mt-1 text-sm leading-relaxed">${L(
            'Aparece dentro de tu página. Para Moodle, Google Sites, webs y blogs. Se copia con el botón <strong>Insertar</strong>.',
            'It appears inside your page. For Moodle, Google Sites, websites and blogs. Copy it with the <strong>Embed</strong> button.',
            'Apareix dins de la teva pàgina. Per a Moodle, Google Sites, webs i blogs. Es copia amb el botó <strong>Insereix</strong>.',
            'Zure orriaren barruan agertzen da. Moodle, Google Sites, webgune eta blogetarako. <strong>Txertatu</strong> botoiarekin kopiatzen da.',
            'Aparece dentro da túa páxina. Para Moodle, Google Sites, webs e blogs. Cópiase co botón <strong>Inserir</strong>.',
            'Apareix dins de la teua pàgina. Per a Moodle, Google Sites, webs i blogs. Es copia amb el botó <strong>Inserix</strong>.',
            'Aparece dentro da sua página. Para Moodle, Google Sites, sites e blogs. Copie com o botão <strong>Incorporar</strong>.',
          )}</p>
        </div>
        <div class="rounded-xl border border-[#e2e8f0] bg-white p-4">
          <p class="font-bold text-[#0f172a]">${L('Con enlace', 'As a link', 'Amb enllaç', 'Estekarekin', 'Con ligazón', 'Amb enllaç', 'Com link')}</p>
          <p class="mt-1 text-sm leading-relaxed">${L(
            'Se abre en una pestaña nueva, a pantalla completa. Para Classroom, Teams, el correo o el chat de clase. Se copia con el botón <strong>Compartir</strong>.',
            'It opens in a new tab, full screen. For Classroom, Teams, email or the class chat. Copy it with the <strong>Share</strong> button.',
            'S’obre en una pestanya nova, a pantalla completa. Per a Classroom, Teams, el correu o el xat de classe. Es copia amb el botó <strong>Comparteix</strong>.',
            'Fitxa berri batean irekitzen da, pantaila osoan. Classroom, Teams, posta elektroniko edo gelako txaterako. <strong>Partekatu</strong> botoiarekin kopiatzen da.',
            'Ábrese nunha lapela nova, a pantalla completa. Para Classroom, Teams, o correo ou o chat da clase. Cópiase co botón <strong>Compartir</strong>.',
            'S’obre en una pestanya nova, a pantalla completa. Per a Classroom, Teams, el correu o el xat de classe. Es copia amb el botó <strong>Compartix</strong>.',
            'Abre em uma nova guia, em tela cheia. Para Classroom, Teams, e-mail ou o grupo da turma. Copie com o botão <strong>Compartilhar</strong>.',
          )}</p>
        </div>
      </div>

      <h2 class="${H2}">${L('Dónde está el código', 'Where to find the code', 'On és el codi', 'Non dago kodea', 'Onde está o código', 'On és el codi', 'Onde está o código')}</h2>
      <ol class="flex flex-col gap-2.5">
        ${[
          L(
            'Abre la simulación que quieras desde el <a href="{}" data-route class="{a}">catálogo</a>.',
            'Open the simulation you want from the <a href="{}" data-route class="{a}">catalogue</a>.',
            'Obre la simulació que vulguis des del <a href="{}" data-route class="{a}">catàleg</a>.',
            'Ireki nahi duzun simulazioa <a href="{}" data-route class="{a}">katalogotik</a>.',
            'Abre a simulación que queiras desde o <a href="{}" data-route class="{a}">catálogo</a>.',
            'Obri la simulació que vulgues des del <a href="{}" data-route class="{a}">catàleg</a>.',
            'Abra o simulador que quiser a partir do <a href="{}" data-route class="{a}">catálogo</a>.',
          ).replace('{}', home).replace('{a}', A),
          L(
            'Arriba a la derecha, pulsa <strong>Insertar</strong> (el icono <strong>&lt;/&gt;</strong>). En el móvil, pulsa <strong>Compartir</strong> y después <strong>Insertar</strong>.',
            'At the top right, press <strong>Embed</strong> (the <strong>&lt;/&gt;</strong> icon). On a phone, press <strong>Share</strong> and then <strong>Embed</strong>.',
            'A dalt a la dreta, prem <strong>Insereix</strong> (la icona <strong>&lt;/&gt;</strong>). Al mòbil, prem <strong>Comparteix</strong> i després <strong>Insereix</strong>.',
            'Goian eskuinean, sakatu <strong>Txertatu</strong> (<strong>&lt;/&gt;</strong> ikonoa). Mugikorrean, sakatu <strong>Partekatu</strong> eta gero <strong>Txertatu</strong>.',
            'Arriba á dereita, preme <strong>Inserir</strong> (a icona <strong>&lt;/&gt;</strong>). No móbil, preme <strong>Compartir</strong> e despois <strong>Inserir</strong>.',
            'A dalt a la dreta, prem <strong>Inserix</strong> (la icona <strong>&lt;/&gt;</strong>). Al mòbil, prem <strong>Compartix</strong> i després <strong>Inserix</strong>.',
            'No canto superior direito, clique em <strong>Incorporar</strong> (o ícone <strong>&lt;/&gt;</strong>). No celular, toque em <strong>Compartilhar</strong> e depois em <strong>Incorporar</strong>.',
          ),
          L(
            'Elige tu plataforma y sigue sus tres pasos. El botón copia el código, o el enlace donde no se puede insertar.',
            'Choose your platform and follow its three steps. The button copies the code, or the link where embedding is not possible.',
            'Tria la teva plataforma i segueix-ne els tres passos. El botó copia el codi, o l’enllaç on no es pot inserir.',
            'Aukeratu zure plataforma eta jarraitu haren hiru urratsei. Botoiak kodea kopiatzen du, edo esteka txertatu ezin den lekuetan.',
            'Escolle a túa plataforma e segue os seus tres pasos. O botón copia o código, ou a ligazón onde non se pode inserir.',
            'Tria la teua plataforma i seguix-ne els tres passos. El botó copia el codi, o l’enllaç on no es pot inserir.',
            'Escolha a sua plataforma e siga os três passos. O botão copia o código, ou o link onde não é possível incorporar.',
          ),
        ]
          .map(step)
          .join('')}
      </ol>
      <p class="mt-3 text-sm leading-relaxed text-[#64748b]">
        ${L(
          'Si abriste la simulación desde una ficha, con un modo o unos valores ya preparados, el código y el enlace los conservan.',
          'If you opened the simulation from a worksheet, with a mode or values already set, the code and the link keep them.',
          'Si vas obrir la simulació des d’una fitxa, amb un mode o uns valors ja preparats, el codi i l’enllaç els conserven.',
          'Simulazioa fitxa batetik ireki baduzu, modu edo balio jakin batzuekin, kodeak eta estekak gordetzen dituzte.',
          'Se abriches a simulación desde unha ficha, cun modo ou uns valores xa preparados, o código e a ligazón consérvanos.',
          'Si vas obrir la simulació des d’una fitxa, amb un mode o uns valors ja preparats, el codi i l’enllaç els conserven.',
          'Se você abriu o simulador a partir de uma ficha, com um modo ou valores já preparados, o código e o link os mantêm.',
        )}
      </p>

      <h2 class="${H2}">${L('Paso a paso en cada plataforma', 'Step by step on each platform', 'Pas a pas a cada plataforma', 'Urratsez urrats plataforma bakoitzean', 'Paso a paso en cada plataforma', 'Pas a pas a cada plataforma', 'Passo a passo em cada plataforma')}</h2>
      <nav aria-label="${L('Plataformas', 'Platforms', 'Plataformes', 'Plataformak', 'Plataformas', 'Plataformes', 'Plataformas')}" class="mb-4 flex flex-wrap gap-2">
        ${PLATFORMS.map((p) => `<a href="#${p.id}" data-jump class="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-sm font-bold text-[#334155] hover:border-[#0369a1] hover:text-[#0369a1]">${L(p.name)}</a>`).join('')}
      </nav>
      <div class="flex flex-col gap-4">${PLATFORMS.map(platformCard).join('')}</div>

      <h2 class="${H2}">${L('Preguntas frecuentes', 'Frequently asked questions', 'Preguntes freqüents', 'Ohiko galderak', 'Preguntas frecuentes', 'Preguntes freqüents', 'Perguntas frequentes')}</h2>
      ${[
        [
          L('¿Puedo cambiar el tamaño?', 'Can I change the size?', 'Puc canviar-ne la mida?', 'Tamaina alda dezaket?', 'Podo cambiar o tamaño?', 'Puc canviar-ne la mida?', 'Posso mudar o tamanho?'),
          L(
            'Sí. El código ocupa todo el ancho disponible y 600 píxeles de alto. Para que sea más alta o más baja, cambia el número de {c}. La simulación se adapta al espacio que tenga.',
            'Yes. The code takes the full available width and 600 pixels of height. To make it taller or shorter, change the number in {c}. The simulation adapts to the space it has.',
            'Sí. El codi ocupa tota l’amplada disponible i 600 píxels d’alçada. Perquè sigui més alta o més baixa, canvia el número de {c}. La simulació s’adapta a l’espai que tingui.',
            'Bai. Kodeak eskuragarri dagoen zabalera osoa eta 600 pixeleko altuera hartzen ditu. Altuagoa edo baxuagoa izateko, aldatu {c} zenbakia. Simulazioa duen tokira egokitzen da.',
            'Si. O código ocupa todo o ancho dispoñible e 600 píxeles de alto. Para que sexa máis alta ou máis baixa, cambia o número de {c}. A simulación adáptase ao espazo que teña.',
            'Sí. El codi ocupa tota l’amplada disponible i 600 píxels d’alçada. Perquè siga més alta o més baixa, canvia el número de {c}. La simulació s’adapta a l’espai que tinga.',
            'Sim. O código ocupa toda a largura disponível e 600 pixels de altura. Para deixá-lo mais alto ou mais baixo, mude o número em {c}. O simulador se adapta ao espaço que tiver.',
          ).replace('{c}', code('height="600"')),
        ],
        [
          L('¿Funciona en el móvil y en la pizarra digital?', 'Does it work on phones and interactive whiteboards?', 'Funciona al mòbil i a la pissarra digital?', 'Mugikorrean eta arbel digitalean dabil?', 'Funciona no móbil e no encerado dixital?', 'Funciona al mòbil i a la pissarra digital?', 'Funciona no celular e na lousa digital?'),
          L(
            'Sí, igual que en la web. Y con el botón de pantalla completa de la propia simulación se ve más grande en el proyector.',
            'Yes, just as on the website. And the simulation’s own full-screen button makes it bigger on the projector.',
            'Sí, igual que a la web. I amb el botó de pantalla completa de la mateixa simulació es veu més gran al projector.',
            'Bai, webgunean bezala. Eta simulazioaren pantaila osoko botoiarekin handiago ikusten da proiektorean.',
            'Si, igual ca na web. E co botón de pantalla completa da propia simulación vese máis grande no proxector.',
            'Sí, igual que a la web. I amb el botó de pantalla completa de la mateixa simulació es veu més gran al projector.',
            'Sim, igual ao site. E com o botão de tela cheia do próprio simulador ele fica maior no projetor.',
          ),
        ],
        [
          L('¿Recoge datos de mi alumnado?', 'Does it collect data about my students?', 'Recull dades del meu alumnat?', 'Nire ikasleen datuak biltzen ditu?', 'Recolle datos do meu alumnado?', 'Recull dades del meu alumnat?', 'Ele coleta dados dos meus alunos?'),
          L(
            'No. No hay registro ni cookies. Solo se cuentan las visitas de forma anónima, como explica el <a href="{l}" data-route class="{a}">aviso legal</a>.',
            'No. There is no sign-up and there are no cookies. Visits are only counted anonymously, as the <a href="{l}" data-route hreflang="es" class="{a}">legal notice</a> (in Spanish) explains.',
            'No. No hi ha registre ni galetes. Només es compten les visites de manera anònima, com explica l’<a href="{l}" data-route hreflang="es" class="{a}">avís legal</a> (en castellà).',
            'Ez. Ez dago izen-ematerik ez cookierik. Bisitak modu anonimoan bakarrik zenbatzen dira, <a href="{l}" data-route hreflang="es" class="{a}">lege-oharrak</a> (gaztelaniaz) azaltzen duen bezala.',
            'Non. Non hai rexistro nin cookies. Só se contan as visitas de forma anónima, como explica o <a href="{l}" data-route hreflang="es" class="{a}">aviso legal</a> (en castelán).',
            'No. No hi ha registre ni galetes. Només es compten les visites de manera anònima, com explica l’<a href="{l}" data-route hreflang="es" class="{a}">avís legal</a> (en castellà).',
            'Não. Não há cadastro nem cookies. As visitas só são contadas de forma anônima, como explica o <a href="{l}" data-route hreflang="es" class="{a}">aviso legal</a> (em espanhol).',
          ).replace('{l}', legal).replace('{a}', A),
        ],
        [
          L('¿Qué es la línea que aparece debajo?', 'What is the line that appears underneath?', 'Què és la línia que apareix a sota?', 'Zer da azpian agertzen den lerroa?', 'Que é a liña que aparece debaixo?', 'Què és la línia que apareix a sota?', 'O que é a linha que aparece embaixo?'),
          L(
            'El código incluye, bajo la simulación, un enlace a su página en SimulaCiencia, con la guía docente y la ficha de actividades. Puedes borrarlo si no lo quieres, aunque ayuda a que otros docentes la encuentren.',
            'Below the simulation, the code includes a link to its SimulaCiencia page, with the teacher guide and the activity worksheet. You can delete it if you do not want it, although it helps other teachers find it.',
            'El codi inclou, sota la simulació, un enllaç a la seva pàgina a SimulaCiencia, amb la guia docent i la fitxa d’activitats. El pots esborrar si no el vols, tot i que ajuda que altres docents la trobin.',
            'Kodeak, simulazioaren azpian, SimulaCienciako bere orrirako esteka dakar, irakaslearen gidarekin eta jarduera-fitxarekin. Ezaba dezakezu nahi ez baduzu, nahiz eta beste irakasle batzuek aurkitzen laguntzen duen.',
            'O código inclúe, baixo a simulación, unha ligazón á súa páxina en SimulaCiencia, coa guía docente e a ficha de actividades. Podes borrala se non a queres, aínda que axuda a que outros docentes a atopen.',
            'El codi inclou, sota la simulació, un enllaç a la seua pàgina a SimulaCiencia, amb la guia docent i la fitxa d’activitats. El pots esborrar si no el vols, tot i que ajuda que altres docents la troben.',
            'O código inclui, abaixo do simulador, um link para a página dele no SimulaCiencia, com o guia do professor e a ficha de atividades. Você pode apagá-lo se não quiser, mas ele ajuda outros professores a encontrá-lo.',
          ),
        ],
      ]
        .map(([q, a]) => `<h3 class="mb-1 font-bold text-[#0f172a]">${q}</h3>\n      <p class="${P}">${a}</p>`)
        .join('\n      ')}
    </main>
    ${footerMarkup()}
  </div>`;

  // Los saltos a cada plataforma desplazan la página sin cambiar la dirección: un
  // cambio de #… dispara popstate, y el router volvería a dibujar la página arriba.
  root.querySelectorAll('a[data-jump]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = root.querySelector(a.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.querySelector('h3')?.setAttribute('tabindex', '-1');
      target.querySelector('h3')?.focus({ preventScroll: true });
    }),
  );

  return null;
}
