import { ExternalLink, HeartHandshake } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './Collaboration.module.css';

export function Collaboration() {
  const hasSupportUrl = Boolean(siteConfig.support.url);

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
        {hasSupportUrl ? (
          <a
            href={siteConfig.support.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.supportBtn}
          >
            {siteConfig.support.buttonLabel}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        ) : (
          <div className={styles.placeholder}>
            <strong>Próximamente habilitaremos el canal de aportes voluntarios.</strong> Mientras
            tanto, compartir JoApps con personas a las que les pueda servir ya es una enorme ayuda.
          </div>
        )}
      </div>
    </article>
  );
}
