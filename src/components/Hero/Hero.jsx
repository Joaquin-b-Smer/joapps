import { ArrowDown, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Hero.module.css';

const PILLAR_ICONS = [CheckCircle2, Layers, ShieldCheck];

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.glowLayer}>
        <div className="container">
          <div className={styles.content}>
            <div className={styles.badge}>
              <span className={styles.badgeDot} aria-hidden="true" />
              {t.hero.badge}
            </div>

            <h1 className={styles.title}>
              {t.hero.titleStart}{' '}
              <span className={styles.highlight}>{t.hero.titleHighlight}</span><span className={styles.titleEnd}>{t.hero.titleEnd}</span>
            </h1>

            <p className={styles.subtitle}>{t.hero.subtitle}</p>

            <div className={styles.ctaGroup}>
              <a href="#aplicaciones" className={styles.btnPrimary}>
                {t.hero.ctaPrimary}
                <ArrowDown size={17} strokeWidth={2.5} aria-hidden="true" />
              </a>
              <a href="#acerca" className={styles.btnSecondary}>
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className={styles.pillars}>
            {t.hero.pillars.map((pillar, index) => {
              const PillarIcon = PILLAR_ICONS[index] || CheckCircle2;
              return (
                <div key={pillar.title} className={styles.pillarCard}>
                  <div className={styles.pillarIcon}>
                    <PillarIcon size={18} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                    <p className={styles.pillarDesc}>{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
