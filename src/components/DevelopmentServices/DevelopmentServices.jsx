import { useState } from 'react';
import { Cog, Globe, Layers, MessageCircle, Send, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './DevelopmentServices.module.css';

const SERVICES = [
  {
    icon: Layers,
    title: 'Aplicaciones Personalizadas',
    description:
      'Apps a medida para tu negocio: pedidos, gestión, turnos, catálogos, reservas y más. Tu idea convertida en una herramienta que usás todos los días.',
  },
  {
    icon: Globe,
    title: 'Páginas Web a medida',
    description:
      'Tu negocio en internet con una web rápida, moderna y pensada para vender. Landing pages, catálogos online y sitios institucionales.',
  },
  {
    icon: Cog,
    title: 'Automatizaciones',
    description:
      'Hacé que tu negocio trabaje solo: respuestas automáticas en WhatsApp, recordatorios, reportes y procesos que hoy hacés a mano.',
  },
];

export function DevelopmentServices() {
  const [showForm, setShowForm] = useState(false);

  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.contact.whatsappDefaultMessage
      )}`
    : '';

  return (
    <section id="desarrollo" className="section sectionAlt" aria-labelledby="desarrollo-heading">
      <div className="container">
        <div className={styles.intro}>
          <span className={styles.tag}>Servicio comercial independiente</span>
          <h2 id="desarrollo-heading" className="sectionTitle">
            ¿Tenés una idea? Podemos convertirla en una aplicación.
          </h2>
          <p className={styles.introSubtitle}>
            Desarrollamos soluciones digitales a medida para emprendedores, profesionales y pequeños
            negocios.
          </p>

          <p className={styles.notice}>
            Esta actividad comercial es independiente de las aplicaciones gratuitas de JoApps y
            ayuda a financiar el crecimiento del ecosistema abierto. Cada proyecto se evalúa según
            sus requerimientos reales.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {SERVICES.map((service) => {
            const ServiceIcon = service.icon;
            return (
              <article key={service.title} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>
                  <ServiceIcon size={20} strokeWidth={1.9} aria-hidden="true" />
                </div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDesc}>{service.description}</p>
              </article>
            );
          })}
        </div>

        <div className={styles.ctaRow}>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={() => setShowForm((prev) => !prev)}
            aria-expanded={showForm}
            aria-controls="budget-form-panel"
          >
            {showForm ? 'Ocultar formulario' : 'Solicitar presupuesto'}
          </button>

          {hasWhatsApp && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnWhatsApp}
            >
              <MessageCircle size={16} aria-hidden="true" />
              Consultar por WhatsApp
            </a>
          )}
        </div>

        {showForm && (
          <div id="budget-form-panel" className={styles.formBox}>
            <div className={styles.formHeader}>
              <div>
                <h3 className={styles.formTitle}>Contanos sobre tu proyecto</h3>
                <p className={styles.formSub}>
                  Completá estos datos básicos para analizar tu idea y responderte sin compromiso.
                </p>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setShowForm(false)}
                aria-label="Cerrar formulario de presupuesto"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <form action="https://api.web3forms.com/submit" method="POST">
              <input type="hidden" name="access_key" value="e064131f-a674-43a0-83aa-6300985ff9af" />
              <input type="hidden" name="subject" value="Nueva consulta JoApps" />
              <input type="hidden" name="from_name" value="JoApps Web" />
              <input
                type="hidden"
                name="redirect"
                value="https://joapps.netlify.app/gracias.html"
              />

              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="budget-name" className={styles.label}>
                    Nombre *
                  </label>
                  <input
                    id="budget-name"
                    name="nombre"
                    type="text"
                    required
                    placeholder="Tu nombre"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="budget-email" className={styles.label}>
                    Correo electrónico *
                  </label>
                  <input
                    id="budget-email"
                    name="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="budget-service" className={styles.label}>
                    Tipo de solución
                  </label>
                  <select
                    id="budget-service"
                    name="tipoServicio"
                    defaultValue={SERVICES[0].title}
                    className={styles.select}
                  >
                    {SERVICES.map((item) => (
                      <option key={item.title} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.field} style={{ marginTop: '14px' }}>
                <label htmlFor="budget-detail" className={styles.label}>
                  Descripción de tu idea o necesidad *
                </label>
                <textarea
                  id="budget-detail"
                  name="detalle"
                  required
                  placeholder="Contanos brevemente qué hace tu negocio y qué te gustaría resolver con la aplicación..."
                  className={styles.textarea}
                />
              </div>

              <div className={styles.submitRow}>
                <span className={styles.helperText}>
                  Tus datos se envían de forma directa a nuestro equipo para evaluar tu consulta.
                </span>
                <button type="submit" className={styles.btnPrimary}>
                  <Send size={15} aria-hidden="true" />
                  ENVIAR CONSULTA
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
