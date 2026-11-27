import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';

const STORAGE_KEY = 'joapps_lang';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'es';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' || saved === 'es' ? saved : 'es';
  } catch {
    return 'es';
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage);

  function setLang(nextLang) {
    if (nextLang !== 'es' && nextLang !== 'en') return;
    setLangState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignora si el navegador restringe almacenamiento local
    }
  }

  useEffect(() => {
    const t = translations[lang] || translations.es;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
  }, [lang]);

  const t = translations[lang] || translations.es;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage debe utilizarse dentro de LanguageProvider');
  }
  return ctx;
}
