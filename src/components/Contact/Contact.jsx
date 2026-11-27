import { SocialLinks } from '../SocialLinks/SocialLinks';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-heading">
      <div className="container">
        <div className={styles.card}>
          <span className="eyebrow">Canales oficiales</span>
          <h2 id="contacto-heading" className="sectionTitle">
            Contacto y redes
          </h2>
          <p className={styles.subtitle}>
            ¿Querés consultar por una herramienta, reportar un inconveniente o seguir las novedades
            de JoApps? Podés comunicarte a través de nuestros canales oficiales.
          </p>

          <div className={styles.socialWrap}>
            <SocialLinks includeEmail />
          </div>
        </div>
      </div>
    </section>
  );
}
