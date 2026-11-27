import { ArrowRight, ExternalLink } from 'lucide-react';
import { newsItems } from '../../data/news';
import { useLanguage } from '../../context/LanguageContext';
import styles from './News.module.css';

export function News() {
  const { t } = useLanguage();

  return (
    <section id="novedades" className="section" aria-labelledby="novedades-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">{t.news.eyebrow}</span>
          <h2 id="novedades-heading" className="sectionTitle">
            {t.news.title}
          </h2>
          <p className="sectionSubtitle">{t.news.subtitle}</p>
        </div>

        <div className={styles.grid}>
          {newsItems.map((item) => {
            const localized = t.news.items[item.id] || item;
            const isExternal = item.actionUrl.startsWith('http');
            return (
              <article key={item.id} className={styles.card}>
                <div>
                  <span className={styles.tag}>{localized.tag}</span>
                  <h3 className={styles.title}>{localized.title}</h3>
                  <p className={styles.summary}>{localized.summary}</p>
                </div>

                {item.actionUrl && (
                  <a
                    href={item.actionUrl}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={styles.action}
                  >
                    {localized.actionLabel}
                    {isExternal ? (
                      <ExternalLink size={14} aria-hidden="true" />
                    ) : (
                      <ArrowRight size={14} aria-hidden="true" />
                    )}
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
