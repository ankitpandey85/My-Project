
import React, { useState, useEffect } from 'react';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { TargetIcon } from '../icons/TargetIcon';
import { AIIcon } from '../icons/AIIcon';
import { CalendarCheckIcon } from '../icons/CalendarCheckIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { UsersIcon } from '../icons/UsersIcon';

// A new component for the feature cards
const FeatureBubble: React.FC<{
    icon: React.ReactNode;
    label: string;
    position: string;
    isVisible: boolean;
    delay: string;
}> = ({ icon, label, position, isVisible, delay }) => (
    <div
        className={`absolute ${position} flex items-center gap-3 p-3 rounded-full bg-white/80 dark:bg-slate-700/80 backdrop-blur-md shadow-lg border border-slate-200 dark:border-slate-600 transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-90'
        }`}
        style={{ transitionDelay: delay }}
    >
        <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center">
            {icon}
        </div>
        <span className="font-bold text-sm text-slate-800 dark:text-slate-100 pr-2">{label}</span>
    </div>
);


export const HealthcareHero: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-teal-950 dark:to-emerald-950 overflow-hidden">
             <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-[50vw] h-[50vw] bg-emerald-200/30 dark:bg-emerald-900/30 rounded-full blur-3xl opacity-50 animate-pulse"></div>
             <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[50vw] h-[50vw] bg-cyan-200/30 dark:bg-cyan-900/30 rounded-full blur-3xl opacity-50 animate-pulse [animation-delay:2s]"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center py-20 sm:py-28">
                {/* Text Content */}
                <div className="text-center md:text-left z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-tight">
                        From First Inquiry to Final Follow-up: The <span className="text-emerald-500">Complete Patient CRM</span> on WhatsApp.
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-xl mx-auto md:mx-0">
                        WhatsForm transforms WhatsApp into a HIPAA-compliant command center for your hospital or clinic. Automate appointments, streamline patient history collection, deliver reports instantly, and manage the entire patient lifecycle—all on the platform they already trust.
                    </p>
                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <a href="https://whatsform.in/signup/" target="_blank" rel="noopener noreferrer" className="inline-block bg-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105">
                            Start Your 14-Day Trial
                        </a>
                         <a href="https://whatsform.in/book-demo/" target="_blank" rel="noopener noreferrer" className="inline-block bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border border-white/30 dark:border-slate-600 text-slate-800 dark:text-white font-bold px-8 py-4 rounded-full shadow-lg hover:bg-white/80 dark:hover:bg-slate-700 transition-all duration-300 transform hover:scale-105">
                            Book a Demo
                        </a>
                    </div>
                </div>

                {/* Visual Content */}
                <div className="relative flex items-center justify-center min-h-[500px] lg:min-h-[600px]">
                    {/* Central Phone Mockup */}
                    <div className={`relative w-72 h-[36rem] bg-slate-800 rounded-[2.5rem] border-4 border-slate-900 dark:border-slate-600 shadow-2xl overflow-hidden p-3 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                        <div className="bg-slate-100 dark:bg-slate-900 w-full h-full rounded-[1.8rem] flex flex-col p-4 space-y-4">
                            <div className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="flex-shrink-0 w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center overflow-hidden"><WhatsAppIcon/></div>
                                <div>
                                    <p className="font-bold text-slate-800 dark:text-slate-100">Rohan Sharma</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">Hi, I'd like to know more...</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
                                <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center overflow-hidden"><AIIcon className="w-6 h-6" /></div>
                                <div>
                                    <p className="font-bold text-slate-800 dark:text-slate-100">WhatsForm AI</p>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">Replying to Rohan...</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature Bubbles */}
                    <FeatureBubble icon={<TargetIcon className="w-6 h-6" />} label="Lead Capture" position="top-0 left-0" isVisible={isVisible} delay="200ms" />
                    <FeatureBubble icon={<AIIcon className="w-6 h-6" />} label="AI Qualification" position="top-12 right-0" isVisible={isVisible} delay="400ms" />
                    <FeatureBubble icon={<CalendarCheckIcon className="w-6 h-6" />} label="Appointment Booking" position="left-[-4rem] top-1/2 -translate-y-8" isVisible={isVisible} delay="600ms" />
                    <FeatureBubble icon={<DocumentIcon className="w-6 h-6" />} label="Report Delivery" position="right-[-3rem] top-1/2 translate-y-8" isVisible={isVisible} delay="800ms" />
                    <FeatureBubble icon={<DripCampaignsIcon className="w-6 h-6" />} label="Post-Op Follow-up" position="bottom-16 left-0" isVisible={isVisible} delay="1000ms" />
                    <FeatureBubble icon={<UsersIcon className="w-6 h-6" />} label="Team Collaboration" position="bottom-4 right-0" isVisible={isVisible} delay="1200ms" />
                </div>
            </div>
        </section>
    );
};