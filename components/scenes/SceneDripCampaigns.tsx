
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const DripMessage: React.FC<{ day: string, message: string, delay: string, isActive: boolean }> = ({ day, message, delay, isActive }) => (
    <div className={`relative pl-8 transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}`} style={{ transitionDelay: delay }}>
        <div className="absolute top-0 left-0 w-8 h-full">
            <div className="w-4 h-4 rounded-full bg-amber-400 border-2 border-white dark:border-slate-800 absolute top-1 -translate-x-1/2 left-1/2"></div>
            <div className="w-0.5 h-full bg-amber-200 dark:bg-amber-800/50 mx-auto"></div>
        </div>
        <p className="font-bold text-amber-600 dark:text-amber-400">{day}</p>
        <div className="mt-1 bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm p-3 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
            <p className="text-slate-700 dark:text-slate-300">{message}</p>
        </div>
    </div>
);

const Scene_Timeline: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden pt-24 sm:pt-32`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />
        
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center max-w-7xl mx-auto z-10 px-4">
        <div className="text-center md:text-left">
           <AnimatedTitle 
              as="h2"
              isActive={isActive}
              text={title || ''}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-md mx-auto md:mx-0 leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
        </div>

        <div className="w-full max-w-sm lg:max-w-md mx-auto">
            <div className="space-y-6">
                <DripMessage isActive={isActive} delay="500ms" day="Day 1: Welcome" message="Thanks for signing up! Here's a quick guide to get you started." />
                <DripMessage isActive={isActive} delay="700ms" day="Day 3: Feature Highlight" message="Did you know you can automate reports? Check out this video..." />
                <DripMessage isActive={isActive} delay="900ms" day="Day 7: Special Offer" message="We noticed you're a power user! Here's 20% off your next upgrade." />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_Timeline;
