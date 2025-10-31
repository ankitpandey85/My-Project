
import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';
import { iconMap } from '../../data/cardData';

interface ChartBar {
    label: string;
    value: number;
}
interface Criteria {
    icon: string;
    label: string;
}
interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  data: {
    criteria: Criteria[];
    chart: {
        title: string;
        bars: ChartBar[];
    }
  };
}

const Scene_Chart: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, data }) => {
  const maxValue = Math.max(...data.chart.bars.map(b => b.value), 60);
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
            <div className="w-full max-w-md">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 text-center">Filter Criteria</h3>
                <ul className="space-y-6">
                    {data.criteria.map((item, index) => {
                        const Icon = iconMap[item.icon];
                        return (
                            <li key={index} className={`flex items-center space-x-4 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`} style={{ transitionDelay: `${400 + index * 150}ms` }}>
                                <div className="flex-shrink-0 w-12 h-12 text-slate-700 dark:text-slate-300">
                                    {Icon && React.cloneElement(Icon as React.ReactElement<any>, { className: "w-12 h-12" })}
                                </div>
                                <span className="text-2xl font-semibold text-slate-800 dark:text-slate-200">{item.label}</span>
                            </li>
                        )
                    })}
                </ul>
            </div>
            
            <div className={`transition-all duration-700 ease-out w-full max-w-lg ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: '600ms'}}>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 text-center">{data.chart.title}</h3>
                <div className="h-64 bg-slate-100 dark:bg-slate-800/50 p-4 rounded-lg flex items-end justify-around gap-4 sm:gap-8 border border-slate-200 dark:border-slate-700">
                   {data.chart.bars.map((bar, index) => (
                    <div key={bar.label} className="flex flex-col items-center h-full w-full sm:w-24">
                        <div className="flex-grow w-full flex items-end">
                            <div className={`w-full bg-sky-500 rounded-t-md transition-all duration-1000 ease-out`} style={{ height: isActive ? `${(bar.value / maxValue) * 100}%` : '0%', transitionDelay: `${800 + index * 200}ms`}} />
                        </div>
                        <span className="mt-2 text-sm font-semibold text-slate-600 dark:text-slate-300 text-center">{bar.label}</span>
                    </div>
                   ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_Chart;