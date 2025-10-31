
import React from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { BenefitCard } from './common/BenefitCard';
import FourPillarsDiagram from './common/FourPillarsDiagram';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { EmailIcon } from '../icons/EmailIcon';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { DocumentIcon } from '../icons/DocumentIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const GeneralBrochure: React.FC<BrochureProps> = ({ presentation }) => {
    const { scenes } = presentation;
    const caseStudyScene = scenes.find(s => s.caseStudy?.customer === "Kneexpert");
    const ctaScene = scenes.find(s => s.component === 'Scene6');

    const benefits = [
        { imageUrl: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Boost Productivity", description: "Automate routine tasks like data collection, lead qualification, and appointment reminders, freeing your team for high-value work." },
        { imageUrl: "https://images.pexels.com/photos/7176319/pexels-photo-7176319.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Enhance Customer Experience", description: "Engage customers on their preferred platform with instant, 24/7 service via AI chatbots and a collaborative team inbox." },
        { imageUrl: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Increase Conversions", description: "Reduce friction in your sales and support funnels with native WhatsApp forms, automated nurturing campaigns, and instant follow-ups." }
    ];

    const beforeState = [
        { icon: <EmailIcon className="w-7 h-7" />, label: "Scattered Chats & Emails" },
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Missed Follow-ups" },
        { icon: <DocumentIcon className="w-7 h-7" />, label: "Manual Data Entry" },
    ];

    return (
        <>
            <HeroSection
                industry="Business"
                title={`Your entire business, now inside <span class="text-violet-400">WhatsApp.</span>`}
                subtitle="Stop juggling scattered apps. WhatsForm is the all-in-one command center to run your sales, support, and operations on the world's most popular messaging app."
                backgroundImage="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />

            <Section className="bg-slate-50 dark:bg-slate-800/80">
                 <SectionTitle 
                    title="Is Your Business Weighed Down by Inefficiency?"
                    subtitle="Relying on a patchwork of different tools for communication and operations creates bottlenecks, wastes time, and leads to a frustrating customer experience."
                />
                <div className="mt-12">
                     <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Unified WhatsApp Hub"
                    />
                </div>
            </Section>
            
            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="The All-in-One Command Center"
                    subtitle="WhatsForm integrates four key pillars into a single, powerful system to automate and streamline your operations."
                />
                <div className="mt-8">
                    <FourPillarsDiagram />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <Section className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle
                    title="Transform Your Operations: See The Results"
                    subtitle="Explore how implementing WhatsForm leads to tangible benefits, enhancing efficiency and customer satisfaction."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => <BenefitCard key={index} {...benefit} />)}
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default GeneralBrochure;
