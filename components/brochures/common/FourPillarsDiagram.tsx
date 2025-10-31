import React from 'react';
import { FormIcon } from '../../icons/FormIcon';
import { WorkflowIcon } from '../../icons/WorkflowIcon';
import { SparklesIcon } from '../../icons/SparklesIcon';
import { DocumentIcon } from '../../icons/DocumentIcon';
import { Logo } from '../../icons/Logo';

const PillarNode: React.FC<{ icon: React.ReactNode; title: string; description: string; x: number; y: number; }> = ({ icon, title, description, x, y }) => (
    <g transform={`translate(${x}, ${y})`}>
        <foreignObject x="-100" y="-60" width="200" height="120">
            <div className="flex flex-col items-center text-center p-2 h-full justify-center">
                <div className="w-16 h-16 bg-violet-100 dark:bg-violet-900/50 rounded-xl flex items-center justify-center mb-2 shadow-inner">
                    <div className="text-violet-600 dark:text-violet-400">{icon}</div>
                </div>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{description}</p>
            </div>
        </foreignObject>
    </g>
);

const FourPillarsDiagram: React.FC = () => {
    return (
        <div className="w-full max-w-3xl mx-auto">
            <svg viewBox="0 0 600 600" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.5" />
                    </linearGradient>
                </defs>
                <line x1="150" y1="150" x2="450" y2="450" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="5,5" />
                <line x1="450" y1="150" x2="150" y2="450" stroke="url(#lineGrad)" strokeWidth="2" strokeDasharray="5,5" />

                <circle cx="300" cy="300" r="80" fill="url(#lineGrad)" className="opacity-10 dark:opacity-20" />
                <circle cx="300" cy="300" r="60" className="fill-white dark:fill-slate-800" />
                <foreignObject x="250" y="250" width="100" height="100">
                    <div className="flex flex-col items-center justify-center text-center h-full">
                        <Logo className="h-10 dark:invert" />
                        <p className="text-xs font-bold text-violet-500 dark:text-violet-400 mt-1 tracking-wider">ENGINE</p>
                    </div>
                </foreignObject>

                <PillarNode 
                    x={150} y={150}
                    icon={<FormIcon className="w-8 h-8" />}
                    title="Forms"
                    description="Collect data & documents"
                />
                <PillarNode 
                    x={450} y={150}
                    icon={<WorkflowIcon className="w-8 h-8" />}
                    title="Flows"
                    description="Connect actions visually"
                />
                <PillarNode 
                    x={150} y={450}
                    icon={<SparklesIcon className="w-8 h-8" />}
                    title="Automation"
                    description="Run tasks on autopilot"
                />
                <PillarNode 
                    x={450} y={450}
                    icon={<DocumentIcon className="w-8 h-8" />}
                    title="Records"
                    description="Securely store data & documents"
                />
            </svg>
        </div>
    );
};

export default FourPillarsDiagram;