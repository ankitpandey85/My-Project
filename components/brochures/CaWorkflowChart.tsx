
import React, { useState, useEffect } from 'react';
import { UserIcon } from '../icons/UserIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { CheckmarkIcon } from '../icons/CheckmarkIcon';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

interface CaWorkflowChartProps {
    isActive: boolean;
}

const WorkflowNode: React.FC<{ icon: React.ReactNode; title: string; description: string; isActive: boolean; delay: string; }> = ({ icon, title, description, isActive, delay }) => {
    return (
        <div className={`flex flex-col items-center justify-center text-center p-4 w-48 h-56 flex-shrink-0 transition-all duration-700 ease-out bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`} style={{ transitionDelay: delay }}>
            <div className="flex-shrink-0 w-16 h-16 bg-slate-100 dark:bg-slate-700/50 rounded-full flex items-center justify-center mb-3">
                {icon}
            </div>
            <p className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        </div>
    );
};

const WorkflowConnector: React.FC<{ isActive: boolean; delay: string; }> = ({ isActive, delay }) => {
    const transitionClasses = `transition-transform duration-500 ease-out ${isActive ? 'scale-100' : 'scale-0'}`;

    return (
        <>
            {/* Mobile (Vertical) */}
            <div className={`md:hidden relative h-12 w-0.5 bg-slate-300 dark:bg-slate-700 my-1 ${transitionClasses} origin-top`} style={{ transitionDelay: delay }}>
                <div className={`absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-violet-500 transition-opacity duration-300 delay-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
            </div>
            {/* Desktop (Horizontal) */}
            <div className={`hidden md:block relative flex-1 h-0.5 bg-slate-300 dark:bg-slate-700 mx-2 ${transitionClasses} origin-left`} style={{ transitionDelay: delay }}>
                <div className={`absolute right-[-8px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-b-[6px] border-l-[8px] border-t-transparent border-b-transparent border-l-violet-500 transition-opacity duration-300 delay-300 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
            </div>
        </>
    );
};

const CaWorkflowChart: React.FC<CaWorkflowChartProps> = ({ isActive: isChartActive }) => {
    const [activeStep, setActiveStep] = useState(-1);

    const steps = [
        { icon: <UserIcon className="w-8 h-8 text-violet-500 dark:text-violet-400" />, title: "1. Client", description: "Starts a query on WhatsApp" },
        { icon: <DocumentIcon className="w-8 h-8 text-violet-500 dark:text-violet-400" />, title: "2. Data & Docs", description: "Submits via secure form" },
        { icon: <ChatIcon className="w-8 h-8 text-violet-500 dark:text-violet-400" />, title: "3. Team Inbox", description: "Docs saved; query assigned" },
        { icon: <WhatsAppIcon className="w-8 h-8 text-violet-500 dark:text-violet-400" />, title: "4. Collaboration", description: "Team uses internal notes" },
        { icon: <CheckmarkIcon className="w-8 h-8 text-emerald-500 dark:text-emerald-400" />, title: "5. Resolved", description: "Client notified; task closed" },
    ];
    
    const stepInterval = 1200; // ms between each step appearing

    useEffect(() => {
        if (isChartActive) {
            const timeouts = steps.map((_, index) =>
                setTimeout(() => {
                    setActiveStep(index);
                }, index * stepInterval)
            );
            return () => timeouts.forEach(clearTimeout);
        } else {
            // Reset animation when not visible
            setActiveStep(-1);
        }
    }, [isChartActive, steps.length]);

    return (
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-2 md:gap-0">
            {steps.map((step, index) => (
                <React.Fragment key={index}>
                    <WorkflowNode
                        {...step}
                        isActive={activeStep >= index}
                        delay={'0ms'}
                    />
                    {index < steps.length - 1 && (
                        <WorkflowConnector
                            isActive={activeStep >= index}
                            delay={`${stepInterval / 2}ms`}
                        />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
};

export default CaWorkflowChart;
