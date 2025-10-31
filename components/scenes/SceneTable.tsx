import React from 'react';
import { SceneData } from '../../data/sceneData';
import WhiteGlow from '../WhiteGlow';
import { AnimatedTitle } from '../AnimatedTitle';

interface SceneProps {
  isActive: boolean;
  data: {
    headers: string[];
    rows: string[][];
  };
}

const SceneTable: React.FC<SceneProps & Omit<SceneData, 'id' | 'component'>> = ({ isActive, gradient, title, data }) => {
  return (
    <section className={`relative min-h-screen w-full flex flex-col items-center justify-center ${gradient} p-4 sm:p-8 overflow-hidden`}>
      <WhiteGlow />
        
      <div className="relative z-10 flex flex-col w-full max-w-2xl mx-auto">
        <AnimatedTitle 
            as="h2"
            isActive={isActive}
            text={title || ''}
            className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-slate-50 leading-tight mb-8 text-center"
            stagger={80}
            delay={200}
        />
        
        <div className={`w-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md shadow-lg rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{transitionDelay: '400ms'}}>
            <div className="overflow-x-auto">
                <table className="w-full text-left table-fixed">
                    <colgroup>
                        <col className="w-2/5 sm:w-1/3" />
                        <col className="w-3/5 sm:w-2/3" />
                    </colgroup>
                    <thead>
                        <tr className="bg-slate-100/80 dark:bg-slate-900/60">
                            {data.headers.map((header, index) => (
                                <th key={index} className="p-4 text-sm font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className={`border-t border-slate-200 dark:border-slate-700 transition-opacity duration-500 ease-out ${isActive ? 'opacity-100' : 'opacity-0'}`} style={{transitionDelay: `${600 + rowIndex * 250}ms`}}>
                                {row.map((cell, cellIndex) => (
                                    <td key={cellIndex} className={`p-4 text-slate-800 dark:text-slate-200 break-words align-top ${cellIndex === 0 ? 'font-bold' : ''}`}>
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

export default SceneTable;