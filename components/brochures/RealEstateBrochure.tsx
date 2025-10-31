
import React, { useRef, useState, useEffect } from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { BenefitCard } from './common/BenefitCard';
import { QrCodeIcon } from '../icons/QrCodeIcon';
import { AIIcon } from '../icons/AIIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { CrmIcon } from '../icons/CrmIcon';
import { FeatureCard } from './common/FeatureCard';
import RealEstateWorkflowChart from './RealEstateWorkflowChart';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { EmailOpenIcon } from '../icons/EmailOpenIcon';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { UsersIcon } from '../icons/UsersIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const RealEstateBrochure: React.FC<BrochureProps> = ({ presentation }) => {
    const { scenes } = presentation;
    const caseStudyScene = scenes.find(s => s.caseStudy);
    const ctaScene = scenes.find(s => s.component === 'Scene6');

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


    const benefits = [
        { imageUrl: "https://images.pexels.com/photos/221540/pexels-photo-221540.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Increase Viewings by 30%", description: "Instantly engage and qualify leads on WhatsApp to book more property viewings." },
        { imageUrl: "https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Shorten Sales Cycle", description: "Automate follow-ups and nurturing to move buyers through the pipeline faster." },
        { imageUrl: "https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Never Lose a Lead", description: "With 24/7 AI assistance and seamless CRM integration, every inquiry is captured and tracked." }
    ];

    const beforeState = [
        { icon: <UsersIcon className="w-7 h-7" />, label: "Cold Leads from Portals" },
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Missed Follow-up Calls" },
        { icon: <EmailOpenIcon className="w-7 h-7" />, label: "Delayed Email Responses" },
    ];

    return (
        <>
            <HeroSection
                industry="Real Estate"
                title={`From Listing to Closing, <span class="text-violet-400">at the Speed of Chat.</span>`}
                subtitle="In real estate, speed is everything. Stop juggling cold leads from scattered portals. Capture, nurture, and convert buyers on WhatsApp—the platform where conversations happen instantly."
                backgroundImage="https://images.pexels.com/photos/101808/pexels-photo-101808.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />
            
            <Section className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="Are Cold Leads Costing You Commissions?"
                    subtitle="Traditional lead generation is slow and inefficient. By the time you call a lead from a portal, their interest has already faded."
                />
                <div className="mt-12">
                    <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Instant QR Code Leads"
                    />
                </div>
            </Section>

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="Your High-Performance Real Estate Toolkit"
                    subtitle="WhatsForm gives you the competitive edge to turn inquiries into closed deals with unmatched speed and efficiency."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<QrCodeIcon className="w-7 h-7" />}
                        title="Instant Lead Capture"
                        text="Place QR codes on listings. Buyers scan to get details and book viewings instantly via a WhatsApp form."
                    />
                    <FeatureCard 
                        icon={<AIIcon className="w-7 h-7" />}
                        title="24/7 Virtual Assistant"
                        text="An AI chatbot handles initial inquiries, answers property FAQs, and schedules viewings so you never miss a lead."
                    />
                    <FeatureCard 
                        icon={<DripCampaignsIcon className="w-7 h-7" />}
                        title="Automated Nurturing"
                        text="Automatically send new listings, price updates, and market insights to keep potential buyers engaged."
                    />
                    <FeatureCard 
                        icon={<CrmIcon className="w-7 h-7" />}
                        title="Seamless CRM Sync"
                        text="Every new lead, conversation, and booked viewing is automatically logged in your CRM, ready for your team."
                    />
                </div>
            </Section>

            <Section ref={workflowChartRef} className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="The High-Speed Journey from Lead to Viewing"
                    subtitle="See how WhatsForm captures and qualifies leads in seconds, booking viewings before the competition can even call back."
                />
                <div className="mt-12">
                    <RealEstateWorkflowChart isActive={isWorkflowChartVisible} />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle
                    title="Drive Measurable Results for Your Agency"
                    subtitle="See the impact of moving your sales process to the world's most popular messaging app."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => <BenefitCard key={index} {...benefit} />)}
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default RealEstateBrochure;
