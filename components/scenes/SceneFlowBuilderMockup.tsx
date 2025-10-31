

import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { GoogleSheetsIcon } from '../icons/GoogleSheetsIcon';
import { SalesforceIcon } from '../icons/SalesforceIcon';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const FlowNode: React.FC<{
    icon: React.ReactNode;
    title: string;
    delay: string;
    isActive: boolean;
}> = ({ icon, title, delay, isActive }) => {
    return (
        <div className={`flex flex-col items-center transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{transitionDelay: delay}}>
            <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                {icon}
            </div>
            <p className="mt-2 text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300">{title}</p>
        </div>
    );
}

const DottedLine: React.FC<{ delay: string, isActive: boolean }> = ({ delay, isActive }) => {
    return (
        <div className={`flex-1 h-0.5 bg-repeat-x bg-[length:12px_2px] bg-center transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`}
             style={{ backgroundImage: 'linear-gradient(to right, #94a3b8 50%, transparent 50%)', transitionDelay: delay }}>
        </div>
    )
}

const VerticalDottedLine: React.FC<{ delay: string, isActive: boolean }> = ({ delay, isActive }) => {
    return (
        <div className={`w-0.5 h-8 bg-repeat-y bg-[length:2px_12px] bg-center transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`}
             style={{ backgroundImage: 'linear-gradient(to bottom, #94a3b8 50%, transparent 50%)', transitionDelay: delay }}>
        </div>
    );
};


const Scene_WorkflowDiagram: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, subtitle }) => {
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
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={200}
           />
          <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '400ms' }}>
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed" dangerouslySetInnerHTML={{ __html: subtitle || '' }}>
            </p>
          </div>
        </div>

        <div className="w-full max-w-md lg:max-w-xl mx-auto">
            <div className="bg-white/30 dark:bg-slate-800/30 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-lg border border-slate-200 dark:border-slate-700">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
                    <FlowNode isActive={isActive} delay="500ms" icon={<WorkflowIcon className="w-8 h-8 sm:w-10 sm:h-10 text-sky-500 dark:text-sky-400" />} title="फ़ॉर्म जमा हुआ" />
                    
                    <div className="sm:hidden">
                        <VerticalDottedLine isActive={isActive} delay="650ms" />
                    </div>
                    <div className="hidden sm:flex flex-1">
                        <DottedLine isActive={isActive} delay="650ms" />
                    </div>

                    <FlowNode isActive={isActive} delay="800ms" icon={<GoogleSheetsIcon className="w-8 h-8 sm:w-10 sm:h-10" />} title="Google Sheet में जोड़ा गया" />

                    <div className="sm:hidden">
                        <VerticalDottedLine isActive={isActive} delay="950ms" />
                    </div>
                    <div className="hidden sm:flex flex-1">
                        <DottedLine isActive={isActive} delay="950ms" />
                    </div>

                    <FlowNode isActive={isActive} delay="1100ms" icon={<SalesforceIcon className="w-8 h-8 sm:w-10 sm:h-10" />} title="CRM में लीड बनाया गया" />
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_WorkflowDiagram;
