import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';
import {
  applyRouteSeoToHead,
  getRoutePath,
  resolveRouteFromPath,
  SEO_ROUTES,
} from '../lib/seo';

const STORAGE_KEY = 'joapps_lang';

const LanguageContext = createContext(null);

function getInitialState() {
  if (typeof window === 'undefined') {
    return { route: SEO_ROUTES[0], lang: 'es' };
  }
  const match = resolveRouteFromPath(window.location.pathname);
  if (match.lang) {
    return { route: match.route, lang: match.lang };
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') {
      return { route: match.route, lang: saved };
    }
  } catch {
    // ignore storage errors
  }
  return { route: match.route, lang: 'es' };
}

export function LanguageProvider({ children }) {
  const initial = getInitialState();
  const [activeRoute, setActiveRoute] = useState(initial.route);
  const [lang, setLangState] = useState(initial.lang);

  const navigateToRoute = useCallback(
    (route, nextLang = lang) => {
      const targetLang = nextLang === 'en' ? 'en' : 'es';
      const targetPath = getRoutePath(route, targetLang);
      if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      setActiveRoute(route);
      setLangState(targetLang);
      try {
        window.localStorage.setItem(STORAGE_KEY, targetLang);
      } catch {
        // ignore storage errors
      }
    },
    [lang]
  );

  const setLang = useCallback(
    (nextLang) => {
      if (nextLang !== 'es' && nextLang !== 'en') return;
      navigateToRoute(activeRoute, nextLang);
    },
    [activeRoute, navigateToRoute]
  );

  useEffect(() => {
    const onPopState = () => {
      const match = resolveRouteFromPath(window.location.pathname);
      setActiveRoute(match.route);
      if (match.lang) setLangState(match.lang);
      else setLangState('es');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyRouteSeoToHead(activeRoute, lang);
  }, [activeRoute, lang]);

  const t = translations[lang] || translations.es;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, activeRoute, navigateToRoute }}>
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
