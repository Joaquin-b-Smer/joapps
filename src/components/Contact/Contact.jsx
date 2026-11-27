import { Mail, MessageSquare } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { SocialLinks } from '../SocialLinks/SocialLinks';
import styles from './Contact.module.css';

export function Contact() {
  const hasEmail = Boolean(siteConfig.contact.email);

  return (
    <section id="contacto" className="section" aria-labelledby="contacto-heading">
      <div className="container">
        <div className={styles.card}>
          <div>
            <span className="eyebrow">Canales oficiales</span>
            <h2 id="contacto-heading" className="sectionTitle">
              Contacto y redes
            </h2>
            <p className="sectionSubtitle">
              ¿Querés consultar por una herramienta, reportar un inconveniente o seguir las
              novedades de JoApps? Podés comunicarte a través de nuestros canales oficiales.
            </p>

            <div className={styles.socialWrap}>
              <SocialLinks />
            </div>
          </div>

          <div className={styles.channels}>
            <div className={styles.channelBox}>
              <div className={styles.channelHeader}>
                <Mail size={16} color="#FFD22D" aria-hidden="true" />
                Correo electrónico
              </div>
              <p className={styles.channelValue}>
                {hasEmail ? (
                  <a href={`mailto:${siteConfig.contact.email}`} className={styles.emailLink}>
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  'Casilla oficial en preparación. Se publicará aquí apenas esté habilitada.'
                )}
              </p>
            </div>

            <div className={styles.channelBox}>
              <div className={styles.channelHeader}>
                <MessageSquare size={16} color="#FFD22D" aria-hidden="true" />
                Sugerencias y presupuestos
              </div>
              <p className={styles.channelValue}>
                Usá el formulario de{' '}
                <a href="#sugerir" className={styles.emailLink}>
                  Sugerí una aplicación
                </a>{' '}
                para nuevas ideas o la sección de{' '}
                <a href="#desarrollo" className={styles.emailLink}>
                  Desarrollo a medida
                </a>{' '}
                para proyectos comerciales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
