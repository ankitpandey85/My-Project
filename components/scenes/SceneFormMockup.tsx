

import React, { useState, useEffect } from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { cardSets } from '../../data/cardData';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  cardSetId?: string;
}

const FormField: React.FC<{
  label: string;
  value: string;
  isActive: boolean;
  delay: string;
}> = ({ label, value, isActive, delay }) => {
  return (
    <div className={`mb-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`} style={{ transitionDelay: delay }}>
      <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">{label}</label>
      <div className="w-full bg-white dark:bg-slate-700 rounded-md border border-gray-300 dark:border-slate-600 px-3 py-2 h-10 text-gray-800 dark:text-gray-200 flex items-center">
         <span className={`transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
            {value}
        </span>
      </div>
    </div>
  );
};

const Scene_DeviceMockup: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, cardSetId }) => {
  const forms = cardSets[cardSetId || 'defaultFormSet'] || cardSets['defaultFormSet'];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (isActive && forms.length > 1) {
      const interval = setInterval(() => {
        setActiveIndex(prev => (prev + 1) % forms.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isActive, forms.length]);

  const hasSlider = forms.length > 1;
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="flex flex-col items-center gap-8 max-w-7xl mx-auto z-10 px-4">
        <div className="text-center">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
        </div>

        <div className={`
            relative w-full max-w-sm lg:max-w-md h-[34rem] sm:h-[38rem] lg:h-[42rem] bg-slate-800 rounded-[2.5rem] border-4 border-slate-600 shadow-2xl overflow-hidden
            mx-auto
            transition-all duration-1000 ease-out
            ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}
          `}
          style={{transitionDelay: '150ms'}}
        >
          <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900"></div>
          
          <div className="relative h-full overflow-hidden">
            <div
                className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
                {forms.map((form, index) => (
                    <div key={index} className="w-full h-full flex-shrink-0">
                        <div className="absolute top-0 left-0 w-full h-14 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm flex items-center px-4 z-10 border-b border-gray-200 dark:border-slate-700">
                            <div className="font-semibold text-gray-800 dark:text-gray-200">{form.title}</div>
                        </div>
                        <div className={`relative h-full pt-14 flex flex-col justify-between transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '300ms'}}>
                            <div className="px-4 pt-6 overflow-y-auto scrollbar-hide">
                                <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">{form.title}</h1>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 mb-6">{form.description}</p>
                                {form.fields?.map((field, fieldIndex) => (
                                    <FormField key={fieldIndex} isActive={isActive} delay={`${400 + fieldIndex * 50}ms`} label={field.label} value={field.value}/>
                                ))}
                            </div>
                            <div className="p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-t border-gray-200 dark:border-slate-700">
                                <button className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ${isActive ? 'bg-red-500 scale-100' : 'bg-red-400 scale-95'}`} style={{ transitionDelay: '700ms' }}>
                                    {form.buttonText || 'Submit'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
          </div>
          
          {hasSlider && (
             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
                {forms.map((_, index) => (
                    <button 
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${activeIndex === index ? 'bg-violet-500' : 'bg-slate-400'}`}
                        aria-label={`Go to form ${index + 1}`}
                    />
                ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Scene_DeviceMockup;
