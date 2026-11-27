import { siteConfig } from '../../data/siteConfig';
import styles from './Footer.module.css';

export function Footer({ onOpenLegal }) {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div>
            <a href="#inicio" aria-label="Volver al inicio de JoApps">
              <img
                src={siteConfig.logoPath}
                alt={siteConfig.brandName}
                className={styles.logo}
                width="107"
                height="28"
              />
            </a>
            <p className={styles.brandText}>
              Herramientas digitales útiles, gratuitas y accesibles para todos. Un ecosistema de
              aplicaciones independientes diseñado para simplificar tu día.
            </p>
          </div>

          <div>
            <h2 className={styles.columnTitle}>Portal</h2>
            <ul className={styles.linkList}>
              <li>
                <a href="#aplicaciones" className={styles.link}>
                  Aplicaciones gratuitas
                </a>
              </li>
              <li>
                <a href="#categorias" className={styles.link}>
                  Categorías
                </a>
              </li>
              <li>
                <a href="#desarrollo" className={styles.link}>
                  Desarrollo a medida
                </a>
              </li>
              <li>
                <a href="#colaborar" className={styles.link}>
                  Colaborá con JoApps
                </a>
              </li>
              <li>
                <a href="#ayuda" className={styles.link}>
                  Ayuda y FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.columnTitle}>Comunidad</h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={siteConfig.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  Instagram ({siteConfig.social.instagram.handle})
                </a>
              </li>
              {siteConfig.social.tiktok.url ? (
                <li>
                  <a
                    href={siteConfig.social.tiktok.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    TikTok ({siteConfig.social.tiktok.handle})
                  </a>
                </li>
              ) : (
                <li className={styles.mutedItem}>TikTok (próximamente)</li>
              )}
              {siteConfig.contact.email ? (
                <li>
                  <a href={`mailto:${siteConfig.contact.email}`} className={styles.link}>
                    {siteConfig.contact.email}
                  </a>
                </li>
              ) : (
                <li>
                  <a href="#sugerir" className={styles.link}>
                    Sugerí una aplicación
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>© {year} JoApps. Herramientas digitales gratuitas.</span>
          <div className={styles.legalLinks}>
            <button
              type="button"
              className={styles.legalBtn}
              onClick={() => onOpenLegal('privacy')}
            >
              Política de Privacidad
            </button>
            <button
              type="button"
              className={styles.legalBtn}
              onClick={() => onOpenLegal('terms')}
            >
              Términos de Uso
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
