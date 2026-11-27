/**
 * Utilidad para envío de formularios con Netlify Forms.
 * En entorno local (localhost / 127.0.0.1) NO simula un envío exitoso falso:
 * informa con transparencia que la recepción real se activa al publicar en Netlify.
 */

export function isLocalEnvironment() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' || host === '::1';
}

function encodeFormData(data) {
  return Object.keys(data)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key] ?? '')}`)
    .join('&');
}

export async function submitNetlifyForm(formName, fields) {
  if (isLocalEnvironment()) {
    return {
      ok: false,
      mode: 'local',
      message:
        'Validación correcta. Estás en modo local: el envío real se activa automáticamente al publicar el portal en Netlify Forms.',
    };
  }

  try {
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodeFormData({
        'form-name': formName,
        ...fields,
      }),
    });

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}`);
    }

    return {
      ok: true,
      mode: 'netlify',
      message: '¡Gracias! Recibimos tu mensaje correctamente.',
    };
  } catch {
    return {
      ok: false,
      mode: 'error',
      message:
        'No pudimos enviar el formulario en este momento. Verificá tu conexión o intentá nuevamente en unos minutos.',
    };
  }
}
