import { siteConfig } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import { getRoutePath, SEO_ROUTES } from '../../lib/seo';
import styles from './Footer.module.css';

export function Footer({ onOpenLegal }) {
  const year = new Date().getFullYear();
  const { lang, t, navigateToRoute } = useLanguage();
  const langSuffix = lang === 'en' ? '/en' : '';
  const seoCategoryRoutes = SEO_ROUTES.filter((r) => r.id !== 'home');

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.topGrid}>
          <div>
            <a href="#inicio" aria-label={t.footer.homeAria}>
              <img
                src={siteConfig.logoPath}
                alt={siteConfig.brandName}
                className={styles.logo}
                width="107"
                height="28"
              />
            </a>
            <p className={styles.brandText}>{t.footer.brandText}</p>
          </div>

          <div>
            <h2 className={styles.columnTitle}>{t.footer.ecosystemTitle}</h2>
            <ul className={styles.linkList}>
              {t.footer.ecosystemLinks.map((app) => (
                <li key={app.baseUrl}>
                  <a
                    href={`${app.baseUrl}${langSuffix}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {app.name}
                  </a>
                </li>
              ))}
              {seoCategoryRoutes.map((route) => {
                const href = getRoutePath(route, lang);
                return (
                  <li key={route.id}>
                    <a
                      href={href}
                      className={styles.link}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          navigateToRoute(route, lang);
                          document
                            .getElementById('aplicaciones')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {route[lang].shortLabel}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={styles.columnTitle}>{t.footer.portalTitle}</h2>
            <ul className={styles.linkList}>
              <li>
                <a href="#aplicaciones" className={styles.link}>
                  {t.footer.links.apps}
                </a>
              </li>
              <li>
                <a href="#categorias" className={styles.link}>
                  {t.footer.links.categories}
                </a>
              </li>
              <li>
                <a href="#desarrollo" className={styles.link}>
                  {t.footer.links.development}
                </a>
              </li>
              <li>
                <a href="#colaborar" className={styles.link}>
                  {t.footer.links.collaborate}
                </a>
              </li>
              <li>
                <a href="#ayuda" className={styles.link}>
                  {t.footer.links.faq}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.columnTitle}>{t.footer.communityTitle}</h2>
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
              {siteConfig.social.tiktok.url && (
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
              )}
              {siteConfig.contact.email && (
                <li>
                  <a href={`mailto:${siteConfig.contact.email}`} className={styles.link}>
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <span>{t.footer.copyright(year)}</span>
          <div className={styles.legalLinks}>
            <button
              type="button"
              className={styles.legalBtn}
              onClick={() => onOpenLegal('privacy')}
            >
              {t.footer.privacy}
            </button>
            <button
              type="button"
              className={styles.legalBtn}
              onClick={() => onOpenLegal('terms')}
            >
              {t.footer.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
