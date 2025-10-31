
import React, { useRef, useState, useEffect } from 'react';
import { SparklesIcon } from '../../icons/SparklesIcon';

interface AutomationStep {
    icon: React.ReactNode;
    title: string;
    description: string;
    ai?: boolean;
}

interface AutomationWorkflowDiagramProps {
    steps: AutomationStep[];
}

const WorkflowNode: React.FC<{ step: AutomationStep; isActive: boolean; }> = ({ step, isActive }) => (
    <div className={`flex flex-col items-center text-center p-4 w-52 flex-shrink-0 transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className={`relative flex-shrink-0 w-24 h-24 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-3 shadow-md transition-all duration-300 ${isActive ? 'border-2 border-violet-500 shadow-violet-500/20 shadow-lg scale-105' : 'border border-slate-200 dark:border-slate-700'}`}>
            {step.icon}
        </div>
        <h4 className="text-base font-bold text-slate-800 dark:text-slate-100">{step.title}</h4>
        {step.ai && <span className="mt-1 text-xs font-semibold bg-violet-100 text-violet-700 dark:bg-violet-900/50 dark:text-violet-300 px-2 py-0.5 rounded-full flex items-center gap-1"><SparklesIcon className="w-3 h-3" /> AI-Powered</span>}
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
    </div>
);

const WorkflowConnector: React.FC<{ isActive: boolean; }> = ({ isActive }) => {
    return (
        <div className="hidden md:flex flex-1 items-center justify-center h-full max-w-[8rem]">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path
                    d="M 0 10 Q 50 10, 100 10"
                    stroke="#cbd5e1"
                    className="dark:stroke-slate-600"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="4 4"
                />
                 <path
                    d="M 0 10 Q 50 10, 100 10"
                    stroke="#8b5cf6"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="100"
                    className="transition-all duration-500 ease-in-out"
                    style={{ strokeDashoffset: isActive ? 0 : 100 }}
                />
            </svg>
        </div>
    );
};

const AutomationWorkflowDiagram: React.FC<AutomationWorkflowDiagramProps> = ({ steps }) => {
    const workflowRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(-1);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                const timeouts = steps.map((_, index) =>
                    setTimeout(() => setActiveStep(index), index * 300)
                );
                return () => timeouts.forEach(clearTimeout);
            }
        }, { threshold: 0.2 });
        
        const currentRef = workflowRef.current;
        if (currentRef) observer.observe(currentRef);
        
        return () => { if (currentRef) observer.unobserve(currentRef); };
    }, [steps.length]);

    return (
        <div ref={workflowRef} className="flex flex-col md:flex-row items-center justify-center w-full gap-0 md:gap-4">
            {steps.map((step, index) => (
                <React.Fragment key={index}>
                    <WorkflowNode 
                        step={step}
                        isActive={activeStep >= index}
                    />
                    {index < steps.length - 1 && (
                        <WorkflowConnector
                            isActive={activeStep >= index}
                        />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};

export default AutomationWorkflowDiagram;
