
import React, { useRef, useState, useEffect } from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { BenefitCard } from './common/BenefitCard';
import { FormIcon } from '../icons/FormIcon';
import { AIIcon } from '../icons/AIIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { UsersIcon } from '../icons/UsersIcon';
import { FeatureCard } from './common/FeatureCard';
import EducationWorkflowChart from './EducationWorkflowChart';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { EmailIcon } from '../icons/EmailIcon';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { DocumentIcon } from '../icons/DocumentIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const EducationBrochure: React.FC<BrochureProps> = ({ presentation }) => {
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
        { imageUrl: "https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Boost Enrollment by 30%", description: "Simplify the application process and engage leads instantly on WhatsApp to increase conversion rates." },
        { imageUrl: "https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Reduce Admin Workload by 60%", description: "Automate admissions, fee reminders, and FAQs to free up your administrative staff for more critical tasks." },
        { imageUrl: "https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Increase Student Engagement", description: "Build a stronger campus community with personalized communication, event reminders, and feedback channels." }
    ];

    const beforeState = [
        { icon: <EmailIcon className="w-7 h-7" />, label: "Lost Applications" },
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Unanswered Queries" },
        { icon: <DocumentIcon className="w-7 h-7" />, label: "Manual Document chasing" },
    ];

    return (
        <>
            <HeroSection
                industry="Education"
                title={`The <span class="text-violet-400">Connected Campus</span>, Powered by WhatsApp.`}
                subtitle="Engage prospective students instantly, simplify admissions, and connect your entire campus community on the one app they use every day."
                backgroundImage="https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />

            <Section className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="Is Your Admissions Funnel Leaking Students?"
                    subtitle="Disconnected portals, missed calls, and slow email responses lead to lost applications and a frustrating experience for prospective students."
                />
                <div className="mt-12">
                    <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Unified Student Journey"
                    />
                </div>
            </Section>

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="An All-in-One Platform for Modern Education"
                    subtitle="WhatsForm provides a complete toolkit to modernize communication and streamline administrative processes."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<FormIcon className="w-7 h-7" />}
                        title="Simplified Admissions"
                        text="Collect applications and documents via interactive WhatsApp forms, boosting completion rates and reducing staff workload."
                    />
                    <FeatureCard 
                        icon={<AIIcon className="w-7 h-7" />}
                        title="24/7 AI Admissions Counselor"
                        text="Deploy an AI chatbot to answer common questions about courses, fees, and deadlines, ensuring no potential student is left waiting."
                    />
                    <FeatureCard 
                        icon={<DripCampaignsIcon className="w-7 h-7" />}
                        title="Automated Engagement"
                        text="Nurture prospective students with automated reminders for deadlines, virtual tour invites, and course updates."
                    />
                    <FeatureCard 
                        icon={<UsersIcon className="w-7 h-7" />}
                        title="Unified Parent Communication"
                        text="Manage all parent and student communications in one central Team Inbox for consistent and organized support."
                    />
                </div>
            </Section>

            <Section ref={workflowChartRef} className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="The Seamless Student Journey on WhatsApp"
                    subtitle="Visualize how WhatsForm automates the admissions funnel, from initial inquiry to final enrollment."
                />
                <div className="mt-12">
                    <EducationWorkflowChart isActive={isWorkflowChartVisible} />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle
                    title="Achieve Tangible Results for Your Institution"
                    subtitle="See how educational institutions are leveraging WhatsForm to improve efficiency and student satisfaction."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => <BenefitCard key={index} {...benefit} />)}
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default EducationBrochure;
