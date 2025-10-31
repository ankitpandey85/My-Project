import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import MediaDisplay from '../MediaDisplay';
import { ArrowRightIcon } from '../icons/ArrowRightIcon';

interface SceneProps {
  isActive: boolean;
  media?: { src: string; alt?: string; };
  data?: { takeaways: string[]; nextSteps: string; };
}

const Scene_CallToAction: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, title, subtitle, media, data }) => {
  
  // Always use the single-column centered layout
  return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} text-slate-800 dark:text-slate-200 text-center overflow-hidden p-6 sm:p-10 md:p-12`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className="relative z-10 flex flex-col items-center w-full px-6 sm:px-10 lg:px-16">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight break-words"
            stagger={80}
            delay={200}
        />
        <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
          </p>
        </div>
        <div className={`mt-10 transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: '600ms' }}>
            <a 
                href="https://whatsform.in/signup" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105"
            >
                Start Your 14-Day Guided Trial
            </a>
        </div>
      </div>
    </section>
  );
};

export default Scene_CallToAction;
