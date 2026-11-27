import { Lightbulb, Send } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './SuggestionForm.module.css';

export function SuggestionForm() {
  const { t } = useLanguage();

  return (
    <article id="sugerir" className={styles.card} aria-labelledby="sugerir-heading">
      <div>
        <div className={styles.iconWrap}>
          <Lightbulb size={22} strokeWidth={1.9} aria-hidden="true" />
        </div>
        <span className="eyebrow">{t.suggestion.eyebrow}</span>
        <h2 id="sugerir-heading" className={styles.title}>
          {t.suggestion.title}
        </h2>
        <p className={styles.subtitle}>{t.suggestion.subtitle}</p>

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
                {t.suggestion.nameLabel}
              </label>
              <input
                id="suggest-name"
                name="nombre"
                type="text"
                placeholder={t.suggestion.namePlaceholder}
                className={styles.input}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="suggest-email" className={styles.label}>
                {t.suggestion.emailLabel}
              </label>
              <input
                id="suggest-email"
                name="email"
                type="email"
                placeholder={t.suggestion.emailPlaceholder}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="suggest-idea" className={styles.label}>
              {t.suggestion.ideaLabel}
            </label>
            <textarea
              id="suggest-idea"
              name="sugerencia"
              required
              placeholder={t.suggestion.ideaPlaceholder}
              className={styles.textarea}
            />
          </div>

          <div className={styles.actions}>
            <span className={styles.note}>{t.suggestion.note}</span>
            <button type="submit" className={styles.submitBtn}>
              <Send size={15} aria-hidden="true" />
              {t.suggestion.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </article>
  );
}
