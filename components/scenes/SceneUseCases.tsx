



import React from 'react';
import SceneHeader from '../SceneHeader';
import { cardSets } from '../../data/cardData';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const Scene_CardGrid: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, title, subtitle, cardSetId, gradient }) => {
  const cards = cardSets[cardSetId || 'mainUseCases'] || [];
  const gridCols = cards.length > 6 ? 'xl:grid-cols-4' : 'xl:grid-cols-3';
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  // Special case for agenda with 8 items to look good
  const customGrid = cardSetId === 'agendaItems' ? 'sm:grid-cols-2 lg:grid-cols-4' : `sm:grid-cols-2 lg:grid-cols-3 ${gridCols}`;

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-20 sm:pt-24 ${gradient} overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="relative z-10 flex flex-col items-center w-full text-center px-8 sm:px-10 lg:px-16">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
            stagger={80}
            delay={200}
         />
        <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
          <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>
        
        <div className={`mt-12 w-full transition-opacity duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
          <div className={`grid grid-cols-1 ${customGrid} gap-6`}>
            {cards.map((card, index) => (
              <div 
                key={card.title} 
                className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                  <div className={`relative w-full bg-slate-800 rounded-2xl shadow-lg overflow-hidden group ${card.imageUrl ? 'h-64' : ''}`}>
                      {card.imageUrl ? (
                          <img 
                              src={card.imageUrl} 
                              alt={card.title}
                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                      ) : (
                          <div className="absolute inset-0 w-full h-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-slate-700"></div>
                      )}
                      {card.imageUrl && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>}
                      <div className={`relative h-full p-6 flex flex-col items-center justify-center text-center ${card.imageUrl ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>
                          {(card.emoji || card.icon) && <div className={`${card.imageUrl ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl text-violet-500'} mb-4`}>{card.emoji || card.icon}</div>}
                          <h3 className={`text-lg sm:text-xl font-bold ${card.imageUrl ? 'text-shadow' : ''}`}>{card.title}</h3>
                          <p className={`mt-2 text-sm ${card.imageUrl ? 'opacity-90 transition-opacity duration-300 md:opacity-0 group-hover:opacity-90 text-shadow-sm' : 'opacity-90 dark:text-slate-400'}`}>{card.description}</p>
                      </div>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_CardGrid;