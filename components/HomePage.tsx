
import React, { useState, useEffect } from 'react';
import { industryCards, functionCards, functionalityCards, IndustryCardData } from '../data/cardData';
import { useLanguage } from '../context/LanguageContext';
import MediaLibraryModal from './MediaLibraryModal';
import { EditIcon } from './icons/EditIcon';

interface HomePageProps {
  onSelect: (key: string) => void;
  showFunctions?: boolean;
  title?: string;
  subtitle?: string;
}

const SelectionCard: React.FC<{ 
    name: string; 
    imageUrl: string; 
    onClick: () => void; 
    onEditClick: () => void;
    isEditMode: boolean;
}> = ({ name, imageUrl, onClick, onEditClick, isEditMode }) => (
  <button
    onClick={isEditMode ? onEditClick : onClick}
    className="relative h-40 w-full rounded-xl shadow-lg overflow-hidden group transform transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-violet-500 focus:ring-opacity-75"
    aria-label={isEditMode ? `Edit image for ${name}` : name}
  >
    <img 
      src={imageUrl} 
      alt={name}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
    <div className="relative h-full p-4 flex items-end justify-center text-center">
      <h3 className="text-lg font-bold text-white text-shadow px-2">{name}</h3>
    </div>
    {isEditMode && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
            <div className="p-4 bg-white/80 rounded-full shadow-lg">
                <EditIcon className="w-6 h-6 text-slate-800" />
            </div>
        </div>
    )}
  </button>
);


const HomePage: React.FC<HomePageProps> = ({ 
    onSelect, 
    showFunctions = true,
    title,
    subtitle
}) => {
  const { t } = useLanguage();
  
  const pageTitle = title || t('homeTitle');
  const pageSubtitle = subtitle || t('homeSubtitle');

  const [functionalityData, setFunctionalityData] = useState<IndustryCardData[]>([]);
  const [functionData, setFunctionData] = useState<IndustryCardData[]>([]);
  const [industryData, setIndustryData] = useState<IndustryCardData[]>([]);
  
  const [isEditMode, setIsEditMode] = useState(false);
  const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<{ type: 'functionality' | 'function' | 'industry'; name: string } | null>(null);

  useEffect(() => {
    try {
        const savedFuncCards = localStorage.getItem('home_functionalityCards');
        setFunctionalityData(savedFuncCards ? JSON.parse(savedFuncCards) : functionalityCards);
    
        const savedFunCards = localStorage.getItem('home_functionCards');
        setFunctionData(savedFunCards ? JSON.parse(savedFunCards) : functionCards);

        const savedIndCards = localStorage.getItem('home_industryCards');
        setIndustryData(savedIndCards ? JSON.parse(savedIndCards) : industryCards);
    } catch (error) {
        console.error("Failed to parse card data from localStorage", error);
        setFunctionalityData(functionalityCards);
        setFunctionData(functionCards);
        setIndustryData(industryCards);
    }
  }, []);

  const handleEditClick = (type: 'functionality' | 'function' | 'industry', name: string) => {
    setEditingCard({ type, name });
    setIsMediaLibraryOpen(true);
  };

  const handleImageSelect = (imageUrl: string) => {
    if (!editingCard) return;

    let updater, data, key;
    if (editingCard.type === 'functionality') {
        updater = setFunctionalityData;
        data = functionalityData;
        key = 'home_functionalityCards';
    } else if (editingCard.type === 'function') {
        updater = setFunctionData;
        data = functionData;
        key = 'home_functionCards';
    } else { // industry
        updater = setIndustryData;
        data = industryData;
        key = 'home_industryCards';
    }
    
    const updatedData = data.map(card => card.name === editingCard.name ? { ...card, imageUrl } : card);
    updater(updatedData);
    localStorage.setItem(key, JSON.stringify(updatedData));
    
    setIsMediaLibraryOpen(false);
    setEditingCard(null);
  };

  return (
    <>
        <div className="h-full w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 sm:p-8">
            <header className="text-center pt-8 pb-4 sm:pt-12 sm:pb-8">
                <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50">{pageTitle}</h1>
                <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                {pageSubtitle}
                </p>
                <div className="mt-6 flex justify-center">
                    <button 
                        onClick={() => setIsEditMode(prev => !prev)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold transition-colors duration-300 ${
                            isEditMode 
                                ? 'bg-violet-600 text-white shadow-md' 
                                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                    >
                        <EditIcon className="w-5 h-5" />
                        {isEditMode ? 'Finish Editing' : 'Edit Card Images'}
                    </button>
                </div>
            </header>

            <main className="pb-8">
                <section>
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">By Functionality</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        {functionalityData.map(card => (
                            <SelectionCard 
                                key={card.name} 
                                name={card.name}
                                imageUrl={card.imageUrl}
                                onClick={() => onSelect(card.name)}
                                onEditClick={() => handleEditClick('functionality', card.name)}
                                isEditMode={isEditMode}
                            />
                        ))}
                    </div>
                </section>

                {showFunctions && (
                    <section className="mt-12">
                        <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">{t('byFunction')}</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {functionData.map(card => (
                                <SelectionCard 
                                    key={card.name} 
                                    name={card.name}
                                    imageUrl={card.imageUrl}
                                    onClick={() => onSelect(card.name)}
                                    onEditClick={() => handleEditClick('function', card.name)}
                                    isEditMode={isEditMode}
                                />
                            ))}
                        </div>
                    </section>
                )}

                <section className="mt-12">
                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100 text-center mb-6">{t('byIndustry')}</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
                        {industryData.map(industry => (
                            <SelectionCard 
                                key={industry.name} 
                                name={industry.name}
                                imageUrl={industry.imageUrl}
                                onClick={() => onSelect(industry.name)}
                                onEditClick={() => handleEditClick('industry', industry.name)}
                                isEditMode={isEditMode}
                            />
                        ))}
                    </div>
                </section>
            </main>
        </div>
        </div>
        {isMediaLibraryOpen && (
            <MediaLibraryModal
                isOpen={isMediaLibraryOpen}
                onClose={() => setIsMediaLibraryOpen(false)}
                onSelect={handleImageSelect}
            />
        )}
    </>
  );
};

export default HomePage;
