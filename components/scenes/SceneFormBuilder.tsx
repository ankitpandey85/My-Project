
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const FieldButton: React.FC<{ children: React.ReactNode, delay: string, isActive: boolean }> = ({ children, delay, isActive }) => (
    <div className={`bg-white dark:bg-slate-700 p-2 rounded-md shadow text-sm text-slate-700 dark:text-slate-200 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: delay }}>
        {children}
    </div>
);

const Scene_BuilderInterface: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden pt-24 sm:pt-32`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto z-10 px-4">
        <div className="text-center lg:text-left">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-md mx-auto lg:mx-0 leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
        </div>

        <div className={`relative w-full max-w-2xl lg:max-w-3xl h-auto bg-white/50 dark:bg-slate-800/50 backdrop-blur-lg rounded-xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: '150ms'}}>
           <div className="flex h-[28rem] sm:h-[32rem] lg:h-[36rem]">
               <div className="w-1/3 border-r border-slate-200 dark:border-slate-700 bg-slate-100/50 dark:bg-slate-800/50 p-4">
                   <p className="font-bold text-slate-800 dark:text-slate-100 mb-4">फील्ड्स</p>
                   <div className="space-y-3">
                       <FieldButton isActive={isActive} delay="400ms">टेक्स्ट इनपुट</FieldButton>
                       <FieldButton isActive={isActive} delay="500ms">मल्टीपल चॉइस</FieldButton>
                       <FieldButton isActive={isActive} delay="600ms">डेट पिकर</FieldButton>
                       <FieldButton isActive={isActive} delay="700ms">फ़ाइल अपलोड</FieldButton>
                       <FieldButton isActive={isActive} delay="800ms">रेटिंग</FieldButton>
                   </div>
               </div>
               <div className="w-2/3 p-6">
                    <div className="bg-white dark:bg-slate-700/50 rounded-md p-4 mb-4 shadow">
                        <label className="text-sm text-slate-500">पूरा नाम</label>
                        <div className="h-8 mt-1 bg-slate-100 dark:bg-slate-600 rounded"></div>
                    </div>
                     <div className="bg-white dark:bg-slate-700/50 rounded-md p-4 mb-4 shadow">
                        <label className="text-sm text-slate-500">ज़रूरी सेवा</label>
                        <div className="flex space-x-2 mt-2">
                           <div className="h-6 w-1/3 bg-slate-100 dark:bg-slate-600 rounded-full"></div>
                           <div className="h-6 w-1/2 bg-slate-100 dark:bg-slate-600 rounded-full"></div>
                        </div>
                    </div>
                     <div className={`h-12 bg-emerald-500 rounded-md mt-6 flex items-center justify-center text-white font-bold transition-all duration-500 ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '900ms'}}>
                        फ़ॉर्म सेव करें
                     </div>
               </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_BuilderInterface;
