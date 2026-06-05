import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Check local storage for saved language, default to 'EN'
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('shankar_med_lang') || 'EN';
  });

  useEffect(() => {
    localStorage.setItem('shankar_med_lang', language);
  }, [language]);

  // Translation helper function
  const t = (key) => {
    const langKey = language.toLowerCase(); // 'en' or 'hi'
    return translations[langKey]?.[key] || translations['en']?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
