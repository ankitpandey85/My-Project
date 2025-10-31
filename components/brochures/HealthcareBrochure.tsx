

import React, { useRef, useState, useEffect } from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { CtaSection } from './common/CtaSection';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { EmailIcon } from '../icons/EmailIcon';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { FileCabinetIcon } from '../icons/FileCabinetIcon';

// New Imports
import { HealthcareHero } from './HealthcareHero';
import { HowItWorksStepper } from './HowItWorksStepper';
import { DocumentIcon } from '../icons/DocumentIcon';
import { CalendarIcon } from '../icons/CalendarIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { AIIcon } from '../icons/AIIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { ShieldIcon } from '../icons/ShieldIcon';
import CaseStudySlider from './common/CaseStudySlider';
import { SectionTitle } from './common/SectionTitle';
import { BriefcaseIcon } from '../icons/BriefcaseIcon';
import { HeartPulseIcon } from '../icons/HeartPulseIcon';
import { KanbanIcon } from '../icons/KanbanIcon';
import { ShieldCheckIcon } from '../icons/ShieldCheckIcon';
import { StethoscopeIcon } from '../icons/StethoscopeIcon';
import { UsersIcon } from '../icons/UsersIcon';

interface BrochureProps {
    presentation: PresentationData;
    onCaseStudySelect: (key: string) => void;
}

const healthcareCaseStudies = [
    {
        key: 'KneeXpert',
        logoUrl: 'https://www.kneexpert.in/files/kneelogo.png',
        title: 'How KneeXpert Boosted Patient Conversions by 35%',
        description: "By automating 70% of their workflow, KneeXpert turned WhatsApp into a powerful CRM to nurture patients through a long decision-making process, leading to a tremendous increase in successful treatments.",
        metrics: [
            { value: "35%", label: "Increase in Conversions" },
            { value: "70%", label: "Decrease in Admin Work" },
            { value: "50%", label: "Faster Onboarding" }
        ],
        imageUrl: "https://i.imgur.com/3Z6lP9M.jpg", // Brain MRI from prompt
        logoClass: 'dark:invert',
    },
    {
        key: 'HipXpert',
        logoUrl: 'https://hipxpert.in/wp-content/uploads/2024/05/wlogon.webp',
        title: "HipXpert's Automated Patient Journey",
        description: "HipXpert streamlined the entire hip replacement journey, from initial consultation to post-op care, by centralizing communication and automating workflows on WhatsApp.",
        metrics: [
            { value: "40%", label: "Faster Onboarding" },
            { value: "60%", label: "Less Admin Work" },
            { value: "98%", label: "Patient Satisfaction" }
        ],
        imageUrl: 'https://images.pexels.com/photos/3960032/pexels-photo-3960032.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        logoClass: 'dark:invert',
    },
    {
        key: 'Sahaj Hospital',
        logoUrl: 'https://sahajhospital.com/wp-content/uploads/2024/11/Sahaj-hospital-indore.png.webp',
        title: "Sahaj Hospital's Unified Platform",
        description: "Sahaj Hospital connected all departments—from appointments and lab reports to HR and referrals—on a single WhatsApp platform, creating a seamless experience for patients and staff.",
        metrics: [
            { value: "50%", label: "Less Admin Time" },
            { value: "40%", label: "Faster Booking" },
            { value: "98%", label: "Report Automation" }
        ],
        imageUrl: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        logoClass: '',
    },
];

const UsecaseCard: React.FC<{ icon: React.ReactNode; title: string; text: string; }> = ({ icon, title, text }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 h-full flex flex-col">
        <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center justify-center mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400 text-sm flex-grow">{text}</p>
    </div>
);

const HealthcareBrochure: React.FC<BrochureProps> = ({ presentation, onCaseStudySelect }) => {
    const { scenes } = presentation;
    const ctaScene = scenes.find(s => s.component === 'Scene6' || s.component === 'Scene_CallToAction');

    const beforeState = [
        { icon: <EmailIcon className="w-7 h-7" />, label: "Insecure Email" },
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Missed Appointments" },
        { icon: <FileCabinetIcon className="w-7 h-7" />, label: "Paper Forms & Data Entry" },
    ];

    return (
        <>
            <HealthcareHero />

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle
                    title="The Complete Hospital Operating System"
                    subtitle="Beyond appointments—streamline every facet of your healthcare operations, from internal HR to business development and patient marketing."
                />
                <div className="mt-16 space-y-16">
                    {/* Patient Lifecycle Management */}
                    <div>
                        <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8">Patient Lifecycle Management</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            <UsecaseCard
                                icon={<CalendarIcon className="w-7 h-7" />}
                                title="AI Appointment Booking"
                                text="An AI assistant handles booking inquiries 24/7 across multiple departments, checks doctor availability, and sends automated confirmations and reminders to reduce no-shows."
                            />
                            <UsecaseCard
                                icon={<DocumentIcon className="w-7 h-7" />}
                                title="Instant Lab Report Delivery"
                                text="Securely deliver lab and radiology reports to patients via WhatsApp the moment they are ready, complete with AI-powered explanations for common queries."
                            />
                            <UsecaseCard
                                icon={<HeartPulseIcon className="w-7 h-7" />}
                                title="Post-Discharge Care"
                                text="Automate follow-up communication after a patient is discharged, sending wellness tips, checking on their recovery, and collecting feedback through scheduled drip campaigns."
                            />
                        </div>
                    </div>
                    
                    {/* Growth & Business Development */}
                    <div>
                        <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8">Growth & Business Development</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                           <UsecaseCard
                                icon={<StethoscopeIcon className="w-7 h-7" />}
                                title="Referral Doctor Network"
                                text="Create a dedicated WhatsApp channel for external doctors to refer patients. Automate patient data collection and provide real-time status updates to the referring doctor."
                            />
                            <UsecaseCard
                                icon={<UsersIcon className="w-7 h-7" />}
                                title="Medical Camp Marketing"
                                text="Promote health camps and manage registrations via WhatsApp. Send location details, schedules, and post-camp follow-ups automatically."
                            />
                             <UsecaseCard
                                icon={<ShieldCheckIcon className="w-7 h-7" />}
                                title="TPA & Insurance Queries"
                                text="Automate the collection and submission of documents for mediclaim and insurance queries, speeding up the approval process for patients and reducing administrative burden."
                            />
                        </div>
                    </div>

                    {/* Internal Operations & HR */}
                    <div>
                        <h3 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-8">Internal Operations & HR</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                           <UsecaseCard
                                icon={<BriefcaseIcon className="w-7 h-7" />}
                                title="Staff Onboarding & HR"
                                text="Automate the entire hiring process from application and document collection to scheduling interviews and sending offer letters, all on WhatsApp."
                            />
                            <UsecaseCard
                                icon={<KanbanIcon className="w-7 h-7" />}
                                title="Shift Roster Broadcast"
                                text="Distribute weekly or monthly shift schedules to department groups automatically. Staff can confirm their shifts or request swaps directly in the chat."
                            />
                            <UsecaseCard
                                icon={<ShieldIcon className="w-7 h-7" />}
                                title="NABH Compliance Training"
                                text="Deliver mandatory training modules via video and text on WhatsApp. Automate quizzes to test comprehension and generate completion reports for audits."
                            />
                        </div>
                    </div>
                </div>
            </Section>

            <Section className="bg-slate-50 dark:bg-slate-900">
                <SectionTitle 
                    title="Is Your Practice Stuck in the Past?"
                    subtitle="Relying on a patchwork of email, phone calls, and paper creates bottlenecks, wastes staff time, and leads to a frustrating patient experience."
                />
                <div className="mt-12">
                    <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Unified Patient CRM"
                    />
                </div>
            </Section>
            
            <Section className="bg-white dark:bg-slate-800">
                <SectionTitle
                    title="How It Works: The Automated Patient Journey"
                    subtitle="Follow the seamless path from a potential patient's first inquiry to a confirmed consultation, all managed within WhatsForm."
                />
                <div className="mt-20">
                     <HowItWorksStepper />
                </div>
            </Section>

            <CaseStudySlider slides={healthcareCaseStudies} onCaseStudySelect={onCaseStudySelect} />

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default HealthcareBrochure;