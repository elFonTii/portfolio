export type Lang = 'en' | 'es';
export const LANGS: Lang[] = ['en', 'es'];
export const SITE = 'https://www.ffontana.dev';
export const EMAIL = 'contacto@ffontana.dev';
export const GUIDE: Record<Lang, string> = { en: 'axis2-to-spring-boot-migration', es: 'migracion-axis2-a-spring-boot' };
export const LINKS = {
  resume: '/docs/resume.pdf',
  linkedin: 'https://www.linkedin.com/in/felipefontana',
  github: 'https://github.com/ffontanadev',
  engine: 'https://github.com/elFonTii/efengine',
};
/** Every booking link says where on the site it was pressed. */
export const cal = (from: string) =>
  `https://cal.com/felipe-fontana-botta-26vtyb/30min?utm_source=portfolio&utm_medium=web&utm_content=${from}`;
export const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export interface Case {
  slug: string;
  name: string;
  kind: string;
  when: string;
  title: string;
  card: string;
  description: string;
  facts: [string, string][];
  body: { h: string; p: string[] }[];
  stack: string[];
  link?: [string, string];
}

const en = {
  home: {
    title: 'Felipe Fontana, backend engineer: Java, Spring Boot, legacy migration',
    description:
      'Backend engineer in Uruguay (UTC−3). About 4,600 classes moved from Axis2 and Java 8 to Spring Boot 3 for regional banks. Open to remote roles and contracts.',
  },
  nav: { work: 'Work', stack: 'Stack', hire: 'Hire me', contact: 'Contact', book: 'Book a call', skip: 'Skip to content', other: 'Español', home: 'Felipe Fontana, home', label: 'Main' },
  hero: {
    h1: 'Backend engineer for systems that can’t go down',
    p: 'I’m Felipe Fontana. For four years I’ve moved the core services of Uruguayan and regional banks off legacy Java while customers kept using them.',
    cta: 'Book 30 minutes',
    second: 'See the work',
    note: '4,600 blocks, about one for every class I’ve migrated. Move through them.',
    noteTouch: '4,600 blocks, about one for every class I’ve migrated. Tap them.',
  },
  story: [
    { h: 'Seven repositories, off Axis2 and on Spring Boot 3', p: 'The web services of a Buenos Aires bank’s Uruguayan branch ran on Axis2 and Java 8. I’m moving them to Spring Boot 3 and Java 17, repository by repository.', link: 'Read the migration' },
    { h: 'of new endpoint code covered by tests', p: 'Coverage started at 20%. Across about 48 BBVA APIs, a team of ten took it past 85%, with every deploy gated by SonarQube and Jenkins.', link: 'Read how it was tested' },
    { h: 'At night I write the renderer', p: 'EFENGINE is my 3D engine in C++17 and OpenGL 4.5, built from scratch. It’s where I practise memory, frame budgets and architecture with nobody’s framework to lean on.', link: 'See the engine' },
  ],
  work: { h: 'Selected work', p: 'Four banking projects and two of my own.' },
  engineFig: ['Shadow cascades', 'DDGI probes', 'HDR lighting', 'Bloom', 'TAA'],
  stack: {
    h: 'What I run in production',
    groups: [
      ['Services', 'Java 17, Spring Boot 3, Axis2, OpenAPI'],
      ['Testing', 'JUnit 5, Schemathesis, SonarQube'],
      ['Data and logs', 'PostgreSQL, MSSQL, Elastic'],
      ['Delivery', 'Docker, OpenShift, Jenkins, GitHub Actions'],
      ['Apps', 'TypeScript, React, React Native'],
      ['Graphics', 'C++17, OpenGL 4.5'],
    ],
  },
  hire: {
    h: 'Three ways to work with me',
    offers: [
      { id: 'role', h: 'Join your team', p: 'Full-time backend or platform engineering, remote. As a contractor or through an employer of record.', cta: 'Talk about a role', subject: 'A role for you' },
      { id: 'project', h: 'Take on a migration', p: 'Project-based work: legacy migrations, API platforms and test infrastructure, with a defined scope.', cta: 'Scope a project', subject: 'A migration project' },
      { id: 'consult', h: 'Look before you leap', p: 'Architecture reviews, migration scoping and technical audits, before you commit a team to it.', cta: 'Book a review', subject: 'An architecture review' },
    ],
    guide: ['Still running Axis2?', 'I wrote down what the move to Spring Boot 3 involves, including when you shouldn’t do it.', 'Read the guide'],
    factsH: 'For recruiters',
    facts: [
      ['Based in', 'Young, Uruguay (UTC−3)'],
      ['US overlap', 'Full Eastern-hours overlap'],
      ['Experience', 'Four years in banking, at Magenta Innova'],
      ['Education', 'Hack Academy, full-stack development (600+ hours). UTU, information technology'],
      ['Contract', 'Contractor or employer of record'],
      ['Relocation', 'Open, for the right role'],
    ],
    resume: 'Download résumé (PDF)',
  },
  archive: {
    h: 'Earlier builds',
    items: [
      ['three-voxel-engine', '2025', 'Voxel terrain generated on the server and streamed to the browser.', 'https://three-voxel-engine.vercel.app'],
      ['Hackflix', '2022', 'A movie browser on the TMDb API, in React.', 'https://hackflix-app.vercel.app'],
      ['Truqui', '2022', 'An offline-first scorekeeper for Truco you can install from the browser.', 'https://truqui-app.vercel.app'],
      ['Biome Terrain Engine', '2021', 'Procedural terrain in Unity and C#.', ''],
    ],
  },
  contact: {
    h: 'Tell me what can’t go down',
    p: 'I usually reply within 24 hours. I’m also happy to talk about music or try a new game.',
    copy: 'Copy email', copied: 'Copied',
    time: 'It’s {t} in Uruguay', same: 'the same time as where you are', ahead: '{h} ahead of you', behind: '{h} behind you',
  },
  footer: 'Building quiet, deliberate software.',
  caseUi: { back: 'All work', stack: 'Built with', next: 'Next project', ask: 'Have something similar?', askP: 'Tell me what you’re running today and I’ll tell you how I’d approach it.' },
  cases: [
    {
      slug: 'provincia-core-services-migration', name: 'Provincia Casa Financiera', kind: 'Core services migration', when: '2025–2026',
      title: 'Moving a bank’s core services from Axis2 to Spring Boot 3',
      card: 'About 4,600 classes across 7 repositories, from Axis2 and Java 8 to Spring Boot 3 and Java 17.',
      description: 'Case study: migrating the web services of Banco Provincia’s Uruguayan branch, 7 repositories and about 4,600 classes, from Axis2 and Java 8 to Spring Boot 3.',
      facts: [['~4,600', 'classes'], ['7', 'repositories'], ['8 → 17', 'Java version']],
      body: [
        { h: 'Where it started', p: ['The Uruguayan branch of Banco de la Provincia de Buenos Aires runs its web services on Axis2 and Java 8. The code is spread over seven repositories and roughly 4,600 classes.'] },
        { h: 'What I’m changing', p: ['The services move to Spring Boot 3 on Java 17.', 'Database access moves with them: connections that the application server handed out through JNDI are now a managed MSSQL DataSource that belongs to each service.'] },
        { h: 'Why it matters', p: ['Spring Boot 3 needs Java 17 or later and the jakarta namespace, so the runtime, the libraries and the database wiring all change together. Working repository by repository keeps each change small enough to review.'] },
      ],
      stack: ['Java 17', 'Spring Boot 3', 'Axis2', 'MSSQL'],
    },
    {
      slug: 'bbva-api-migration', name: 'BBVA', kind: 'API migration and test coverage', when: '2025',
      title: 'Taking 48 bank APIs from 20% to 85% test coverage',
      card: 'Pre-migration work on about 48 APIs, with test coverage on new endpoints raised from 20% to over 85%.',
      description: 'Case study: a team of ten prepared about 48 BBVA APIs for Spring Boot and Java 17, raising test coverage on new endpoints from 20% to over 85%.',
      facts: [['~48', 'APIs prepared to migrate'], ['20% → 85%', 'coverage on new endpoints'], ['10', 'engineers on the team']],
      body: [
        { h: 'Where it started', p: ['About 48 APIs had to move to Spring Boot and Java 17. Coverage on new endpoints sat at 20%, which made every release a matter of trust.'] },
        { h: 'What we did', p: ['I worked in a team of ten engineers. We did the groundwork for the migration, cleared linting problems out of the legacy code and wrote the JUnit and Mockito tests that took coverage on new endpoints past 85%.'] },
        { h: 'How it stayed that way', p: ['Deployments went through Jenkins to OpenShift, with SonarQube as a gate. Code that missed the bar didn’t ship.'] },
      ],
      stack: ['Java 17', 'Spring Boot', 'JUnit 5', 'Mockito', 'SonarQube', 'Jenkins', 'OpenShift'],
    },
    {
      slug: 'efengine', name: 'EFENGINE', kind: 'Personal, 3D engine', when: '2026, ongoing',
      title: 'EFENGINE, a 3D engine written from scratch in C++17',
      card: 'A renderer in C++17 and OpenGL 4.5 with global illumination, cascaded shadows and its own editor.',
      description: 'EFENGINE is a 3D engine built from scratch in C++17 and OpenGL 4.5: physically based lighting, DDGI, cascaded shadows, TAA and an ImGui editor. Open source.',
      facts: [['~6 ms', 'average frame in the Bistro scene, on an RTX 3070'], ['4', 'shadow cascades'], ['0', 'exceptions and raw new/delete']],
      body: [
        { h: 'What it is', p: ['A forward renderer built from zero as a long-term project. It aims for visual impact, and for trying out global illumination techniques, over raw speed.'] },
        { h: 'What it does today', p: ['Physically based materials with image-based lighting, dynamic diffuse global illumination from probes, four shadow cascades, HDR tone mapping, bloom, FXAA and temporal anti-aliasing.', 'Scenes are saved in a versioned binary format of its own and edited in a docked Dear ImGui interface.'] },
        { h: 'How it’s built', p: ['One module per target, and a render interface that is the only code allowed to talk to the GPU. Ownership is RAII throughout, exceptions are off, and the tests mirror the source tree.'] },
      ],
      stack: ['C++17', 'OpenGL 4.5', 'Dear ImGui', 'Assimp', 'GLFW', 'GLM', 'doctest', 'CMake'],
      link: ['View the source on GitHub', 'https://github.com/elFonTii/efengine'],
    },
    {
      slug: 'bbva-app-personas', name: 'BBVA APP Personas', kind: 'Retail banking app', when: '2025–2026, ongoing',
      title: 'Keeping BBVA’s retail banking app running',
      card: 'Frontend evolution and production incidents on an app that ships to iOS, Android and web.',
      description: 'Felipe Fontana works on BBVA’s retail banking app for iOS, Android and web: frontend evolution, and tracing production incidents through the Elastic Stack.',
      facts: [['3', 'platforms: iOS, Android and web'], ['Live', 'in customers’ hands while it changes']],
      body: [
        { h: 'The job', p: ['The app is already in customers’ hands on iOS, Android and web. I’m on the team that keeps it running.'] },
        { h: 'What I do', p: ['Half of it is frontend evolution, in JavaScript and Cells on an event-driven architecture.', 'The other half is production: when something breaks, I follow it through the Elastic Stack until the cause is found.'] },
      ],
      stack: ['JavaScript', 'Cells', 'Event-driven architecture', 'Elastic Stack'],
    },
    {
      slug: 'winterbotham-mobile-banking', name: 'Winterbotham', kind: 'Mobile banking app', when: '2023–2024',
      title: 'A mobile banking app with WebAuthn sign-in',
      card: 'One React Native codebase for iOS and Android, with WebAuthn sign-in, by a team of four.',
      description: 'Case study: a cross-platform mobile banking app for Winterbotham in React Native and Expo, with WebAuthn authentication and a backend-for-frontend.',
      facts: [['2', 'stores, one codebase'], ['4', 'people on the team']],
      body: [
        { h: 'What we shipped', p: ['A mobile banking app for iOS and Android, built with React Native and Expo by four people.'] },
        { h: 'The parts that mattered', p: ['Customers authenticate with WebAuthn.', 'A backend-for-frontend sits between the app and the bank’s services, so the app only receives what each screen needs.'] },
      ],
      stack: ['React Native', 'Expo', 'WebAuthn', 'Backend-for-frontend'],
    },
    {
      slug: 'mhc-cli', name: 'MHC-CLI', kind: 'Personal, command-line tool', when: '2025',
      title: 'A command-line tool that reads the hour reports for you',
      card: 'Finds hour-report emails in an inbox and uses Claude to pull out the data and the alerts.',
      description: 'MHC-CLI connects to an inbox, finds the hour-report emails that match your criteria and uses Claude to extract the data and flag alerts.',
      facts: [['1', 'command instead of an inbox search']],
      body: [
        { h: 'The chore', p: ['Hour reports arrive by email, each written its own way, and someone has to read them all.'] },
        { h: 'The tool', p: ['MHC-CLI connects to the inbox, finds the emails that match a set of criteria and sends them to Claude Sonnet 4.5, which returns the information and any alerts. It’s built on Commander.js and Google Cloud Platform, with SQLite.'] },
      ],
      stack: ['Commander.js', 'Claude', 'Google Cloud Platform', 'SQLite'],
    },
  ] as Case[],
  guide: {
    title: 'Axis2 to Spring Boot 3 migration: what it involves',
    description: 'What changes when you move Axis2 and Java 8 services to Spring Boot 3: contracts, the jakarta namespace, JNDI, tests, and when to leave Axis2 where it is.',
    h1: 'Moving from Axis2 to Spring Boot 3',
    lead: 'A practical outline from an engineer doing this for a bank: about 4,600 classes in 7 repositories, from Java 8 to Java 17.',
    sections: [
      { h: 'Decide what happens to the contract', p: ['Everything else follows from this. If other systems call your WSDL and you don’t control them, keep the contract: Spring Web Services can serve the same WSDL, contract first. If you control the callers, this is the moment to move to REST with an OpenAPI description.'] },
      { h: 'Java 17 and jakarta come together', p: ['Spring Boot 3 requires Java 17 or later, and its libraries moved from javax to jakarta. Servlet, persistence and XML binding imports all change, and any dependency still on javax needs a newer version or a replacement. JAXB also left the JDK after Java 8, so it becomes an explicit dependency.'] },
      { h: 'Bring the database wiring inside', p: ['Services deployed to an application server often take their connections from JNDI. In Spring Boot, the service owns a DataSource and its pool. Check pool sizes and timeouts on purpose: the server was choosing them for you.'] },
      { h: 'Pin the behaviour before you change it', p: ['Record real requests and responses from the old service and replay them against the new one. For REST endpoints, a tool like Schemathesis generates cases from the OpenAPI description and finds the inputs nobody wrote a test for. A coverage gate in the pipeline keeps the gain.'] },
      { h: 'Cut over one service at a time', p: ['Run old and new side by side, route a single service, compare, then move the next. Each step stays small enough to roll back.'] },
      { h: 'When not to migrate', p: ['Current Axis2 releases can run inside Spring Boot. If your services are stable and the real problem is an unsupported Java version, upgrading the runtime first may buy you most of the benefit. And if you’re starting today, compare the support dates of the available Spring Boot versions before you pick a target.'] },
    ],
    cta: 'Planning this move?',
    ctaP: 'Bring the number of services, who calls them and the Java version you’re on. In 30 minutes we can sketch the order.',
  },
  notFound: { title: 'Page not found', p: 'This page isn’t here, but everything else is up.', cta: 'Go to the home page' },
};

type Content = typeof en;

const es: Content = {
  home: {
    title: 'Felipe Fontana, ingeniero backend: Java, Spring Boot y migraciones',
    description:
      'Ingeniero backend en Uruguay (UTC−3). Cerca de 4.600 clases migradas de Axis2 y Java 8 a Spring Boot 3 para bancos de la región. Disponible en remoto.',
  },
  nav: { work: 'Trabajo', stack: 'Stack', hire: 'Contratarme', contact: 'Contacto', book: 'Agendar', skip: 'Ir al contenido', other: 'English', home: 'Felipe Fontana, inicio', label: 'Principal' },
  hero: {
    h1: 'Ingeniero backend para sistemas que no se pueden caer',
    p: 'Soy Felipe Fontana. Hace cuatro años que saco del Java heredado los servicios centrales de bancos uruguayos y de la región, mientras sus clientes los siguen usando.',
    cta: 'Agendar 30 minutos',
    second: 'Ver el trabajo',
    note: '4.600 bloques, más o menos uno por cada clase que migré. Pasá el mouse entre ellos.',
    noteTouch: '4.600 bloques, más o menos uno por cada clase que migré. Tocalos.',
  },
  story: [
    { h: 'Siete repositorios, de Axis2 a Spring Boot 3', p: 'Los servicios web de la sucursal uruguaya de un banco de Buenos Aires corrían en Axis2 y Java 8. Los estoy llevando a Spring Boot 3 y Java 17, repositorio por repositorio.', link: 'Leer la migración' },
    { h: 'del código de endpoints nuevos cubierto por tests', p: 'La cobertura empezó en 20%. En unas 48 APIs de BBVA, un equipo de diez la llevó a más de 85%, con SonarQube y Jenkins controlando cada despliegue.', link: 'Leer cómo se probó' },
    { h: 'De noche escribo el renderer', p: 'EFENGINE es mi motor 3D en C++17 y OpenGL 4.5, hecho desde cero. Ahí practico memoria, presupuesto de frame y arquitectura sin apoyarme en el framework de nadie.', link: 'Ver el motor' },
  ],
  work: { h: 'Trabajo seleccionado', p: 'Cuatro proyectos de banca y dos propios.' },
  engineFig: ['Sombras en cascada', 'Probes DDGI', 'Iluminación HDR', 'Bloom', 'TAA'],
  stack: {
    h: 'Lo que uso en producción',
    groups: [
      ['Servicios', 'Java 17, Spring Boot 3, Axis2, OpenAPI'],
      ['Pruebas', 'JUnit 5, Schemathesis, SonarQube'],
      ['Datos y logs', 'PostgreSQL, MSSQL, Elastic'],
      ['Entrega', 'Docker, OpenShift, Jenkins, GitHub Actions'],
      ['Apps', 'TypeScript, React, React Native'],
      ['Gráficos', 'C++17, OpenGL 4.5'],
    ],
  },
  hire: {
    h: 'Tres formas de trabajar conmigo',
    offers: [
      { id: 'role', h: 'Sumarme a tu equipo', p: 'Ingeniería backend o de plataforma a tiempo completo, en remoto. Como contratista o a través de un employer of record.', cta: 'Hablar de un puesto', subject: 'Un puesto para vos' },
      { id: 'project', h: 'Encargarme una migración', p: 'Trabajo por proyecto: migraciones de sistemas heredados, plataformas de APIs e infraestructura de pruebas, con alcance definido.', cta: 'Definir un proyecto', subject: 'Un proyecto de migración' },
      { id: 'consult', h: 'Revisar antes de empezar', p: 'Revisiones de arquitectura, estimación de migraciones y auditorías técnicas, antes de comprometer a un equipo.', cta: 'Agendar una revisión', subject: 'Una revisión de arquitectura' },
    ],
    guide: ['¿Seguís en Axis2?', 'Escribí qué implica pasar a Spring Boot 3, incluso cuándo no conviene hacerlo.', 'Leer la guía'],
    factsH: 'Para reclutadores',
    facts: [
      ['Ubicación', 'Young, Uruguay (UTC−3)'],
      ['Horario de EE. UU.', 'Coincidencia total con la costa este'],
      ['Experiencia', 'Cuatro años en banca, en Magenta Innova'],
      ['Formación', 'Hack Academy, desarrollo full stack (más de 600 horas). UTU, informática'],
      ['Contrato', 'Contratista o employer of record'],
      ['Reubicación', 'Abierto, para el puesto indicado'],
    ],
    resume: 'Descargar CV (PDF)',
  },
  archive: {
    h: 'Proyectos anteriores',
    items: [
      ['three-voxel-engine', '2025', 'Terreno de vóxeles generado en el servidor y transmitido al navegador.', 'https://three-voxel-engine.vercel.app'],
      ['Hackflix', '2022', 'Un buscador de películas sobre la API de TMDb, en React.', 'https://hackflix-app.vercel.app'],
      ['Truqui', '2022', 'Un anotador de Truco que funciona sin conexión y se instala desde el navegador.', 'https://truqui-app.vercel.app'],
      ['Biome Terrain Engine', '2021', 'Terreno procedural en Unity y C#.', ''],
    ],
  },
  contact: {
    h: 'Contame qué no se puede caer',
    p: 'Suelo responder en menos de 24 horas. También me sumo a hablar de música o a probar un juego nuevo.',
    copy: 'Copiar correo', copied: 'Copiado',
    time: 'Son las {t} en Uruguay', same: 'la misma hora que donde estás', ahead: '{h} más que donde estás', behind: '{h} menos que donde estás',
  },
  footer: 'Software hecho con calma y a propósito.',
  caseUi: { back: 'Todo el trabajo', stack: 'Hecho con', next: 'Siguiente proyecto', ask: '¿Tenés algo parecido?', askP: 'Contame qué tenés corriendo hoy y te digo cómo lo encararía.' },
  cases: [
    {
      slug: 'provincia-core-services-migration', name: 'Provincia Casa Financiera', kind: 'Migración de servicios centrales', when: '2025–2026',
      title: 'Los servicios centrales de un banco, de Axis2 a Spring Boot 3',
      card: 'Cerca de 4.600 clases en 7 repositorios, de Axis2 y Java 8 a Spring Boot 3 y Java 17.',
      description: 'Caso: migración de los servicios web de la sucursal uruguaya del Banco Provincia, 7 repositorios y unas 4.600 clases, de Axis2 y Java 8 a Spring Boot 3.',
      facts: [['~4.600', 'clases'], ['7', 'repositorios'], ['8 → 17', 'versión de Java']],
      body: [
        { h: 'Punto de partida', p: ['La sucursal uruguaya del Banco de la Provincia de Buenos Aires tiene sus servicios web en Axis2 y Java 8. El código está repartido en siete repositorios y unas 4.600 clases.'] },
        { h: 'Qué estoy cambiando', p: ['Los servicios pasan a Spring Boot 3 sobre Java 17.', 'El acceso a la base cambia con ellos: las conexiones que el servidor de aplicaciones entregaba por JNDI ahora son un DataSource de MSSQL administrado por cada servicio.'] },
        { h: 'Por qué importa', p: ['Spring Boot 3 exige Java 17 o superior y el espacio de nombres jakarta, así que el runtime, las bibliotecas y la conexión a la base cambian juntos. Ir repositorio por repositorio mantiene cada cambio en un tamaño que se puede revisar.'] },
      ],
      stack: ['Java 17', 'Spring Boot 3', 'Axis2', 'MSSQL'],
    },
    {
      slug: 'bbva-api-migration', name: 'BBVA', kind: 'Migración de APIs y cobertura', when: '2025',
      title: '48 APIs bancarias, de 20% a 85% de cobertura',
      card: 'Trabajo previo a la migración de unas 48 APIs, con la cobertura de los endpoints nuevos de 20% a más de 85%.',
      description: 'Caso: un equipo de diez preparó unas 48 APIs de BBVA para Spring Boot y Java 17 y llevó la cobertura de los endpoints nuevos de 20% a más de 85%.',
      facts: [['~48', 'APIs preparadas para migrar'], ['20% → 85%', 'cobertura en endpoints nuevos'], ['10', 'ingenieros en el equipo']],
      body: [
        { h: 'Punto de partida', p: ['Unas 48 APIs tenían que pasar a Spring Boot y Java 17. La cobertura de los endpoints nuevos estaba en 20%, así que cada entrega era un acto de fe.'] },
        { h: 'Qué hicimos', p: ['Trabajé en un equipo de diez ingenieros. Hicimos el trabajo previo a la migración, corregimos problemas de linting en el código heredado y escribimos los tests en JUnit y Mockito que llevaron la cobertura de los endpoints nuevos a más de 85%.'] },
        { h: 'Cómo se sostuvo', p: ['Los despliegues pasaban por Jenkins hacia OpenShift, con SonarQube como control. El código que no llegaba al mínimo no salía.'] },
      ],
      stack: ['Java 17', 'Spring Boot', 'JUnit 5', 'Mockito', 'SonarQube', 'Jenkins', 'OpenShift'],
    },
    {
      slug: 'efengine', name: 'EFENGINE', kind: 'Personal, motor 3D', when: '2026, en curso',
      title: 'EFENGINE, un motor 3D escrito desde cero en C++17',
      card: 'Un renderer en C++17 y OpenGL 4.5 con iluminación global, sombras en cascada y editor propio.',
      description: 'EFENGINE es un motor 3D hecho desde cero en C++17 y OpenGL 4.5: iluminación física, DDGI, sombras en cascada, TAA y un editor en ImGui. Código abierto.',
      facts: [['~6 ms', 'por frame en promedio en la escena Bistro, con una RTX 3070'], ['4', 'cascadas de sombras'], ['0', 'excepciones y new/delete crudos']],
      body: [
        { h: 'Qué es', p: ['Un forward renderer hecho desde cero como proyecto a largo plazo. Prioriza el impacto visual, y probar técnicas de iluminación global, por encima de la velocidad.'] },
        { h: 'Qué hace hoy', p: ['Materiales físicos con iluminación basada en imágenes, iluminación global difusa dinámica con probes, cuatro cascadas de sombras, tone mapping HDR, bloom, FXAA y antialiasing temporal.', 'Las escenas se guardan en un formato binario propio y versionado, y se editan en una interfaz de Dear ImGui.'] },
        { h: 'Cómo está hecho', p: ['Un módulo por target, y una interfaz de render que es el único código que puede hablar con la GPU. Todo usa RAII, las excepciones están apagadas y los tests reflejan la estructura del código.'] },
      ],
      stack: ['C++17', 'OpenGL 4.5', 'Dear ImGui', 'Assimp', 'GLFW', 'GLM', 'doctest', 'CMake'],
      link: ['Ver el código en GitHub', 'https://github.com/elFonTii/efengine'],
    },
    {
      slug: 'bbva-app-personas', name: 'BBVA APP Personas', kind: 'App de banca minorista', when: '2025–2026, en curso',
      title: 'Mantener en pie la app de banca minorista de BBVA',
      card: 'Evolución del frontend e incidentes de producción en una app para iOS, Android y web.',
      description: 'Felipe Fontana trabaja en la app de banca minorista de BBVA para iOS, Android y web: evolución del frontend e investigación de incidentes con Elastic Stack.',
      facts: [['3', 'plataformas: iOS, Android y web'], ['En vivo', 'en manos de los clientes mientras cambia']],
      body: [
        { h: 'El trabajo', p: ['La app ya está en manos de los clientes en iOS, Android y web. Estoy en el equipo que la mantiene funcionando.'] },
        { h: 'Qué hago', p: ['Una mitad es evolución del frontend, en JavaScript y Cells sobre una arquitectura orientada a eventos.', 'La otra es producción: cuando algo falla, lo sigo por Elastic Stack hasta encontrar la causa.'] },
      ],
      stack: ['JavaScript', 'Cells', 'Arquitectura orientada a eventos', 'Elastic Stack'],
    },
    {
      slug: 'winterbotham-mobile-banking', name: 'Winterbotham', kind: 'App de banca móvil', when: '2023–2024',
      title: 'Una app de banca móvil con acceso por WebAuthn',
      card: 'Un solo código en React Native para iOS y Android, con acceso por WebAuthn, entre cuatro personas.',
      description: 'Caso: una app de banca móvil multiplataforma para Winterbotham en React Native y Expo, con autenticación WebAuthn y un backend-for-frontend.',
      facts: [['2', 'tiendas, un solo código'], ['4', 'personas en el equipo']],
      body: [
        { h: 'Qué entregamos', p: ['Una app de banca móvil para iOS y Android, hecha con React Native y Expo entre cuatro personas.'] },
        { h: 'Lo que importaba', p: ['Los clientes se autentican con WebAuthn.', 'Un backend-for-frontend se ubica entre la app y los servicios del banco, así la app recibe solo lo que cada pantalla necesita.'] },
      ],
      stack: ['React Native', 'Expo', 'WebAuthn', 'Backend-for-frontend'],
    },
    {
      slug: 'mhc-cli', name: 'MHC-CLI', kind: 'Personal, herramienta de consola', when: '2025',
      title: 'Una herramienta de consola que lee los reportes de horas por vos',
      card: 'Encuentra los correos con reportes de horas y usa Claude para extraer los datos y las alertas.',
      description: 'MHC-CLI se conecta a una casilla, encuentra los correos con reportes de horas según tus criterios y usa Claude para extraer los datos y marcar alertas.',
      facts: [['1', 'comando en lugar de buscar en la casilla']],
      body: [
        { h: 'La tarea', p: ['Los reportes de horas llegan por correo, cada uno escrito a su manera, y alguien tiene que leerlos todos.'] },
        { h: 'La herramienta', p: ['MHC-CLI se conecta a la casilla, encuentra los correos que cumplen ciertos criterios y los envía a Claude Sonnet 4.5, que devuelve la información y las alertas. Está hecha con Commander.js y Google Cloud Platform, con SQLite.'] },
      ],
      stack: ['Commander.js', 'Claude', 'Google Cloud Platform', 'SQLite'],
    },
  ],
  guide: {
    title: 'Migrar de Axis2 a Spring Boot 3: qué implica',
    description: 'Qué cambia al llevar servicios de Axis2 y Java 8 a Spring Boot 3: contratos, el paso a jakarta, JNDI, pruebas y cuándo conviene dejar Axis2 donde está.',
    h1: 'Pasar de Axis2 a Spring Boot 3',
    lead: 'Un esquema práctico de alguien que lo está haciendo para un banco: unas 4.600 clases en 7 repositorios, de Java 8 a Java 17.',
    sections: [
      { h: 'Decidí qué pasa con el contrato', p: ['Todo lo demás depende de esto. Si otros sistemas llaman a tu WSDL y no los controlás, mantené el contrato: Spring Web Services puede servir el mismo WSDL, con el contrato primero. Si controlás a quienes llaman, es el momento de pasar a REST con una descripción OpenAPI.'] },
      { h: 'Java 17 y jakarta vienen juntos', p: ['Spring Boot 3 exige Java 17 o superior, y sus bibliotecas pasaron de javax a jakarta. Cambian los imports de servlets, persistencia y XML, y toda dependencia que siga en javax necesita una versión nueva o un reemplazo. JAXB también salió del JDK después de Java 8, así que pasa a ser una dependencia explícita.'] },
      { h: 'Llevá la conexión a la base adentro', p: ['Los servicios desplegados en un servidor de aplicaciones suelen tomar sus conexiones por JNDI. En Spring Boot, el servicio es dueño de su DataSource y de su pool. Revisá a propósito los tamaños y los tiempos de espera: antes los elegía el servidor por vos.'] },
      { h: 'Fijá el comportamiento antes de cambiarlo', p: ['Grabá pedidos y respuestas reales del servicio viejo y repetilos contra el nuevo. En los endpoints REST, una herramienta como Schemathesis genera casos desde la descripción OpenAPI y encuentra las entradas que nadie probó. Un mínimo de cobertura en el pipeline sostiene la mejora.'] },
      { h: 'Cambiá un servicio por vez', p: ['Corré el viejo y el nuevo en paralelo, redirigí un solo servicio, compará y seguí con el próximo. Cada paso queda lo bastante chico como para volver atrás.'] },
      { h: 'Cuándo no migrar', p: ['Las versiones actuales de Axis2 pueden correr dentro de Spring Boot. Si tus servicios son estables y el problema real es una versión de Java sin soporte, actualizar primero el runtime puede darte casi todo el beneficio. Y si empezás hoy, compará las fechas de soporte de las versiones de Spring Boot antes de elegir destino.'] },
    ],
    cta: '¿Estás planeando este cambio?',
    ctaP: 'Traé la cantidad de servicios, quién los llama y tu versión de Java. En 30 minutos podemos esbozar el orden.',
  },
  notFound: { title: 'Página no encontrada', p: 'Esta página no está, pero todo lo demás sigue en pie.', cta: 'Ir al inicio' },
};

export const content: Record<Lang, Content> = { en, es };
