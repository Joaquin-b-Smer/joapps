import { useState } from 'react';
import { Cog, Globe, Layers, MessageCircle, Send, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { useLanguage } from '../../context/LanguageContext';
import styles from './DevelopmentServices.module.css';

const SERVICE_ICONS = {
  apps: Layers,
  web: Globe,
  auto: Cog,
};

export function DevelopmentServices() {
  const [showForm, setShowForm] = useState(false);
  const { t } = useLanguage();

  const services = t.development.services;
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
          <span className={styles.tag}>{t.development.tag}</span>
          <h2 id="desarrollo-heading" className="sectionTitle">
            {t.development.title}
          </h2>
          <p className={styles.introSubtitle}>{t.development.subtitle}</p>
          <p className={styles.notice}>{t.development.notice}</p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service) => {
            const ServiceIcon = SERVICE_ICONS[service.id] || Layers;
            return (
              <article key={service.id} className={styles.serviceCard}>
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
            {showForm ? t.development.closeFormBtn : t.development.openFormBtn}
          </button>

          {hasWhatsApp && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnWhatsApp}
            >
              <MessageCircle size={16} aria-hidden="true" />
              {t.development.whatsappBtn}
            </a>
          )}
        </div>

        {showForm && (
          <div id="budget-form-panel" className={styles.formBox}>
            <div className={styles.formHeader}>
              <div>
                <h3 className={styles.formTitle}>{t.development.form.title}</h3>
                <p className={styles.formSub}>{t.development.form.subtitle}</p>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setShowForm(false)}
                aria-label={t.development.form.closeAria}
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
                    {t.development.form.nameLabel}
                  </label>
                  <input
                    id="budget-name"
                    name="nombre"
                    type="text"
                    required
                    placeholder={t.development.form.namePlaceholder}
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="budget-email" className={styles.label}>
                    {t.development.form.emailLabel}
                  </label>
                  <input
                    id="budget-email"
                    name="email"
                    type="email"
                    required
                    placeholder={t.development.form.emailPlaceholder}
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="budget-service" className={styles.label}>
                    {t.development.form.serviceLabel}
                  </label>
                  <select
                    id="budget-service"
                    name="tipoServicio"
                    defaultValue={services[0].title}
                    className={styles.select}
                  >
                    {services.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.field} style={{ marginTop: '14px' }}>
                <label htmlFor="budget-detail" className={styles.label}>
                  {t.development.form.detailLabel}
                </label>
                <textarea
                  id="budget-detail"
                  name="detalle"
                  required
                  placeholder={t.development.form.detailPlaceholder}
                  className={styles.textarea}
                />
              </div>

              <div className={styles.submitRow}>
                <span className={styles.helperText}>{t.development.form.helper}</span>
                <button type="submit" className={styles.btnPrimary}>
                  <Send size={15} aria-hidden="true" />
                  {t.development.form.submitBtn}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
