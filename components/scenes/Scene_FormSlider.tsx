
import React, { useState, useEffect } from 'react';
import SceneHeader from '../SceneHeader';
import { cardSets } from '../../data/cardData';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const Scene_FormSlider: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, title, subtitle, cardSetId, gradient }) => {
  const templates = cardSets[cardSetId || 'formTemplates'] || [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isActive && templates.length > 0) {
      const interval = setInterval(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % templates.length);
      }, 4000); // Change slide every 4 seconds
      return () => clearInterval(interval);
    }
  }, [isActive, templates.length]);
  
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} p-6 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="relative z-10 flex flex-col items-center w-full max-w-6xl mx-auto px-4 text-center">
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
        
        <div className={`mt-12 w-full max-w-3xl h-[36rem] sm:h-[42rem] relative transition-opacity duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '300ms' }}>
          <div className="relative w-full h-full overflow-hidden">
            <div
              className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {templates.map((template, index) => (
                <div key={index} className="w-full h-full flex-shrink-0 flex items-center justify-center p-4">
                  {/* Phone Mockup */}
                  <div className="relative w-[18rem] sm:w-80 h-[36rem] sm:h-[40rem] bg-slate-800 rounded-[2.5rem] border-4 border-slate-600 shadow-2xl overflow-hidden">
                    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900">
                      <img src={template.imageUrl} alt={template.title} className="w-full h-full object-cover object-top" />
                    </div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-20"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Pagination */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {templates.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${index === activeIndex ? 'bg-violet-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_FormSlider;
