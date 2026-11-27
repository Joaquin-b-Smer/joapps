import { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { faqItems } from '../../data/faq';
import styles from './FAQ.module.css';

export function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="ayuda" className="section sectionAlt" aria-labelledby="ayuda-heading">
      <div className="container">
        <div className={styles.layout}>
          <div>
            <span className="eyebrow">Soporte y respuestas</span>
            <h2 id="ayuda-heading" className="sectionTitle">
              Ayuda y preguntas frecuentes
            </h2>
            <p className="sectionSubtitle">
              Información clara sobre cómo funcionan las herramientas gratuitas de JoApps y cómo
              comunicarte con nosotros.
            </p>

            <div className={styles.guidesBox}>
              <div className={styles.guidesTitle}>
                <BookOpen size={17} color="#FFD22D" aria-hidden="true" />
                Guías y tutoriales
              </div>
              <p>
                Este espacio queda preparado para incorporar guías paso a paso y tutoriales breves a
                medida que sumemos nuevas aplicaciones al ecosistema.
              </p>
            </div>
          </div>

          <div className={styles.list}>
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              return (
                <div key={item.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}>
                  <h3>
                    <button
                      type="button"
                      className={styles.trigger}
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        className={`${styles.triggerIcon} ${isOpen ? styles.triggerIconOpen : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} className={styles.answerWrap}>
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
