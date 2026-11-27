import { ArrowRight, ExternalLink } from 'lucide-react';
import { newsItems } from '../../data/news';
import styles from './News.module.css';

export function News() {
  return (
    <section id="novedades" className="section" aria-labelledby="novedades-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Actualizaciones</span>
          <h2 id="novedades-heading" className="sectionTitle">
            Novedades y lanzamientos
          </h2>
          <p className="sectionSubtitle">
            Enterate de las nuevas aplicaciones integradas, mejoras y avances reales dentro de
            JoApps.
          </p>
        </div>

        <div className={styles.grid}>
          {newsItems.map((item) => {
            const isExternal = item.actionUrl.startsWith('http');
            return (
              <article key={item.id} className={styles.card}>
                <div>
                  <span className={styles.tag}>{item.tag}</span>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.summary}>{item.summary}</p>
                </div>

                {item.actionUrl && (
                  <a
                    href={item.actionUrl}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={styles.action}
                  >
                    {item.actionLabel}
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
