import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { label: 'Aplicaciones', href: '#aplicaciones' },
  { label: 'Categorías', href: '#categorias' },
  { label: 'Desarrollo a medida', href: '#desarrollo' },
  { label: 'Colaborar', href: '#colaborar' },
  { label: 'Novedades', href: '#novedades' },
  { label: 'Ayuda', href: '#ayuda' },
  { label: 'Contacto', href: '#contacto' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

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
        <a href="#inicio" className={styles.brand} aria-label="JoApps — Inicio">
          <img
            src={siteConfig.logoPath}
            alt={siteConfig.brandName}
            className={styles.logo}
            width="130"
            height="34"
          />
        </a>

        <nav className={styles.navDesktop} aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="#aplicaciones" className={styles.ctaDesktop}>
            Explorar apps
            <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
          </a>

          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className={styles.mobileDrawer}>
          <nav className={styles.mobileNav} aria-label="Navegación móvil">
            {NAV_ITEMS.map((item) => (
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
              Explorar aplicaciones
              <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
