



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

const SceneAutomation: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, title, subtitle, cardSetId, gradient }) => {
  const cards = cardSets[cardSetId || 'automation'] || [];
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';
  
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="relative z-10 flex flex-col items-center w-full max-w-7xl mx-auto px-4 text-center">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
            stagger={80}
            delay={200}
         />
        <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
          <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>
        
        <div className={`mt-12 w-full transition-opacity duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
          <div className="flex overflow-x-auto space-x-4 sm:space-x-6 pb-4 -mx-4 px-4 horizontal-scrollbar">
            {cards.map((card, index) => (
              <div 
                key={card.title} 
                className={`flex-shrink-0 w-64 sm:w-72 transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: `${400 + index * 150}ms` }}
              >
                  <div className={`h-full w-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center text-center shadow-lg border border-slate-200 dark:border-slate-700`}>
                      <div className="text-4xl sm:text-5xl mx-auto mb-4">
                          {card.emoji}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">{card.title}</h3>
                      <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">{card.description}</p>
                  </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SceneAutomation;