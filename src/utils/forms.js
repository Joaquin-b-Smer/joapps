/**
 * Construye un enlace `mailto:` correctamente codificado para preparar
 * un correo electrónico en el programa de correo del usuario.
 */

export function buildMailtoUrl({ to, subject = '', body = '' }) {
  const params = [];
  if (subject) {
    params.push(`subject=${encodeURIComponent(subject)}`);
  }
  if (body) {
    params.push(`body=${encodeURIComponent(body)}`);
  }
  const query = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${to}${query}`;
}
