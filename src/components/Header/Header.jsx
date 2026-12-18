import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { SupportPill } from '../Support/SupportPrompt';
import styles from './Header.module.css';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand} aria-label={t.header.homeAria}>
          <img
            src={siteConfig.logoPath}
            alt={siteConfig.brandName}
            className={styles.logo}
            width="130"
            height="34"
          />
        </a>

        <nav className={styles.navDesktop} aria-label={t.header.navAria}>
          {t.header.nav.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <SupportPill />

          <div className={styles.langToggle} role="group" aria-label={t.header.langAria}>
            <button
              type="button"
              onClick={() => setLang('es')}
              className={`${styles.langBtn} ${lang === 'es' ? styles.langBtnActive : ''}`}
              aria-pressed={lang === 'es'}
            >
              ES
            </button>
            <span className={styles.langDivider} aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`${styles.langBtn} ${lang === 'en' ? styles.langBtnActive : ''}`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <a href="#aplicaciones" className={styles.ctaDesktop}>
            {t.header.ctaShort}
            <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
          </a>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? t.header.closeMenu : t.header.openMenu}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className={styles.mobileDrawer}>
          <nav className={styles.mobileNav} aria-label={t.header.mobileNavAria}>
            {t.header.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#aplicaciones"
              className={styles.mobileCta}
              onClick={() => setMenuOpen(false)}
            >
              {t.header.ctaFull}
              <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </a>
            <SupportPill variant="mobile" placement="mobile_menu_pill" onClick={() => setMenuOpen(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}
