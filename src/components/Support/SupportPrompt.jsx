import { useEffect, useState } from 'react';
import { Coffee, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './SupportPrompt.module.css';

export const CAFECITO_URL = 'https://cafecito.app/joapps';
export const PAYPAL_URL = 'https://www.paypal.com/paypalme/Appsjoapps/1USD';

const STORAGE_KEY = 'joapps_support_prompt_v1';
const DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000; // 14 días en el portal
const CLICK_COOLDOWN_MS = 60 * 24 * 60 * 60 * 1000; // 60 días si ya colaboró
const SHOW_DELAY_MS = 15000; // 15 segundos
const SCROLL_THRESHOLD = 0.4; // 40% de scroll

const AR_TZ_RE =
  /^America\/(Argentina\/|Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Rosario|Salta|San_Juan|San_Luis|Tucuman|Ushuaia|La_Rioja|Rio_Gallegos)/i;

let shownThisSession = false;

export function isArgentinaUser() {
  if (typeof window === 'undefined') return true;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (AR_TZ_RE.test(tz)) return true;
  } catch {
    // ignore
  }
  try {
    const langs = Array.isArray(navigator.languages)
      ? navigator.languages
      : [navigator.language];
    if (langs.some((l) => typeof l === 'string' && /^es-AR\b/i.test(l))) {
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

export function trackSupportEvent(eventName, placement, provider) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', eventName, {
        app_name: 'JoApps',
        placement,
        provider,
      });
    }
  } catch {
    // ignore
  }
}

function isInCooldown() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    const now = Date.now();
    if (data.clickedAt && now - data.clickedAt < CLICK_COOLDOWN_MS) return true;
    if (data.dismissedAt && now - data.dismissedAt < DISMISS_COOLDOWN_MS) return true;
  } catch {
    // ignore
  }
  return false;
}

function saveCooldown(field) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : {};
    data[field] = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function SupportPill({ placement = 'header_pill', variant = 'header', onClick }) {
  const { lang } = useLanguage();
  const [isAR, setIsAR] = useState(true);

  useEffect(() => {
    setIsAR(isArgentinaUser());
  }, []);

  const provider = isAR ? 'cafecito' : 'paypal';
  const href = isAR ? CAFECITO_URL : PAYPAL_URL;
  const label = isAR
    ? lang === 'en'
      ? 'Cafecito'
      : 'Cafecito'
    : lang === 'en'
      ? 'Support $1'
      : 'Apoyar $1';
  const title = isAR
    ? lang === 'en'
      ? 'Support JoApps on Cafecito (Argentina)'
      : 'Invitanos un cafecito para mantener JoApps gratis'
    : lang === 'en'
      ? 'Support JoApps with $1 USD on PayPal'
      : 'Apoyá a JoApps con $1 USD por PayPal';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      aria-label={title}
      onClick={() => {
        saveCooldown('clickedAt');
        trackSupportEvent('support_prompt_click', placement, provider);
        if (onClick) onClick();
      }}
      className={variant === 'mobile' ? styles.pillMobile : styles.pill}
    >
      <Coffee size={14} strokeWidth={2.4} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function SupportToast() {
  const { lang } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [isAR, setIsAR] = useState(true);

  useEffect(() => {
    setIsAR(isArgentinaUser());
    if (shownThisSession || isInCooldown()) return;

    let timerId = null;
    const show = () => {
      if (shownThisSession || isInCooldown()) return;
      shownThisSession = true;
      setVisible(true);
      const provider = isArgentinaUser() ? 'cafecito' : 'paypal';
      trackSupportEvent('support_prompt_shown', 'toast', provider);
      window.removeEventListener('scroll', onScroll);
      if (timerId) window.clearTimeout(timerId);
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= SCROLL_THRESHOLD) {
        show();
      }
    };

    timerId = window.setTimeout(show, SHOW_DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!visible) return null;

  const primaryProvider = isAR ? 'cafecito' : 'paypal';
  const altProvider = isAR ? 'paypal' : 'cafecito';
  const primaryHref = isAR ? CAFECITO_URL : PAYPAL_URL;
  const altHref = isAR ? PAYPAL_URL : CAFECITO_URL;

  const copy =
    lang === 'en'
      ? {
          title: 'Enjoying JoApps for free?',
          body: 'Thanks for visiting! Every tool stays 100% free and signup-free thanks to voluntary support.',
          cta: isAR ? 'Buy us a Cafecito' : 'Support with $1 USD',
          alt: isAR ? 'Outside Argentina? PayPal ($1 USD)' : 'From Argentina? Cafecito',
          close: 'Close',
        }
      : {
          title: '¡Gracias por usar JoApps!',
          body: 'Todas nuestras herramientas son 100% gratis y sin registro gracias a quienes nos dan una mano.',
          cta: isAR ? 'Invitanos un cafecito' : 'Apoyar con $1 USD (PayPal)',
          alt: isAR ? '¿Desde el exterior? PayPal ($1 USD)' : '¿Desde Argentina? Cafecito',
          close: 'Cerrar',
        };

  const handleDismiss = () => {
    saveCooldown('dismissedAt');
    setVisible(false);
  };

  const handleClick = (provider) => {
    saveCooldown('clickedAt');
    trackSupportEvent('support_prompt_click', 'toast', provider);
    setVisible(false);
  };

  return (
    <aside className={styles.toast} role="dialog" aria-label={copy.title}>
      <button
        type="button"
        onClick={handleDismiss}
        className={styles.closeBtn}
        aria-label={copy.close}
      >
        <X size={15} aria-hidden="true" />
      </button>

      <div className={styles.toastHeader}>
        <span className={styles.toastIcon} aria-hidden="true">
          <Coffee size={17} strokeWidth={2.3} />
        </span>
        <div>
          <p className={styles.toastTitle}>{copy.title}</p>
          <p className={styles.toastBody}>{copy.body}</p>
        </div>
      </div>

      <div className={styles.toastActions}>
        <a
          href={primaryHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleClick(primaryProvider)}
          className={styles.toastCta}
        >
          <span>{copy.cta}</span>
          <ExternalLink size={13} strokeWidth={2.4} aria-hidden="true" />
        </a>
        <a
          href={altHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleClick(altProvider)}
          className={styles.toastAlt}
        >
          {copy.alt}
        </a>
      </div>
    </aside>
  );
}
