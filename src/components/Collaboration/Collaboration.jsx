import { useEffect, useState } from 'react';
import { Coffee, ExternalLink, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  CAFECITO_URL,
  PAYPAL_URL,
  isArgentinaUser,
  trackSupportEvent,
} from '../Support/SupportPrompt';
import styles from './Collaboration.module.css';

export function Collaboration() {
  const { t } = useLanguage();
  const [isAR, setIsAR] = useState(true);

  useEffect(() => {
    setIsAR(isArgentinaUser());
  }, []);

  const options = isAR
    ? [
        {
          id: 'cafecito',
          heading: t.collaboration.cafecitoHeading,
          label: t.collaboration.cafecitoBtn,
          aria: t.collaboration.cafecitoAria,
          url: CAFECITO_URL,
          primary: true,
        },
        {
          id: 'paypal',
          heading: t.collaboration.paypalHeading,
          label: t.collaboration.paypalBtn,
          aria: t.collaboration.paypalAria,
          url: PAYPAL_URL,
          primary: false,
        },
      ]
    : [
        {
          id: 'paypal',
          heading: t.collaboration.paypalHeading,
          label: t.collaboration.paypalBtn,
          aria: t.collaboration.paypalAria,
          url: PAYPAL_URL,
          primary: true,
        },
        {
          id: 'cafecito',
          heading: t.collaboration.cafecitoHeading,
          label: t.collaboration.cafecitoBtn,
          aria: t.collaboration.cafecitoAria,
          url: CAFECITO_URL,
          primary: false,
        },
      ];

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

        <div className={styles.supportGrid}>
          {options.map((opt) => (
            <div key={opt.id} className={styles.tierGroup}>
              <h3 className={styles.tierHeading}>{opt.heading}</h3>
              <a
                href={opt.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSupportEvent('support_prompt_click', 'section', opt.id)}
                className={opt.primary ? styles.supportBtn : styles.supportBtnSecondary}
                aria-label={opt.aria}
              >
                {opt.id === 'cafecito' && <Coffee size={17} strokeWidth={2.3} aria-hidden="true" />}
                <span className={styles.supportAmount}>{opt.label}</span>
                <ExternalLink size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        <p className={styles.paypalNote}>{t.collaboration.note}</p>
      </div>
    </article>
  );
}
