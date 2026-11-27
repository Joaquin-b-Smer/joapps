import { Eye, Lock, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './About.module.css';

const PRINCIPLE_ICONS = [Sparkles, Eye, Lock];

export function About() {
  const { t } = useLanguage();

  return (
    <section id="acerca" className="section sectionAlt" aria-labelledby="acerca-heading">
      <div className="container">
        <div className={styles.layout}>
          <div>
            <span className="eyebrow">{t.about.eyebrow}</span>
            <h2 id="acerca-heading" className="sectionTitle">
              {t.about.title}
            </h2>
            <p className={styles.lead}>{t.about.lead1}</p>
            <p className={styles.lead}>{t.about.lead2}</p>
          </div>

          <div className={styles.principles}>
            {t.about.principles.map((item, index) => {
              const PrincipleIcon = PRINCIPLE_ICONS[index] || Sparkles;
              return (
                <article key={item.title} className={styles.principleCard}>
                  <div className={styles.iconBox}>
                    <PrincipleIcon size={18} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={styles.principleTitle}>{item.title}</h3>
                    <p className={styles.principleDesc}>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
