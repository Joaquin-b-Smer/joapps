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
      handle: '@joapps1',
      url: 'https://www.tiktok.com/@joapps1?_r=1&_t=ZS-9Bl74btgdIF',
    },
  },

  // Contacto oficial
  contact: {
    email: 'jbs.microapps@gmail.com',
    // Número internacional sin signos ni espacios para WhatsApp comercial (ej: '5491112345678')
    whatsappNumber: '',
    whatsappDefaultMessage:
      'Hola JoApps, quisiera consultar por el desarrollo de una aplicación a medida.',
  },

  // Plataforma de aportes voluntarios (Cafecito AR / PayPal 1 USD exterior)
  support: {
    url: 'https://cafecito.app/joapps',
    cafecitoUrl: 'https://cafecito.app/joapps',
    paypalUrl: 'https://www.paypal.com/paypalme/Appsjoapps/1USD',
    buttonLabel: 'Invitanos un cafecito',
  },

  // Espacios de publicidad discreta (desactivados hasta contar con una red aprobada)
  ads: {
    enabled: false,
  },

  // Analítica (Google Analytics 4 conectado en index.html)
  analytics: {
    enabled: true,
  },
};
