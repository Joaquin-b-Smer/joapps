import { APP_STATUS } from './apps.js';

export const translations = {
  es: {
    meta: {
      title: 'JoApps — Herramientas digitales gratuitas para simplificar tu día',
    },
    skipLink: 'Saltar al contenido principal',
    header: {
      homeAria: 'JoApps — Inicio',
      navAria: 'Navegación principal',
      mobileNavAria: 'Navegación móvil',
      langAria: 'Cambiar idioma',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      ctaShort: 'Explorar apps',
      ctaFull: 'Explorar aplicaciones',
      nav: [
        { label: 'Aplicaciones', href: '#aplicaciones' },
        { label: 'Categorías', href: '#categorias' },
        { label: 'Desarrollo a medida', href: '#desarrollo' },
        { label: 'Colaborar', href: '#colaborar' },
        { label: 'Novedades', href: '#novedades' },
        { label: 'Ayuda', href: '#ayuda' },
        { label: 'Contacto', href: '#contacto' },
      ],
    },
    hero: {
      badge: 'Ecosistema de herramientas gratuitas · Sin suscripciones',
      titleStart: 'Herramientas digitales para',
      titleHighlight: 'simplificar tu día',
      titleEnd: '.',
      subtitle:
        'Aplicaciones gratuitas, simples y útiles para trabajar, crear y resolver tareas cotidianas. Sin suscripciones ni complicaciones.',
      ctaPrimary: 'Explorar aplicaciones',
      ctaSecondary: 'Conocer JoApps',
      pillars: [
        {
          title: 'Uso 100% gratuito',
          description:
            'Sin suscripciones, planes ocultos ni límites artificiales para obligarte a pagar.',
        },
        {
          title: 'Aplicaciones independientes',
          description: 'Cada herramienta corre de forma autónoma para ofrecer estabilidad y rapidez.',
        },
        {
          title: 'Sin registro obligatorio',
          description: 'Entrás, resolvés tu tarea cotidiana y seguís, cuidando siempre tu privacidad.',
        },
      ],
    },
    catalog: {
      eyebrow: 'Catálogo oficial',
      title: 'Aplicaciones gratuitas',
      subtitle:
        'Accedé gratis a las herramientas ya disponibles y conocé las que estamos desarrollando para el ecosistema JoApps.',
      filterAria: 'Filtrar aplicaciones por categoría',
      all: 'Todas',
      searchLabel: 'Buscar aplicación',
      searchPlaceholder: 'Buscar herramienta...',
      emptyText: 'No encontramos aplicaciones que coincidan con tu búsqueda.',
      resetBtn: 'Ver todas las aplicaciones',
      defaultCategory: 'General',
      detailsFallback: 'Detalles',
      tagsAria: 'Etiquetas',
      status: {
        [APP_STATUS.AVAILABLE]: { label: 'Disponible', ctaLabel: 'Utilizar gratis' },
        [APP_STATUS.IN_DEVELOPMENT]: { label: 'En desarrollo', ctaLabel: 'En desarrollo' },
        [APP_STATUS.COMING_SOON]: { label: 'Próximamente', ctaLabel: 'Próximamente' },
      },
      apps: {
        pdfnauta: {
          name: 'PDFNauta',
          shortDescription:
            'Herramientas gratuitas para trabajar con documentos PDF de forma sencilla.',
          tags: ['PDF', 'Documentos', 'Gratis', 'Sin registro'],
          featuresLabel: 'Funciones incluidas',
          features: [
            'Convertir PDF a Word',
            'Unir documentos',
            'Dividir documentos',
            'Comprimir archivos',
            'Convertir imágenes a PDF y PDF a imágenes',
            'Firmar y proteger archivos PDF',
          ],
        },
        'separador-pistas': {
          name: 'StemNauta',
          shortDescription:
            'Separá tus canciones en 5 pistas reales y practicá encima de forma gratuita.',
          tags: ['Música', '5 Pistas', 'WAV / MP3 / ZIP', 'Gratis'],
          featuresLabel: 'Funciones incluidas',
          features: [
            'Separá 5 pistas reales (Voz, Batería, Bajo, Guitarra y Otros)',
            'Muteá tu instrumento en 1 clic y tocá encima',
            'Bajá y aumentá la velocidad sin cambiar el tono',
            'Metrónomo inteligente + paneo estéreo L/R',
            'Descargá todo en WAV, MP3 o ZIP gratis',
          ],
        },
        convernauta: {
          name: 'ConverNauta',
          shortDescription:
            'Conversor multimedia 100% local en tu navegador para imágenes, video y audio con detección inteligente.',
          tags: ['Imágenes', 'Video y Audio', '100% Local', 'Gratis'],
          featuresLabel: 'Funciones incluidas',
          features: [
            'Convierte HEIC, PNG, JPG, WebP, AVIF, MP4, WebM, GIF, MP3, WAV y FLAC',
            'Detección automática real por firma binaria y presets inteligentes',
            'Conversiones cruzadas: Video a MP3, Video a GIF y compresión para WhatsApp',
            'Comparador visual Antes/Después, recorte rápido y descarga en ZIP',
            '100% en tu navegador, sin marcas de agua ni subida a servidores',
          ],
        },
        verinauta: {
          name: 'VeriNauta',
          shortDescription:
            'Analizador de seguidores de Instagram 100% local en tu navegador, gratis y sin contraseñas.',
          tags: ['Instagram', '100% Local', 'Sin contraseñas', 'Gratis'],
          featuresLabel: 'Funciones incluidas',
          features: [
            'Descubrí quién no te sigue, mutuos y fans desde tu .ZIP, JSON, HTML o listas',
            'Compará 2 exportaciones .ZIP para ver quién dejó de seguirte y nuevos seguidores',
            'Sorteo IG transparente con verificación de seguidores y placa 9:16 para Historias',
            'Limpieza segura por lotes, cuentas protegidas y control de ritmo por hora',
            'Exportación a CSV, respaldo local (.json) y procesamiento 100% en tu navegador',
          ],
        },
        modinauta: {
          name: 'ModiNauta',
          shortDescription:
            'Imaginá cambios en tu comedor, habitación, terraza, cocina o baño con IA gratis a partir de una foto, con comparador Antes/Después y presupuesto estimativo.',
          tags: ['IA', 'Espacios', 'Presupuesto', 'Gratis'],
          featuresLabel: 'Funciones incluidas',
          features: [
            '18 ideas listas para usar por ambiente (pérgola, parrilla, varillado, pintura, piso, LED y más)',
            'Instrucciones libres para describir cualquier cambio con tus propias palabras',
            'Comparador interactivo Antes / Después, historial de sesión y «Seguir editando esta»',
            'Presupuesto estimativo con IA en ARS (ref. Mercado Libre) y USD (ref. Amazon)',
            'Compresión liviana en tu navegador (512–768 px) y fotos nunca almacenadas en servidores',
          ],
        },
        voznauta: {
          name: 'VozNauta',
          shortDescription:
            'Transcriptor de voz a texto 100% local con Whisper IA para audios de WhatsApp, reuniones sin bots, videos y dictado en vivo.',
          tags: ['Voz a texto', 'Whisper IA', '100% Local', 'Gratis'],
          featuresLabel: 'Funciones incluidas',
          features: [
            'Transcribí notas de voz de WhatsApp (.ogg / .opus / .m4a) en lote',
            'Grabación y transcripción de reuniones sin bots (Meet, Zoom, Teams)',
            'Dictado por voz en tiempo real y modo 100% privado offline',
            'Generador de subtítulos SRT y VTT para Reels, TikTok y YouTube',
            'Exportación local a Word (.docx), PDF, SRT, VTT, Markdown, TXT y CSV',
          ],
        },
        'creador-baterias': {
          name: 'Creador de baterías para guitarristas',
          shortDescription:
            'Generador de bases rítmicas personalizadas para practicar guitarra en Rock, Blues, Metal, Pop y Funk.',
          tags: ['Baterías', 'Guitarristas', 'Loops', 'BPM'],
          featuresLabel: 'Funciones previstas',
          features: [
            'Estilos Rock, Blues, Metal, Pop y Funk',
            'Control de BPM, compás, patrones, rellenos, cortes y loops',
            'Creación de ritmos personalizados para práctica diaria',
          ],
        },
      },
    },
    categoriesSection: {
      eyebrow: 'Organización clara',
      title: 'Explorá por categorías',
      subtitle:
        'Elegí un área para filtrar el catálogo. La estructura está preparada para incorporar nuevas categorías a medida que crece el ecosistema.',
      toolSingular: 'herramienta',
      toolPlural: 'herramientas',
      availableNow: (n) =>
        n === 1 ? '1 disponible ahora · Ver categoría' : `${n} disponibles ahora · Ver categoría`,
      viewProjects: 'Ver proyectos de esta categoría',
      items: {
        productividad: {
          name: 'Productividad',
          description:
            'Herramientas prácticas para documentos, organización diaria y tareas frecuentes.',
        },
        musica: {
          name: 'Música',
          description:
            'Utilidades pensadas para músicos, guitarristas, ensayo y práctica instrumental.',
        },
        contenido: {
          name: 'Creación de contenido',
          description:
            'Soluciones simples para preparar videos, publicaciones y material para redes.',
        },
      },
    },
    development: {
      tag: 'Servicio comercial independiente',
      title: '¿Tenés una idea? Podemos convertirla en una aplicación.',
      subtitle:
        'Desarrollamos soluciones digitales a medida para emprendedores, profesionales y pequeños negocios.',
      notice:
        'Esta actividad comercial es independiente de las aplicaciones gratuitas de JoApps y ayuda a financiar el crecimiento del ecosistema abierto. Cada proyecto se evalúa según sus requerimientos reales.',
      openFormBtn: 'Solicitar presupuesto',
      closeFormBtn: 'Ocultar formulario',
      whatsappBtn: 'Consultar por WhatsApp',
      services: [
        {
          id: 'apps',
          title: 'Aplicaciones Personalizadas',
          description:
            'Apps a medida para tu negocio: pedidos, gestión, turnos, catálogos, reservas y más. Tu idea convertida en una herramienta que usás todos los días.',
        },
        {
          id: 'web',
          title: 'Páginas Web a medida',
          description:
            'Tu negocio en internet con una web rápida, moderna y pensada para vender. Landing pages, catálogos online y sitios institucionales.',
        },
        {
          id: 'auto',
          title: 'Automatizaciones',
          description:
            'Hacé que tu negocio trabaje solo: respuestas automáticas en WhatsApp, recordatorios, reportes y procesos que hoy hacés a mano.',
        },
      ],
      form: {
        title: 'Contanos sobre tu proyecto',
        subtitle:
          'Completá estos datos básicos para analizar tu idea y responderte sin compromiso.',
        closeAria: 'Cerrar formulario de presupuesto',
        nameLabel: 'Nombre *',
        namePlaceholder: 'Tu nombre',
        emailLabel: 'Correo electrónico *',
        emailPlaceholder: 'tu@email.com',
        serviceLabel: 'Tipo de solución',
        detailLabel: 'Descripción de tu idea o necesidad *',
        detailPlaceholder:
          'Contanos brevemente qué hace tu negocio y qué te gustaría resolver con la aplicación...',
        helper: 'Tus datos se envían de forma directa a nuestro equipo para evaluar tu consulta.',
        submitBtn: 'ENVIAR CONSULTA',
      },
    },
    collaboration: {
      sectionAria: 'Colaborar y sugerir aplicaciones',
      eyebrow: 'Aporte voluntario',
      title: 'Colaborá con JoApps',
      text: 'JoApps nació con una idea: crear herramientas digitales útiles y gratuitas para todos. Si alguna de nuestras aplicaciones te ayudó, podés colaborar voluntariamente para que podamos seguir desarrollando nuevas herramientas.',
      points: [
        'La colaboración es siempre opcional y nunca obligatoria.',
        'Todas las herramientas públicas siguen siendo gratuitas para cualquier persona.',
        'Los aportes ayudan a sostener infraestructura y desarrollar nuevas utilidades.',
      ],
      intro:
        'Si JoApps te sirve, podés ayudarnos a mantenerlo online. La colaboración es opcional, JoApps sigue siendo gratis.',
      cafecitoHeading: 'Desde Argentina con Cafecito',
      cafecitoBtn: 'Invitanos un cafecito',
      cafecitoAria: 'Colaborar con JoApps en Cafecito',
      paypalHeading: 'Desde el exterior con PayPal',
      paypalBtn: 'PayPal · 1 USD',
      paypalAria: 'Colaborar con 1 USD por PayPal',
      note: 'Pago seguro. Podés pagar con tarjeta sin tener cuenta. JoApps sigue siendo gratis.',
    },
    suggestion: {
      eyebrow: 'Comunidad',
      title: 'Sugerí una aplicación',
      subtitle:
        '¿Qué herramienta gratuita te facilitaría el día? Contanos tu idea para evaluarla en futuros desarrollos.',
      nameLabel: 'Nombre (opcional)',
      namePlaceholder: 'Cómo te llamás',
      emailLabel: 'Email (opcional)',
      emailPlaceholder: 'tu@email.com',
      ideaLabel: 'Idea o sugerencia *',
      ideaPlaceholder: 'Ej.: una herramienta simple para...',
      note: 'Protección antispam integrada',
      submitBtn: 'ENVIAR SUGERENCIA',
    },
    about: {
      eyebrow: 'Filosofía JoApps',
      title: 'Acerca de JoApps',
      lead1:
        'JoApps es un ecosistema de herramientas digitales creado para hacer más simples las tareas cotidianas. Desarrollamos aplicaciones prácticas, accesibles y gratuitas, buscando que cualquier persona pueda aprovechar la tecnología sin barreras innecesarias.',
      lead2:
        'Cada herramienta funciona de forma independiente con su propia identidad y entorno, reunidas en este portal central para que siempre puedas encontrar lo que necesitás en un solo lugar.',
      principles: [
        {
          title: 'Gratuitas y accesibles',
          description:
            'Queremos diferenciarnos de las plataformas que dejan usar unas pocas funciones y luego exigen pagar. Nuestras herramientas públicas son gratuitas.',
        },
        {
          title: 'Transparencia real',
          description:
            'Si una aplicación requiere límites técnicos por seguridad, infraestructura o costos, los explicamos con claridad y nunca como bloqueos comerciales encubiertos.',
        },
        {
          title: 'Respeto por tu privacidad',
          description:
            'No vendemos datos personales ni utilizamos archivos privados con fines publicitarios. Además, cada aplicación es independiente en código y datos.',
        },
      ],
    },
    news: {
      eyebrow: 'Actualizaciones',
      title: 'Novedades y lanzamientos',
      subtitle:
        'Enterate de las nuevas aplicaciones integradas, mejoras y avances reales dentro de JoApps.',
      items: {
        'portal-y-pdfnauta': {
          tag: 'Disponible',
          title: 'PDFNauta se integra como primera aplicación oficial de JoApps',
          summary:
            'Ya podés acceder de forma directa y gratuita a PDFNauta desde el catálogo de JoApps para convertir, unir, dividir, comprimir, firmar y proteger documentos PDF.',
          actionLabel: 'Abrir PDFNauta',
        },
        'herramientas-en-desarrollo': {
          tag: 'Disponible',
          title: 'StemNauta ya está disponible gratis para músicos',
          summary:
            'Separá cualquier canción en 5 pistas reales (voz, batería, bajo, guitarra y otros), muteá tu instrumento en 1 clic, ajustá la velocidad sin cambiar el tono y descargá en WAV, MP3 o ZIP.',
          actionLabel: 'Abrir StemNauta',
        },
        'arquitectura-ecosistema': {
          tag: 'Ecosistema',
          title: 'Arquitectura modular pensada para sumar nuevas herramientas gratuitas',
          summary:
            'Cada aplicación de JoApps funciona de manera independiente, permitiendo incorporar nuevas utilidades sin afectar el rendimiento ni la estabilidad del resto del ecosistema.',
          actionLabel: 'Sugerir una app',
        },
      },
    },
    faq: {
      eyebrow: 'Soporte y respuestas',
      title: 'Ayuda y preguntas frecuentes',
      subtitle:
        'Información clara sobre cómo funcionan las herramientas gratuitas de JoApps y cómo comunicarte con nosotros.',
      guidesTitle: 'Guías y tutoriales',
      guidesText:
        'Mirá cómo usar cada herramienta paso a paso en nuestros videotutoriales de YouTube:',
      tutorialsListAria: 'Videotutoriales en YouTube de JoApps',
      watchTutorialAria: (name) => `Ver tutorial de ${name} en YouTube (abre en nueva pestaña)`,
      tutorials: {
        verinauta: 'Tutorial: analizador IG sin contraseña',
        convernauta: 'Tutorial: conversor multimedia local',
        stemnauta: 'Tutorial: separador de 5 pistas IA',
        pdfnauta: 'Tutorial: 11 herramientas PDF gratis',
      },
      youtubeNote:
        'Suscribite a nuestro canal de YouTube para ver nuevos tutoriales y enterarte primero de las próximas aplicaciones gratuitas.',
      youtubeCta: 'Suscribite en YouTube (@joapps.aplicaciones)',
      items: {
        'son-gratuitas': {
          question: '¿Las aplicaciones de JoApps son realmente gratuitas?',
          answer:
            'Sí. Todas las aplicaciones públicas de JoApps son gratuitas. No trabajamos con suscripciones, planes pagos encubiertos ni límites artificiales para obligarte a pagar.',
        },
        'como-usar': {
          question: '¿Cómo utilizo una aplicación del catálogo?',
          answer:
            'Entrá a la sección de Aplicaciones gratuitas, filtrá por categoría si lo necesitás y hacé clic en el botón “Utilizar gratis” de cualquier herramienta disponible. Se abrirá la aplicación correspondiente lista para usar.',
        },
        'necesitan-registro': {
          question: '¿Necesito crear una cuenta o registrarme?',
          answer:
            'No exigimos registro obligatorio para utilizar las funciones principales siempre que sea técnicamente posible. La idea es que puedas entrar, resolver tu tarea y seguir con tu día.',
        },
        'como-funcionan': {
          question: '¿Cómo funcionan las aplicaciones dentro del ecosistema JoApps?',
          answer:
            'JoApps es el portal central para descubrir herramientas. Cada aplicación funciona como un proyecto independiente: así una actualización o falla en una herramienta no afecta al resto del ecosistema.',
        },
        sostenibilidad: {
          question: '¿Cómo se sostiene JoApps si las aplicaciones son gratuitas?',
          answer:
            'El proyecto se plantea de manera transparente mediante publicidad discreta y no invasiva (cuando se habilite), colaboraciones voluntarias, alianzas comerciales y servicios independientes de desarrollo a medida. Nunca vendemos datos personales ni usamos archivos privados con fines publicitarios.',
        },
        'sugerir-app': {
          question: '¿Cómo puedo sugerir una nueva aplicación?',
          answer:
            'Podés enviarnos tu idea desde la sección “Sugerí una aplicación” en esta misma página. No es obligatorio dejar tu nombre ni tu correo electrónico.',
        },
        'informar-problema-contacto': {
          question: '¿Cómo informo un problema o me pongo en contacto con JoApps?',
          answer:
            'Podés escribirnos por Instagram (@joapps.app), por correo electrónico o usar el formulario disponible en el portal indicando qué aplicación estabas usando y qué inconveniente encontraste.',
        },
      },
    },
    contact: {
      eyebrow: 'Canales oficiales',
      title: 'Contacto y redes',
      subtitle:
        '¿Querés consultar por una herramienta, reportar un inconveniente o seguir las novedades de JoApps? Podés comunicarte a través de nuestros canales oficiales.',
      channelsAria: 'Canales oficiales de JoApps',
      emailBtn: 'Correo electrónico',
      emailAria: (email) => `Copiar correo electrónico ${email}`,
      copiedToast: 'Correo copiado',
    },
    footer: {
      homeAria: 'Volver al inicio de JoApps',
      brandText:
        'Herramientas digitales útiles, gratuitas y accesibles para todos. Un ecosistema de aplicaciones independientes diseñado para simplificar tu día.',
      portalTitle: 'Portal',
      ecosystemTitle: 'Apps del ecosistema',
      communityTitle: 'Comunidad',
      ecosystemLinks: [
        { name: 'PDFNauta — Suite PDF 100% Local', baseUrl: 'https://pdfnauta.joapps.com.ar' },
        { name: 'StemNauta — Separador de 5 Pistas IA', baseUrl: 'https://stemnauta.joapps.com.ar' },
        { name: 'ConverNauta — Conversor Multimedia Local', baseUrl: 'https://convernauta.joapps.com.ar' },
        { name: 'VeriNauta — Analizador IG 100% Local', baseUrl: 'https://verinauta.joapps.com.ar' },
        { name: 'VozNauta — Voz a Texto con Whisper IA', baseUrl: 'https://voznauta.joapps.com.ar' },
        { name: 'ModiNauta — Diseño de Espacios con IA', baseUrl: 'https://modinauta.joapps.com.ar' },
      ],
      links: {
        apps: 'Aplicaciones gratuitas',
        categories: 'Categorías',
        development: 'Desarrollo a medida',
        collaborate: 'Colaborá con JoApps',
        faq: 'Ayuda y FAQ',
      },
      copyright: (year) => `© ${year} JoApps. Herramientas digitales gratuitas.`,
      privacy: 'Política de Privacidad',
      terms: 'Términos de Uso',
    },
    legal: {
      closeAria: 'Cerrar ventana',
      privacyTitle: 'Política de Privacidad',
      termsTitle: 'Términos de Uso',
      privacy: {
        intro:
          'En JoApps valoramos la privacidad de las personas que utilizan el portal y nuestras herramientas digitales gratuitas.',
        sections: [
          {
            heading: '1. Datos recopilados en el portal',
            body: 'Podés navegar el portal sin registrarte ni brindar datos personales. Si enviás una sugerencia o una solicitud de presupuesto mediante los formularios, solo utilizamos la información que decidís compartir para evaluar tu idea o responder tu consulta.',
          },
          {
            heading: '2. Independencia entre aplicaciones',
            body: 'Cada aplicación de JoApps funciona en su propio entorno independiente. Los archivos o datos que proceses en una aplicación no se comparten entre distintas herramientas ni se utilizan con fines publicitarios.',
          },
          {
            heading: '3. No venta de información y publicidad responsable',
            body: 'No vendemos datos personales. Si en el futuro se incorporan espacios publicitarios o analítica agregada, se informará con claridad y se respetarán los mecanismos de consentimiento y la normativa vigente.',
          },
        ],
      },
      terms: {
        intro:
          'El acceso y uso del portal JoApps implica la aceptación de estas condiciones básicas pensadas para mantener un ecosistema útil y transparente.',
        sections: [
          {
            heading: '1. Uso gratuito de herramientas públicas',
            body: 'Las aplicaciones públicas listadas en JoApps se ofrecen de manera gratuita. En caso de que alguna herramienta requiera límites técnicos por motivos de seguridad, capacidad o costos de infraestructura, dichos límites se indicarán de forma explícita.',
          },
          {
            heading: '2. Enlaces a aplicaciones independientes',
            body: 'JoApps actúa como portal central de descubrimiento y redirige a cada aplicación independiente. Las herramientas marcadas como “En desarrollo” o “Próximamente” son informativas y estarán disponibles únicamente cuando completen su etapa de pruebas.',
          },
          {
            heading: '3. Uso responsable',
            body: 'Los usuarios son responsables del contenido y los archivos que procesan en cada herramienta, debiendo respetar los derechos de autor y la legislación aplicable.',
          },
        ],
      },
    },
  },

  en: {
    meta: {
      title: 'JoApps — Free digital tools to simplify your day',
    },
    skipLink: 'Skip to main content',
    header: {
      homeAria: 'JoApps — Home',
      navAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      langAria: 'Change language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      ctaShort: 'Explore apps',
      ctaFull: 'Explore applications',
      nav: [
        { label: 'Apps', href: '#aplicaciones' },
        { label: 'Categories', href: '#categorias' },
        { label: 'Custom dev', href: '#desarrollo' },
        { label: 'Support', href: '#colaborar' },
        { label: 'News', href: '#novedades' },
        { label: 'Help', href: '#ayuda' },
        { label: 'Contact', href: '#contacto' },
      ],
    },
    hero: {
      badge: 'Free digital tools ecosystem · No subscriptions',
      titleStart: 'Digital tools to',
      titleHighlight: 'simplify your day',
      titleEnd: '.',
      subtitle:
        'Free, simple, and useful apps to work, create, and solve everyday tasks. No subscriptions, no hassle.',
      ctaPrimary: 'Explore applications',
      ctaSecondary: 'About JoApps',
      pillars: [
        {
          title: '100% free to use',
          description: 'No subscriptions, hidden plans, or artificial limits designed to make you pay.',
        },
        {
          title: 'Independent apps',
          description: 'Each tool runs in its own independent environment for speed and stability.',
        },
        {
          title: 'No signup required',
          description: 'Jump in, finish your task, and move on while respecting your privacy.',
        },
      ],
    },
    catalog: {
      eyebrow: 'Official catalog',
      title: 'Free applications',
      subtitle:
        'Access ready-to-use tools for free and discover what we are building next for the JoApps ecosystem.',
      filterAria: 'Filter applications by category',
      all: 'All',
      searchLabel: 'Search application',
      searchPlaceholder: 'Search tool...',
      emptyText: 'No applications matched your search.',
      resetBtn: 'Show all applications',
      defaultCategory: 'General',
      detailsFallback: 'Details',
      tagsAria: 'Tags',
      status: {
        [APP_STATUS.AVAILABLE]: { label: 'Available', ctaLabel: 'Use for free' },
        [APP_STATUS.IN_DEVELOPMENT]: { label: 'In development', ctaLabel: 'In development' },
        [APP_STATUS.COMING_SOON]: { label: 'Coming soon', ctaLabel: 'Coming soon' },
      },
      apps: {
        pdfnauta: {
          name: 'PDFNauta',
          shortDescription: 'Free tools to work with your PDF documents quickly and effortlessly.',
          tags: ['PDF', 'Documents', 'Free', 'No signup'],
          featuresLabel: 'Included features',
          features: [
            'Convert PDF to Word',
            'Merge documents',
            'Split documents',
            'Compress files',
            'Convert images to PDF and PDF to images',
            'Sign and protect PDF files',
          ],
        },
        'separador-pistas': {
          name: 'StemNauta',
          shortDescription:
            'Separate your songs into 5 real tracks and play along for free.',
          tags: ['Music', '5 Stems', 'WAV / MP3 / ZIP', 'Free'],
          featuresLabel: 'Included features',
          features: [
            'Separate 5 real tracks (Vocals, Drums, Bass, Guitar, and Other)',
            'Mute your instrument in 1 click and play along',
            'Slow down and speed up without changing pitch',
            'Smart metronome + stereo L/R panning',
            'Download everything in WAV, MP3, or ZIP for free',
          ],
        },
        convernauta: {
          name: 'ConverNauta',
          shortDescription:
            '100% local browser media converter for images, video, and audio with smart auto-detection.',
          tags: ['Images', 'Video & Audio', '100% Local', 'Free'],
          featuresLabel: 'Included features',
          features: [
            'Convert HEIC, PNG, JPG, WebP, AVIF, MP4, WebM, GIF, MP3, WAV & FLAC',
            'Automatic real binary-signature detection and smart presets',
            'Cross-media conversions: Video to MP3, Video to GIF & WhatsApp presets',
            'Before/After visual comparator, quick trim & batch ZIP download',
            '100% in your browser, zero watermarks and zero server uploads',
          ],
        },
        verinauta: {
          name: 'VeriNauta',
          shortDescription:
            '100% local browser Instagram follower analyzer — free, private, and no passwords.',
          tags: ['Instagram', '100% Local', 'No passwords', 'Free'],
          featuresLabel: 'Included features',
          features: [
            'See who doesn’t follow back, mutuals, and fans from your .ZIP, JSON, HTML, or pasted lists',
            'Compare 2 .ZIP exports to track unfollowers and new followers over time',
            'Transparent IG Giveaway picker with follower verification and 9:16 Stories card',
            'Safe batch cleanup, protected accounts, and hourly pace tracking',
            'CSV export, local backup (.json), and 100% local processing in your browser',
          ],
        },
        modinauta: {
          name: 'ModiNauta',
          shortDescription:
            'Preview AI makeovers for your living room, bedroom, patio, kitchen, or bathroom from a photo—free, with Before/After slider and estimated budget.',
          tags: ['AI', 'Spaces', 'Budget', 'Free'],
          featuresLabel: 'Included features',
          features: [
            '18 ready-made presets by room (pergola, BBQ, wood slats, paint, flooring, LED mirror & more)',
            'Custom free-text prompts to describe any makeover in plain words',
            'Interactive Before / After slider, session history & «Keep editing this»',
            'AI-estimated materials budget in ARS (Mercado Libre ref.) and USD (Amazon ref.)',
            'Lightweight browser resizing (512–768 px) with photos never stored on servers',
          ],
        },
        voznauta: {
          name: 'VozNauta',
          shortDescription:
            '100% local Whisper AI speech-to-text for WhatsApp voice notes, bot-free meetings, videos, and live dictation.',
          tags: ['Speech to text', 'Whisper AI', '100% Local', 'Free'],
          featuresLabel: 'Included features',
          features: [
            'Batch transcribe WhatsApp voice notes (.ogg / .opus / .m4a)',
            'Record & transcribe bot-free meetings (Meet, Zoom, Teams)',
            'Real-time live voice dictation and 100% private offline mode',
            'Automatic SRT & VTT subtitle generator for Reels, TikTok & YouTube',
            'Local export to Word (.docx), PDF, SRT, VTT, Markdown, TXT & CSV',
          ],
        },
        'creador-baterias': {
          name: 'Drum Backing Track Creator',
          shortDescription:
            'Custom drum grooves for guitar practice in Rock, Blues, Metal, Pop, and Funk.',
          tags: ['Drums', 'Guitarists', 'Loops', 'BPM'],
          featuresLabel: 'Planned features',
          features: [
            'Rock, Blues, Metal, Pop, and Funk styles',
            'BPM, time signature, patterns, fills, breaks, and loops',
            'Custom rhythms tailored for daily practice',
          ],
        },
      },
    },
    categoriesSection: {
      eyebrow: 'Clear organization',
      title: 'Explore by category',
      subtitle:
        'Choose an area to filter the catalog. The architecture is ready to add new categories as the ecosystem grows.',
      toolSingular: 'tool',
      toolPlural: 'tools',
      availableNow: (n) => `${n} available now · View category`,
      viewProjects: 'View projects in this category',
      items: {
        productividad: {
          name: 'Productivity',
          description: 'Practical tools for documents, daily organization, and frequent tasks.',
        },
        musica: {
          name: 'Music',
          description:
            'Utilities designed for musicians, guitarists, rehearsals, and instrument practice.',
        },
        contenido: {
          name: 'Content Creation',
          description: 'Simple solutions to prepare videos, posts, and social media material.',
        },
      },
    },
    development: {
      tag: 'Independent commercial service',
      title: 'Have an idea? We can turn it into an application.',
      subtitle:
        'We build custom digital solutions for entrepreneurs, professionals, and small businesses.',
      notice:
        'This commercial service is independent from JoApps free tools and helps fund the growth of the open ecosystem. Every project is evaluated based on its real requirements.',
      openFormBtn: 'Request a quote',
      closeFormBtn: 'Hide form',
      whatsappBtn: 'Ask on WhatsApp',
      services: [
        {
          id: 'apps',
          title: 'Custom Applications',
          description:
            'Tailor-made apps for your business: orders, management, appointments, catalogs, bookings, and more. Your idea turned into a tool you use every day.',
        },
        {
          id: 'web',
          title: 'Custom Websites',
          description:
            'Put your business online with a fast, modern website built to sell. Landing pages, online catalogs, and corporate sites.',
        },
        {
          id: 'auto',
          title: 'Automations',
          description:
            'Make your business run smoothly: automated WhatsApp replies, reminders, reports, and workflows you currently handle manually.',
        },
      ],
      form: {
        title: 'Tell us about your project',
        subtitle:
          'Fill in these basic details so we can review your idea and get back to you with no obligation.',
        closeAria: 'Close quote form',
        nameLabel: 'Name *',
        namePlaceholder: 'Your name',
        emailLabel: 'Email address *',
        emailPlaceholder: 'you@email.com',
        serviceLabel: 'Solution type',
        detailLabel: 'Describe your idea or need *',
        detailPlaceholder:
          'Briefly tell us about your business and what you would like to solve with the app...',
        helper: 'Your details are sent directly to our team to review your inquiry.',
        submitBtn: 'SEND INQUIRY',
      },
    },
    collaboration: {
      sectionAria: 'Support JoApps and suggest an application',
      eyebrow: 'Voluntary support',
      title: 'Support JoApps',
      text: 'JoApps started with one idea: building useful, free digital tools for everyone. If any of our apps helped you, you can voluntarily contribute so we can keep creating new tools.',
      points: [
        'Support is always optional and never required.',
        'All public tools remain free for everyone.',
        'Contributions help cover infrastructure and fund new utilities.',
      ],
      intro:
        'If JoApps helps you, you can help us keep it online. Support is optional, JoApps stays free.',
      cafecitoHeading: 'From Argentina with Cafecito',
      cafecitoBtn: 'Buy us a Cafecito',
      cafecitoAria: 'Support JoApps on Cafecito',
      paypalHeading: 'Outside Argentina with PayPal',
      paypalBtn: 'PayPal · $1 USD',
      paypalAria: 'Support JoApps with $1 USD via PayPal',
      note: 'Secure payment. You can pay by card without an account. JoApps stays free.',
    },
    suggestion: {
      eyebrow: 'Community',
      title: 'Suggest an application',
      subtitle:
        'What free tool would make your day easier? Share your idea so we can evaluate it for future releases.',
      nameLabel: 'Name (optional)',
      namePlaceholder: 'Your name',
      emailLabel: 'Email (optional)',
      emailPlaceholder: 'you@email.com',
      ideaLabel: 'Idea or suggestion *',
      ideaPlaceholder: 'E.g., a simple tool to...',
      note: 'Built-in antispam protection',
      submitBtn: 'SEND SUGGESTION',
    },
    about: {
      eyebrow: 'JoApps philosophy',
      title: 'About JoApps',
      lead1:
        'JoApps is an ecosystem of digital tools created to simplify everyday tasks. We build practical, accessible, and free applications so anyone can take advantage of technology without unnecessary barriers.',
      lead2:
        'Every tool runs independently with its own identity and environment, brought together in this central portal so you can always find what you need in one place.',
      principles: [
        {
          title: 'Free and accessible',
          description:
            'We stand apart from platforms that give you a taste and then lock everything behind a paywall. Our public tools are free.',
        },
        {
          title: 'Real transparency',
          description:
            'If an app needs technical limits for security, infrastructure, or cost reasons, we explain them clearly — never as disguised paywalls.',
        },
        {
          title: 'Privacy respected',
          description:
            'We never sell personal data or use private files for advertising. Plus, each application is isolated in both code and data.',
        },
      ],
    },
    news: {
      eyebrow: 'Updates',
      title: 'News & releases',
      subtitle:
        'Stay up to date with newly integrated apps, improvements, and real progress across JoApps.',
      items: {
        'portal-y-pdfnauta': {
          tag: 'Available',
          title: 'PDFNauta joins as the first official JoApps application',
          summary:
            'You can now access PDFNauta directly and for free from the JoApps catalog to convert, merge, split, compress, sign, and protect PDF documents.',
          actionLabel: 'Open PDFNauta',
        },
        'herramientas-en-desarrollo': {
          tag: 'Available',
          title: 'StemNauta is now available for free for musicians',
          summary:
            'Separate any song into 5 real tracks (vocals, drums, bass, guitar, and other), mute your instrument in 1 click, change speed without shifting pitch, and download in WAV, MP3, or ZIP.',
          actionLabel: 'Open StemNauta',
        },
        'arquitectura-ecosistema': {
          tag: 'Ecosystem',
          title: 'Modular architecture designed to grow with new free tools',
          summary:
            'Each JoApps application runs independently, allowing us to ship new utilities without affecting the speed or stability of the rest of the ecosystem.',
          actionLabel: 'Suggest an app',
        },
      },
    },
    faq: {
      eyebrow: 'Support & answers',
      title: 'Help & FAQ',
      subtitle:
        'Clear answers about how JoApps free tools work and how to get in touch with us.',
      guidesTitle: 'Guides & tutorials',
      guidesText:
        'Watch how to use each tool step by step in our YouTube video tutorials:',
      tutorialsListAria: 'JoApps YouTube video tutorials',
      watchTutorialAria: (name) => `Watch ${name} tutorial on YouTube (opens in a new tab)`,
      tutorials: {
        verinauta: 'Tutorial: password-free IG analyzer',
        convernauta: 'Tutorial: local media converter',
        stemnauta: 'Tutorial: AI 5-stem separator',
        pdfnauta: 'Tutorial: 11 free PDF tools',
      },
      youtubeNote:
        'Subscribe to our YouTube channel for new tutorials and to be the first to hear about upcoming free apps.',
      youtubeCta: 'Subscribe on YouTube (@joapps.aplicaciones)',
      items: {
        'son-gratuitas': {
          question: 'Are JoApps applications really free?',
          answer:
            'Yes. All public JoApps applications are free. We do not use subscriptions, hidden paid tiers, or artificial limits to force payments.',
        },
        'como-usar': {
          question: 'How do I use an app from the catalog?',
          answer:
            'Go to the Free Applications section, filter by category if needed, and click “Use for free” on any available tool. It will open ready to use.',
        },
        'necesitan-registro': {
          question: 'Do I need to create an account or sign up?',
          answer:
            'No mandatory signup is required for core features whenever technically possible. The goal is for you to jump in, finish your task, and get on with your day.',
        },
        'como-funcionan': {
          question: 'How do applications work inside the JoApps ecosystem?',
          answer:
            'JoApps is the central portal to discover tools. Each application runs as an independent project, so an update or issue in one tool never affects the rest.',
        },
        sostenibilidad: {
          question: 'How is JoApps sustained if the apps are free?',
          answer:
            'The project is transparently supported through non-intrusive ads (when enabled), voluntary contributions, partnerships, and independent custom development services. We never sell personal data or use private files for ads.',
        },
        'sugerir-app': {
          question: 'How can I suggest a new application?',
          answer:
            'You can send your idea from the “Suggest an application” section on this page. Providing your name or email is optional.',
        },
        'informar-problema-contacto': {
          question: 'How do I report an issue or contact JoApps?',
          answer:
            'You can reach out on Instagram (@joapps.app), by email, or via the portal form letting us know which app you were using and what issue you encountered.',
        },
      },
    },
    contact: {
      eyebrow: 'Official channels',
      title: 'Contact & social',
      subtitle:
        'Want to ask about a tool, report an issue, or follow JoApps updates? Reach out through our official channels.',
      channelsAria: 'JoApps official channels',
      emailBtn: 'Email',
      emailAria: (email) => `Copy email address ${email}`,
      copiedToast: 'Email copied',
    },
    footer: {
      homeAria: 'Back to JoApps home',
      brandText:
        'Useful, free, and accessible digital tools for everyone. An ecosystem of independent applications built to simplify your day.',
      portalTitle: 'Portal',
      ecosystemTitle: 'Ecosystem Apps',
      communityTitle: 'Community',
      ecosystemLinks: [
        { name: 'PDFNauta — 100% Local PDF Suite', baseUrl: 'https://pdfnauta.joapps.com.ar' },
        { name: 'StemNauta — AI 5-Stem Music Separator', baseUrl: 'https://stemnauta.joapps.com.ar' },
        { name: 'ConverNauta — Local Media Converter', baseUrl: 'https://convernauta.joapps.com.ar' },
        { name: 'VeriNauta — 100% Local IG Analyzer', baseUrl: 'https://verinauta.joapps.com.ar' },
        { name: 'VozNauta — Local Whisper Speech-to-Text', baseUrl: 'https://voznauta.joapps.com.ar' },
        { name: 'ModiNauta — AI Room & Space Makeover', baseUrl: 'https://modinauta.joapps.com.ar' },
      ],
      links: {
        apps: 'Free applications',
        categories: 'Categories',
        development: 'Custom development',
        collaborate: 'Support JoApps',
        faq: 'Help & FAQ',
      },
      copyright: (year) => `© ${year} JoApps. Free digital tools.`,
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    legal: {
      closeAria: 'Close modal',
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms of Use',
      privacy: {
        intro:
          'At JoApps we respect the privacy of everyone using our portal and free digital tools.',
        sections: [
          {
            heading: '1. Data collected on the portal',
            body: 'You can browse the portal without registering or sharing personal data. If you send a suggestion or project inquiry through our forms, we only use the details you choose to share to review your idea or reply to your message.',
          },
          {
            heading: '2. Independence between applications',
            body: 'Each JoApps application runs in its own independent environment. Files or data processed in one tool are never shared across other tools or used for advertising.',
          },
          {
            heading: '3. No data selling & responsible advertising',
            body: 'We never sell personal information. If non-intrusive ads or aggregated analytics are introduced in the future, they will be clearly disclosed in compliance with consent and privacy regulations.',
          },
        ],
      },
      terms: {
        intro:
          'Accessing and using the JoApps portal implies acceptance of these basic conditions designed to maintain a useful and transparent ecosystem.',
        sections: [
          {
            heading: '1. Free use of public tools',
            body: 'Public applications listed on JoApps are offered free of charge. If a tool requires technical limits for security, capacity, or infrastructure cost reasons, those limits will be stated explicitly.',
          },
          {
            heading: '2. Links to independent applications',
            body: 'JoApps serves as a central discovery portal linking to each independent application. Tools marked as “In development” or “Coming soon” are informational and will launch once testing is complete.',
          },
          {
            heading: '3. Responsible use',
            body: 'Users are responsible for the content and files they process in each tool and must respect copyright and applicable laws.',
          },
        ],
      },
    },
  },
};
