
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import { AnimatedListItem } from '../AnimatedListItem';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const SceneNewAutomation: React.FC<SceneProps & Omit<SceneData, 'id' | 'component' | 'cardSetId'>> = ({ isActive, isPreview, title, subtitle, bullets, gradient, media }) => {
  const imageUrl = media?.src || "https://i.imgur.com/eBwFSO2.png";
  const imageAlt = media?.alt || "WhatsForm Automation Flow";
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex items-start justify-center pt-24 sm:pt-32 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-7xl mx-auto w-full px-4">
        <div className="text-center lg:text-left">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
            <p 
              className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400"
              dangerouslySetInnerHTML={{ __html: subtitle }}
            >
            </p>
          </div>
          {bullets && (
            <ul className={`mt-8 space-y-3 text-slate-700 dark:text-slate-300 text-left text-lg sm:text-xl max-w-md mx-auto lg:mx-0 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
                {bullets.map((bullet, index) => (
                    <AnimatedListItem key={index} isActive={isActive} delay={`${300 + index * 250}ms`} iconClassName="text-amber-500 dark:text-yellow-400">
                        {bullet}
                    </AnimatedListItem>
                ))}
            </ul>
          )}
        </div>

        <div className={`w-full relative flex flex-col items-center justify-center h-auto transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '400ms' }}>
          <img
            src={imageUrl}
            alt={imageAlt}
            className="w-full h-auto max-w-lg rounded-lg shadow-2xl border border-slate-200 dark:border-slate-700"
          />
        </div>
      </div>
    </section>
  );
};

export default SceneNewAutomation;
