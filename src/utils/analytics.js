import { siteConfig } from '../data/siteConfig';

/**
 * Capa preparada para analítica respetuosa de la privacidad.
 * No envía datos ni inventa estadísticas mientras `siteConfig.analytics.enabled` sea `false`.
 * Cuando conectes un proveedor con consentimiento (ej. GA4 o Plausible),
 * solo necesitás conectar la llamada dentro de `trackEvent`.
 */

export function trackEvent(eventName, payload = {}) {
  if (!siteConfig.analytics.enabled) {
    return;
  }

  // Punto de extensión preparado para Google Analytics 4 / Plausible / Umami
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }
}

export function trackAppClick(app) {
  trackEvent('open_app', {
    app_id: app.id,
    app_name: app.name,
    category: app.category,
  });
}
