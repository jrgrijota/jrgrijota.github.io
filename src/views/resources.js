// «Recursos recomendados»: pocos enlaces externos, elegidos por su calidad, útiles para
// el profesorado de Física y Química de ESO y Bachillerato. Agrupados por tipo, cada uno
// con su logo (copias locales en public/recursos/, para no cargar nada de otras webs) y
// una línea de por qué merece la pena. Los canales de vídeo y los pódcast llevan un
// icono en lugar de logo. En todos los idiomas de la web: los textos van con su traducción (L) y
// las fichas de webs en castellano lo dicen entre paréntesis.
import { footerMarkup } from '../components/footer.js';
import { siteHeaderMarkup } from '../components/site-header.js';
import { L } from '../i18n.js';

// mark: { logo } (archivo en /recursos/), o { icon: 'youtube' | 'podcast' | 'journal' },
// con { cover } (imagen cuadrada del canal o del pódcast) si la hay.
export const RESOURCE_GROUPS = [
  {
    id: 'simulaciones',
    title: { es: 'Simulaciones y herramientas', en: 'Simulations and tools', ca: 'Simulacions i eines', va: 'Simulacions i eines', pt: 'Simuladores e ferramentas', eu: 'Simulazioak eta tresnak', gl: 'Simulacións e ferramentas' },
    items: [
      {
        name: 'PhET',
        by: { es: 'Universidad de Colorado', en: 'University of Colorado', ca: 'Universitat de Colorado', va: 'Universitat de Colorado', pt: 'Universidade do Colorado', eu: 'Coloradoko Unibertsitatea', gl: 'Universidade de Colorado' },
        url: { es: 'https://phet.colorado.edu/es/', en: 'https://phet.colorado.edu/en/', ca: 'https://phet.colorado.edu/ca/', va: 'https://phet.colorado.edu/ca/', pt: 'https://phet.colorado.edu/pt_BR/', eu: 'https://phet.colorado.edu/eu/', gl: 'https://phet.colorado.edu/gl/' },
        logo: 'phet.webp',
        why: {
          es: 'La referencia en simulaciones de ciencias, en español y con actividades que comparten docentes de todo el mundo.',
          en: 'The benchmark for science simulations, in many languages, with activities shared by teachers all over the world.',
          ca: 'La referència en simulacions de ciències, en català i amb activitats que comparteixen docents de tot el món.',
          va: 'La referència en simulacions de ciències, en català i amb activitats que compartixen docents de tot el món.',
          pt: 'A referência em simulações de ciências, em português e com atividades compartilhadas por professores do mundo todo.',
          eu: 'Zientzia-simulazioetan erreferentea, euskaraz ere bai, mundu osoko irakasleek partekatzen dituzten jarduerekin.',
          gl: 'A referencia en simulacións de ciencias, en galego e con actividades que comparten docentes de todo o mundo.',
        },
      },
      {
        name: 'Educaplus',
        url: 'https://www.educaplus.org/',
        logo: 'educaplus.webp',
        why: {
          es: 'Laboratorios virtuales y simuladores en español, con muchos recursos de química para la ESO.',
          en: 'Virtual labs and simulators in Spanish, with lots of chemistry resources for ages 12 to 16.',
          ca: 'Laboratoris virtuals i simuladors en castellà, amb molts recursos de química per a l’ESO.',
          va: 'Laboratoris virtuals i simuladors en castellà, amb molts recursos de química per a l’ESO.',
          pt: 'Laboratórios virtuais e simuladores em espanhol, com muitos recursos de química para o Ensino Fundamental.',
          eu: 'Laborategi birtualak eta simulagailuak gaztelaniaz, DBHrako kimika-baliabide askorekin.',
          gl: 'Laboratorios virtuais e simuladores en castelán, con moitos recursos de química para a ESO.',
        },
      },
      {
        name: 'Ptable',
        url: { es: 'https://ptable.com/?lang=es', en: 'https://ptable.com/?lang=en', ca: 'https://ptable.com/?lang=ca', va: 'https://ptable.com/?lang=ca', pt: 'https://ptable.com/?lang=pt', eu: 'https://ptable.com/?lang=eu', gl: 'https://ptable.com/?lang=gl' },
        logo: 'ptable.svg',
        why: {
          es: 'Tabla periódica interactiva en español, con propiedades, isótopos y orbitales de cada elemento.',
          en: 'Interactive periodic table with the properties, isotopes and orbitals of each element.',
          ca: 'Taula periòdica interactiva, amb propietats, isòtops i orbitals de cada element.',
          va: 'Taula periòdica interactiva, amb propietats, isòtops i orbitals de cada element.',
          pt: 'Tabela periódica interativa, com propriedades, isótopos e orbitais de cada elemento.',
          eu: 'Taula periodiko interaktiboa, elementu bakoitzaren propietate, isotopo eta orbitalekin.',
          gl: 'Táboa periódica interactiva, con propiedades, isótopos e orbitais de cada elemento.',
        },
      },
    ],
  },
  {
    id: 'apuntes',
    title: { es: 'Apuntes, problemas y vídeos', en: 'Notes, problems and videos', ca: 'Apunts, problemes i vídeos', va: 'Apunts, problemes i vídeos', pt: 'Apostilas, exercícios e vídeos', eu: 'Apunteak, ariketak eta bideoak', gl: 'Apuntamentos, problemas e vídeos' },
    items: [
      {
        name: 'FiQuiPedia',
        url: 'https://www.fiquipedia.es/',
        logo: 'fiquipedia.webp',
        why: {
          es: 'Apuntes, formulación, pizarras y exámenes de la PAU y de oposiciones resueltos, ordenados por curso y por comunidad.',
          en: 'Notes, chemical nomenclature, board work and worked university entrance and teacher exam papers, by year group and region (in Spanish).',
          ca: 'Apunts, formulació, pissarres i exàmens resolts de la PAU i d’oposicions, ordenats per curs i per comunitat (en castellà).',
          va: 'Apunts, formulació, pissarres i exàmens resolts de la PAU i d’oposicions, ordenats per curs i per comunitat (en castellà).',
          pt: 'Apostilas, nomenclatura química, quadros e provas resolvidas do vestibular espanhol e de concursos, organizados por série e por região (em espanhol).',
          eu: 'Apunteak, formulazioa, arbelak eta USaPeko eta oposizioetako azterketa ebatziak, mailaka eta erkidegoka antolatuta (gaztelaniaz).',
          gl: 'Apuntamentos, formulación, encerados e exames resoltos da PAU e de oposicións, ordenados por curso e por comunidade (en castelán).',
        },
      },
      {
        name: 'FisiQuímicamente',
        url: 'https://fisiquimicamente.com/',
        logo: 'fisiquimicamente.webp',
        why: {
          es: 'Recursos de Física y Química por cursos, con ejercicios resueltos, tutoriales y ciencia de actualidad.',
          en: 'Physics and Chemistry resources by year group, with worked exercises, tutorials and current science (in Spanish).',
          ca: 'Recursos de Física i Química per cursos, amb exercicis resolts, tutorials i ciència d’actualitat (en castellà).',
          va: 'Recursos de Física i Química per cursos, amb exercicis resolts, tutorials i ciència d’actualitat (en castellà).',
          pt: 'Recursos de Física e Química por série, com exercícios resolvidos, tutoriais e ciência atual (em espanhol).',
          eu: 'Fisika eta Kimikako baliabideak mailaka, ariketa ebatziekin, tutorialekin eta gaurkotasuneko zientziarekin (gaztelaniaz).',
          gl: 'Recursos de Física e Química por cursos, con exercicios resoltos, titoriais e ciencia de actualidade (en castelán).',
        },
      },
      {
        name: 'Quimitube',
        url: 'https://www.quimitube.com/',
        logo: 'quimitube.webp',
        why: {
          es: 'Toda la química de 2.º de Bachillerato en vídeos, con ejercicios de selectividad resueltos.',
          en: 'All of Year 13 chemistry in videos, with worked university entrance exam questions (in Spanish).',
          ca: 'Tota la química de 2n de Batxillerat en vídeos, amb exercicis de selectivitat resolts (en castellà).',
          va: 'Tota la química de 2n de Batxillerat en vídeos, amb exercicis de selectivitat resolts (en castellà).',
          pt: 'Toda a química do último ano do Ensino Médio espanhol em vídeos, com exercícios de vestibular resolvidos (em espanhol).',
          eu: 'Batxilergoko 2. mailako kimika osoa bideotan, selektibitateko ariketa ebatziekin (gaztelaniaz).',
          gl: 'Toda a química de 2.º de Bacharelato en vídeos, con exercicios de selectividade resoltos (en castelán).',
        },
      },
      {
        name: 'Aprendiendo Física con Berto Tomás',
        url: 'https://aprendiendofisicac.wixsite.com/my-site',
        logo: 'berto.webp',
        why: {
          es: 'Guías, cuadernos, ilustraciones y juegos de física hechos por un profesor, con un diseño muy cuidado.',
          en: 'Physics guides, workbooks, illustrations and games made by a teacher, beautifully designed (in Spanish).',
          ca: 'Guies, quaderns, il·lustracions i jocs de física fets per un professor, amb un disseny molt acurat (en castellà).',
          va: 'Guies, quaderns, il·lustracions i jocs de física fets per un professor, amb un disseny molt acurat (en castellà).',
          pt: 'Guias, cadernos, ilustrações e jogos de física feitos por um professor, com um design muito caprichado (em espanhol).',
          eu: 'Irakasle batek egindako fisikako gidak, koadernoak, ilustrazioak eta jokoak, diseinu oso landuarekin (gaztelaniaz).',
          gl: 'Guías, cadernos, ilustracións e xogos de física feitos por un profesor, cun deseño moi coidado (en castelán).',
        },
      },
    ],
  },
  {
    id: 'divulgacion',
    title: { es: 'Divulgación', en: 'Popular science', ca: 'Divulgació', va: 'Divulgació', pt: 'Divulgação científica', eu: 'Dibulgazioa', gl: 'Divulgación' },
    items: [
      {
        name: 'Amautas',
        by: { es: 'Canal de YouTube', en: 'YouTube channel', ca: 'Canal de YouTube', va: 'Canal de YouTube', pt: 'Canal do YouTube', eu: 'YouTube kanala', gl: 'Canle de YouTube' },
        url: 'https://www.youtube.com/@somosamautas',
        icon: 'youtube',
        cover: 'amautas.webp',
        why: {
          es: 'Cursos y charlas de física y astronomía con investigadores como Javier Santaolalla o Héctor Socas-Navarro.',
          en: 'Physics and astronomy courses and talks with researchers such as Javier Santaolalla and Héctor Socas-Navarro (in Spanish).',
          ca: 'Cursos i xerrades de física i astronomia amb investigadors com Javier Santaolalla o Héctor Socas-Navarro (en castellà).',
          va: 'Cursos i xerrades de física i astronomia amb investigadors com Javier Santaolalla o Héctor Socas-Navarro (en castellà).',
          pt: 'Cursos e palestras de física e astronomia com pesquisadores como Javier Santaolalla e Héctor Socas-Navarro (em espanhol).',
          eu: 'Fisika eta astronomiako ikastaroak eta hitzaldiak, Javier Santaolalla edo Héctor Socas-Navarro bezalako ikertzaileekin (gaztelaniaz).',
          gl: 'Cursos e charlas de física e astronomía con investigadores como Javier Santaolalla ou Héctor Socas-Navarro (en castelán).',
        },
      },
      {
        name: 'Date un Vlog',
        by: { es: 'Canal de YouTube', en: 'YouTube channel', ca: 'Canal de YouTube', va: 'Canal de YouTube', pt: 'Canal do YouTube', eu: 'YouTube kanala', gl: 'Canle de YouTube' },
        url: 'https://www.youtube.com/@dateunvlog',
        icon: 'youtube',
        cover: 'dateunvlog.webp',
        why: {
          es: 'Física de partículas, cuántica y cosmología contadas de forma cercana y divertida.',
          en: 'Particle physics, quantum physics and cosmology explained in a friendly, fun way (in Spanish).',
          ca: 'Física de partícules, quàntica i cosmologia explicades de manera propera i divertida (en castellà).',
          va: 'Física de partícules, quàntica i cosmologia explicades de manera propera i divertida (en castellà).',
          pt: 'Física de partículas, quântica e cosmologia explicadas de um jeito próximo e divertido (em espanhol).',
          eu: 'Partikula-fisika, kuantika eta kosmologia, modu hurbil eta dibertigarrian kontatuta (gaztelaniaz).',
          gl: 'Física de partículas, cuántica e cosmoloxía contadas de forma próxima e divertida (en castelán).',
        },
      },
      {
        name: 'Coffee Break: Señal y Ruido',
        by: { es: 'Pódcast', en: 'Podcast', ca: 'Pòdcast', va: 'Pòdcast', pt: 'Podcast', eu: 'Podcasta', gl: 'Podcast' },
        url: 'https://podcasts.apple.com/es/podcast/coffee-break-se%C3%B1al-y-ruido/id1028912310',
        icon: 'podcast',
        cover: 'coffeebreak.webp',
        why: {
          es: 'Tertulia semanal de actualidad científica con investigadores, sobre todo de astrofísica.',
          en: 'Weekly science news discussion with researchers, mostly about astrophysics (in Spanish).',
          ca: 'Tertúlia setmanal d’actualitat científica amb investigadors, sobretot d’astrofísica (en castellà).',
          va: 'Tertúlia setmanal d’actualitat científica amb investigadors, sobretot d’astrofísica (en castellà).',
          pt: 'Bate-papo semanal sobre a atualidade científica com pesquisadores, sobretudo de astrofísica (em espanhol).',
          eu: 'Zientziaren gaurkotasunari buruzko asteroko solasaldia ikertzaileekin, batez ere astrofisikakoa (gaztelaniaz).',
          gl: 'Faladoiro semanal de actualidade científica con investigadores, sobre todo de astrofísica (en castelán).',
        },
      },
      {
        name: 'Oscilador Armónico',
        by: { es: 'Pódcast del IFIC (CSIC y Universitat de València)', en: 'IFIC podcast (CSIC and University of Valencia)', ca: 'Pòdcast de l’IFIC (CSIC i Universitat de València)', va: 'Pòdcast de l’IFIC (CSIC i Universitat de València)', pt: 'Podcast do IFIC (CSIC e Universidade de Valência)', eu: 'IFICen podcasta (CSIC eta Valentziako Unibertsitatea)', gl: 'Podcast do IFIC (CSIC e Universitat de València)' },
        url: 'https://www.ivoox.com/podcast-oscilador-armonico_sq_f11799533_1.html',
        icon: 'podcast',
        cover: 'oscilador.webp',
        why: {
          es: 'Física contada por quienes la investigan, en episodios cortos y fáciles de seguir.',
          en: 'Physics told by the people who research it, in short, easy-to-follow episodes (in Spanish).',
          ca: 'Física explicada per qui la investiga, en episodis curts i fàcils de seguir (en castellà).',
          va: 'Física explicada per qui la investiga, en episodis curts i fàcils de seguir (en castellà).',
          pt: 'Física explicada por quem a pesquisa, em episódios curtos e fáceis de acompanhar (em espanhol).',
          eu: 'Fisika, ikertzen dutenek kontatuta, atal labur eta jarraitzeko errazetan (gaztelaniaz).',
          gl: 'Física contada por quen a investiga, en episodios curtos e doados de seguir (en castelán).',
        },
      },
      {
        name: 'A Ciencia Cierta',
        by: { es: 'Pódcast', en: 'Podcast', ca: 'Pòdcast', va: 'Pòdcast', pt: 'Podcast', eu: 'Podcasta', gl: 'Podcast' },
        url: 'https://www.ivoox.com/podcast-a-ciencia-cierta_sq_f1286369_1.html',
        icon: 'podcast',
        cover: 'acienciacierta.webp',
        why: {
          es: 'Tertulia científica dirigida por Antonio Rivera, con temas variados de actualidad.',
          en: 'Science discussion hosted by Antonio Rivera, on a range of current topics (in Spanish).',
          ca: 'Tertúlia científica dirigida per Antonio Rivera, amb temes variats d’actualitat (en castellà).',
          va: 'Tertúlia científica dirigida per Antonio Rivera, amb temes variats d’actualitat (en castellà).',
          pt: 'Bate-papo científico conduzido por Antonio Rivera, com temas variados da atualidade (em espanhol).',
          eu: 'Antonio Riverak zuzendutako zientzia-solasaldia, gaurkotasuneko gai askotarikoekin (gaztelaniaz).',
          gl: 'Faladoiro científico dirixido por Antonio Rivera, con temas variados de actualidade (en castelán).',
        },
      },
    ],
  },
  {
    id: 'docentes',
    title: { es: 'Recursos y comunidad docente', en: 'Resources and teaching community', ca: 'Recursos i comunitat docent', va: 'Recursos i comunitat docent', pt: 'Recursos e comunidade docente', eu: 'Baliabideak eta irakasle-komunitatea', gl: 'Recursos e comunidade docente' },
    items: [
      {
        name: 'Procomún',
        by: { es: 'INTEF, Ministerio de Educación', en: 'INTEF, Spanish Ministry of Education', ca: 'INTEF, Ministeri d’Educació', va: 'INTEF, Ministeri d’Educació', pt: 'INTEF, Ministério da Educação da Espanha', eu: 'INTEF, Hezkuntza Ministerioa', gl: 'INTEF, Ministerio de Educación' },
        url: 'https://procomun.intef.es/',
        logo: 'procomun.webp',
        why: {
          es: 'Recursos educativos abiertos, que se pueden buscar por materia y nivel.',
          en: 'Open educational resources, searchable by subject and level (mostly in Spanish).',
          ca: 'Recursos educatius oberts, que es poden cercar per matèria i nivell (també en català).',
          va: 'Recursos educatius oberts, que es poden cercar per matèria i nivell (també en català).',
          pt: 'Recursos educacionais abertos, que podem ser buscados por disciplina e nível (em espanhol).',
          eu: 'Hezkuntza-baliabide irekiak, ikasgaika eta mailaka bilatu daitezkeenak (euskaraz ere bai).',
          gl: 'Recursos educativos abertos, que se poden buscar por materia e nivel (tamén en galego).',
        },
      },
      {
        name: 'Revista Eureka',
        by: { es: 'Universidad de Cádiz', en: 'University of Cádiz', ca: 'Universitat de Cadis', va: 'Universitat de Cadis', pt: 'Universidade de Cádiz', eu: 'Cadizko Unibertsitatea', gl: 'Universidade de Cádiz' },
        url: 'https://revistas.uca.es/index.php/eureka',
        icon: 'journal',
        why: {
          es: 'Revista sobre enseñanza y divulgación de las ciencias, en abierto, con propuestas que se pueden llevar al aula.',
          en: 'Open-access journal on science teaching and outreach, with ideas you can take into the classroom (in Spanish).',
          ca: 'Revista sobre ensenyament i divulgació de les ciències, en obert, amb propostes que es poden portar a l’aula (en castellà).',
          va: 'Revista sobre ensenyament i divulgació de les ciències, en obert, amb propostes que es poden portar a l’aula (en castellà).',
          pt: 'Revista sobre ensino e divulgação das ciências, de acesso aberto, com propostas para levar à sala de aula (em espanhol).',
          eu: 'Zientzien irakaskuntzari eta dibulgazioari buruzko aldizkari irekia, gelara eraman daitezkeen proposamenekin (gaztelaniaz).',
          gl: 'Revista sobre ensino e divulgación das ciencias, en aberto, con propostas que se poden levar á aula (en castelán).',
        },
      },
      {
        name: 'Real Sociedad Española de Física',
        by: { es: '', en: 'Royal Spanish Physics Society', ca: 'Reial Societat Espanyola de Física', va: 'Reial Societat Espanyola de Física', pt: 'Real Sociedade Espanhola de Física', eu: 'Espainiako Fisika Errege Elkartea', gl: 'Real Sociedade Española de Física' },
        url: 'https://rsef.es/',
        logo: 'rsef.webp',
        why: {
          es: 'Olimpiada de Física y grupos especializados en didáctica.',
          en: 'The Spanish Physics Olympiad and specialist groups on physics teaching.',
          ca: 'Olimpíada de Física i grups especialitzats en didàctica.',
          va: 'Olimpíada de Física i grups especialitzats en didàctica.',
          pt: 'Olimpíada de Física e grupos especializados em didática.',
          eu: 'Fisikako Olinpiada eta didaktikan espezializatutako taldeak.',
          gl: 'Olimpíada de Física e grupos especializados en didáctica.',
        },
      },
      {
        name: 'Real Sociedad Española de Química',
        by: { es: '', en: 'Royal Spanish Chemistry Society', ca: 'Reial Societat Espanyola de Química', va: 'Reial Societat Espanyola de Química', pt: 'Real Sociedade Espanhola de Química', eu: 'Espainiako Kimika Errege Elkartea', gl: 'Real Sociedade Española de Química' },
        url: 'https://rseq.org/',
        logo: 'rseq.webp',
        why: {
          es: 'Olimpiada de Química y grupos especializados en didáctica.',
          en: 'The Spanish Chemistry Olympiad and specialist groups on chemistry teaching.',
          ca: 'Olimpíada de Química i grups especialitzats en didàctica.',
          va: 'Olimpíada de Química i grups especialitzats en didàctica.',
          pt: 'Olimpíada de Química e grupos especializados em didática.',
          eu: 'Kimikako Olinpiada eta didaktikan espezializatutako taldeak.',
          gl: 'Olimpíada de Química e grupos especializados en didáctica.',
        },
      },
    ],
  },
];

const YOUTUBE = `<svg viewBox="0 0 48 34" class="h-8 w-11" aria-hidden="true"><rect width="48" height="34" rx="9" fill="#e11d27"/><path d="M19 10v14l12-7z" fill="#fff"/></svg>`;
const YOUTUBE_SMALL = `<svg viewBox="0 0 48 34" class="h-3.5 w-5" aria-hidden="true"><rect width="48" height="34" rx="9" fill="#e11d27"/><path d="M19 10v14l12-7z" fill="#fff"/></svg>`;
const TILE = {
  youtube: { bg: '#fef2f2', mark: YOUTUBE, label: 'YouTube' },
  podcast: { bg: '#f5f3ff', mark: '<i data-lucide="mic" class="h-8 w-8 text-[#7c3aed]"></i>', label: { es: 'Pódcast', en: 'Podcast', ca: 'Pòdcast', va: 'Pòdcast', pt: 'Podcast', eu: 'Podcasta', gl: 'Podcast' } },
  journal: { bg: '#ecfeff', mark: '<i data-lucide="book-open" class="h-8 w-8 text-[#0e7490]"></i>', label: { es: 'Revista', en: 'Journal', ca: 'Revista', va: 'Revista', pt: 'Revista', eu: 'Aldizkaria', gl: 'Revista' } },
};

const host = (url) => new URL(url).hostname.replace(/^www\./, '');

function markArea(r) {
  if (r.logo) {
    return `<div class="flex w-24 shrink-0 items-center justify-center border-r border-[#f1f5f9] bg-white p-3 sm:h-24 sm:w-auto sm:border-r-0 sm:border-b sm:px-6">
      <img src="/recursos/${r.logo}" alt="" loading="lazy" class="max-h-12 max-w-full object-contain sm:max-h-14 sm:max-w-[75%]">
    </div>`;
  }
  const t = TILE[r.icon];
  if (r.cover) {
    return `<div class="flex w-24 shrink-0 items-center justify-center gap-3 border-r border-[#f1f5f9] p-3 sm:h-24 sm:w-auto sm:justify-start sm:border-r-0 sm:border-b sm:px-5" style="background:${t.bg}">
      <img src="/recursos/${r.cover}" alt="" loading="lazy" width="56" height="56" class="h-14 w-14 shrink-0 object-cover shadow-sm ${r.icon === 'youtube' ? 'rounded-full' : 'rounded-lg'}">
      <span class="hidden items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-[#475569] sm:flex">${r.icon === 'youtube' ? YOUTUBE_SMALL : '<i data-lucide="mic" class="h-4 w-4 text-[#7c3aed]"></i>'}${L(t.label)}</span>
    </div>`;
  }
  return `<div class="flex w-24 shrink-0 items-center justify-center gap-3 border-r border-[#f1f5f9] p-3 sm:h-24 sm:w-auto sm:border-r-0 sm:border-b sm:px-6" style="background:${t.bg}">
      ${t.mark}
      <span class="hidden text-sm font-bold uppercase sm:inline tracking-wide text-[#475569]">${L(t.label)}</span>
    </div>`;
}

const urlOf = (r) => (typeof r.url === 'string' ? r.url : L(r.url));
const card = (r) => `
  <li>
    <a href="${urlOf(r)}" target="_blank" rel="noopener" class="group flex h-full overflow-hidden sm:flex-col rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-[#7dd3fc] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369a1]">
      ${markArea(r)}
      <div class="flex flex-1 flex-col p-4 sm:p-5">
        <h3 class="text-base font-bold leading-snug text-[#0f172a] group-hover:text-[#0369a1]">${r.name}</h3>
        ${r.by && L(r.by) ? `<p class="mt-0.5 text-xs text-[#64748b]">${L(r.by)}</p>` : ''}
        <p class="mt-2 flex-1 text-sm leading-relaxed text-[#334155]">${L(r.why)}</p>
        <p class="mt-3 flex items-center sm:mt-4 gap-1.5 text-xs font-bold text-[#0369a1]">
          ${host(urlOf(r))} <i data-lucide="external-link" class="h-3.5 w-3.5"></i>
          <span class="sr-only">${L('(se abre en otra pestaña)', '(opens in a new tab)', '(s’obre en una pestanya nova)', '(beste fitxa batean irekitzen da)', '(ábrese noutra lapela)', '(s’obre en una pestanya nova)', '(abre em outra guia)')}</span>
        </p>
      </div>
    </a>
  </li>`;

export function renderResources(root) {
  root.innerHTML = `
  <div class="min-h-screen bg-[#f8fafc]">
    ${siteHeaderMarkup({ current: 'recursos' })}

    <main class="mx-auto max-w-6xl px-4 py-10 text-[#334155] sm:py-14">
      <header class="max-w-3xl">
        <h1 class="text-3xl font-bold text-[#0f172a] sm:text-4xl">${L('Recursos recomendados', 'Recommended resources', 'Recursos recomanats', 'Gomendatutako baliabideak', 'Recursos recomendados', 'Recursos recomanats', 'Recursos recomendados')}</h1>
        <p class="mt-3 text-lg leading-relaxed">
          ${L(
            'Pocos enlaces y bien elegidos: webs, canales y pódcast que recomiendo para preparar las clases de Física y Química de ESO y Bachillerato, o para recomendar al alumnado. Todos son gratuitos.',
            'A few carefully chosen links: websites, channels and podcasts I recommend for preparing secondary Physics and Chemistry lessons, or for recommending to students. They are all free. Most of them are in Spanish.',
            'Pocs enllaços i ben triats: webs, canals i pòdcasts que recomano per preparar les classes de Física i Química d’ESO i Batxillerat, o per recomanar a l’alumnat. Tots són gratuïts. La majoria són en castellà.',
            'Esteka gutxi eta ondo aukeratuak: DBHko eta Batxilergoko Fisika eta Kimikako klaseak prestatzeko edo ikasleei gomendatzeko gomendatzen ditudan webguneak, kanalak eta podcastak. Denak doakoak dira. Gehienak gaztelaniaz daude.',
            'Poucas ligazóns e ben escollidas: webs, canles e podcasts que recomendo para preparar as clases de Física e Química de ESO e Bacharelato, ou para recomendar ao alumnado. Todos son de balde. A maioría están en castelán.',
            'Pocs enllaços i ben triats: webs, canals i pòdcasts que recomane per preparar les classes de Física i Química d’ESO i Batxillerat, o per recomanar a l’alumnat. Tots són gratuïts. La majoria són en castellà.',
            'Poucos links e bem escolhidos: sites, canais e podcasts que recomendo para preparar as aulas de Física e Química do Ensino Fundamental e Médio, ou para indicar aos alunos. Todos são gratuitos. A maioria está em espanhol.',
          )}
        </p>
      </header>
      <nav aria-label="${L('Tipos de recurso', 'Types of resource', 'Tipus de recurs', 'Baliabide motak', 'Tipos de recurso', 'Tipus de recurs', 'Tipos de recurso')}" class="mt-6 flex flex-wrap gap-2">
        ${RESOURCE_GROUPS.map((g) => `<a href="#${g.id}" data-jump class="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-sm font-bold text-[#334155] hover:border-[#0369a1] hover:text-[#0369a1]">${L(g.title)}</a>`).join('')}
      </nav>
      ${RESOURCE_GROUPS.map(
        (g) => `
      <section id="${g.id}" aria-labelledby="${g.id}-titulo" class="mt-12 scroll-mt-20">
        <h2 id="${g.id}-titulo" class="mb-5 text-xl font-bold text-[#0f172a] sm:text-2xl">${L(g.title)}</h2>
        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">${g.items.map(card).join('')}</ul>
      </section>`,
      ).join('')}
      <p class="mt-14 text-sm leading-relaxed text-[#64748b]">
        ${L('¿Echas en falta alguno? Escríbeme desde el enlace del pie y lo tendré en cuenta.', 'Missing one? Write to me from the link at the bottom of the page and I will consider it.', 'En trobes a faltar algun? Escriu-me des de l’enllaç del peu i el tindré en compte.', 'Baten bat faltan botatzen duzu? Idatzi iezadazu orriaren beheko estekatik eta kontuan hartuko dut.', 'Botas en falta algún? Escríbeme desde a ligazón do pé e tereino en conta.', 'En trobes a faltar algun? Escriu-me des de l’enllaç del peu i el tindré en compte.', 'Sentiu falta de algum? Escreva para mim pelo link no rodapé e vou levar em conta.')}
      </p>
    </main>
    ${footerMarkup()}
  </div>`;

  // Los saltos a cada sección desplazan la página sin cambiar la dirección (un cambio de
  // #… dispara popstate y el router volvería a dibujar la página arriba).
  root.querySelectorAll('a[data-jump]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      root.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }),
  );
  return null;
}
