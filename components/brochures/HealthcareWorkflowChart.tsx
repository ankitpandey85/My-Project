

import React, { useState, useEffect } from 'react';
import { FormIcon } from '../icons/FormIcon';
import { CalendarIcon } from '../icons/CalendarIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { UserIcon } from '../icons/UserIcon';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { AIIcon } from '../icons/AIIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';

interface WorkflowChartProps {
    isActive: boolean;
}

const WorkflowNode: React.FC<{ icon: React.ReactNode; title: string; isActive: boolean; }> = ({ icon, title, isActive }) => {
    return (
        <div className={`flex flex-col items-center text-center p-2 w-40 flex-shrink-0 transition-all duration-700 ease-out ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            <div className="flex-shrink-0 w-16 h-16 bg-violet-100 dark:bg-violet-900/50 rounded-full flex items-center justify-center text-violet-500 dark:text-violet-400">{icon}</div>
            <p className="mt-2 text-base font-bold text-slate-800 dark:text-slate-100">{title}</p>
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

const HealthcareWorkflowChart: React.FC<WorkflowChartProps> = ({ isActive: isChartActive }) => {
    const [activeStep, setActiveStep] = useState(-1);

    const steps = [
        { icon: <WhatsAppIcon className="w-8 h-8 text-emerald-500" />, title: "Patient Inquiry" },
        { icon: <AIIcon className="w-8 h-8" />, title: "AI Qualification" },
        { icon: <DripCampaignsIcon className="w-8 h-8" />, title: "Automated Nurturing" },
        { icon: <CalendarIcon className="w-8 h-8" />, title: "Book Appointment" },
        { icon: <UserIcon className="w-8 h-8" />, title: "Consult & Follow-up" },
    ];
    
    const stepInterval = 1000;

    useEffect(() => {
        if (isChartActive) {
            const timeouts = steps.map((_, index) =>
                setTimeout(() => setActiveStep(index), index * stepInterval)
            );
            return () => timeouts.forEach(clearTimeout);
        } else {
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

export default HealthcareWorkflowChart;