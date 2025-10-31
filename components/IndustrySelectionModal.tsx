import React from 'react';
import { industryCards } from '../data/cardData';
import { Logo } from './icons/Logo';

interface IndustrySelectionModalProps {
  onSelect: (industry: string) => void;
  title: string;
  subtitle: string;
}

const IndustryCard: React.FC<{ name: string; imageUrl: string; onClick: () => void; }> = ({ name, imageUrl, onClick }) => (
  <button
    onClick={onClick}
    className="relative h-40 w-full rounded-xl shadow-lg overflow-hidden group transform transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-violet-500 focus:ring-opacity-75"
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
  </button>
);


const IndustrySelectionModal: React.FC<IndustrySelectionModalProps> = ({ onSelect, title, subtitle }) => {
  return (
    <div className="h-full w-full bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 animate-fade-in overflow-y-auto">
      <div className="max-w-7xl mx-auto p-4 sm:p-8">
        <header className="text-center pt-8 pb-4 sm:pt-12 sm:pb-8">
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50">{title}</h1>
            <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              {subtitle}
            </p>
        </header>
        <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 pb-8">
          {industryCards.map(industry => (
            <IndustryCard 
                key={industry.name} 
                name={industry.name}
                imageUrl={industry.imageUrl}
                onClick={() => onSelect(industry.name)}
            />
          ))}
        </main>
      </div>
    </div>
  );
};

export default IndustrySelectionModal;
