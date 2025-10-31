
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
  isPreview?: boolean;
}

const Scene_CallToAction: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle, media, data }) => {
  
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  if (media && data) {
    return (
      <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} text-slate-800 dark:text-slate-200 p-4 sm:p-8 overflow-hidden`}>
        <div className="flex flex-col items-center gap-12 max-w-4xl w-full mx-auto">
          <div className="z-10 text-center">
            <AnimatedTitle
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight break-words"
              stagger={80}
              delay={200}
            />
            <div className={`mt-8 transition-all duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '400ms'}}>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Key Takeaways</h3>
              <ul className="mt-4 space-y-2 text-left max-w-lg mx-auto">
                {data.takeaways.map((item, index) => (
                  <li key={index} className={`flex items-start gap-3 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-3'}`} style={{transitionDelay: `${500 + index * 150}ms`}}>
                    <span className="text-emerald-500 mt-1">✓</span>
                    <span className="text-slate-600 dark:text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`mt-8 bg-slate-100 dark:bg-slate-800/50 rounded-xl p-6 transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '800ms'}}>
              <a href="https://whatsform.in/signup" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0 group-hover:bg-violet-500 group-hover:text-white transition-colors">
                    <ArrowRightIcon className="w-6 h-6" />
                </div>
                <p className="text-slate-700 dark:text-slate-200 font-semibold">{data.nextSteps}</p>
              </a>
            </div>
          </div>
           <div className={`relative z-0 aspect-video w-full max-w-2xl h-auto rounded-2xl shadow-2xl overflow-hidden transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: '300ms' }}>
             <MediaDisplay media={media} isActive={isActive} layout="split" />
           </div>
        </div>
      </section>
    )
  }

  // Fallback to original centered layout
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} text-slate-800 dark:text-slate-200 text-center overflow-hidden pt-24 sm:pt-32`}>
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
