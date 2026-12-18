import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Coffee, ExternalLink, Heart, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './SupportPrompt.module.css';

export const CAFECITO_URL = 'https://cafecito.app/joapps';
export const PAYPAL_URL = 'https://www.paypal.com/paypalme/Appsjoapps/1USD';

const STORAGE_KEY = 'joapps_support_prompt_v1';
const DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000;
const CLICK_COOLDOWN_MS = 60 * 24 * 60 * 60 * 1000;
const SHOW_DELAY_MS = 15000;
const SCROLL_THRESHOLD = 0.4;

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

function getOrderedOptions(isAR, lang) {
  const cafecito = {
    id: 'cafecito',
    name: 'Cafecito',
    sub: 'Argentina',
    href: CAFECITO_URL,
  };
  const paypal = {
    id: 'paypal',
    name: 'PayPal',
    sub: lang === 'en' ? 'International · $1 USD' : 'Exterior · $1 USD',
    href: PAYPAL_URL,
  };
  return isAR ? [cafecito, paypal] : [paypal, cafecito];
}

export function SupportPill({ placement = 'header_pill', variant = 'header', onClick }) {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [isAR, setIsAR] = useState(true);
  const wrapRef = useRef(null);

  useEffect(() => {
    setIsAR(isArgentinaUser());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const label = lang === 'en' ? 'Donate' : 'Donar';
  const ariaLabel = lang === 'en' ? 'Donate to JoApps' : 'Donar a JoApps';
  const options = getOrderedOptions(isAR, lang);

  return (
    <div
      ref={wrapRef}
      className={variant === 'mobile' ? styles.wrapMobile : styles.wrapDesktop}
    >
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className={variant === 'mobile' ? styles.pillMobile : styles.pill}
      >
        <Heart size={14} strokeWidth={2.4} aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown
          size={13}
          strokeWidth={2.4}
          aria-hidden="true"
          className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={variant === 'mobile' ? styles.menuMobile : styles.menuDesktop}
        >
          {options.map((opt) => (
            <a
              key={opt.id}
              role="menuitem"
              href={opt.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                saveCooldown('clickedAt');
                trackSupportEvent('support_prompt_click', placement, opt.id);
                setOpen(false);
                if (onClick) onClick();
              }}
              className={styles.menuItem}
            >
              <span className={styles.menuItemText}>
                <span className={styles.menuItemName}>{opt.name}</span>
                <span className={styles.menuItemSub}>{opt.sub}</span>
              </span>
              <ExternalLink size={13} strokeWidth={2.2} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
    </div>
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

  const options = getOrderedOptions(isAR, lang);
  const copy =
    lang === 'en'
      ? {
          title: 'Enjoying JoApps for free?',
          body: 'Thanks for visiting! Every tool stays 100% free and signup-free thanks to your donations.',
          close: 'Close',
        }
      : {
          title: '¡Gracias por usar JoApps!',
          body: 'Todas nuestras herramientas son 100% gratis y sin registro gracias a tus donaciones.',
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
        {options.map((opt, idx) => (
          <a
            key={opt.id}
            href={opt.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(opt.id)}
            className={idx === 0 ? styles.toastCta : styles.toastCtaSecondary}
          >
            <span>
              {opt.name} · {opt.sub}
            </span>
            <ExternalLink size={13} strokeWidth={2.4} aria-hidden="true" />
          </a>
        ))}
      </div>
    </aside>
  );
}
