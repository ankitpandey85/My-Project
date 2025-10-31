
import React, { useRef, useState, useEffect } from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { BenefitCard } from './common/BenefitCard';
import { AIIcon } from '../icons/AIIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { ShoppingCartIcon } from '../icons/ShoppingCartIcon';
import { FeatureCard } from './common/FeatureCard';
import EcommerceWorkflowChart from './EcommerceWorkflowChart';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { CommissionIcon } from '../icons/CommissionIcon';
import { EmailOpenIcon } from '../icons/EmailOpenIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const EcommerceBrochure: React.FC<BrochureProps> = ({ presentation }) => {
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
        { imageUrl: "https://images.pexels.com/photos/5632379/pexels-photo-5632379.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Increase Conversion Rate by 25%", description: "Turn chats into checkouts with seamless in-WhatsApp ordering and AI-guided assistance." },
        { imageUrl: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800", title: "Boost Customer Lifetime Value", description: "Use automated campaigns to re-engage customers, upsell products, and build a loyal community." },
        { imageUrl: "https://images.pexels.com/photos/4099235/pexels-photo-4099235.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Improve CSAT Scores", description: "Provide instant, 24/7 support for order tracking and product questions, leading to happier customers." }
    ];

    const beforeState = [
        { icon: <ShoppingCartIcon className="w-7 h-7" />, label: "Abandoned Carts" },
        { icon: <CommissionIcon className="w-7 h-7" />, label: "Marketplace Fees" },
        { icon: <EmailOpenIcon className="w-7 h-7" />, label: "Unread Marketing Emails" },
    ];

    return (
        <>
            <HeroSection
                industry="E-commerce & D2C"
                title={`Your Highest-Converting Channel is <span class="text-violet-400">WhatsApp.</span>`}
                subtitle="Stop losing customers in a leaky funnel. Convert, support, and re-engage shoppers inside WhatsApp—your most profitable channel."
                backgroundImage="https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />

             <Section className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="Is Your Sales Funnel Leaking Revenue?"
                    subtitle="Abandoned carts, high marketplace commissions, and ignored marketing emails are costing your brand. It's time to sell where your customers actually are."
                />
                <div className="mt-12">
                    <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="High-Converting WhatsApp Channel"
                    />
                </div>
            </Section>

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="The Conversational Commerce Toolkit"
                    subtitle="WhatsForm provides everything you need to transform WhatsApp into your most profitable sales channel."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<ShoppingCartIcon className="w-7 h-7" />}
                        title="Commission-Free Ordering"
                        text="Capture orders through smooth, conversational forms that make buying effortless and commission-free."
                    />
                    <FeatureCard 
                        icon={<AIIcon className="w-7 h-7" />}
                        title="AI Cart Recovery"
                        text="Deploy AI chatbots to automatically follow up on abandoned carts, turning lost revenue into sales 24/7."
                    />
                    <FeatureCard 
                        icon={<DripCampaignsIcon className="w-7 h-7" />}
                        title="Automated Upsells & Re-engagement"
                        text="Send personalized follow-ups and promotional campaigns to turn one-time buyers into loyal, repeat customers."
                    />
                    <FeatureCard 
                        icon={<ChatIcon className="w-7 h-7" />}
                        title="5-Star Support Inbox"
                        text="Manage all order inquiries, returns, and support requests from a single Team Inbox for fast, organized service."
                    />
                </div>
            </Section>

            <Section ref={workflowChartRef} className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="The Path from Conversation to Conversion"
                    subtitle="Visualize the seamless customer journey from seeing an ad to completing a purchase, all within WhatsApp."
                />
                <div className="mt-12">
                    <EcommerceWorkflowChart isActive={isWorkflowChartVisible} />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle
                    title="Drive Real Growth for Your Brand"
                    subtitle="See the measurable impact of bringing your e-commerce business inside WhatsApp."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => <BenefitCard key={index} {...benefit} />)}
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default EcommerceBrochure;
