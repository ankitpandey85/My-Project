

import React, { useState, useEffect } from 'react';
import { industryCards, IndustryCardData } from '../data/cardData';
import { useLanguage } from '../context/LanguageContext';
import { getIndustriesWithCaseStudies } from '../data';

const IndustryCaseStudyCard: React.FC<{ name: string; imageUrl: string; onClick: () => void; }> = ({ name, imageUrl, onClick }) => (
  <button
    onClick={onClick}
    className="w-full bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex overflow-hidden group h-32"
  >
    <div className="w-1/3 overflow-hidden">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
    </div>
    <div className="w-2/3 p-4 flex flex-col justify-center text-left">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
        <span className="mt-1 text-sm text-violet-600 dark:text-violet-400 font-semibold flex items-center gap-1">
            View Case Study <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
        </span>
    </div>
  </button>
);

const FeaturedCard: React.FC<{ name: string; imageUrl: string; logoUrl: string; tagline: string; onSelect: () => void; }> = ({ name, imageUrl, logoUrl, tagline, onSelect }) => (
    <button onClick={onSelect} className="w-full bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col md:flex-row overflow-hidden group">
        <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
            <img src={imageUrl} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
        </div>
        <div className="md:w-1/2 p-8 flex flex-col justify-center text-left">
            <img src={logoUrl} alt={`${name} Logo`} className="w-40 mb-4 dark:invert"/>
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{name}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400">{tagline}</p>
            <span className="mt-6 text-violet-600 dark:text-violet-400 font-semibold flex items-center gap-2">Read the story <span className="group-hover:translate-x-1 transition-transform">&rarr;</span></span>
        </div>
    </button>
);


interface CaseStudiesPageProps {
  onSelect: (key: string) => void;
  title: string;
  subtitle: string;
}

const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onSelect, title, subtitle }) => {
  const { language } = useLanguage();
  const [cards, setCards] = useState<IndustryCardData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const featuredCaseStudies = [
    { name: 'KneeXpert', key: 'KneeXpert', imageUrl: 'https://images.pexels.com/photos/3992933/pexels-photo-3992933.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', logoUrl: 'https://www.kneexpert.in/files/kneelogo.png', tagline: 'Revolutionizing Orthopedic Patient Care' },
    { name: 'HipXpert', key: 'HipXpert', imageUrl: 'https://images.pexels.com/photos/2280547/pexels-photo-2280547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', logoUrl: 'https://hipxpert.in/wp-content/uploads/2024/05/wlogon.webp', tagline: 'Streamlining Hip Replacement Patient Journeys' },
    { name: 'Sahaj Hospital', key: 'Sahaj Hospital', imageUrl: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', logoUrl: 'https://sahajhospital.com/wp-content/uploads/2024/11/Sahaj-hospital-indore.png.webp', tagline: 'Automating Multi-Speciality Patient Care' },
    { name: 'Eltech', key: 'Eltech', imageUrl: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', logoUrl: 'https://www.eltech.in/assets/images/logo-1.png', tagline: 'Streamlining Industrial Audits & Sales Cycles' },
    { name: 'JCAF', key: 'JCAF', imageUrl: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', logoUrl: 'https://www.jcaf.in/files/JCAF%20LOGO.png', tagline: 'Automating Global Member Management for 5000+ CAs' },
  ];


  useEffect(() => {
    const fetchIndustries = async () => {
      setIsLoading(true);
      const industriesWithStudies = await getIndustriesWithCaseStudies(language as 'hi' | 'en');
      const filteredCards = industryCards.filter(card => industriesWithStudies.includes(card.name));
      setCards(filteredCards);
      setIsLoading(false);
    };
    fetchIndustries();
  }, [language]);

  return (
    <div className="h-full w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in overflow-y-auto">
      <div className="max-w-7xl mx-auto p-4 sm:p-8">
        <header className="text-center pt-8 pb-4 sm:pt-12 sm:pb-8">
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50">{title}</h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              {subtitle}
            </p>
        </header>

        <main className="pb-8 space-y-16">
            <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">Featured Stories</h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {featuredCaseStudies.map(study => (
                        <FeaturedCard key={study.key} {...study} onSelect={() => onSelect(study.key)} />
                    ))}
                </div>
            </section>
            <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">Case Studies by Industry</h2>
                {isLoading ? (
                    <div className="text-center text-slate-500 dark:text-slate-400">Loading case studies...</div>
                ) : cards.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {cards.map(card => (
                            <IndustryCaseStudyCard 
                                key={card.name} 
                                name={card.name}
                                imageUrl={card.imageUrl}
                                onClick={() => onSelect(card.name)}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-slate-500 dark:text-slate-400">No case studies available for the selected language.</div>
                )}
            </section>
        </main>
      </div>
    </div>
  );
};

export default CaseStudiesPage;
