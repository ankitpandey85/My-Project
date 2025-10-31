
import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { cardSets } from '../../data/cardData';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const Scene_AgendaButtons: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, title, cardSetId, gradient }) => {
  const cards = cardSets[cardSetId || 'agendaItems'] || [];
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient || 'bg-slate-100 dark:bg-slate-900'} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />

      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto">
        {title && (
            <AnimatedTitle 
                as="h2"
                isActive={isActive}
                text={title || ''}
                className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-12 text-center"
                stagger={80}
                delay={200}
            />
        )}
        
        <div className={`w-full transition-opacity duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {cards.map((card, index) => (
              <div 
                key={card.title} 
                className={`transition-all duration-500 ease-out transform hover:-translate-y-1.5 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                style={{ transitionDelay: `${400 + index * 75}ms` }}
              >
                  <div className="h-32 w-full bg-slate-600 dark:bg-slate-700 rounded-xl shadow-lg p-4 flex items-center justify-center text-center">
                      <h3 
                        className="text-md font-bold text-white dark:text-slate-50"
                        dangerouslySetInnerHTML={{ __html: card.title }}
                      />
                  </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_AgendaButtons;
