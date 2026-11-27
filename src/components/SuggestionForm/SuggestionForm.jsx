import { Lightbulb, Send } from 'lucide-react';
import styles from './SuggestionForm.module.css';

export function SuggestionForm() {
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

        <form action="https://api.web3forms.com/submit" method="POST" className={styles.form}>
          <input type="hidden" name="access_key" value="e064131f-a674-43a0-83aa-6300985ff9af" />
          <input type="hidden" name="subject" value="Nueva sugerencia de app - JoApps" />
          <input type="hidden" name="from_name" value="JoApps Web" />
          <input type="hidden" name="redirect" value="https://joapps.netlify.app/gracias.html" />
          <input
            type="checkbox"
            name="botcheck"
            className={styles.honeypot}
            tabIndex={-1}
            autoComplete="off"
          />

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="suggest-name" className={styles.label}>
                Nombre (opcional)
              </label>
              <input
                id="suggest-name"
                name="nombre"
                type="text"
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
              placeholder="Ej.: una herramienta simple para..."
              className={styles.textarea}
            />
          </div>

          <div className={styles.actions}>
            <span className={styles.note}>Protección antispam integrada</span>
            <button type="submit" className={styles.submitBtn}>
              <Send size={15} aria-hidden="true" />
              ENVIAR SUGERENCIA
            </button>
          </div>
        </form>
      </div>
    </article>
  );
}
