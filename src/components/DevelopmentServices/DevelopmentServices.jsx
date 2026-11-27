import { useState } from 'react';
import {
  Briefcase,
  CalendarCheck,
  Cog,
  LayoutGrid,
  MessageCircle,
  Send,
  ShoppingBag,
  Wrench,
  X,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import styles from './DevelopmentServices.module.css';

const FORMSUBMIT_ACTION = 'https://formsubmit.co/JoApps.info@gmail.com';
const FORMSUBMIT_AJAX_ENDPOINT = 'https://formsubmit.co/ajax/JoApps.info@gmail.com';

const SERVICES = [
  {
    icon: CalendarCheck,
    title: 'Sistemas de turnos',
    description: 'Agenda y reservas online simples para consultorios, estudios y profesionales.',
  },
  {
    icon: LayoutGrid,
    title: 'Catálogos digitales',
    description: 'Mostrá productos o servicios de forma clara y rápida desde cualquier celular.',
  },
  {
    icon: ShoppingBag,
    title: 'Aplicaciones de pedidos',
    description: 'Flujos ordenados para recibir y organizar solicitudes de clientes sin fricción.',
  },
  {
    icon: Briefcase,
    title: 'Sistemas de gestión',
    description: 'Herramientas administrativas para llevar clientes, tareas o procesos internos.',
  },
  {
    icon: Cog,
    title: 'Automatizaciones',
    description: 'Soluciones prácticas para reducir tareas manuales repetitivas en tu día a día.',
  },
  {
    icon: Wrench,
    title: 'Aplicaciones web personalizadas',
    description: 'Desarrollos adaptados a la necesidad puntual de tu emprendimiento o pequeño negocio.',
  },
];

export function DevelopmentServices() {
  const [showForm, setShowForm] = useState(false);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [tipoServicio, setTipoServicio] = useState(SERVICES[0].title);
  const [detalle, setDetalle] = useState('');
  const [botField, setBotField] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.contact.whatsappDefaultMessage
      )}`
    : '';

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    if (botField.trim() !== '') {
      return;
    }

    if (nombre.trim().length < 2) {
      setFeedback({ type: 'error', message: 'Por favor ingresá tu nombre.' });
      return;
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({
        type: 'error',
        message: 'Ingresá un correo electrónico válido para poder responderte.',
      });
      return;
    }

    if (detalle.trim().length < 12) {
      setFeedback({
        type: 'error',
        message: 'Contanos brevemente qué necesitás desarrollar (al menos 12 caracteres).',
      });
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await response.json().catch(() => null);
      const succeeded =
        response.ok && (!data || data.success === true || data.success === 'true');

      if (!succeeded) {
        throw new Error(data?.message || `Error HTTP ${response.status}`);
      }

      setFeedback({ type: 'success', message: '¡Gracias! Te respondemos en 24hs' });
      setNombre('');
      setEmail('');
      setTipoServicio(SERVICES[0].title);
      setDetalle('');
    } catch {
      setFeedback({
        type: 'error',
        message:
          'No pudimos enviar tu consulta en este momento. Verificá tu conexión o intentá nuevamente en unos minutos.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="desarrollo" className="section sectionAlt" aria-labelledby="desarrollo-heading">
      <div className="container">
        <div className={styles.layout}>
          <div>
            <span className={styles.tag}>Servicio comercial independiente</span>
            <h2 id="desarrollo-heading" className="sectionTitle">
              ¿Tenés una idea? Podemos convertirla en una aplicación.
            </h2>
            <p className="sectionSubtitle">
              Desarrollamos soluciones digitales a medida para emprendedores, profesionales y
              pequeños negocios.
            </p>

            <p className={styles.notice}>
              Esta actividad comercial es independiente de las aplicaciones gratuitas de JoApps y
              ayuda a financiar el crecimiento del ecosistema abierto. Cada proyecto se evalúa según
              sus requerimientos reales.
            </p>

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
          </div>

          <div className={styles.servicesGrid}>
            {SERVICES.map((service) => {
              const ServiceIcon = service.icon;
              return (
                <article key={service.title} className={styles.serviceCard}>
                  <div className={styles.serviceIcon}>
                    <ServiceIcon size={19} strokeWidth={1.9} aria-hidden="true" />
                  </div>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                </article>
              );
            })}
          </div>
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

            <form
              action={FORMSUBMIT_ACTION}
              method="POST"
              onSubmit={handleSubmit}
              noValidate
            >
              <input type="hidden" name="_subject" value="Nueva consulta JoApps" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <p className={styles.honeypot}>
                <label>
                  No completar este campo:
                  <input
                    name="_honey"
                    value={botField}
                    onChange={(event) => setBotField(event.target.value)}
                  />
                </label>
              </p>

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
                    value={nombre}
                    onChange={(event) => setNombre(event.target.value)}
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
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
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
                    value={tipoServicio}
                    onChange={(event) => setTipoServicio(event.target.value)}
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
                  value={detalle}
                  onChange={(event) => setDetalle(event.target.value)}
                  placeholder="Contanos brevemente qué hace tu negocio y qué te gustaría resolver con la aplicación..."
                  className={styles.textarea}
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`${styles.feedback} ${
                    feedback.type === 'success'
                      ? styles.feedbackSuccess
                      : feedback.type === 'local'
                        ? styles.feedbackLocal
                        : styles.feedbackError
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <div className={styles.submitRow}>
                <span className={styles.helperText}>
                  Tus datos se envían de forma directa a nuestro equipo para evaluar tu consulta.
                </span>
                <button type="submit" className={styles.btnPrimary} disabled={submitting}>
                  <Send size={15} aria-hidden="true" />
                  {submitting ? 'Enviando...' : 'Enviar consulta'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
