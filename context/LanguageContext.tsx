import React, { createContext, useState, useContext, ReactNode, FC } from 'react';
import { translations } from '../translations';

export type Language = 'hi' | 'en' | 'mr' | 'gu' | 'ta';

export const availableLanguages: Record<Language, string> = {
    en: 'English',
    hi: 'हिंदी',
    mr: 'मराठी',
    gu: 'ગુજરાતી',
    ta: 'தமிழ்',
};

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: keyof typeof translations['en']) => string;
  availableLanguages: Record<Language, string>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('hi');

  const t = (key: keyof typeof translations['en']): string => {
    const langKey = language as keyof typeof translations;
    return translations[langKey]?.[key] || translations.en[key];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, availableLanguages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
