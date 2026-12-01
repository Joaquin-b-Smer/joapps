import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Mail, Video } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import styles from './SocialLinks.module.css';

const COPY_EMAIL = 'jbs.microapps@gmail.com';

export function SocialLinks({ includeEmail = false }) {
  const { instagram, tiktok } = siteConfig.social;
  const { t } = useLanguage();
  const [showToast, setShowToast] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopyEmail() {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(COPY_EMAIL);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = COPY_EMAIL;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }

      setShowToast(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setShowToast(false);
      }, 2000);
    } catch {
      // Silencioso si el navegador bloquea el acceso al portapapeles
    }
  }

  return (
    <>
      <div className={styles.list} aria-label={t.contact.channelsAria}>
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

        {includeEmail && (
          <button
            type="button"
            onClick={handleCopyEmail}
            title={COPY_EMAIL}
            data-tooltip={COPY_EMAIL}
            className={`${styles.linkActive} ${styles.emailBtn}`}
            aria-label={t.contact.emailAria(COPY_EMAIL)}
          >
            <Mail size={16} className={styles.icon} aria-hidden="true" />
            <span>{t.contact.emailBtn}</span>
            <Copy size={14} className={styles.copyIcon} aria-hidden="true" />
          </button>
        )}
      </div>

      {showToast && (
        <div role="status" aria-live="polite" className={styles.toast}>
          <Check size={16} strokeWidth={2.5} className={styles.toastIcon} aria-hidden="true" />
          <span>{t.contact.copiedToast}</span>
        </div>
      )}
    </>
  );
}
