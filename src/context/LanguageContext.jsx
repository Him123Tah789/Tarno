import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { translations } from '../data/translations';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.LANGUAGE, 'en');
    return saved === 'nb' ? 'nb' : 'en';
  });

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LANGUAGE, language);
    document.documentElement.lang = language === 'nb' ? 'nb' : 'en';
  }, [language]);

  const setLanguage = useCallback((lang) => {
    if (lang === 'en' || lang === 'nb') {
      setLanguageState(lang);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'nb' : 'en'));
  }, []);

  const t = useCallback(
    (path, vars = {}) => {
      const keys = path.split('.');
      let current = translations[language] || translations.en;
      for (const k of keys) {
        if (current && Object.prototype.hasOwnProperty.call(current, k)) {
          current = current[k];
        } else {
          // Fallback to English dictionary
          let fallback = translations.en;
          for (const fk of keys) {
            if (fallback && Object.prototype.hasOwnProperty.call(fallback, fk)) {
              fallback = fallback[fk];
            } else {
              return path;
            }
          }
          current = fallback;
          break;
        }
      }
      if (typeof current !== 'string') return path;
      return current.replace(/\{(\w+)\}/g, (_, key) =>
        Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`
      );
    },
    [language]
  );

  const formatDate = useCallback(
    (dateInput, options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }) => {
      if (!dateInput) return '';
      try {
        const d =
          typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)
            ? new Date(`${dateInput}T00:00:00`)
            : new Date(dateInput);
        if (Number.isNaN(d.getTime())) return String(dateInput);
        return new Intl.DateTimeFormat(language === 'nb' ? 'nb-NO' : 'en-GB', options).format(d);
      } catch {
        return String(dateInput);
      }
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, formatDate }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
