
import React, { useRef, useState, useEffect } from 'react';
import { Section } from '../brochures/common/Section';
import { FormIcon } from '../icons/FormIcon';
import WhatsAppFormSlider from '../brochures/common/WhatsAppFormSlider';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { UserIcon } from '../icons/UserIcon';
import { XRayIcon } from '../icons/XRayIcon';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { DoubleQuoteIcon } from '../icons/DoubleQuoteIcon';
import CircularWorkflow from '../brochures/common/CircularWorkflow';
import { FeatureCard } from '../brochures/common/FeatureCard';
import { ClockIcon } from '../icons/ClockIcon';
import { VideoIcon } from '../icons/VideoIcon';
import { SlotRequestIcon } from '../icons/SlotRequestIcon';
import { AIGatherIcon } from '../icons/AIGatherIcon';
import { BookingCalendarIcon } from '../icons/BookingCalendarIcon';
import { AIIcon } from '../icons/AIIcon';
import { CalendarIcon } from '../icons/CalendarIcon';
import { ChatIcon } from '../icons/ChatIcon';
import { SectionTitle } from '../brochures/common/SectionTitle';
import { CtaSection } from '../brochures/common/CtaSection';
import { UsersIcon } from '../icons/UsersIcon';
import { CheckCircleIcon } from '../icons/CheckCircleIcon';
import AutomationWorkflowDiagram from '../brochures/common/AutomationWorkflowDiagram';
import { DatabaseIcon } from '../icons/DatabaseIcon';
import { TargetIcon } from '../icons/TargetIcon';
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { KanbanIcon } from '../icons/KanbanIcon';
import { DollarSignIcon } from '../icons/DollarSignIcon';
import { BriefcaseIcon } from '../icons/BriefcaseIcon';
import { ShieldCheckIcon } from '../icons/ShieldCheckIcon';
import { DownloadIcon } from '../icons/DownloadIcon';
import { HistoryIcon } from '../icons/HistoryIcon';


const kneeXpertData = {
    client: "KneeXpert",
    logoUrl: "https://www.kneexpert.in/files/kneelogo.png",
    websiteUrl: "https://www.kneexpert.in/",
    tagline: "Revolutionizing Orthopedic Patient Care",
    headline: "How KneeXpert Built a Patient Engagement CRM on WhatsApp to Boost Conversions by 35%",
    summary: "Discover how a leading orthopedic clinic transformed its patient journey from chaotic and manual to streamlined and automated by leveraging the full power of the WhatsForm platform on WhatsApp.",
    results: {
        title: "The Results: A Transformation in Efficiency & Conversion",
        metrics: [
            { value: "35%", label: "Increase in Patient Conversions" },
            { value: "80%", label: "Reduction in Manual Follow-up Time" },
            { value: "95%", label: "Patient Engagement Rate" }
        ]
    },
};

const b2bOrthoForms = [
    {
        title: "Partnership Interest Form",
        fields: [
            { label: "Doctor/Hospital Name", value: "Dr. Priya Gupta" },
            { label: "Specialty", value: "Orthopedic Surgery" },
            { label: "City", value: "Pune" },
            { label: "Years of Experience", value: "12" },
        ],
    },
    {
        title: "Full Onboarding Application",
        fields: [
            { label: "Medical Council Reg. No.", value: "MCI-12345" },
            { label: "Upload Registration Certificate", value: "reg_cert.pdf" },
            { label: "Upload ID Proof", value: "id_proof.pdf" },
            { label: "Preferred OT Days", value: "Tuesday, Friday" },
        ],
    }
];

const xRayAutomationSteps = [
    { 
        icon: <XRayIcon />, 
        title: "Patient Sends X-Ray",
        ai: false
    },
    { 
        icon: <DocumentIcon />, 
        title: "System Organizes Case",
        ai: true
    },
     { 
        icon: <UserIcon />, 
        title: "Sent to Specialists",
        ai: false
    },
    { 
        icon: <FormIcon />, 
        title: "Doctors Submit Reports",
        ai: false
    },
    { 
        icon: <WorkflowIcon />, 
        title: "AI Builds\nFinal Report",
        ai: true
    },
    { 
        icon: <WhatsAppIcon />, 
        title: "Report Sent to Patient",
        ai: false
    },
];

const videoConsultationSteps = [
    {
        icon: <SlotRequestIcon />,
        title: "Patient Requests Slot",
        ai: false
    },
    {
        icon: <AIGatherIcon />,
        title: "AI Gathers Details",
        ai: true
    },
    {
        icon: <BookingCalendarIcon />,
        title: "System Books Slot",
        ai: false
    },
    {
        icon: <WhatsAppIcon />,
        title: "Confirmation Sent",
        ai: false
    },
    {
        icon: <ClockIcon />,
        title: "AI Sends Reminders",
        ai: true
    },
    {
        icon: <VideoIcon />,
        title: "Consultation Happens",
        ai: false
    }
];

const otBookingSteps = [
    {
        icon: <UserIcon />,
        title: "Doctor Requests OT Slot",
        ai: false
    },
    {
        icon: <AIIcon />,
        title: "AI Checks Availability",
        ai: true
    },
    {
        icon: <ChatIcon />,
        title: "Request Sent for Approval",
        ai: false
    },
    {
        icon: <CheckCircleIcon />,
        title: "Reception Confirms Slot",
        ai: false
    },
    {
        icon: <WhatsAppIcon />,
        title: "Confirmation Sent to Doctor",
        ai: false
    },
    {
        icon: <BookingCalendarIcon />,
        title: "System Calendar Updated",
        ai: true
    }
];

const campRegistrationSteps = [
    { 
        icon: <UsersIcon />, 
        title: "Patient Registration",
        ai: false
    },
    { 
        icon: <AIIcon />, 
        title: "AI Gathers Details",
        ai: true
    },
     { 
        icon: <CheckCircleIcon />, 
        title: "Slot Confirmed",
        ai: false
    },
    { 
        icon: <WhatsAppIcon />, 
        title: "AI Camp Reminders",
        ai: true
    },
    { 
        icon: <ChatIcon />, 
        title: "Post-Camp Consultation",
        ai: false
    },
    { 
        icon: <DripCampaignsIcon />, 
        title: "Automated Follow-up",
        ai: true
    },
];

const kneeQuizSteps = [
    { 
        icon: <WhatsAppIcon />, 
        title: "Quiz Sent to Patient",
        ai: true
    },
    { 
        icon: <FormIcon />, 
        title: "Patient Takes Quiz",
        ai: false
    },
     { 
        icon: <AIIcon />, 
        title: "AI Analyzes Score",
        ai: true
    },
    { 
        icon: <DatabaseIcon />, 
        title: "Update Patient Record",
        ai: true
    },
    { 
        icon: <ChatIcon />, 
        title: "Send Personalized Feedback",
        ai: true
    },
    { 
        icon: <UserIcon />, 
        title: "Doctor Notified for Review",
        ai: false
    },
];


const partnerOnboardingSteps = [
    { 
        icon: <UsersIcon />, 
        title: "Partner Inquiry",
        ai: false
    },
    { 
        icon: <AIIcon />, 
        title: "AI Qualification",
        ai: true
    },
     { 
        icon: <FormIcon />, 
        title: "Sent Onboarding Form",
        ai: false
    },
    { 
        icon: <ChatIcon />, 
        title: "Internal Team Review",
        ai: false
    },
    { 
        icon: <DocumentIcon />, 
        title: "Agreement Sent & Signed",
        ai: false
    },
    { 
        icon: <DatabaseIcon />, 
        title: "CRM Profile Created",
        ai: true
    },
];

const newJobApplicationSteps = [
    {
        icon: <WhatsAppIcon />,
        title: "Candidate Applies",
        ai: false
    },
    {
        icon: <AIGatherIcon />,
        title: "AI Gathers Details",
        ai: true
    },
    {
        icon: <UsersIcon />,
        title: "HR Team Review",
        ai: false
    },
    {
        icon: <CalendarIcon />,
        title: "Interview Scheduled",
        ai: false
    },
    {
        icon: <ClockIcon />,
        title: "AI Sends Reminders",
        ai: true
    },
    {
        icon: <DocumentIcon />,
        title: "Offer Letter Sent",
        ai: false
    }
];

const leaveApplicationSteps = [
    { 
        icon: <UserIcon />, 
        title: "Employee Requests Leave",
        ai: false
    },
    { 
        icon: <AIGatherIcon />, 
        title: "AI Gathers Details",
        ai: true
    },
     { 
        icon: <ChatIcon />, 
        title: "Manager Approval",
        ai: false
    },
    { 
        icon: <CheckCircleIcon />, 
        title: "Leave Approved",
        ai: false
    },
    { 
        icon: <DatabaseIcon />, 
        title: "Sync with HR System",
        ai: true
    },
    { 
        icon: <DollarSignIcon />, 
        title: "Update Payroll System",
        ai: true
    },
];

const doctorMeetingReportingSteps = [
    {
        icon: <DocumentIcon />,
        title: "Executive Requests Report",
        ai: false
    },
    {
        icon: <DatabaseIcon />,
        title: "System Fetches Doctor Data",
        ai: true
    },
     {
        icon: <AIIcon />,
        title: "AI Generates Meeting Brief",
        ai: true
    },
    {
        icon: <WhatsAppIcon />,
        title: "Brief Sent to Executive",
        ai: false
    },
    {
        icon: <FormIcon />,
        title: "Executive Updates Meeting Notes",
        ai: false
    },
    {
        icon: <DatabaseIcon />,
        title: "CRM Record Updated",
        ai: true
    },
];

const b2bOrthoAutomationSteps = [
    { 
        icon: <UsersIcon className="w-8 h-8 text-violet-500" />, 
        title: "Partner Inquiry via WhatsApp", 
        description: "An external doctor or hospital scans a QR code to express interest in joining the KneeXpert network.",
        ai: false 
    },
    { 
        icon: <AIIcon className="w-8 h-8 text-sky-500" />, 
        title: "AI Gathers Initial Profile", 
        description: "An AI agent automatically engages the prospect, collecting basic details like specialty, location, and experience.",
        ai: true 
    },
    { 
        icon: <FormIcon className="w-8 h-8 text-rose-500" />, 
        title: "Secure Onboarding Form", 
        description: "The prospect receives a secure WhatsApp form to submit credentials and upload required documents like medical licenses.",
        ai: false 
    },
    { 
        icon: <WorkflowIcon className="w-8 h-8 text-amber-500" />, 
        title: "Internal Approval Flow", 
        description: "Submission triggers an internal workflow, notifying the partnership team in a dedicated Team Inbox channel for review.",
        ai: false 
    },
     { 
        icon: <DatabaseIcon className="w-8 h-8 text-emerald-500" />, 
        title: "Profile Creation in CRM", 
        description: "Once approved, the new partner's profile and documents are automatically created and stored in the central database.",
        ai: true 
    },
];

const mediclaimDocsSteps = [
    { icon: <UserIcon />, title: "Patient/Staff Initiates Claim", ai: false },
    { icon: <AIGatherIcon />, title: "AI Sends Document Checklist", ai: true },
    { icon: <FormIcon />, title: "Patient Uploads Documents", ai: false },
    { icon: <AIIcon />, title: "AI Verifies Completeness", ai: true },
    { icon: <DocumentIcon />, title: "System Compiles Case File", ai: true },
    { icon: <ShieldCheckIcon />, title: "File Sent to TPA Desk", ai: false },
];

const patientHistorySteps = [
    { icon: <UserIcon />, title: "Initiate History Collection", ai: false },
    { icon: <AIGatherIcon />, title: "AI Sends Smart History Form", ai: true },
    { icon: <FormIcon />, title: "Patient Submits Data & Docs", ai: false },
    { icon: <DownloadIcon />, title: "System Auto-Downloads Files", ai: true },
    { icon: <AIIcon />, title: "AI Analyzes & Structures Data", ai: true },
    { icon: <DatabaseIcon />, title: "Feed into Patient System", ai: true },
];


const MetricCard: React.FC<{ value: string; label: string; isActive: boolean; delay: string; }> = ({ value, label, isActive, delay }) => (
    <div className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-center transition-all duration-500 ease-out ${isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: delay }}>
        <p className="text-5xl font-bold text-sky-600 dark:text-sky-400">{value}</p>
        <p className="mt-2 text-slate-600 dark:text-slate-400 font-semibold">{label}</p>
    </div>
);

const ProcessSelectorButton: React.FC<{ title: string; description: string; isActive: boolean; onClick: () => void; }> = ({ title, description, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
            isActive
                ? 'bg-white dark:bg-slate-800 border-violet-500 shadow-lg'
                : 'bg-slate-100/50 dark:bg-slate-800/50 border-transparent hover:bg-white/70 dark:hover:bg-slate-700/50 hover:border-violet-300'
        }`}
    >
        <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{description}</p>
    </button>
);

const TabButton: React.FC<{ title: string; isActive: boolean; onClick: () => void }> = ({ title, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-t-lg border-b-2 transition-colors duration-300 ${
            isActive
                ? 'text-violet-600 dark:text-violet-400 border-violet-500'
                : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-800 dark:hover:text-slate-200'
        }`}
    >
        {title}
    </button>
);


const KneeXpertCaseStudy: React.FC = () => {
    const resultsRef = useRef<HTMLDivElement>(null);
    const [isResultsVisible, setIsResultsVisible] = useState(false);

    type Tab = 'patient' | 'bizdev' | 'hr';
    const [activeTab, setActiveTab] = useState<Tab>('patient');

    type Process = 'x-ray' | 'video-consultation' | 'ot-booking' | 'camp-registration' | 'knee-quiz' | 'partner-onboarding' | 'new-job-application' | 'leave-application' | 'doctor-reporting' | 'mediclaim' | 'patient-history';
    const [activeProcess, setActiveProcess] = useState<Process>('x-ray');
    
    const [mobileProcessSelected, setMobileProcessSelected] = useState(false);

    useEffect(() => {
        const observerOptions = { root: null, rootMargin: '0px', threshold: 0.3 };
        const resultsObserver = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsResultsVisible(true); }, observerOptions);
        
        const currentResultsRef = resultsRef.current;
        if (currentResultsRef) resultsObserver.observe(currentResultsRef);

        return () => {
            if (currentResultsRef) resultsObserver.unobserve(currentResultsRef);
        };
    }, []);
    
     useEffect(() => {
        if (activeTab === 'patient') {
            setActiveProcess('x-ray');
        } else if (activeTab === 'bizdev') {
            setActiveProcess('partner-onboarding');
        } else if (activeTab === 'hr') {
            setActiveProcess('new-job-application');
        }
    }, [activeTab]);

    const testimonials = [
        {
            author: "Dr. Vinod Jain",
            title: "Director, KneeXpert",
            quote: "Implementing WhatsForm was a strategic decision that paid dividends in efficiency. The automation of our patient workflow has freed up our administrative staff to focus on what truly matters: patient care and engagement.",
            avatarUrl: "https://i.pravatar.cc/150?img=11"
        },
        {
            author: "Dr. Piyush Mantry",
            title: "Orthopedic Surgeon",
            quote: "As a surgeon, my focus is on clinical outcomes. WhatsForm streamlines the pre-operative process, ensuring I can track the patient's entire pre-operative journey and have all reports organized and accessible.",
            avatarUrl: "https://i.pravatar.cc/150?img=12"
        },
        {
            author: "Dr. Pankaj",
            title: "Lead Physiotherapist",
            quote: "The ability for specialists to submit evaluation reports directly through WhatsApp has been a game-changer. The AI-generated final report gives us a holistic view of the patient's journey instantly.",
            avatarUrl: "https://i.pravatar.cc/150?img=13"
        },
    ];

    const ctaScene = {
        id: "cta-kneexpert",
        component: "Scene_CallToAction",
        title: "Ready to Modernize Your Practice?",
        subtitle: "Engage patients on their preferred app, automate your administrative tasks, and deliver a higher standard of care.",
        narration: "Engage patients on their preferred app, automate your administrative tasks, and deliver a higher standard of care."
    };

    const TestimonialSlider: React.FC<{ testimonials: typeof testimonials }> = ({ testimonials }) => {
        const [activeIndex, setActiveIndex] = useState(0);

        useEffect(() => {
            const interval = setInterval(() => {
                setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
            }, 5000); // Change slide every 5 seconds
            return () => clearInterval(interval);
        }, [testimonials.length]);

        return (
            <div className="relative w-full max-w-3xl mx-auto">
                <div className="relative h-80 sm:h-72 md:h-64 overflow-hidden rounded-2xl">
                    <div
                        className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out"
                        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                    >
                        {testimonials.map((testimonial, index) => (
                            <div key={index} className="w-full h-full flex-shrink-0 p-1">
                                <div className="relative h-full w-full bg-sky-100 dark:bg-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg border border-sky-200 dark:border-slate-700">
                                    <DoubleQuoteIcon className="absolute top-6 left-6 w-10 h-10 text-sky-200 dark:text-sky-900" />
                                    <img src={testimonial.avatarUrl} alt={testimonial.author} className="w-20 h-20 rounded-full mb-4 border-4 border-white dark:border-slate-700 shadow-md" />
                                    <p className="text-md md:text-lg font-medium text-slate-800 dark:text-slate-200 z-10 max-w-xl">"{testimonial.quote}"</p>
                                    <div className="mt-6 z-10">
                                        <p className="font-bold text-slate-900 dark:text-slate-50 text-lg">{testimonial.author}</p>
                                        <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-sky-500 scale-125' : 'bg-slate-300 dark:bg-slate-600 hover:bg-sky-300'}`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        );
    };


    return (
        <>
            {/* Hero Section */}
            <Section className="bg-slate-50 dark:bg-slate-800/80 !pt-12 !pb-16 text-center">
                <a href={kneeXpertData.websiteUrl} target="_blank" rel="noopener noreferrer">
                    <img src={kneeXpertData.logoUrl} alt={`${kneeXpertData.client} Logo`} className="h-16 mx-auto mb-4 dark:invert" />
                </a>
                <p className="font-semibold text-sky-600 dark:text-sky-400">{kneeXpertData.tagline}</p>
                <h1 className="mt-4 text-4xl md:text-5xl font-black text-slate-900 dark:text-white max-w-4xl mx-auto">{kneeXpertData.headline}</h1>
                <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">{kneeXpertData.summary}</p>
            </Section>
            
            {/* Results Section */}
            <Section ref={resultsRef} className="bg-white dark:bg-slate-900">
                <SectionTitle title={kneeXpertData.results.title} />
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    {kneeXpertData.results.metrics.map((metric, index) => (
                        <MetricCard key={metric.label} {...metric} isActive={isResultsVisible} delay={`${index * 200}ms`} />
                    ))}
                </div>
            </Section>

            {/* The Challenge Section */}
            <Section className="bg-sky-50 dark:bg-slate-900">
                <SectionTitle 
                    title="The Challenge: A Long and Leaky Patient Funnel"
                    subtitle="For specialized treatments like knee replacement, the journey from initial inquiry to a patient committing to surgery is long. KneeXpert faced high drop-off rates due to inconsistent follow-ups and a lack of a central system to manage patient engagement over time."
                />
            </Section>
            
            {/* The Solution Section */}
            <Section className="bg-white dark:bg-slate-800/80">
                <SectionTitle 
                    title="The Solution: A Patient Engagement CRM on WhatsApp"
                    subtitle="Instead of a collection of separate tools, WhatsForm provided a single, unified platform to manage the entire patient journey, turning their WhatsApp into a powerful CRM."
                />
            </Section>

             {/* Patient Engagement Engine */}
            <Section className="bg-slate-50 dark:bg-slate-900">
                <SectionTitle
                    title="The Patient Engagement Engine"
                    subtitle="WhatsForm provided a complete toolkit to manage the entire patient lifecycle, build trust, and increase conversions."
                />
                 <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <FeatureCard 
                        icon={<TargetIcon className="w-7 h-7" />}
                        title="Lead Source Tracking"
                        text="Know exactly which social media ads are driving inquiries, allowing for optimized marketing spend and clear ROI."
                    />
                    <FeatureCard 
                        icon={<DripCampaignsIcon className="w-7 h-7" />}
                        title="Automated Nurturing"
                        text="Keep prospective patients engaged with automated follow-ups, educational content, and timely reminders."
                    />
                    <FeatureCard 
                        icon={<UsersIcon className="w-7 h-7" />}
                        title="Internal Collaboration Hub"
                        text="Specialists and admin staff discuss cases, assign internal tasks, and track evaluation status in a central hub."
                    />
                    <FeatureCard 
                        icon={<KanbanIcon className="w-7 h-7" />}
                        title="Complete Status Tracking"
                        text="Gain full visibility into every patient's progress, from 'X-Ray Received' to 'Report Sent' and 'Consultation Booked'."
                    />
                </div>
            </Section>

            {/* Automation Section */}
            <Section className="bg-white dark:bg-slate-800/80">
                 <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">Process Automation on WhatsApp</h2>
                    <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">These automated workflows form the backbone of KneeXpert's engagement engine, ensuring no patient is left behind and every step is tracked.</p>
                </div>
                 <div className="mt-8 border-b border-slate-200 dark:border-slate-700 flex justify-center">
                    <TabButton title="Patient Engagement" isActive={activeTab === 'patient'} onClick={() => setActiveTab('patient')} />
                    <TabButton title="Business Development" isActive={activeTab === 'bizdev'} onClick={() => setActiveTab('bizdev')} />
                    <TabButton title="HR" isActive={activeTab === 'hr'} onClick={() => setActiveTab('hr')} />
                </div>
                 <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
                    <div className={`lg:col-span-1 space-y-4 lg:sticky top-24 ${mobileProcessSelected ? 'hidden lg:block' : 'block'}`}>
                        <h3 className="text-2xl font-bold text-center mb-6 lg:hidden">Select a process to view:</h3>
                        {activeTab === 'patient' && (
                            <>
                                <ProcessSelectorButton title="X-Ray Evaluation" description="Automated analysis of patient X-rays and specialist reports." isActive={activeProcess === 'x-ray'} onClick={() => { setActiveProcess('x-ray'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Video Consultation Booking" description="Seamless appointment booking for patients and doctors." isActive={activeProcess === 'video-consultation'} onClick={() => { setActiveProcess('video-consultation'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Camp Registration" description="Automated registration, consultation, and follow-up for health camps." isActive={activeProcess === 'camp-registration'} onClick={() => { setActiveProcess('camp-registration'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Knee Health Quiz" description="Engage patients and assess their status via automated quizzes." isActive={activeProcess === 'knee-quiz'} onClick={() => { setActiveProcess('knee-quiz'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Patient History Collection" description="Automate collection of patient history and documents via WhatsApp." isActive={activeProcess === 'patient-history'} onClick={() => { setActiveProcess('patient-history'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Mediclaim Docs Collection" description="Automate collection of insurance documents from patients." isActive={activeProcess === 'mediclaim'} onClick={() => { setActiveProcess('mediclaim'); setMobileProcessSelected(true); }} />
                            </>
                        )}
                        {activeTab === 'bizdev' && (
                            <>
                                <ProcessSelectorButton title="Partner Onboarding" description="B2B tie-ups with Orthopedicians and hospitals." isActive={activeProcess === 'partner-onboarding'} onClick={() => { setActiveProcess('partner-onboarding'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="OT Booking" description="Automated Operation Theatre booking for internal & external doctors." isActive={activeProcess === 'ot-booking'} onClick={() => { setActiveProcess('ot-booking'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Planned Doctor Meeting Reporting" description="Auto-generate pre-meeting reports and log post-meeting notes." isActive={activeProcess === 'doctor-reporting'} onClick={() => { setActiveProcess('doctor-reporting'); setMobileProcessSelected(true); }} />
                            </>
                        )}
                        {activeTab === 'hr' && (
                             <>
                                <ProcessSelectorButton title="New Job Application" description="Automate the hiring process from application to appointment." isActive={activeProcess === 'new-job-application'} onClick={() => { setActiveProcess('new-job-application'); setMobileProcessSelected(true); }} />
                                <ProcessSelectorButton title="Leave Application" description="Streamline leave requests, approvals, and sync with HR/Payroll systems." isActive={activeProcess === 'leave-application'} onClick={() => { setActiveProcess('leave-application'); setMobileProcessSelected(true); }} />
                            </>
                        )}
                    </div>
                    <div className={`lg:col-span-2 ${mobileProcessSelected ? 'block' : 'hidden lg:block'}`}>
                        <div className="lg:hidden mb-6">
                            <button onClick={() => setMobileProcessSelected(false)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                                Back to Processes
                            </button>
                        </div>
                        {activeProcess === 'x-ray' && <CircularWorkflow key="x-ray" steps={xRayAutomationSteps} />}
                        {activeProcess === 'video-consultation' && <CircularWorkflow key="video-consultation" steps={videoConsultationSteps} />}
                        {activeProcess === 'ot-booking' && <CircularWorkflow key="ot-booking" steps={otBookingSteps} />}
                        {activeProcess === 'camp-registration' && <CircularWorkflow key="camp-registration" steps={campRegistrationSteps} />}
                        {activeProcess === 'knee-quiz' && <CircularWorkflow key="knee-quiz" steps={kneeQuizSteps} />}
                        {activeProcess === 'partner-onboarding' && <CircularWorkflow key="partner-onboarding" steps={partnerOnboardingSteps} />}
                        {activeProcess === 'new-job-application' && <CircularWorkflow key="new-job-application" steps={newJobApplicationSteps} />}
                        {activeProcess === 'leave-application' && <CircularWorkflow key="leave-application" steps={leaveApplicationSteps} />}
                        {activeProcess === 'doctor-reporting' && <CircularWorkflow key="doctor-reporting" steps={doctorMeetingReportingSteps} />}
                        {activeProcess === 'mediclaim' && <CircularWorkflow key="mediclaim" steps={mediclaimDocsSteps} />}
                        {activeProcess === 'patient-history' && <CircularWorkflow key="patient-history" steps={patientHistorySteps} />}
                    </div>
                </div>
            </Section>
            
             {/* B2B Partner Onboarding Section */}
            <Section className="bg-slate-50 dark:bg-slate-900">
                <SectionTitle 
                    title="Scaling the Network: B2B Partner Onboarding"
                    subtitle="WhatsForm was also pivotal in creating a fully automated workflow for onboarding external doctors and hospitals, expanding the KneeXpert network."
                />
                <div className="mt-12 max-w-full overflow-x-auto horizontal-scrollbar pb-4">
                    <div className="inline-block min-w-full px-4">
                         <AutomationWorkflowDiagram steps={b2bOrthoAutomationSteps} />
                    </div>
                </div>
            </Section>

            {/* B2B Forms Section */}
            <Section className="bg-white dark:bg-slate-800/80">
                <SectionTitle 
                    title="Seamless Sign-Up: The Internal B2B Forms"
                    subtitle="Potential partners experience a frictionless onboarding process with secure, multi-page forms—all without leaving WhatsApp."
                />
                <div className="mt-12">
                    <WhatsAppFormSlider forms={b2bOrthoForms} />
                </div>
            </Section>

            {/* Testimonial Slider Section */}
            <Section className="bg-sky-50 dark:bg-slate-900">
                <div className="text-center max-w-3xl mx-auto">
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400">
                        Hear directly from the professionals who use WhatsForm every day to enhance patient care and streamline their operations.
                    </p>
                </div>
                <div className="mt-12">
                     <TestimonialSlider testimonials={testimonials} />
                </div>
            </Section>

            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default KneeXpertCaseStudy;