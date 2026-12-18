/**
 * Catálogo centralizado de aplicaciones de JoApps.
 *
 * ARQUITECTURA INDEPENDIENTE:
 * Cada aplicación es un proyecto separado alojado en su propio despliegue de Netlify.
 * Para incorporar una nueva aplicación (hasta 50 o más), agregá un nuevo objeto en `apps`.
 *
 * Estados posibles:
 * - APP_STATUS.AVAILABLE       -> Disponible para usar ahora (requiere `url` válida)
 * - APP_STATUS.IN_DEVELOPMENT  -> Actualmente en construcción (sin enlace activo)
 * - APP_STATUS.COMING_SOON     -> Planificada para próximas etapas (sin enlace activo)
 */

export const APP_STATUS = {
  AVAILABLE: 'disponible',
  IN_DEVELOPMENT: 'en_desarrollo',
  COMING_SOON: 'proximamente',
};

export const STATUS_META = {
  [APP_STATUS.AVAILABLE]: {
    label: 'Disponible',
    ctaLabel: 'Utilizar gratis',
  },
  [APP_STATUS.IN_DEVELOPMENT]: {
    label: 'En desarrollo',
    ctaLabel: 'En desarrollo',
  },
  [APP_STATUS.COMING_SOON]: {
    label: 'Próximamente',
    ctaLabel: 'Próximamente',
  },
};

export const apps = [
  {
    id: 'pdfnauta',
    name: 'PDFNauta',
    shortDescription:
      'Herramientas gratuitas para trabajar con documentos PDF de forma sencilla.',
    category: 'productividad',
    icon: 'FileText',
    // Cuando actives el dominio joapps.com.ar, podrás actualizar esta URL a https://pdfnauta.joapps.com.ar
    url: 'https://pdfnauta.joapps.com.ar',
    plannedSubdomain: 'https://pdfnauta.joapps.com.ar',
    status: APP_STATUS.AVAILABLE,
    launchDate: null,
    featured: true,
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
  {
    id: 'separador-pistas',
    name: 'StemNauta',
    shortDescription:
      'Separá tus canciones en 5 pistas reales y practicá encima de forma gratuita.',
    category: 'musica',
    icon: 'AudioLines',
    url: 'https://stemnauta.joapps.com.ar',
    plannedSubdomain: 'https://stemnauta.joapps.com.ar',
    status: APP_STATUS.AVAILABLE,
    launchDate: null,
    featured: true,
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
  {
    id: 'convernauta',
    name: 'ConverNauta',
    shortDescription:
      'Conversor multimedia 100% local en tu navegador para imágenes, video y audio con detección inteligente.',
    category: 'contenido',
    icon: 'Compass',
    url: 'https://convernauta.joapps.com.ar',
    plannedSubdomain: 'https://convernauta.joapps.com.ar',
    status: APP_STATUS.AVAILABLE,
    launchDate: null,
    featured: true,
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
  {
    id: 'voznauta',
    name: 'VozNauta',
    shortDescription:
      'Transcriptor de voz a texto 100% local con Whisper IA para audios de WhatsApp, reuniones sin bots, videos y dictado en vivo.',
    category: 'productividad',
    icon: 'Mic',
    url: 'https://voznauta.joapps.com.ar',
    plannedSubdomain: 'https://voznauta.joapps.com.ar',
    status: APP_STATUS.AVAILABLE,
    launchDate: null,
    featured: true,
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
  {
    id: 'verinauta',
    name: 'VeriNauta',
    shortDescription:
      'Analizador de seguidores de Instagram 100% local en tu navegador, gratis y sin contraseñas.',
    category: 'contenido',
    icon: 'UserCheck',
    url: 'https://verinauta.joapps.com.ar',
    plannedSubdomain: 'https://verinauta.joapps.com.ar',
    status: APP_STATUS.AVAILABLE,
    launchDate: null,
    featured: true,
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
  {
    id: 'modinauta',
    name: 'ModiNauta',
    shortDescription:
      'Imaginá cambios en tu comedor, habitación, terraza, cocina o baño con IA gratis a partir de una foto, con comparador Antes/Después y presupuesto estimativo.',
    category: 'productividad',
    icon: 'Home',
    url: 'https://modinauta.joapps.com.ar',
    plannedSubdomain: 'https://modinauta.joapps.com.ar',
    status: APP_STATUS.AVAILABLE,
    launchDate: null,
    featured: true,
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
  {
    id: 'creador-baterias',
    name: 'Creador de baterías para guitarristas',
    shortDescription:
      'Generador de bases rítmicas personalizadas para practicar guitarra en Rock, Blues, Metal, Pop y Funk.',
    category: 'musica',
    icon: 'SlidersHorizontal',
    url: '',
    plannedSubdomain: '',
    status: APP_STATUS.COMING_SOON,
    launchDate: null,
    featured: false,
    tags: ['Baterías', 'Guitarristas', 'Loops', 'BPM'],
    featuresLabel: 'Funciones previstas',
    features: [
      'Estilos Rock, Blues, Metal, Pop y Funk',
      'Control de BPM, compás, patrones, rellenos, cortes y loops',
      'Creación de ritmos personalizados para práctica diaria',
    ],
  },
];
