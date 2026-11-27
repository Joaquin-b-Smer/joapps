import { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';
import { faqItems } from '../../data/faq';
import { useLanguage } from '../../context/LanguageContext';
import styles from './FAQ.module.css';

export function FAQ() {
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);
  const { t } = useLanguage();

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="ayuda" className="section sectionAlt" aria-labelledby="ayuda-heading">
      <div className="container">
        <div className={styles.layout}>
          <div>
            <span className="eyebrow">{t.faq.eyebrow}</span>
            <h2 id="ayuda-heading" className="sectionTitle">
              {t.faq.title}
            </h2>
            <p className="sectionSubtitle">{t.faq.subtitle}</p>

            <div className={styles.guidesBox}>
              <div className={styles.guidesTitle}>
                <BookOpen size={17} color="#FFD22D" aria-hidden="true" />
                {t.faq.guidesTitle}
              </div>
              <p>{t.faq.guidesText}</p>
            </div>
          </div>

          <div className={styles.list}>
            {faqItems.map((item) => {
              const localized = t.faq.items[item.id] || item;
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
                      <span>{localized.question}</span>
                      <ChevronDown
                        size={18}
                        className={`${styles.triggerIcon} ${isOpen ? styles.triggerIconOpen : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div id={panelId} className={styles.answerWrap}>
                      {localized.answer}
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
