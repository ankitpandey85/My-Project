

import React, { useState, useEffect } from 'react';
import SceneHeader from '../SceneHeader';
import { cardSets, CardData } from '../../data/cardData';
import { SceneData } from '../../data/sceneData';
import { AnimatedListItem } from '../AnimatedListItem';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const Scene5: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, title, subtitle, bullets, cardSetId, gradient }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const cards = cardSets[cardSetId || 'supportPillars'] || [];

  useEffect(() => {
    if (isActive) {
      const interval = 4000; // Time per card, synced with narration
      const timeouts = cards.map((_, index) => {
        return setTimeout(() => {
          setActiveIndex(index);
        }, index * interval);
      });

      return () => {
        timeouts.forEach(clearTimeout);
      };
    } else {
      setActiveIndex(0);
    }
  }, [isActive, cards.length]);
  
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center pt-24 sm:pt-32 ${gradient} overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
      
      <div className="relative z-10 flex flex-col items-center gap-8 lg:gap-12 max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16">
        <div className="text-center">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
            <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
          {bullets && (
            <ul className={`mt-8 space-y-3 text-slate-700 dark:text-slate-300 text-left text-lg sm:text-xl max-w-md mx-auto ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                {bullets.map((bullet, index) => (
                    <AnimatedListItem key={index} isActive={isActive} delay={`${300 + index * 250}ms`} iconClassName="text-blue-500 dark:text-pink-400">
                        {bullet}
                    </AnimatedListItem>
                ))}
            </ul>
          )}
        </div>

        <div className={`w-full relative flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
          <div className="w-full max-w-sm relative h-80 flex items-center justify-center">
            <div className="relative w-[17rem] sm:w-72 h-[21rem] sm:h-80 overflow-hidden rounded-2xl">
                <div
                    className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                >
                    {cards.map((card) => (
                        <div key={card.title} className="w-full h-full flex-shrink-0 p-1">
                             <div className={`h-full w-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-center text-center shadow-lg border border-slate-200 dark:border-slate-700`}>
                                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100/50 dark:bg-pink-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-blue-200/50 dark:border-pink-500/20">
                                    {card.icon}
                                </div>
                                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">{card.title}</h3>
                                <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">{card.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default Scene5;