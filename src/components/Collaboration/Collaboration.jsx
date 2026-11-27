import { HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import styles from './Collaboration.module.css';

const MERCADO_PAGO_TIERS = [
  {
    amount: '$1.000',
    url: 'https://mpago.la/2oc3tAy',
  },
  {
    amount: '$3.000',
    url: 'https://mpago.la/1EfQZYz',
  },
  {
    amount: '$5.000',
    url: 'https://mpago.la/1VGg32U',
  },
];

const PAYPAL_TIERS = [
  {
    amount: '1 USD',
    url: 'https://www.paypal.me/Appsjoapps/1USD',
  },
  {
    amount: '3 USD',
    url: 'https://www.paypal.me/Appsjoapps/3USD',
  },
  {
    amount: '5 USD',
    url: 'https://www.paypal.me/Appsjoapps/5USD',
  },
];

export function Collaboration() {
  const { t } = useLanguage();

  return (
    <article id="colaborar" className={styles.card} aria-labelledby="colaborar-heading">
      <div>
        <div className={styles.iconWrap}>
          <HeartHandshake size={22} strokeWidth={1.9} aria-hidden="true" />
        </div>
        <span className="eyebrow">{t.collaboration.eyebrow}</span>
        <h2 id="colaborar-heading" className={styles.title}>
          {t.collaboration.title}
        </h2>
        <p className={styles.text}>{t.collaboration.text}</p>

        <ul className={styles.points}>
          {t.collaboration.points.map((point) => (
            <li key={point}>
              <span className={styles.pointDot} aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.actionBox}>
        <p className={styles.supportIntro}>{t.collaboration.intro}</p>

        <div className={styles.tierGroup}>
          <h3 className={styles.tierHeading}>{t.collaboration.mpHeading}</h3>
          <div className={styles.supportButtons}>
            {MERCADO_PAGO_TIERS.map((tier) => (
              <a
                key={tier.url}
                href={tier.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.supportBtn}
                aria-label={t.collaboration.mpAria(tier.amount)}
              >
                <span className={styles.supportAmount}>{tier.amount}</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.tierGroup}>
          <h3 className={styles.tierHeading}>{t.collaboration.paypalHeading}</h3>
          <div className={styles.supportButtons}>
            {PAYPAL_TIERS.map((tier) => (
              <a
                key={tier.url}
                href={tier.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.supportBtn}
                aria-label={t.collaboration.paypalAria(tier.amount)}
              >
                <span className={styles.supportAmount}>{tier.amount}</span>
              </a>
            ))}
          </div>
        </div>

        <p className={styles.paypalNote}>{t.collaboration.note}</p>
      </div>
    </article>
  );
}
