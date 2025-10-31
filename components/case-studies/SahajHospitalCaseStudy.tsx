
import React, { useRef, useState, useEffect } from 'react';
import { Section } from '../brochures/common/Section';
import { FormIcon } from '../icons/FormIcon';
import { WorkflowIcon } from '../icons/WorkflowIcon';
import { UserIcon } from '../icons/UserIcon';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { DocumentIcon } from '../icons/DocumentIcon';
import { DoubleQuoteIcon } from '../icons/DoubleQuoteIcon';
import CircularWorkflow from '../brochures/common/CircularWorkflow';
import { FeatureCard } from '../brochures/common/FeatureCard';
import { ClockIcon } from '../icons/ClockIcon';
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
import { DripCampaignsIcon } from '../icons/DripCampaignsIcon';
import { KanbanIcon } from '../icons/KanbanIcon';
import { StethoscopeIcon } from '../icons/StethoscopeIcon';
import { HeartPulseIcon } from '../icons/HeartPulseIcon';
import { ShieldCheckIcon } from '../icons/ShieldCheckIcon';
import { BriefcaseIcon } from '../icons/BriefcaseIcon';
import { VideoIcon } from '../icons/VideoIcon';
import { DownloadIcon } from '../icons/DownloadIcon';
import { HistoryIcon } from '../icons/HistoryIcon';

const sahajHospitalData = {
    client: "Sahaj Hospital",
    logoUrl: "https://sahajhospital.com/wp-content/uploads/2024/11/Sahaj-hospital-indore.png.webp",
    websiteUrl: "https://sahajhospital.com/",
    tagline: "Automating Multi-Speciality Patient Care",
    headline: "How Sahaj Hospital Built a Unified Patient CRM on WhatsApp for Multi-Specialty Care",
    summary: "Discover how a leading multi-specialty hospital automated workflows across departments—from appointments and lab reports to referrals and HR—by consolidating their operations onto the WhatsForm platform.",
    results: {
        title: "The Results: A Unified, Efficient Hospital Ecosystem",
        metrics: [
            { value: "40%", label: "Faster Appointment Booking" },
            { value: "98%", label: "Report Delivery Automation" },
            { value: "50%", label: "Reduction in Staff Admin Time" }
        ]
    },
};

const appointmentBookingSteps = [
    { icon: <UserIcon />, title: "Patient Inquiry", ai: false },
    { icon: <AIGatherIcon />, title: "AI Gathers Details", ai: true },
    { icon: <StethoscopeIcon />, title: "AI Suggests Doctor/Dept", ai: true },
    { icon: <BookingCalendarIcon />, title: "System Books Slot", ai: false },
    { icon: <WhatsAppIcon />, title: "Confirmation & Reminders", ai: true },
    { icon: <CheckCircleIcon />, title: "Patient Attends", ai: false },
];

const labReportSteps = [
    { icon: <WhatsAppIcon />, title: "Patient Requests Report", ai: false },
    { icon: <AIIcon />, title: "AI Verifies Patient ID", ai: true },
    { icon: <DatabaseIcon />, title: "Fetches Report from HIS", ai: true },
    { icon: <DocumentIcon />, title: "Secure PDF Generated", ai: true },
    { icon: <CheckCircleIcon />, title: "Report Sent via WhatsApp", ai: false },
    { icon: <ChatIcon />, title: "AI Handles Follow-up Queries", ai: true },
];

const postDischargeSteps = [
    { icon: <DripCampaignsIcon />, title: "Automated Check-in (Day 3)", ai: true },
    { icon: <ChatIcon />, title: "AI Collects Vitals Update", ai: true },
    { icon: <CalendarIcon />, title: "Follow-up Reminder (Day 7)", ai: true },
    { icon: <FormIcon />, title: "Patient Feedback Survey", ai: false },
    { icon: <DatabaseIcon />, title: "Update Patient Record", ai: true },
    { icon: <UserIcon />, title: "Notify Doctor if Needed", ai: true },
];

const maternityCareSteps = [
    { icon: <HeartPulseIcon />, title: "Program Enrollment", ai: false },
    { icon: <DripCampaignsIcon />, title: "Weekly Pregnancy Tips", ai: true },
    { icon: <CalendarIcon />, title: "Check-up Reminders", ai: true },
    { icon: <ChatIcon />, title: "Direct Gynae Support", ai: false },
    { icon: <FormIcon />, title: "Diet & Wellness Forms", ai: false },
    { icon: <WhatsAppIcon />, title: "Post-Natal Care Info", ai: true },
];

const referralDoctorSteps = [
    { 
        icon: <StethoscopeIcon />, 
        title: "Referral Doctor Registers Patient", 
        description: "An external doctor refers a patient to Sahaj Hospital via a dedicated WhatsApp channel.",
        ai: false 
    },
    { 
        icon: <AIGatherIcon />, 
        title: "AI Gathers Case Details", 
        description: "An AI agent automatically collects initial case details, history, and required documents from the referring doctor.",
        ai: true 
    },
    { 
        icon: <DatabaseIcon />, 
        title: "Patient Record Created in HIS", 
        description: "The collected data is used to automatically create a new patient record in the Hospital Information System.",
        ai: true 
    },
    { 
        icon: <ChatIcon />, 
        title: "Internal Team Notified", 
        description: "The relevant department and specialists are notified of the new referral in their Team Inbox for review.",
        ai: false 
    },
    { 
        icon: <WhatsAppIcon />, 
        title: "Status Updates to Referral Doc", 
        description: "The referring doctor automatically receives key status updates as the patient moves through the system (e.g., 'Consultation Booked').",
        ai: true 
    },
    { 
        icon: <CheckCircleIcon />, 
        title: "Case Closed & Commission Processed", 
        description: "Once the patient's treatment is complete, the case is closed, and any applicable referral commissions are processed automatically.",
        ai: true 
    },
];

const tpaQuerySteps = [
    { icon: <ShieldCheckIcon />, title: "TPA Desk Initiates Query", ai: false },
    { icon: <AIIcon />, title: "AI Requests Patient Details", ai: true },
    { icon: <DatabaseIcon />, title: "Fetches Docs from Patient File", ai: true },
    { icon: <DocumentIcon />, title: "Documents Sent to TPA", ai: false },
    { icon: <CheckCircleIcon />, title: "Approval Status Updated", ai: true },
    { icon: <WhatsAppIcon />, title: "Patient Notified of Status", ai: true },
];

const staffOnboardingSteps = [
    { icon: <UsersIcon />, title: "Candidate Accepts Offer", ai: false },
    { icon: <FormIcon />, title: "Receives Onboarding Form", ai: true },
    { icon: <DocumentIcon />, title: "Uploads Documents", ai: false },
    { icon: <DatabaseIcon />, title: "HR System Profile Created", ai: true },
    { icon: <CalendarIcon />, title: "Induction Day Scheduled", ai: true },
    { icon: <CheckCircleIcon />, title: "Onboarding Complete", ai: false },
];

const shiftRosterSteps = [
    { icon: <UsersIcon />, title: "Admin Finalizes Roster", ai: false },
    { icon: <DatabaseIcon />, title: "System Syncs Schedule", ai: true },
    { icon: <WhatsAppIcon />, title: "Broadcast to Department Group", ai: true },
    { icon: <FormIcon />, title: "Staff Acknowledges/Swaps", ai: false },
    { icon: <ClockIcon />, title: "Shift Reminders Sent", ai: true },
    { icon: <CheckCircleIcon />, title: "Roster Confirmed", ai: false },
];

const nabhTrainingSteps = [
    { 
        icon: <BriefcaseIcon />, 
        title: "HR Initiates Training",
        ai: false
    },
    { 
        icon: <FormIcon />, 
        title: "Pre-Test Quiz Sent",
        ai: true
    },
    { 
        icon: <VideoIcon />, 
        title: "Training Video Delivered",
        ai: false
    },
    { 
        icon: <FormIcon />, 
        title: "Post-Test Quiz Sent",
        ai: true
    },
    { 
        icon: <AIIcon />, 
        title: "AI Scores & Analyzes",
        ai: true
    },
    { 
        icon: <DatabaseIcon />, 
        title: "Record in HR System",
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
    <button onClick={onClick} className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${ isActive ? 'bg-white dark:bg-slate-800 border-violet-500 shadow-lg' : 'bg-slate-100/50 dark:bg-slate-800/50 border-transparent hover:bg-white/70 dark:hover:bg-slate-700/50 hover:border-violet-300'}`}>
        <h4 className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{description}</p>
    </button>
);

const TabButton: React.FC<{ title: string; isActive: boolean; onClick: () => void }> = ({ title, isActive, onClick }) => (
    <button onClick={onClick} className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-t-lg border-b-2 transition-colors duration-300 ${isActive ? 'text-violet-600 dark:text-violet-400 border-violet-500' : 'text-slate-500 dark:text-slate-400 border-transparent hover:text-slate-800 dark:hover:text-slate-200'}`}>
        {title}
    </button>
);

const SahajHospitalCaseStudy: React.FC = () => {
    const resultsRef = useRef<HTMLDivElement>(null);
    const [isResultsVisible, setIsResultsVisible] = useState(false);
    type Tab = 'patient' | 'bizdev' | 'hr';
    const [activeTab, setActiveTab] = useState<Tab>('patient');
    type Process = 'appointment' | 'lab-report' | 'post-discharge' | 'maternity' | 'referral' | 'tpa' | 'onboarding' | 'roster' | 'nabh-training' | 'mediclaim' | 'patient-history';
    const [activeProcess, setActiveProcess] = useState<Process>('appointment');
    const [mobileProcessSelected, setMobileProcessSelected] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setIsResultsVisible(true); }, { threshold: 0.3 });
        if (resultsRef.current) observer.observe(resultsRef.current);
        return () => { if (resultsRef.current) observer.unobserve(resultsRef.current); };
    }, []);

    useEffect(() => {
        if (activeTab === 'patient') setActiveProcess('appointment');
        else if (activeTab === 'bizdev') setActiveProcess('referral');
        else if (activeTab === 'hr') setActiveProcess('onboarding');
    }, [activeTab]);

    const testimonials = [
        { author: "Dr. Ankur Saurabh", title: "Director, Sahaj Hospital", quote: "WhatsForm has become the central nervous system of our hospital. The level of automation has drastically cut down on administrative overhead, allowing us to focus on our core mission: patient well-being.", avatarUrl: "https://i.pravatar.cc/150?img=1" },
        { author: "Senior Nurse", title: "ICU Department", quote: "The automated shift roster updates are a lifesaver. We get instant notifications and can manage swaps easily. It has made scheduling so much less chaotic.", avatarUrl: "https://i.pravatar.cc/150?img=2" },
        { author: "A Patient's Family", title: "Gynaecology Department", quote: "The maternity care program on WhatsApp was wonderful. Getting regular tips and check-up reminders made us feel constantly connected and cared for throughout the pregnancy journey.", avatarUrl: "https://i.pravatar.cc/150?img=3" },
    ];

    const ctaScene = { id: "cta-sahaj", component: "Scene_CallToAction", title: "Ready to Build a Smarter Hospital?", subtitle: "Unify your departments, empower your staff, and deliver exceptional patient care on the platform they trust.", narration: "" };

    const TestimonialSlider: React.FC<{ testimonials: typeof testimonials }> = ({ testimonials }) => {
        const [activeIndex, setActiveIndex] = useState(0);
        useEffect(() => {
            const interval = setInterval(() => setActiveIndex(prev => (prev + 1) % testimonials.length), 5000);
            return () => clearInterval(interval);
        }, [testimonials.length]);

        return (
            <div className="relative w-full max-w-3xl mx-auto">
                <div className="relative h-80 sm:h-72 md:h-64 overflow-hidden rounded-2xl">
                    <div className="absolute top-0 left-0 w-full h-full flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
                        {testimonials.map((t, i) => <div key={i} className="w-full h-full flex-shrink-0 p-1"><div className="relative h-full w-full bg-sky-100 dark:bg-slate-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg border border-sky-200 dark:border-slate-700"><DoubleQuoteIcon className="absolute top-6 left-6 w-10 h-10 text-sky-200 dark:text-sky-900" /><img src={t.avatarUrl} alt={t.author} className="w-20 h-20 rounded-full mb-4 border-4 border-white dark:border-slate-700 shadow-md" /><p className="text-md md:text-lg font-medium text-slate-800 dark:text-slate-200 z-10 max-w-xl">"{t.quote}"</p><div className="mt-6 z-10"><p className="font-bold text-slate-900 dark:text-slate-50 text-lg">{t.author}</p><p className="text-sm text-slate-600 dark:text-slate-400">{t.title}</p></div></div></div>)}
                    </div>
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">{testimonials.map((_, i) => <button key={i} onClick={() => setActiveIndex(i)} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeIndex === i ? 'bg-sky-500 scale-125' : 'bg-slate-300 dark:bg-slate-600 hover:bg-sky-300'}`} />)}</div>
            </div>
        );
    };

    return (
        <>
            <Section className="bg-slate-50 dark:bg-slate-800/80 !pt-12 !pb-16 text-center">
                <a href={sahajHospitalData.websiteUrl} target="_blank" rel="noopener noreferrer"><img src={sahajHospitalData.logoUrl} alt={`${sahajHospitalData.client} Logo`} className="h-20 mx-auto mb-4" /></a>
                <p className="font-semibold text-sky-600 dark:text-sky-400">{sahajHospitalData.tagline}</p>
                <h1 className="mt-4 text-4xl md:text-5xl font-black text-slate-900 dark:text-white max-w-4xl mx-auto">{sahajHospitalData.headline}</h1>
                <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">{sahajHospitalData.summary}</p>
            </Section>
            
            <Section ref={resultsRef} className="bg-white dark:bg-slate-900"><SectionTitle title={sahajHospitalData.results.title} /><div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">{sahajHospitalData.results.metrics.map((m, i) => <MetricCard key={m.label} {...m} isActive={isResultsVisible} delay={`${i * 200}ms`} />)}</div></Section>
            
            <Section className="bg-slate-50 dark:bg-slate-900"><SectionTitle title="The Challenge: A Fragmented Hospital Experience" subtitle="Sahaj Hospital, a multi-specialty institution, struggled with disconnected communication channels between departments, patients, and partners, leading to administrative delays and a disjointed patient journey." /></Section>
            
            <Section className="bg-white dark:bg-slate-800/80"><SectionTitle title="The Solution: A Central Nervous System on WhatsApp" subtitle="WhatsForm acted as a central hub, connecting all stakeholders—patients, doctors, staff, and partners—through automated, intelligent workflows on a single, universally accessible platform." /></Section>
            
            <Section className="bg-slate-50 dark:bg-slate-900"><SectionTitle title="The Hospital Operations Engine" subtitle="From patient care to HR, WhatsForm provides a complete toolkit to automate critical hospital processes." /><div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"><FeatureCard icon={<CalendarIcon className="w-7 h-7" />} title="Smart Appointment Booking" text="AI-driven booking system for multiple departments." /><FeatureCard icon={<DocumentIcon className="w-7 h-7" />} title="Instant Report Delivery" text="Securely deliver lab and radiology reports via WhatsApp." /><FeatureCard icon={<StethoscopeIcon className="w-7 h-7" />} title="Referral Management" text="Streamline the process for external doctors to refer patients." /><FeatureCard icon={<KanbanIcon className="w-7 h-7" />} title="Internal Process Automation" text="Manage HR tasks like onboarding, leave, and shift scheduling." /></div></Section>
            
            <Section className="bg-white dark:bg-slate-800/80">
                <div className="text-center max-w-3xl mx-auto"><h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50 sm:text-4xl">Automated Workflows Across the Hospital</h2><p className="mt-4 text-lg text-slate-600 dark:text-slate-400">These workflows showcase how WhatsForm automates processes across patient care, business development, and internal HR.</p></div>
                <div className="mt-8 border-b border-slate-200 dark:border-slate-700 flex justify-center"><TabButton title="Patient Engagement" isActive={activeTab === 'patient'} onClick={() => setActiveTab('patient')} /><TabButton title="Operations & BD" isActive={activeTab === 'bizdev'} onClick={() => setActiveTab('bizdev')} /><TabButton title="Internal HR" isActive={activeTab === 'hr'} onClick={() => setActiveTab('hr')} /></div>
                <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
                    <div className={`lg:col-span-1 space-y-4 lg:sticky top-24 ${mobileProcessSelected ? 'hidden lg:block' : 'block'}`}>
                        <h3 className="text-2xl font-bold text-center mb-6 lg:hidden">Select a workflow:</h3>
                        {activeTab === 'patient' && <>
                            <ProcessSelectorButton title="Appointment Booking" description="AI-assisted booking across all hospital departments." isActive={activeProcess === 'appointment'} onClick={() => { setActiveProcess('appointment'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Lab Report Delivery" description="Automated retrieval and delivery of patient reports." isActive={activeProcess === 'lab-report'} onClick={() => { setActiveProcess('lab-report'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Post-Discharge Follow-up" description="Drip campaigns for patient recovery and feedback." isActive={activeProcess === 'post-discharge'} onClick={() => { setActiveProcess('post-discharge'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Maternity Care Program" description="A dedicated journey for expecting mothers." isActive={activeProcess === 'maternity'} onClick={() => { setActiveProcess('maternity'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Patient History Collection" description="Automate extensive history and document collection via WhatsApp." isActive={activeProcess === 'patient-history'} onClick={() => { setActiveProcess('patient-history'); setMobileProcessSelected(true); }} />
                        </>}
                        {activeTab === 'bizdev' && <>
                            <ProcessSelectorButton title="Referral Doctor Management" description="Onboard and manage patient referrals from external doctors." isActive={activeProcess === 'referral'} onClick={() => { setActiveProcess('referral'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Insurance (TPA) Query" description="Automate document requests for insurance claims." isActive={activeProcess === 'tpa'} onClick={() => { setActiveProcess('tpa'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Mediclaim Documents Collection" description="Automate collection of insurance documents from patients." isActive={activeProcess === 'mediclaim'} onClick={() => { setActiveProcess('mediclaim'); setMobileProcessSelected(true); }} />
                        </>}
                        {activeTab === 'hr' && <>
                            <ProcessSelectorButton title="Staff Onboarding" description="Streamline the joining process for new employees." isActive={activeProcess === 'onboarding'} onClick={() => { setActiveProcess('onboarding'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="Shift Roster Broadcast" description="Automate the distribution and confirmation of shift schedules." isActive={activeProcess === 'roster'} onClick={() => { setActiveProcess('roster'); setMobileProcessSelected(true); }} />
                            <ProcessSelectorButton title="NABH Staff Training" description="Automate video training and testing for compliance." isActive={activeProcess === 'nabh-training'} onClick={() => { setActiveProcess('nabh-training'); setMobileProcessSelected(true); }} />
                        </>}
                    </div>
                    <div className={`lg:col-span-2 ${mobileProcessSelected ? 'block' : 'hidden lg:block'}`}>
                        <div className="lg:hidden mb-6"><button onClick={() => setMobileProcessSelected(false)} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold">&larr; Back</button></div>
                        {activeProcess === 'appointment' && <CircularWorkflow key="appointment" steps={appointmentBookingSteps} />}
                        {activeProcess === 'lab-report' && <CircularWorkflow key="lab-report" steps={labReportSteps} />}
                        {activeProcess === 'post-discharge' && <CircularWorkflow key="post-discharge" steps={postDischargeSteps} />}
                        {activeProcess === 'maternity' && <CircularWorkflow key="maternity" steps={maternityCareSteps} />}
                        {activeProcess === 'referral' && <div className="max-w-full overflow-x-auto horizontal-scrollbar pb-4"><div className="inline-block min-w-full px-4"><AutomationWorkflowDiagram steps={referralDoctorSteps} /></div></div>}
                        {activeProcess === 'tpa' && <CircularWorkflow key="tpa" steps={tpaQuerySteps} />}
                        {activeProcess === 'onboarding' && <CircularWorkflow key="onboarding" steps={staffOnboardingSteps} />}
                        {activeProcess === 'roster' && <CircularWorkflow key="roster" steps={shiftRosterSteps} />}
                        {activeProcess === 'nabh-training' && <CircularWorkflow key="nabh-training" steps={nabhTrainingSteps} />}
                        {activeProcess === 'mediclaim' && <CircularWorkflow key="mediclaim" steps={mediclaimDocsSteps} />}
                        {activeProcess === 'patient-history' && <CircularWorkflow key="patient-history" steps={patientHistorySteps} />}
                    </div>
                </div>
            </Section>
            
            <Section className="bg-sky-50 dark:bg-slate-900">
                <div className="text-center max-w-3xl mx-auto"><p className="text-lg md:text-xl text-slate-600 dark:text-slate-400">Hear from the team at Sahaj Hospital about the impact of a unified, automated communication system.</p></div>
                <div className="mt-12"><TestimonialSlider testimonials={testimonials} /></div>
            </Section>
            
            <CtaSection ctaScene={ctaScene} />
        </>
    );
};

export default SahajHospitalCaseStudy;