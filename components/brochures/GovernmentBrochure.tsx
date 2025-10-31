
import React, { useRef, useState, useEffect } from 'react';
import { PresentationData } from '../../data/sceneData';
import { Section } from './common/Section';
import { SectionTitle } from './common/SectionTitle';
import { HeroSection } from './common/HeroSection';
import { TestimonialSection } from './common/TestimonialSection';
import { CtaSection } from './common/CtaSection';
import { BenefitCard } from './common/BenefitCard';
import { FormIcon } from '../icons/FormIcon';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { ShieldIcon } from '../icons/ShieldIcon';
import { FeatureCard } from './common/FeatureCard';
import GovernmentWorkflowChart from './GovernmentWorkflowChart';
import { BeforeAfterDiagram } from './common/BeforeAfterDiagram';
import { PhoneMissedIcon } from '../icons/PhoneMissedIcon';
import { FileCabinetIcon } from '../icons/FileCabinetIcon';
import { UsersIcon } from '../icons/UsersIcon';

interface BrochureProps {
    presentation: PresentationData;
}

const GovernmentBrochure: React.FC<BrochureProps> = ({ presentation }) => {
    const { scenes } = presentation;
    const caseStudyScene = scenes.find(s => s.caseStudy?.customer.includes("CMO"));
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
        { imageUrl: "https://images.pexels.com/photos/7551631/pexels-photo-7551631.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Increase Citizen Engagement", description: "Make public services accessible on WhatsApp, removing barriers and encouraging participation." },
        { imageUrl: "https://images.pexels.com/photos/7841793/pexels-photo-7841793.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Improve Service Delivery Speed", description: "Automate request routing and status updates to resolve citizen issues faster and more efficiently." },
        { imageUrl: "https://images.pexels.com/photos/8199563/pexels-photo-8199563.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Enhance Transparency", description: "Provide a clear, auditable trail for all citizen communications and service requests, building public trust." }
    ];

    const beforeState = [
        { icon: <FileCabinetIcon className="w-7 h-7" />, label: "Long Queues & Paper Forms" },
        { icon: <PhoneMissedIcon className="w-7 h-7" />, label: "Unanswered Phone Calls" },
        { icon: <UsersIcon className="w-7 h-7" />, label: "Disconnected Departments" },
    ];

    return (
        <>
            <HeroSection
                industry="Government & Public Sector"
                title={`Accessible Governance, <span class="text-violet-400">Delivered Instantly.</span>`}
                subtitle="Engage citizens, automate service delivery, and build public trust on the one platform everyone uses."
                backgroundImage="https://images.pexels.com/photos/2893635/pexels-photo-2893635.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            />
            
            <Section className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="Is Bureaucracy Slowing Down Service Delivery?"
                    subtitle="Complex portals, long queues, and siloed departments create a frustrating experience for citizens and inefficiencies for your administration."
                />
                <div className="mt-12">
                    <BeforeAfterDiagram 
                        beforeItems={beforeState}
                        afterLabel="Direct Citizen Service Channel"
                    />
                </div>
            </Section>

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle 
                    title="Digital Governance, Delivered on WhatsApp"
                    subtitle="Bridge the gap between your administration and the public with secure, accessible, and efficient communication tools."
                />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<FormIcon className="w-7 h-7" />}
                        title="Accessible Citizen Services"
                        text="Empower citizens to submit grievances and apply for services via simple WhatsApp forms. No apps to download, no portals to navigate."
                    />
                    <FeatureCard 
                        icon={<WorkflowIcon className="w-7 h-7" />}
                        title="Automated Workflows"
                        text="Route requests to the correct departments, create service tickets, and send automated status updates, creating a clear audit trail."
                    />
                    <FeatureCard 
                        icon={<ChatIcon className="w-7 h-7" />}
                        title="Unified Citizen Inbox"
                        text="Manage all citizen interactions in one shared inbox. Assign tasks between departments and track progress collaboratively."
                    />
                    <FeatureCard 
                        icon={<ShieldIcon className="w-7 h-7" />}
                        title="Secure & Compliant"
                        text="Ensure all communications and document submissions are secure, encrypted, and centrally stored for a complete audit trail."
                    />
                </div>
            </Section>

            <Section ref={workflowChartRef} className="bg-slate-50 dark:bg-slate-800/80">
                <SectionTitle 
                    title="A Transparent & Efficient Citizen Service Workflow"
                    subtitle="See how WhatsForm automates the grievance redressal process, from submission to resolution."
                />
                <div className="mt-12">
                    <GovernmentWorkflowChart isActive={isWorkflowChartVisible} />
                </div>
            </Section>

            <TestimonialSection caseStudyScene={caseStudyScene} />

            <Section className="bg-white dark:bg-slate-900">
                <SectionTitle
                    title="Achieve Key Public Service Goals"
                    subtitle="See the real-world impact of modernizing public service delivery on WhatsApp."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => <BenefitCard key={index} {...benefit} />)}
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default GovernmentBrochure;
