import { useMemo, useState } from 'react';
import { Lightbulb, Send } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { buildMailtoUrl } from '../../utils/forms';
import styles from './SuggestionForm.module.css';

export function SuggestionForm() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [sugerencia, setSugerencia] = useState('');
  const [botField, setBotField] = useState('');
  const [feedback, setFeedback] = useState(null);

  const destinationEmail = siteConfig.contact.email;

  const mailtoUrl = useMemo(() => {
    const lines = ['Hola JoApps, quiero compartir una sugerencia de aplicación:', ''];

    if (nombre.trim()) {
      lines.push(`Nombre: ${nombre.trim()}`);
    }
    if (email.trim()) {
      lines.push(`Email: ${email.trim()}`);
    }
    if (sugerencia.trim()) {
      lines.push(`Idea o sugerencia:\n${sugerencia.trim()}`);
    } else {
      lines.push('Idea o sugerencia: ');
    }

    return buildMailtoUrl({
      to: destinationEmail,
      subject: 'Sugerencia de aplicación — JoApps',
      body: lines.join('\n'),
    });
  }, [destinationEmail, nombre, email, sugerencia]);

  function showPreparedNotice() {
    setFeedback({
      type: 'local',
      message: `Se preparó el mensaje en tu programa de correo dirigido a ${destinationEmail}. Recordá presionar “Enviar” allí para completar el envío.`,
    });
  }

  function handleLinkClick(event) {
    if (botField.trim() !== '') {
      event.preventDefault();
      return;
    }
    showPreparedNotice();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (botField.trim() !== '') {
      return;
    }
    showPreparedNotice();
    window.location.href = mailtoUrl;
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

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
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
              Idea o sugerencia
            </label>
            <textarea
              id="suggest-idea"
              name="sugerencia"
              value={sugerencia}
              onChange={(event) => setSugerencia(event.target.value)}
              placeholder="Ej.: una herramienta simple para..."
              className={styles.textarea}
            />
          </div>

          {feedback && (
            <div role="status" className={`${styles.feedback} ${styles.feedbackLocal}`}>
              {feedback.message}
            </div>
          )}

          <div className={styles.actions}>
            <span className={styles.note}>
              Abre tu programa de correo con el mensaje preparado para {destinationEmail}; deberás
              presionar “Enviar” allí.
            </span>
            <a href={mailtoUrl} onClick={handleLinkClick} className={styles.submitBtn}>
              <Send size={15} aria-hidden="true" />
              Enviar sugerencia
            </a>
          </div>
        </form>
      </div>
    </article>
  );
}
