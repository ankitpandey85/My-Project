
import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  isPreview?: boolean;
  data: {
    headers: string[];
    rows: string[][];
  };
}

const Scene_Table: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, isPreview, gradient, title, data }) => {
  const containerClass = isPreview ? 'h-full' : 'min-h-screen';

  return (
    <section className={`relative ${containerClass} w-full flex flex-col items-center justify-start pt-20 sm:pt-24 ${gradient} p-6 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
        
      <div className="relative z-10 flex flex-col w-full max-w-4xl mx-auto">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-8 text-center"
            stagger={80}
            delay={200}
        />
        
        <div className={`w-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md shadow-lg rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{transitionDelay: '400ms'}}>
            <div className="overflow-x-auto horizontal-scrollbar">
                <table className="w-full text-left min-w-[600px]">
                    <thead className="bg-slate-200/50 dark:bg-slate-900/50">
                        <tr>
                            {data.headers.map((header, index) => (
                                <th key={index} className="p-4 text-sm font-bold uppercase text-slate-600 dark:text-slate-300 tracking-wider">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className={`border-t border-slate-200 dark:border-slate-700 last:border-b-0 transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: `${600 + rowIndex * 150}ms`}}>
                                {row.map((cell, cellIndex) => (
                                    <td key={cellIndex} className={`p-4 text-slate-800 dark:text-slate-200 ${cellIndex === 0 ? 'font-semibold' : ''}`}>
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Scene_Table;
