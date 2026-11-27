import { ExternalLink, HeartHandshake } from 'lucide-react';
import styles from './Collaboration.module.css';

const MERCADO_PAGO_TIERS = [
  {
    amount: '$1.000',
    label: 'Invitame un cafecito',
    url: 'https://mpago.la/2oc3tAy',
  },
  {
    amount: '$3.000',
    label: 'Colaborar con $3.000',
    url: 'https://mpago.la/1EfQZYz',
  },
  {
    amount: '$5.000',
    label: 'Colaborar con $5.000',
    url: 'https://mpago.la/1VGg32U',
  },
];

const PAYPAL_TIERS = [
  {
    amount: '1 USD',
    label: 'Invitame un cafecito',
    url: 'https://www.paypal.me/Appsjoapps/1USD',
  },
  {
    amount: '3 USD',
    label: 'Colaborar con 3 USD',
    url: 'https://www.paypal.me/Appsjoapps/3USD',
  },
  {
    amount: '5 USD',
    label: 'Colaborar con 5 USD',
    url: 'https://www.paypal.me/Appsjoapps/5USD',
  },
];

export function Collaboration() {
  return (
    <article id="colaborar" className={styles.card} aria-labelledby="colaborar-heading">
      <div>
        <div className={styles.iconWrap}>
          <HeartHandshake size={22} strokeWidth={1.9} aria-hidden="true" />
        </div>
        <span className="eyebrow">Aporte voluntario</span>
        <h2 id="colaborar-heading" className={styles.title}>
          Colaborá con JoApps
        </h2>
        <p className={styles.text}>
          JoApps nació con una idea: crear herramientas digitales útiles y gratuitas para todos. Si
          alguna de nuestras aplicaciones te ayudó, podés colaborar voluntariamente para que podamos
          seguir desarrollando nuevas herramientas.
        </p>

        <ul className={styles.points}>
          <li>
            <span className={styles.pointDot} aria-hidden="true" />
            La colaboración es siempre opcional y nunca obligatoria.
          </li>
          <li>
            <span className={styles.pointDot} aria-hidden="true" />
            Todas las herramientas públicas siguen siendo gratuitas para cualquier persona.
          </li>
          <li>
            <span className={styles.pointDot} aria-hidden="true" />
            Los aportes ayudan a sostener infraestructura y desarrollar nuevas utilidades.
          </li>
        </ul>
      </div>

      <div className={styles.actionBox}>
        <p className={styles.supportIntro}>
          Si JoApps te sirve, podés ayudarnos a mantenerlo online. La colaboración es opcional,
          JoApps sigue siendo gratis.
        </p>

        <div className={styles.tierGroup}>
          <h3 className={styles.tierHeading}>Desde Argentina con Mercado Pago</h3>
          <div className={styles.supportButtons}>
            {MERCADO_PAGO_TIERS.map((tier) => (
              <a
                key={tier.url}
                href={tier.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.supportBtn}
              >
                <span className={styles.supportBtnTop}>
                  <span className={styles.supportAmount}>{tier.amount}</span>
                  <ExternalLink size={13} strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className={styles.supportLabel}>{tier.label}</span>
              </a>
            ))}
          </div>
        </div>

        <div className={styles.tierGroup}>
          <h3 className={styles.tierHeading}>Desde el resto del mundo con PayPal</h3>
          <div className={styles.supportButtons}>
            {PAYPAL_TIERS.map((tier) => (
              <a
                key={tier.url}
                href={tier.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.supportBtn}
              >
                <span className={styles.supportBtnTop}>
                  <span className={styles.supportAmount}>{tier.amount}</span>
                  <ExternalLink size={13} strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className={styles.supportLabel}>{tier.label}</span>
              </a>
            ))}
          </div>
        </div>

        <p className={styles.paypalNote}>
          Pago seguro. Podés pagar con tarjeta sin tener cuenta. JoApps sigue siendo gratis.
        </p>
      </div>
    </article>
  );
}
