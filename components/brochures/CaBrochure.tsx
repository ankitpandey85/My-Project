
import React, { useState, useEffect, useRef } from 'react';
import { PresentationData } from '../../data/sceneData';
import CaWorkflowChart from './CaWorkflowChart';
import { HistoryIcon } from '../icons/HistoryIcon';
import { RepeatIcon } from '../icons/RepeatIcon';
import { BroadcastIcon } from '../icons/BroadcastIcon';
import { CalendarIcon } from '../icons/CalendarIcon';
import { KanbanIcon } from '../icons/KanbanIcon';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { FeatureCard } from './common/FeatureCard';
import { GoogleSheetsIcon } from '../icons/GoogleSheetsIcon';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { EmailIcon } from '../icons/EmailIcon';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { FileCabinetIcon } from '../icons/FileCabinetIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const MarketingBenefitCard: React.FC<{ imageUrl: string; icon: React.ReactNode; title: string; text: string; }> = ({ imageUrl, icon, title, text }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden group flex flex-col">
        <div className="h-48 overflow-hidden">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        </div>
        <div className="p-6 flex-grow flex flex-col">
            <div className="text-violet-500 dark:text-violet-400 bg-violet-100 dark:bg-violet-900/50 p-3 rounded-lg mb-4 self-start">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-400 flex-grow">{text}</p>
        </div>
    </div>
);

const CaBrochure: React.FC<BrochureProps> = ({ presentation }) => {
    const { scenes } = presentation;
    const caseStudyScene = scenes.find(s => s.caseStudy);
    const ctaScene = scenes.find(s => s.component === 'Scene_CallToAction');

    const workflowChartRef = useRef<HTMLDivElement>(null);
    const [isWorkflowChartVisible, setIsWorkflowChartVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsWorkflowChartVisible(true);
                    if (workflowChartRef.current) {
                        observer.unobserve(workflowChartRef.current);
                    }
                }
            },
            { root: null, rootMargin: '0px', threshold: 0.5 }
        );

        if (workflowChartRef.current) {
            observer.observe(workflowChartRef.current);
        }

        return () => {
            if (workflowChartRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(workflowChartRef.current);
            }
        };
    }, []);

    const beforeState = [
        { icon: <EmailIcon className="w-7 h-7" />, label: "Endless Email Chains" },
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Manual Follow-up Calls" },
        { icon: <FileCabinetIcon className="w-7 h-7" />, label: "Physical Document Chaos" },
    ];

    return (
        <>
            <HeroSection
                industry="Chartered Accountants"
                title={`Turn Compliance Chaos into <span class="text-violet-400">Billable Hours.</span>`}
                subtitle="Stop chasing documents and drowning in manual follow-ups. Streamline compliance, secure document exchange, and manage client communication—all inside WhatsApp. Free your firm to focus on high-value advisory, not admin."
                backgroundImage="https://images.pexels.com/photos/5926382/pexels-photo-5926382.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />
            
            <Section className="bg-slate-50 dark:bg-slate-800/80">
                 <SectionTitle 
                    title="Is Your Practice Stuck in the Past?"
                    subtitle="Relying on email and phone calls for client management creates bottlenecks, wastes billable hours, and puts sensitive data at risk."
                />
                <div className="mt-12">
                     <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Centralized WhatsApp Hub"
                    />
                </div>
            </Section>
            
            <Section ref={workflowChartRef} className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="From Client Query to Resolution: A Modern Workflow"
                    subtitle="See how WhatsForm transforms client communication into a seamless, auditable, and collaborative process on WhatsApp."
                />
                <div className="mt-12">
                    <CaWorkflowChart isActive={isWorkflowChartVisible} />
                </div>
            </Section>

            <Section className="bg-slate-50 dark:bg-slate-800/80">
                 <SectionTitle 
                    title="Go from Static Spreadsheets to a Live Compliance Hub"
                    subtitle="Instantly turn your GST, TDS, or audit trackers from Google Sheets into a live, searchable app on WhatsApp. Find client status, update records, and collaborate with your team—no more version control issues."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    <div className="md:col-span-1">
                        <FeatureCard 
                            icon={<GoogleSheetsIcon className="w-7 h-7" />}
                            title="Connect Your Sheet"
                            text="Link any Google Sheet—like a GST filing tracker or client compliance list—to WhatsForm with a single click."
                        />
                    </div>
                    <div className="md:col-span-2 rounded-lg shadow-lg overflow-hidden">
                        <img src="https://web.waflow.in/files/sheet_to_system_ca.png" alt="Sheet to System diagram for CAs" className="w-full h-full object-cover dark:brightness-90" />
                    </div>
                </div>
            </Section>
            
            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="Go Beyond Compliance: Grow Your Practice"
                    subtitle="Use WhatsForm's powerful tools to build stronger client relationships and attract new business."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <MarketingBenefitCard 
                        imageUrl="https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        icon={<BroadcastIcon className="w-7 h-7" />}
                        title="Proactive Client Advisory"
                        text="Send crucial tax updates and compliance alerts via WhatsApp broadcasts to build your reputation as a forward-thinking advisor."
                    />
                    <MarketingBenefitCard 
                        imageUrl="https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        icon={<CalendarIcon className="w-7 h-7" />}
                        title="Smart Consultation Booking"
                        text="Let prospective clients book initial consultations or advisory sessions via WhatsApp, synced directly with your calendar. Capture high-value leads without the back-and-forth."
                    />
                    <MarketingBenefitCard 
                        imageUrl="https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                        icon={<KanbanIcon className="w-7 h-7" />}
                        title="Flawless Task Management"
                        text="Assign follow-ups for ITR filings, track client document requests, and manage internal deadlines within your team inbox, ensuring nothing falls through the cracks during tax season."
                    />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default CaBrochure;
