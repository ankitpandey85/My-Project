
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
}

const logos = [
    { name: 'Kneexpert', src: 'https://web.waflow.in/files/k.png', alt: 'Kneexpert Logo' },
    { name: 'JCAF', src: 'https://web.waflow.in/files/j.png', alt: 'JCAF Logo' },
    { name: 'Dr. Agarwals', src: 'https://web.waflow.in/files/d.png', alt: 'Dr. Agarwals Logo' },
    { name: 'Aditya Birla Capital', src: 'https://web.waflow.in/files/a.png', alt: 'Aditya Birla Capital Logo' },
    { name: 'TVS', src: 'https://web.waflow.in/files/t.png', alt: 'TVS Logo' },
];

const Scene_LogoCloud: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, title, subtitle, gradient }) => {
  return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} text-center overflow-hidden pt-16`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight break-words"
            stagger={80}
            delay={200}
        />
        <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
        </div>
        
        <div className="mt-12 sm:mt-16 w-full">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-8 sm:gap-x-12 sm:gap-y-10">
                {logos.map((logo, index) => (
                    <div 
                        key={logo.name} 
                        className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                        style={{ transitionDelay: `${400 + index * 100}ms` }}
                        title={logo.name}
                    >
                        <img 
                            src={logo.src} 
                            alt={logo.alt} 
                            className="h-10 sm:h-12 md:h-14 object-contain grayscale dark:invert"
                        />
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_LogoCloud;