
import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { iconMap } from '../../data/cardData';
import { SendIcon } from '../icons/SendIcon';

interface Step {
    icon: string;
    title: string;
    description: string;
}

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  data: {
    steps: Step[];
    tip: {
        title: string;
        text: string;
    }
  };
}

const Scene_Steps: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, data }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';
  
  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-6 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
        
      <div className="relative z-10 flex flex-col w-full max-w-4xl mx-auto">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-12 text-center"
            stagger={80}
            delay={200}
        />
        
        <div className="flex flex-col items-center gap-12">
            <div className="space-y-8 max-w-2xl w-full">
                {data.steps.map((step, index) => {
                    const Icon = iconMap[step.icon];
                    return (
                        <div key={index} className={`flex items-start space-x-6 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: `${400 + index * 200}ms`}}>
                            <div className="flex-shrink-0 w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 font-bold text-xl">{index + 1}</div>
                            <div className="flex-1">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 text-slate-800 dark:text-slate-200">
                                        {Icon && React.cloneElement(Icon as React.ReactElement<any>, { className: 'w-8 h-8' })}
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">{step.title}</h3>
                                </div>
                                <p className="mt-1 text-lg text-slate-600 dark:text-slate-400">{step.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className={`transition-all duration-700 ease-out max-w-2xl w-full ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{transitionDelay: '800ms'}}>
                <div className="bg-sky-100/70 dark:bg-sky-900/50 border-2 border-sky-300/50 dark:border-sky-500/30 rounded-2xl p-8">
                    <div className="flex items-center gap-3">
                        <SendIcon className="w-8 h-8 text-sky-600 dark:text-sky-400" />
                        <h3 className="text-2xl font-bold text-sky-800 dark:text-sky-200">{data.tip.title}</h3>
                    </div>
                    <p className="mt-3 text-lg text-sky-700 dark:text-sky-300">{data.tip.text}</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_Steps;
