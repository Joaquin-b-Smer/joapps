import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, ExternalLink, Wrench } from 'lucide-react';
import { APP_STATUS } from '../../data/apps';
import { useLanguage } from '../../context/LanguageContext';
import { trackAppClick } from '../../utils/analytics';
import { Icon } from '../Icon';
import styles from './AppCard.module.css';

export function AppCard({ app, categoryName }) {
  const [expanded, setExpanded] = useState(app.status === APP_STATUS.AVAILABLE);
  const { lang, t } = useLanguage();

  const isAvailable = app.status === APP_STATUS.AVAILABLE && Boolean(app.url);
  const resolvedUrl =
    isAvailable && lang === 'en' && app.url.includes('joapps.com.ar')
      ? `${app.url.replace(/\/+$/, '')}/en`
      : app.url;
  const isDev = app.status === APP_STATUS.IN_DEVELOPMENT;
  const statusInfo = t.catalog.status[app.status] || t.catalog.status[APP_STATUS.COMING_SOON];

  const statusBadgeClass = isAvailable
    ? styles.statusAvailable
    : isDev
      ? styles.statusDev
      : styles.statusSoon;

  const iconBoxClass = isAvailable
    ? `${styles.iconBox} ${styles.iconBoxAvailable}`
    : isDev
      ? `${styles.iconBox} ${styles.iconBoxDev}`
      : styles.iconBox;

  return (
    <article className={`${styles.card} ${app.featured ? styles.cardFeatured : ''}`}>
      <div>
        <div className={styles.topRow}>
          <div className={iconBoxClass}>
            <Icon name={app.icon} size={23} />
          </div>
          <span className={`${styles.statusBadge} ${statusBadgeClass}`}>{statusInfo.label}</span>
        </div>

        <div className={styles.categoryLabel}>{categoryName}</div>
        <h3 className={styles.title}>{app.name}</h3>
        <p className={styles.description}>{app.shortDescription}</p>

        {app.features && app.features.length > 0 && (
          <div>
            <button
              type="button"
              className={styles.featuresToggle}
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {app.featuresLabel || t.catalog.detailsFallback}
              {expanded ? (
                <ChevronUp size={15} aria-hidden="true" />
              ) : (
                <ChevronDown size={15} aria-hidden="true" />
              )}
            </button>

            {expanded && (
              <ul className={styles.featuresList}>
                {app.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {app.tags && app.tags.length > 0 && (
          <div className={styles.tags} aria-label={t.catalog.tagsAria}>
            {app.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className={styles.footer}>
        {isAvailable ? (
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaAvailable}
            onClick={() => trackAppClick(app)}
          >
            {statusInfo.ctaLabel}
            <ExternalLink size={15} strokeWidth={2.4} aria-hidden="true" />
          </a>
        ) : (
          <span className={styles.ctaDisabled} aria-disabled="true">
            {isDev ? (
              <Wrench size={14} aria-hidden="true" />
            ) : (
              <Clock size={14} aria-hidden="true" />
            )}
            {statusInfo.ctaLabel}
          </span>
        )}
      </div>
    </article>
  );
}
