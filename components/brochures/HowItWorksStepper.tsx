

import React, { useRef, useState, useEffect } from 'react';
import { TargetIcon } from '../icons/TargetIcon';
import { AIIcon } from '../icons/AIIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { UsersIcon } from '../icons/UsersIcon';
import { CalendarCheckIcon } from '../icons/CalendarCheckIcon';

const steps = [
    {
        icon: <TargetIcon className="w-8 h-8" />,
        title: "1. Capture Every Lead",
        description: "Track leads from any source—like Facebook Ads or a QR code—directly into your WhatsApp. Never miss an inquiry again."
    },
    {
        icon: <AIIcon className="w-8 h-8" />,
        title: "2. Qualify with AI",
        description: "An AI assistant engages prospects 24/7, asking initial questions and collecting patient history to qualify them automatically."
    },
    {
        icon: <DripCampaignsIcon className="w-8 h-8" />,
        title: "3. Nurture & Educate",
        description: "Automatically send follow-ups, educational content, and reminders over weeks or months to build trust and keep patients engaged."
    },
    {
        icon: <UsersIcon className="w-8 h-8" />,
        title: "4. Collaborate as a Team",
        description: "Your specialists, doctors, and admin staff can discuss cases, assign tasks, and track progress in a central Team Inbox."
    },
    {
        icon: <CalendarCheckIcon className="w-8 h-8" />,
        title: "5. Convert to Patient",
        description: "When the patient is ready, seamlessly book their consultation, send confirmations, and prepare them for their visit."
    }
];

const visuals = [
    { // Step 1
        content: (
            <div className="p-4 space-y-4 animate-fade-in">
                <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <div className="flex items-start gap-3">
                        <TargetIcon className="w-8 h-8 text-rose-500 flex-shrink-0 mt-1" />
                        <div>
                            <p className="font-bold text-slate-800 dark:text-slate-100">New Lead from Ad Campaign</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Campaign: 'Knee Pain Solutions'</p>
                        </div>
                    </div>
                </div>
                <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/50">
                    <p className="font-bold text-sm text-green-800 dark:text-green-300">Patient Inquiry:</p>
                    <p className="text-sm text-green-900 dark:text-green-200">"Hi, I saw your ad about knee pain and I'm interested in learning more."</p>
                </div>
            </div>
        )
    },
    { // Step 2
        content: (
             <div className="p-4 space-y-4 animate-fade-in">
                <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <AIIcon className="w-8 h-8 text-emerald-500 flex-shrink-0" />
                    <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">AI Assistant is Engaging</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Qualifying lead automatically...</p>
                    </div>
                </div>
                 <div className="p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/50">
                    <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">AI Message:</p>
                    <p className="text-sm text-emerald-900 dark:text-emerald-200">"Thank you for reaching out. To best assist you, could you please upload a recent X-ray and share a brief history of your knee pain?"</p>
                </div>
            </div>
        )
    },
    { // Step 3
        content: (
            <div className="p-4 space-y-4 animate-fade-in">
                <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <DripCampaignsIcon className="w-8 h-8 text-amber-500 flex-shrink-0" />
                    <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">Nurturing Campaign Activated</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Automated follow-ups scheduled.</p>
                    </div>
                </div>
                 <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/50">
                    <p className="font-bold text-sm text-amber-800 dark:text-amber-300">Scheduled for Day 3:</p>
                    <p className="text-sm text-amber-900 dark:text-amber-200">"Hi Rohan, just following up. Here is a video explaining our minimally invasive procedure..."</p>
                </div>
            </div>
        )
    },
    { // Step 4
        content: (
            <div className="p-4 space-y-4 animate-fade-in">
                <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <UsersIcon className="w-8 h-8 text-cyan-500 flex-shrink-0" />
                    <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">Team Collaboration</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Case assigned in Team Inbox.</p>
                    </div>
                </div>
                 <div className="p-3 rounded-lg bg-cyan-100 dark:bg-cyan-900/50 border border-cyan-200 dark:border-cyan-800">
                    <p className="font-bold text-sm text-cyan-800 dark:text-cyan-300">Internal Note:</p>
                    <p className="text-sm text-cyan-900 dark:text-cyan-200">"@DrGupta please review the X-rays for Rohan Sharma. Case seems promising for our new procedure."</p>
                </div>
            </div>
        )
    },
    { // Step 5
        content: (
             <div className="p-4 space-y-4 animate-fade-in">
                <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                    <CalendarCheckIcon className="w-8 h-8 text-green-500 flex-shrink-0" />
                    <div>
                        <p className="font-bold text-slate-800 dark:text-slate-100">Patient Converted</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Consultation booked successfully.</p>
                    </div>
                </div>
                 <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/50 border border-green-200 dark:border-green-800">
                    <p className="font-bold text-sm text-green-800 dark:text-green-300">Appointment Confirmed:</p>
                    <p className="text-sm text-green-900 dark:text-green-200"><strong>Rohan Sharma</strong> with <strong>Dr. Gupta</strong> on Oct 28, 10:00 AM. Reminder sent.</p>
                </div>
            </div>
        )
    }
];

const Step: React.FC<{ data: typeof steps[0], isActive: boolean }> = ({ data, isActive }) => {
    return (
        <div className="flex items-start gap-6">
            <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-emerald-500 text-white scale-105 shadow-lg shadow-emerald-500/20' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                {data.icon}
            </div>
            <div>
                <h3 className={`text-xl font-bold transition-colors duration-300 ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>{data.title}</h3>
                <p className={`mt-1 transition-colors duration-300 ${isActive ? 'text-slate-600 dark:text-slate-400' : 'text-slate-400 dark:text-slate-500'}`}>{data.description}</p>
            </div>
        </div>
    );
};

export const HowItWorksStepper: React.FC = () => {
    const [activeStep, setActiveStep] = useState(0);
    const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = stepRefs.current.indexOf(entry.target as HTMLDivElement);
                        if (index > -1) {
                            setActiveStep(index);
                        }
                    }
                });
            },
            { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
        );

        stepRefs.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => {
            stepRefs.current.forEach(ref => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    return (
        <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-24">
                {steps.map((step, index) => (
                    <div key={index} ref={el => { stepRefs.current[index] = el; }}>
                        <Step data={step} isActive={activeStep === index} />
                    </div>
                ))}
            </div>
            <div className="hidden md:block sticky top-32">
                 <div className="relative w-full h-[36rem] bg-slate-800 rounded-[2.5rem] border-4 border-slate-600 shadow-2xl overflow-hidden p-3">
                    <div className="bg-slate-100 dark:bg-slate-900 w-full h-full rounded-[1.8rem] p-4 flex flex-col">
                        <div className="text-center pb-2 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
                            <h4 key={activeStep} className="font-bold text-slate-800 dark:text-slate-200 animate-fade-in-up">
                                {steps[activeStep].title.substring(3)} {/* Remove number prefix for display */}
                            </h4>
                        </div>
                        <div className="flex-grow mt-4 relative">
                           {visuals.map((visual, index) => (
                                <div
                                    key={index}
                                    className={`absolute inset-0 transition-opacity duration-300 ease-in-out ${activeStep === index ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                                >
                                    {visual.content}
                                </div>
                            ))}
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    );
};