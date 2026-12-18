import { useState } from 'react';
import { BookOpen, ChevronDown, ExternalLink, PlayCircle, Youtube } from 'lucide-react';
import { faqItems } from '../../data/faq';
import { useLanguage } from '../../context/LanguageContext';
import styles from './FAQ.module.css';

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@joapps.aplicaciones';

const TUTORIAL_LINKS = [
  {
    id: 'verinauta',
    name: 'VeriNauta',
    url: 'https://www.youtube.com/watch?v=E4IYzgFjhzs',
  },
  {
    id: 'convernauta',
    name: 'ConverNauta',
    url: 'https://www.youtube.com/watch?v=eJNlQvY6YcY',
  },
  {
    id: 'stemnauta',
    name: 'StemNauta',
    url: 'https://www.youtube.com/watch?v=7deKt1f1JS4',
  },
  {
    id: 'pdfnauta',
    name: 'PDFNauta',
    url: 'https://www.youtube.com/watch?v=6vKKbtaGE48',
  },
];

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

            <div className={styles.guidesBox} aria-labelledby="guias-tutoriales-heading">
              <h3 id="guias-tutoriales-heading" className={styles.guidesTitle}>
                <BookOpen size={17} color="#FFD22D" aria-hidden="true" />
                {t.faq.guidesTitle}
              </h3>
              <p>{t.faq.guidesText}</p>

              <ul className={styles.tutorialsList} aria-label={t.faq.tutorialsListAria}>
                {TUTORIAL_LINKS.map((tutorial) => {
                  const subtitle = t.faq.tutorials[tutorial.id] || '';
                  return (
                    <li key={tutorial.id}>
                      <a
                        href={tutorial.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.tutorialLink}
                        aria-label={t.faq.watchTutorialAria(tutorial.name)}
                      >
                        <span className={styles.tutorialLeft}>
                          <PlayCircle size={18} className={styles.tutorialPlay} aria-hidden="true" />
                          <span className={styles.tutorialText}>
                            <span className={styles.tutorialName}>{tutorial.name}</span>
                            {subtitle && <span className={styles.tutorialDesc}>{subtitle}</span>}
                          </span>
                        </span>
                        <ExternalLink size={14} className={styles.tutorialExt} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className={styles.youtubeBox}>
                <p className={styles.youtubeNote}>{t.faq.youtubeNote}</p>
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.youtubeBtn}
                >
                  <Youtube size={17} strokeWidth={2.2} aria-hidden="true" />
                  <span>{t.faq.youtubeCta}</span>
                  <ExternalLink size={13} strokeWidth={2.4} aria-hidden="true" />
                </a>
              </div>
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
