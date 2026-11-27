import { useState } from 'react';
import { Lightbulb, Send } from 'lucide-react';
import { submitNetlifyForm } from '../../utils/forms';
import styles from './SuggestionForm.module.css';

export function SuggestionForm() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [sugerencia, setSugerencia] = useState('');
  const [botField, setBotField] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    // Protección antispam honeypot
    if (botField.trim() !== '') {
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({
        type: 'error',
        message: 'Si dejás un correo electrónico, verificá que tenga un formato válido.',
      });
      return;
    }

    if (sugerencia.trim().length < 10) {
      setFeedback({
        type: 'error',
        message: 'Escribí tu idea o sugerencia con un poco más de detalle (al menos 10 caracteres).',
      });
      return;
    }

    setSubmitting(true);
    const result = await submitNetlifyForm('sugerir-aplicacion', {
      'bot-field': botField,
      nombre: nombre.trim(),
      email: email.trim(),
      sugerencia: sugerencia.trim(),
    });
    setSubmitting(false);

    if (result.ok) {
      setFeedback({
        type: 'success',
        message: '¡Gracias por tu aporte! Recibimos tu sugerencia para futuras herramientas.',
      });
      setNombre('');
      setEmail('');
      setSugerencia('');
    } else if (result.mode === 'local') {
      setFeedback({ type: 'local', message: result.message });
    } else {
      setFeedback({ type: 'error', message: result.message });
    }
  }

  return (
    <article id="sugerir" className={styles.card} aria-labelledby="sugerir-heading">
      <div>
        <div className={styles.iconWrap}>
          <Lightbulb size={22} strokeWidth={1.9} aria-hidden="true" />
        </div>
        <span className="eyebrow">Comunidad</span>
        <h2 id="sugerir-heading" className={styles.title}>
          Sugerí una aplicación
        </h2>
        <p className={styles.subtitle}>
          ¿Qué herramienta gratuita te facilitaría el día? Contanos tu idea para evaluarla en
          futuros desarrollos.
        </p>

        <form
          name="sugerir-aplicacion"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className={styles.form}
          noValidate
        >
          <input type="hidden" name="form-name" value="sugerir-aplicacion" />
          <p className={styles.honeypot}>
            <label>
              No completar este campo:
              <input
                name="bot-field"
                value={botField}
                onChange={(event) => setBotField(event.target.value)}
              />
            </label>
          </p>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="suggest-name" className={styles.label}>
                Nombre (opcional)
              </label>
              <input
                id="suggest-name"
                name="nombre"
                type="text"
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                placeholder="Cómo te llamás"
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="suggest-email" className={styles.label}>
                Email (opcional)
              </label>
              <input
                id="suggest-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="tu@email.com"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="suggest-idea" className={styles.label}>
              Idea o sugerencia *
            </label>
            <textarea
              id="suggest-idea"
              name="sugerencia"
              required
              value={sugerencia}
              onChange={(event) => setSugerencia(event.target.value)}
              placeholder="Ej.: una herramienta simple para..."
              className={styles.textarea}
            />
          </div>

          {feedback && (
            <div
              role="status"
              className={`${styles.feedback} ${
                feedback.type === 'success'
                  ? styles.feedbackSuccess
                  : feedback.type === 'local'
                    ? styles.feedbackLocal
                    : styles.feedbackError
              }`}
            >
              {feedback.message}
            </div>
          )}

          <div className={styles.actions}>
            <span className={styles.note}>Protección antispam integrada con Netlify Forms.</span>
            <button type="submit" className={styles.submitBtn} disabled={submitting}>
              <Send size={15} aria-hidden="true" />
              {submitting ? 'Enviando...' : 'Enviar sugerencia'}
            </button>
          </div>
        </form>
      </div>
    </article>
  );
}
