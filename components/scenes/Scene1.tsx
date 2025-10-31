
import React, { useState, useEffect } from 'react';
import DecorativeBlobs from '../DecorativeBlobs';
import { Logo } from '../icons/Logo';
import { PlusIcon } from '../icons/PlusIcon';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { cardSets } from '../../data/cardData';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const Scene_BrandIntro: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const benefits = cardSets['brandBenefits'] || [];

  useEffect(() => {
    if (isActive && benefits.length > 0) {
      const interval = setInterval(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % benefits.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isActive, benefits.length]);
  
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';
  
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-24 sm:pt-32 ${gradient} text-slate-800 dark:text-slate-200 text-center overflow-hidden`}>
      <WhiteGlow />
      <DecorativeBlobs isActive={isActive} />
        
      <div className="relative z-10 flex flex-col items-center w-full px-8 sm:px-10 lg:px-16">
        <div className="flex items-center justify-center space-x-4 sm:space-x-6">
            <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}`} style={{ transitionDelay: '200ms' }}>
                <Logo className="h-16 sm:h-20" />
            </div>
            <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
                <PlusIcon className="h-8 sm:h-10 text-slate-400 dark:text-slate-500" />
            </div>
            <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}`} style={{ transitionDelay: '600ms' }}>
                <img src="/files/wa.png" alt="WhatsApp Logo" className="h-16 sm:h-20" />
            </div>
        </div>
        
        <AnimatedTitle
          as="h1"
          isActive={isActive}
          text={title || ''}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight max-w-4xl text-shadow mt-8 break-words"
          stagger={80}
          delay={800}
        />

        {subtitle && (
            <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '1200ms' }}>
                <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl" dangerouslySetInnerHTML={{ __html: subtitle }}></p>
            </div>
        )}
        
        <div 
          className={`relative w-full max-w-sm h-48 mt-10 transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} 
          style={{ transitionDelay: '1400ms' }}
        >
          <div className="relative h-full overflow-hidden rounded-2xl">
            <div
              className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {benefits.map((benefit, index) => (
                <div key={index} className="w-full h-full flex-shrink-0 p-1">
                  <div className="h-full w-full bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="mb-2">{benefit.icon}</div>
                    <h3 className="text-md font-bold text-slate-800 dark:text-slate-100">{benefit.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {benefits.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${activeIndex === index ? 'bg-violet-500' : 'bg-slate-300 dark:bg-slate-600'}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_BrandIntro;