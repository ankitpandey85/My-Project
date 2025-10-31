
import React from 'react';
import { useLanguage, Language, availableLanguages } from '../context/LanguageContext';
import { Logo } from './icons/Logo';
import WhiteGlow from './WhiteGlow';
import DecorativeBlobs from './DecorativeBlobs';

interface LanguageSelectionPageProps {
  onSelectLanguage: (language: Language) => void;
}

const LanguageCard: React.FC<{ langName: string; nativeName: string; onClick: () => void; }> = ({ langName, nativeName, onClick }) => (
  <button
    onClick={onClick}
    className="relative h-32 sm:h-40 w-full rounded-xl shadow-lg overflow-hidden group transform transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-violet-500 focus:ring-opacity-75 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700"
  >
    <div className="relative h-full p-4 flex flex-col items-center justify-center text-center">
      <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{langName}</h3>
      {langName !== nativeName && <p className="text-lg text-slate-500 dark:text-slate-400">{nativeName}</p>}
    </div>
  </button>
);

const LanguageSelectionPage: React.FC<LanguageSelectionPageProps> = ({ onSelectLanguage }) => {
    const { t } = useLanguage();

    const languageDisplayNames: Record<Language, string> = {
        'en': 'English',
        'hi': 'Hindi',
        'mr': 'Marathi',
        'gu': 'Gujarati',
        'ta': 'Tamil',
    };

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900 text-slate-800 dark:text-slate-200 animate-fade-in p-4">
        <WhiteGlow />
        <DecorativeBlobs isActive={true} />
        <div className="relative z-10 text-center">
            <Logo className="h-12 mx-auto mb-8" />
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50">{t('welcome')}</h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {t('selectYourLanguage')}
            </p>
            <main className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {(Object.keys(availableLanguages) as Language[]).map(langCode => (
                <LanguageCard 
                    key={langCode}
                    langName={languageDisplayNames[langCode]}
                    nativeName={availableLanguages[langCode]}
                    onClick={() => onSelectLanguage(langCode)}
                />
              ))}
            </main>
        </div>
    </div>
  );
};

export default LanguageSelectionPage;