
import React, { useState, useEffect, useRef } from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { ChatIcon } from '../icons/ChatIcon';
import { InfoIcon } from '../icons/InfoIcon';
import { ExclamationIcon } from '../icons/ExclamationIcon';
import { UsersIcon } from '../icons/UsersIcon';
import { ClockIcon } from '../icons/ClockIcon';
import { BarChartIcon } from '../icons/BarChartIcon';
import { KanbanIcon } from '../icons/KanbanIcon';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { LinkChainIcon } from '../icons/LinkChainIcon';

interface ColumnItem {
    icon: string;
    text: string;
}

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  data: {
    columns?: { title: string; items: ColumnItem[] }[];
    // For backward compatibility
    left?: { title: string; items: ColumnItem[] };
    right?: { title: string; items: ColumnItem[] };
  };
}

const iconMap: { [key: string]: React.FC<any> } = {
    ChatIcon, InfoIcon, ExclamationIcon, UsersIcon, ClockIcon, BarChartIcon, KanbanIcon, WorkflowIcon, LinkChainIcon
};

const ScrollDownIndicator: React.FC<{ isVisible: boolean }> = ({ isVisible }) => (
  <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
    <div className="animate-bounce bg-white/30 dark:bg-slate-700/50 p-2 rounded-full shadow-lg">
      <svg className="w-6 h-6 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
);


const Column: React.FC<{ title: string; items: ColumnItem[]; isActive: boolean; isColumnActive: boolean; delay: number; color: string }> = ({ title, items, isActive, isColumnActive, delay, color }) => {
    return (
        <div className={`p-4 rounded-xl transition-all duration-300 md:hover:bg-slate-100 md:dark:hover:bg-slate-800/50 md:hover:border-slate-200 md:dark:hover:border-slate-700 border border-transparent ${isColumnActive ? 'bg-slate-100 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700' : ''}`}>
            <div className={`transition-all duration-700 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{transitionDelay: `${delay}ms`}}>
                <h3 className={`text-2xl font-bold mb-6 ${color}`}>{title}</h3>
            </div>
            <ul className="space-y-6">
                {items.map((item, index) => {
                    const Icon = iconMap[item.icon];
                    return (
                        <li key={index} className={`flex items-start space-x-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: `${delay + 200 + index * 150}ms` }}>
                            <div className="flex-shrink-0 w-10 h-10 text-slate-700 dark:text-slate-300">
                                {Icon && <Icon className="w-10 h-10" />}
                            </div>
                            <span className="text-xl font-semibold text-slate-800 dark:text-slate-200">{item.text}</span>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
};

const Scene_TwoColumnLayout: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, data }) => {
  const [activeColumnIndex, setActiveColumnIndex] = useState(0);
  const [overflowStates, setOverflowStates] = useState<boolean[]>([]);
  const [scrolledStates, setScrolledStates] = useState<boolean[]>([]);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  const columns = data.columns || (data.left && data.right ? [data.left, data.right] : []);

  useEffect(() => {
    if (isActive) {
      setActiveColumnIndex(0);
      setScrolledStates(new Array(columns.length).fill(false));
    }
  }, [isActive, columns.length]);

  useEffect(() => {
    const checkOverflow = () => {
      const newOverflowStates = colRefs.current.map(el => el ? el.scrollHeight > el.clientHeight : false);
      setOverflowStates(newOverflowStates);
    };

    const el = colRefs.current[activeColumnIndex];
    if (isActive && el) {
      const checkTimer = setTimeout(checkOverflow, 500); // Let content render
      const scrollTimer = setTimeout(() => {
        if (colRefs.current[activeColumnIndex] && (overflowStates[activeColumnIndex] && !scrolledStates[activeColumnIndex])) {
            colRefs.current[activeColumnIndex]?.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
            setScrolledStates(s => {
                const newS = [...s];
                newS[activeColumnIndex] = true;
                return newS;
            });
        }
      }, 2500);

      return () => {
        clearTimeout(checkTimer);
        clearTimeout(scrollTimer);
      };
    }
  }, [isActive, activeColumnIndex, overflowStates, scrolledStates, columns.length]);

  const gridColsClass = {
      1: 'md:grid-cols-1',
      2: 'md:grid-cols-2',
      3: 'md:grid-cols-3',
      4: 'md:grid-cols-4',
  }[columns.length] || 'md:grid-cols-2';
    
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-20 sm:pt-24 ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
        
      <div className="relative z-10 flex flex-col w-full max-w-5xl mx-auto">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-12 text-center"
            stagger={80}
            delay={200}
        />
        
        <div className="relative pb-8">
             {/* Mobile Slider View */}
            <div className="md:hidden relative">
                <div className="overflow-hidden">
                    <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeColumnIndex * 100}%)` }}>
                        {columns.map((column, index) => (
                             <div key={index} ref={el => { if(el) colRefs.current[index] = el; }} className="w-full flex-shrink-0 px-2 overflow-y-auto scrollbar-hide" style={{maxHeight: '55vh'}}>
                                <Column 
                                    title={column.title} 
                                    items={column.items} 
                                    isActive={isActive && activeColumnIndex === index} 
                                    isColumnActive={isActive && activeColumnIndex === index}
                                    delay={200} 
                                    color="text-sky-500" />
                            </div>
                        ))}
                    </div>
                </div>
                 <ScrollDownIndicator isVisible={overflowStates[activeColumnIndex] && !scrolledStates[activeColumnIndex]} />
                {/* Mobile Pagination */}
                {columns.length > 1 && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-3">
                        {columns.map((_, index) => (
                            <button key={index} onClick={() => setActiveColumnIndex(index)} className={`w-2.5 h-2.5 rounded-full transition-colors ${activeColumnIndex === index ? 'bg-violet-500' : 'bg-slate-300 dark:bg-slate-600'}`} aria-label={`Show column ${index + 1}`} />
                        ))}
                    </div>
                )}
            </div>

            {/* Desktop Grid View */}
            <div className={`hidden md:grid ${gridColsClass} md:gap-12`}>
                {columns.map((column, index) => (
                    <Column 
                        key={index} 
                        title={column.title} 
                        items={column.items} 
                        isActive={isActive} 
                        isColumnActive={false}
                        delay={400 + index * 200} 
                        color="text-sky-500" />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_TwoColumnLayout;
