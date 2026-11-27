import { useMemo, useState } from 'react';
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
import { buildMailtoUrl } from '../../utils/forms';
import styles from './DevelopmentServices.module.css';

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
  const [feedback, setFeedback] = useState(null);

  const destinationEmail = siteConfig.contact.email;
  const hasWhatsApp = Boolean(siteConfig.contact.whatsappNumber);
  const whatsappUrl = hasWhatsApp
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.contact.whatsappDefaultMessage
      )}`
    : '';

  const mailtoUrl = useMemo(() => {
    const lines = ['Hola JoApps, quisiera consultar por el desarrollo de una aplicación a medida:', ''];

    if (nombre.trim()) {
      lines.push(`Nombre: ${nombre.trim()}`);
    }
    if (email.trim()) {
      lines.push(`Correo electrónico: ${email.trim()}`);
    }
    if (tipoServicio.trim()) {
      lines.push(`Tipo de solución: ${tipoServicio.trim()}`);
    }
    if (detalle.trim()) {
      lines.push(`Descripción de la idea o necesidad:\n${detalle.trim()}`);
    } else {
      lines.push('Descripción de la idea o necesidad: ');
    }

    return buildMailtoUrl({
      to: destinationEmail,
      subject: `Consulta de presupuesto (${tipoServicio}) — JoApps`,
      body: lines.join('\n'),
    });
  }, [destinationEmail, nombre, email, tipoServicio, detalle]);

  function showPreparedNotice() {
    setFeedback({
      type: 'local',
      message: `Se preparó tu consulta en tu programa de correo dirigida a ${destinationEmail}. Recordá presionar “Enviar” allí para completar el envío.`,
    });
  }

  function handleLinkClick(event) {
    if (botField.trim() !== '') {
      event.preventDefault();
      return;
    }
    showPreparedNotice();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (botField.trim() !== '') {
      return;
    }
    showPreparedNotice();
    window.location.href = mailtoUrl;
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

            <form onSubmit={handleSubmit} noValidate>
              <p className={styles.honeypot}>
                <label>
                  No completar este campo:
                  <input
                    name="bot-field"
                    value={botField}
                    onChange={(event) => setBotField(event.target.value)}
                  />
                </label>
              </p>

              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="budget-name" className={styles.label}>
                    Nombre
                  </label>
                  <input
                    id="budget-name"
                    name="nombre"
                    type="text"
                    value={nombre}
                    onChange={(event) => setNombre(event.target.value)}
                    placeholder="Tu nombre"
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="budget-email" className={styles.label}>
                    Correo electrónico
                  </label>
                  <input
                    id="budget-email"
                    name="email"
                    type="email"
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
                  Descripción de tu idea o necesidad
                </label>
                <textarea
                  id="budget-detail"
                  name="detalle"
                  value={detalle}
                  onChange={(event) => setDetalle(event.target.value)}
                  placeholder="Contanos brevemente qué hace tu negocio y qué te gustaría resolver con la aplicación..."
                  className={styles.textarea}
                />
              </div>

              {feedback && (
                <div role="status" className={`${styles.feedback} ${styles.feedbackLocal}`}>
                  {feedback.message}
                </div>
              )}

              <div className={styles.submitRow}>
                <span className={styles.helperText}>
                  Abre tu programa de correo con el mensaje preparado para {destinationEmail};
                  deberás presionar “Enviar” allí.
                </span>
                <a href={mailtoUrl} onClick={handleLinkClick} className={styles.btnPrimary}>
                  <Send size={15} aria-hidden="true" />
                  Enviar consulta
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
