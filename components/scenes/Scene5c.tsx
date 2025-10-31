

import React from 'react';
import { SceneData } from '../../data/sceneData';
import { AnimatedListItem } from '../AnimatedListItem';
import { AnimatedTitle } from '../AnimatedTitle';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { CrmIcon } from '../icons/CrmIcon';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const localIconMap: Record<string, React.ReactNode> = {
    WhatsAppIcon: <WhatsAppIcon className="w-8 h-8 text-green-500" />,
    FormIcon: <DocumentIcon className="w-8 h-8 text-purple-500" />,
    CrmIcon: <CrmIcon className="w-8 h-8 text-purple-500" />,
};

const CaseStudyFlowItem: React.FC<{ text: string; icon: React.ReactNode; delay: string; isActive: boolean; }> = ({ text, icon, delay, isActive }) => {
    return (
        <div className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: delay}}>
            <div className="w-20 h-20 md:w-24 md:h-24 flex items-center justify-center bg-white/60 dark:bg-slate-700/40 backdrop-blur-sm rounded-full shadow-lg ring-1 ring-slate-900/5 mb-3">
              {icon}
            </div>
            <p className="font-bold text-slate-700 dark:text-slate-300 text-sm md:text-base">{text}</p>
        </div>
    );
};


const Scene_CaseStudy: React.FC<SceneProps & Omit<SceneData, 'id' | 'component' | 'title' | 'subtitle'>> = ({ isActive, isPreview, gradient, caseStudy }) => {
  if (!caseStudy) return null;

  const { customer, achievement, details, flow } = caseStudy;
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden`}>
        <div className={`relative w-full max-w-4xl bg-white dark:bg-slate-800 rounded-3xl p-2 sm:p-3 shadow-2xl transition-all duration-700 ease-out ${isActive ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="bg-rose-50/50 dark:bg-slate-800/50 rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden ring-2 ring-purple-400/20">
                <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-gradient-radial from-purple-400/10 via-rose-400/0 to-rose-400/0 animate-spin-slow -z-10"></div>
                <div className="relative z-10">
                    <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '200ms'}}>
                        <h2 className="text-sm font-bold uppercase text-purple-500 dark:text-purple-400 tracking-widest">Deep-Dive Case Study</h2>
                    </div>
                    
                    <AnimatedTitle 
                      as="p"
                      isActive={isActive}
                      text={`${customer}: ${achievement}`}
                      className="mt-4 text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight"
                      stagger={80}
                      delay={300}
                    />

                    <ul className="mt-8 max-w-2xl mx-auto text-left space-y-4 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                      {details.map((detail, index) => (
                        <AnimatedListItem key={index} isActive={isActive} delay={`${500 + index * 200}ms`} iconClassName="text-purple-500 dark:text-purple-400">
                            {detail}
                        </AnimatedListItem>
                      ))}
                    </ul>

                    <div className="mt-12 flex justify-center items-start gap-8 sm:gap-16">
                      {flow.map((step, index) => (
                        <CaseStudyFlowItem 
                            key={index}
                            text={step.text}
                            icon={localIconMap[step.icon]}
                            delay={`${1000 + index * 150}ms`}
                            isActive={isActive}
                        />
                      ))}
                    </div>
                </div>
            </div>
        </div>
         <style>{`
            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .animate-spin-slow {
              animation: spin-slow 20s linear infinite;
            }
            .bg-gradient-radial {
              background-image: radial-gradient(circle, var(--tw-gradient-stops));
            }
        `}</style>
    </section>
  );
};

export default Scene_CaseStudy;