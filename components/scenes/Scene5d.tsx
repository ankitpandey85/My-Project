
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import { iconMap } from '../../data/cardData';
import { AnimatedListItem } from '../AnimatedListItem';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const themeStyles = {
    purple: {
        headerText: 'text-purple-500 dark:text-purple-400',
        border: 'border-purple-200 dark:border-purple-500/30',
        borderL: 'border-l-purple-400',
        iconListItem: 'text-purple-500 dark:text-purple-400',
    },
    green: {
        headerText: 'text-green-500 dark:text-green-400',
        border: 'border-green-200 dark:border-green-500/30',
        borderL: 'border-l-green-400',
        iconListItem: 'text-green-500 dark:text-green-400',
    },
    emerald: {
        headerText: 'text-emerald-600 dark:text-emerald-400',
        border: 'border-emerald-200 dark:border-emerald-500/30',
        borderL: 'border-l-emerald-400',
        iconListItem: 'text-emerald-500 dark:text-emerald-400',
    },
    indigo: {
        headerText: 'text-indigo-500 dark:text-indigo-400',
        border: 'border-indigo-200 dark:border-indigo-500/30',
        borderL: 'border-l-indigo-400',
        iconListItem: 'text-indigo-500 dark:text-indigo-400',
    }
};

type ThemeColor = keyof typeof themeStyles;

const CaseStudyFlowItem: React.FC<{ text: string; icon: React.ReactNode; delay: string; isActive: boolean; themeColor: ThemeColor }> = ({ text, icon, delay, isActive, themeColor }) => {
    const styles = themeStyles[themeColor] || themeStyles.purple;
    return (
        <div className={`flex flex-col items-center text-center transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: delay}}>
            <div className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm rounded-full shadow-lg border-2 ${styles.border} mb-3`}>
              <div className={styles.headerText}>{icon}</div>
            </div>
            <p className="font-bold text-slate-700 dark:text-slate-300 text-sm md:text-base">{text}</p>
        </div>
    );
};

const Scene5d: React.FC<SceneProps & Omit<SceneData, 'id' | 'component' | 'title' | 'subtitle'>> = ({ isActive, isPreview, gradient, caseStudy }) => {
  if (!caseStudy) return null;

  const { customer, achievement, details, flow, quote, cite, themeColor } = caseStudy;
  const styles = themeStyles[themeColor as ThemeColor] || themeStyles.emerald;
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex items-start justify-center pt-24 sm:pt-32 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
      <SceneHeader isActive={isActive} />

      <div className="max-w-6xl w-full mx-auto text-center z-10 flex flex-col px-4">
        <div>
            <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: '150ms'}}>
              <h2 className={`text-sm font-bold uppercase ${styles.headerText} tracking-widest`}>Deep-Dive Case Study</h2>
            </div>
            <AnimatedTitle 
              as="p"
              isActive={isActive}
              text={`${customer}: ${achievement}`}
              className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-slate-50 leading-tight"
              stagger={80}
              delay={250}
            />
        </div>
        <div className={`transition-all duration-1000 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: '400ms'}}>
             <ul className="mt-6 max-w-3xl mx-auto text-left sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 space-y-3 list-inside">
                {details.map((detail, index) => (
                    <AnimatedListItem key={index} isActive={isActive} delay={`${250 + index * 250}ms`} iconClassName={styles.iconListItem}>
                        {detail}
                    </AnimatedListItem>
                ))}
            </ul>
        </div>
        
        <div className={`mt-12 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 w-full transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '200ms'}}>
             {flow.map((step, index) => (
                <CaseStudyFlowItem 
                    key={index}
                    text={step.text}
                    icon={iconMap[step.icon]}
                    delay={`${400 + index * 150}ms`}
                    isActive={isActive}
                    themeColor={themeColor as ThemeColor}
                />
            ))}
        </div>

        <div className={`mt-12 max-w-3xl mx-auto bg-white/40 dark:bg-slate-800/40 backdrop-blur-sm border-l-4 ${styles.borderL} p-6 rounded-r-lg shadow-md transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: '800ms'}}>
            <blockquote className="text-slate-600 dark:text-slate-300 italic text-base md:text-lg">
                {quote}
            </blockquote>
            <cite className="block text-right mt-4 not-italic font-bold text-slate-800 dark:text-slate-100">
                — {cite}
            </cite>
        </div>

      </div>
    </section>
  );
};

export default Scene5d;
