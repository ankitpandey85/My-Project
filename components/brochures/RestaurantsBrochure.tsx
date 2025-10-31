
import React, { useRef, useState, useEffect } from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { BenefitCard } from './common/BenefitCard';
import { QrCodeIcon } from '../icons/QrCodeIcon';
import { CalendarIcon } from '../icons/CalendarIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { FeatureCard } from './common/FeatureCard';
import EcommerceWorkflowChart from './EcommerceWorkflowChart';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { CommissionIcon } from '../icons/CommissionIcon';
import { EmailOpenIcon } from '../icons/EmailOpenIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const RestaurantsBrochure: React.FC<BrochureProps> = ({ presentation }) => {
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
        { imageUrl: "https://images.pexels.com/photos/1484516/pexels-photo-1484516.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Save Thousands on Commissions", description: "Take back control from third-party apps and keep 100% of your revenue with direct, commission-free ordering." },
        { imageUrl: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Increase Table Turnover", description: "Reduce no-shows by up to 15% with automated reservation reminders, and streamline ordering for faster service." },
        { imageUrl: "https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Build a Loyal Customer Base", description: "Own your customer data. Send targeted promotions and special offers to drive repeat business on demand." }
    ];
    
    const beforeState = [
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Missed Reservations" },
        { icon: <CommissionIcon className="w-7 h-7" />, label: "30% Commission Fees" },
        { icon: <EmailOpenIcon className="w-7 h-7" />, label: "Ignored Promotions" },
    ];

    return (
        <>
            <HeroSection
                industry="Restaurants"
                title={`Your Direct Channel to <span class="text-violet-400">Diners.</span> Zero Commission.`}
                subtitle="Stop losing profits to third-party apps and missed calls. Manage reservations, orders, and marketing directly on WhatsApp and take back control of your customer relationships."
                backgroundImage="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />
            
            <Section className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="Stop Bleeding Profits. Start Building a Brand."
                    subtitle="The old way of running a restaurant means relying on expensive, disconnected tools that erode your margins and distance you from your customers."
                />
                <div className="mt-12">
                    <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Direct WhatsApp Channel"
                    />
                </div>
            </Section>

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="The All-in-One Toolkit for Modern Restaurants"
                    subtitle="WhatsForm provides everything you need to run a more profitable and efficient restaurant."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<QrCodeIcon className="w-7 h-7" />}
                        title="Commission-Free QR Ordering"
                        text="Let diners order for takeaway or at the table by scanning a simple QR code. Orders go directly to you, commission-free."
                    />
                    <FeatureCard 
                        icon={<CalendarIcon className="w-7 h-7" />}
                        title="Automated Reservations"
                        text="A 24/7 booking assistant that takes reservations via WhatsApp, syncs with your calendar, and sends reminders to reduce no-shows."
                    />
                    <FeatureCard 
                        icon={<DripCampaignsIcon className="w-7 h-7" />}
                        title="Direct Marketing & Loyalty"
                        text="Own your customer list. Send special offers, new menu alerts, and birthday discounts to drive repeat business on demand."
                    />
                    <FeatureCard 
                        icon={<ChatIcon className="w-7 h-7" />}
                        title="Instant Customer Feedback"
                        text="Automatically send a quick feedback form after a meal to gather valuable reviews and improve your service."
                    />
                </div>
            </Section>

            <Section ref={workflowChartRef} className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="From Table QR Code to Kitchen Ticket"
                    subtitle="Visualize the seamless, commission-free ordering process that delights customers and simplifies your operations."
                />
                <div className="mt-12">
                    <EcommerceWorkflowChart isActive={isWorkflowChartVisible} />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle
                    title="Real Results for Your Restaurant"
                    subtitle="See the measurable impact of taking control of your customer relationships on WhatsApp."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => <BenefitCard key={index} {...benefit} />)}
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default RestaurantsBrochure;
