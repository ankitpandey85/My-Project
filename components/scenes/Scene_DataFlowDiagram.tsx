

import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { GoogleSheetsIcon } from '../icons/GoogleSheetsIcon';
import { UserIcon } from '../icons/UserIcon';
import { SendIcon } from '../icons/SendIcon';

interface SceneProps {
  isActive: boolean;
}

const AppScreenRow: React.FC<{ icon: React.ReactNode, title: string, subtitle: string, delay: string, isActive: boolean }> = ({ icon, title, subtitle, delay, isActive }) => (
    <div className={`flex items-center space-x-3 p-2.5 rounded-lg transition-all duration-500 ease-out bg-white/60 dark:bg-slate-700/60 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`} style={{ transitionDelay: delay }}>
        <div className="w-10 h-10 flex-shrink-0 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center">{icon}</div>
        <div className="flex-1 overflow-hidden">
            <p className="font-bold text-slate-800 dark:text-slate-100 truncate text-sm">{title}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{subtitle}</p>
        </div>
    </div>
);

const Scene_DataFlowDiagram: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, title, subtitle }) => {
  return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} p-6 sm:p-8 overflow-hidden pt-16`}>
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

        <div className="relative w-full max-w-md lg:max-w-xl mx-auto flex items-center justify-center h-96">
            {/* Sheet Icon */}
            <div className={`absolute left-0 top-1/2 -translate-y-1/2 transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-90 -translate-x-4'}`} style={{transitionDelay: '400ms'}}>
                <div className="p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <GoogleSheetsIcon className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>
            </div>

            {/* Phone Mockup */}
            <div className={`z-10 relative w-64 h-[32rem] bg-slate-800 rounded-[2rem] border-4 border-slate-600 shadow-2xl overflow-hidden transition-all duration-1000 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: '600ms'}}>
                <div className="absolute inset-0 bg-slate-100 dark:bg-slate-900 p-3 pt-8">
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-800 rounded-b-lg"></div>
                     <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl p-3 h-full overflow-hidden space-y-2">
                        <AppScreenRow isActive={isActive} delay="800ms" icon={<UserIcon className="w-5 h-5 text-slate-500" />} title="Anjali Kumar" subtitle="Status: Approved" />
                        <AppScreenRow isActive={isActive} delay="900ms" icon={<UserIcon className="w-5 h-5 text-slate-500" />} title="Ravi Sharma" subtitle="Status: Pending Review" />
                        <AppScreenRow isActive={isActive} delay="1000ms" icon={<UserIcon className="w-5 h-5 text-slate-500" />} title="Priya Singh" subtitle="Status: Approved" />
                        <AppScreenRow isActive={isActive} delay="1100ms" icon={<UserIcon className="w-5 h-5 text-slate-500" />} title="Suresh Verma" subtitle="Status: Rejected" />
                     </div>
                </div>
            </div>

            {/* Arrow Connector */}
            <div className={`absolute left-24 w-20 h-1 transition-all duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '700ms'}}>
                <div className={`w-full h-full bg-repeat-x bg-[length:10px_2px] bg-center transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`}
             style={{ backgroundImage: 'linear-gradient(to right, #a78bfa 50%, transparent 50%)', transitionDelay: '800ms' }}></div>
             <SendIcon className={`absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-violet-400 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{transitionDelay: '900ms'}}/>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Scene_DataFlowDiagram;