import { ExternalLink, Instagram, Mail, Video } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './SocialLinks.module.css';

export function SocialLinks({ includeEmail = false }) {
  const { instagram, tiktok } = siteConfig.social;
  const email = siteConfig.contact.email;

  return (
    <div className={styles.list} aria-label="Canales oficiales de JoApps">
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

      {tiktok.url && (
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
      )}

      {includeEmail && email && (
        <a href={`mailto:${email}`} className={styles.linkActive}>
          <Mail size={16} className={styles.icon} aria-hidden="true" />
          <span>Correo electrónico ({email})</span>
        </a>
      )}
    </div>
  );
}
