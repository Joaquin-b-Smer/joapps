import { useLanguage } from '../../context/LanguageContext';
import { SocialLinks } from '../SocialLinks/SocialLinks';
import styles from './Contact.module.css';

export function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contacto" className="section" aria-labelledby="contacto-heading">
      <div className="container">
        <div className={styles.card}>
          <span className="eyebrow">{t.contact.eyebrow}</span>
          <h2 id="contacto-heading" className="sectionTitle">
            {t.contact.title}
          </h2>
          <p className={styles.subtitle}>{t.contact.subtitle}</p>

          <div className={styles.socialWrap}>
            <SocialLinks includeEmail />
          </div>
        </div>
      </div>
    </section>
  );
}
