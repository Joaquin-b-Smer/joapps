import { ExternalLink, Instagram, Video } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './SocialLinks.module.css';

export function SocialLinks() {
  const { instagram, tiktok } = siteConfig.social;

  return (
    <div className={styles.list} aria-label="Redes sociales de JoApps">
      {instagram.url && (
        <a
          href={instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkActive}
        >
          <Instagram size={16} className={styles.icon} aria-hidden="true" />
          <span>
            {instagram.label} ({instagram.handle})
          </span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      )}

      {tiktok.url ? (
        <a
          href={tiktok.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.linkActive}
        >
          <Video size={16} className={styles.icon} aria-hidden="true" />
          <span>
            {tiktok.label} ({tiktok.handle})
          </span>
          <ExternalLink size={13} aria-hidden="true" />
        </a>
      ) : (
        <span className={styles.linkReserved} aria-disabled="true">
          <Video size={16} className={styles.iconMuted} aria-hidden="true" />
          <span>TikTok (próximamente)</span>
        </span>
      )}
    </div>
  );
}
