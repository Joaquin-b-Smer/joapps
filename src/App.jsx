import { useEffect, useState } from 'react';
import { apps } from './data/apps';
import { categories } from './data/categories';
import { useLanguage } from './context/LanguageContext';
import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { AppCatalog } from './components/AppCatalog/AppCatalog';
import { CategorySection } from './components/CategorySection/CategorySection';
import { DevelopmentServices } from './components/DevelopmentServices/DevelopmentServices';
import { Collaboration } from './components/Collaboration/Collaboration';
import { SuggestionForm } from './components/SuggestionForm/SuggestionForm';
import { About } from './components/About/About';
import { News } from './components/News/News';
import { FAQ } from './components/FAQ/FAQ';
import { Contact } from './components/Contact/Contact';
import { AdSlot } from './components/AdSlot/AdSlot';
import { Footer } from './components/Footer/Footer';
import { LegalModal } from './components/LegalModal/LegalModal';
import { SupportToast } from './components/Support/SupportPrompt';
import styles from './App.module.css';

export function App() {
  const { t, activeRoute } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState(activeRoute?.category || 'all');
  const [legalModalType, setLegalModalType] = useState(null);

  useEffect(() => {
    if (activeRoute?.category) {
      setSelectedCategory(activeRoute.category);
    }
  }, [activeRoute]);

  return (
    <>
      <a href="#contenido-principal" className="skipLink">
        {t.skipLink}
      </a>

      <Header />

      <main id="contenido-principal">
        <Hero />

        <AppCatalog
          apps={apps}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Espacio reservado para publicidad discreta (inactivo por defecto) */}
        <AdSlot slotId="catalogo-inferior" />

        <CategorySection
          categories={categories}
          apps={apps}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <DevelopmentServices />

        <section className="section" aria-label={t.collaboration.sectionAria}>
          <div className="container">
            <div className={styles.communityGrid}>
              <Collaboration />
              <SuggestionForm />
            </div>
          </div>
        </section>

        <About />

        <News />

        <FAQ />

        <Contact />
      </main>

      <Footer onOpenLegal={setLegalModalType} />

      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
      <SupportToast />
    </>
  );
}

export default App;
