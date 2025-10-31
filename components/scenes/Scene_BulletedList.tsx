
import React from 'react';
import SceneHeader from '../SceneHeader';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { cardSets } from '../../data/cardData';
import { AnimatedListItem } from '../AnimatedListItem';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
}

const Scene_BulletedList: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title }) => {
  const agendaItems = cardSets['agendaItems'] || [];
  const midPoint = Math.ceil(agendaItems.length / 2);
  const leftItems = agendaItems.slice(0, midPoint);
  const rightItems = agendaItems.slice(midPoint);
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-center ${gradient} p-6 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
        
      <div className="relative z-10 flex flex-col w-full max-w-4xl mx-auto">
        <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`} style={{transitionDelay: '150ms'}}>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-12">{title}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            <ul className="space-y-6">
                {leftItems.map((item, index) => (
                    <li key={item.title} className={`flex items-center space-x-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: `${300 + index * 150}ms` }}>
                        <div className="flex-shrink-0 text-slate-700 dark:text-slate-300 w-8 h-8">
                            {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-8 h-8" })}
                        </div>
                        <span className="text-xl font-semibold text-slate-800 dark:text-slate-200">{item.title}</span>
                    </li>
                ))}
            </ul>
             <ul className="space-y-6">
                {rightItems.map((item, index) => (
                    <li key={item.title} className={`flex items-center space-x-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: `${300 + (index + leftItems.length) * 150}ms` }}>
                        <div className="flex-shrink-0 text-slate-700 dark:text-slate-300 w-8 h-8">
                            {React.cloneElement(item.icon as React.ReactElement<any>, { className: "w-8 h-8" })}
                        </div>
                        <span className="text-xl font-semibold text-slate-800 dark:text-slate-200">{item.title}</span>
                    </li>
                ))}
            </ul>
        </div>
      </div>
    </section>
  );
};

export default Scene_BulletedList;
