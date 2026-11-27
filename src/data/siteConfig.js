/**
 * Configuración central del portal JoApps.
 * Editá este archivo para activar tu correo electrónico, WhatsApp, TikTok,
 * plataforma de aportes voluntarios o espacios publicitarios cuando estén listos.
 */

export const siteConfig = {
  brandName: 'JoApps',
  logoPath: '/assets/JoApps_logo_transparente.png',
  plannedDomain: 'https://joapps.com.ar',

  // Redes sociales
  social: {
    instagram: {
      label: 'Instagram',
      handle: '@joapps.app',
      url: 'https://www.instagram.com/joapps.app/',
    },
    tiktok: {
      label: 'TikTok',
      handle: 'Próximamente',
      // Pegá acá la URL oficial de TikTok cuando esté disponible (ej: 'https://www.tiktok.com/@tuusuario')
      url: '',
    },
  },

  // Contacto real (sin direcciones inventadas; dejalo vacío hasta contar con tu casilla definitiva)
  contact: {
    email: '', // Ej: 'hola@joapps.com.ar'
    // Número internacional sin signos ni espacios para WhatsApp comercial (ej: '5491112345678')
    whatsappNumber: '',
    whatsappDefaultMessage:
      'Hola JoApps, quisiera consultar por el desarrollo de una aplicación a medida.',
  },

  // Plataforma de aportes voluntarios (dejalo vacío hasta definirla; nunca mostramos enlaces falsos)
  support: {
    url: '', // Ej: enlace de Cafecito, Mercado Pago, Ko-fi, etc.
    buttonLabel: 'Colaborar voluntariamente',
  },

  // Espacios de publicidad discreta (desactivados hasta contar con una red aprobada)
  ads: {
    enabled: false,
  },

  // Analítica respetuosa de la privacidad (preparada para conectar a futuro)
  analytics: {
    enabled: false,
  },
};
