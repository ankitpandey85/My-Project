import { SceneData, PresentationData } from '../../sceneData';

export const healthcarePresentation: PresentationData = {
  scenes: [
    {
        id: 'whatsform-intro',
        component: 'Scene_Hero',
        layout: 'split',
        title: 'WhatsForm: From Conversation to Conversion',
        subtitle: 'Transforming WhatsApp into a Business Growth Engine',
        narration: 'Welcome to WhatsForm. In this presentation, we will explore how our platform transforms WhatsApp from a simple chat app into a powerful engine for business growth, turning every conversation into a conversion.',
        gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
        navTitle: 'Introduction',
        media: { type: 'image', src: 'https://i.imgur.com/8QpBtn0.png', alt: 'Abstract network graphic' },
    },
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "Scattered Data. Fragmented Care.",
        "subtitle": `Patient data scattered across emails, phone calls, and paper forms leads to inefficiency, risk, and a disconnected patient experience.`,
        "narration": "In healthcare, communication is critical, but patient data is scattered across emails, phone calls, and paper forms, creating risk and inefficiency.",
        "media": { "type": "image", "src": "https://i.imgur.com/n6i8n1j.jpeg", "alt": "Scattered business tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "Your Patients Are on WhatsApp.",
        "subtitle": "Bridge the gap between convenience and care by providing secure, efficient service on the platform they trust.",
        "narration": "Your patients are on WhatsApp, expecting convenience. Your practice needs security and efficiency. It's time to bridge the gap.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "title": "The Modern Patient Experience. Securely on <span class=\"text-emerald-500\">WhatsApp</span>.",
        "narration": "Introducing WhatsForm: Your secure, HIPAA-compliant hub for patient communication and workflow automation.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupHealthcare",
        "component": "SceneFormMockup",
        "title": "Secure Patient Intake on <span class=\"text-green-500 dark:text-teal-400\">WhatsApp.</span>",
        "subtitle": "Collect patient details, medical history, and consent forms through encrypted, user-friendly forms that eliminate paperwork.",
        "narration": "It starts with secure patient intake. Collect sensitive details, medical history, and consent forms through encrypted, user-friendly forms right inside WhatsApp, eliminating paperwork and manual entry.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-teal-100 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "navTitle": "Patient Intake"
    },
    {
        "id": "sceneScheduling",
        "component": "SceneScheduling",
        "title": "Automate Appointments. <span class=\"text-blue-500 dark:text-indigo-400\">Reduce No-Shows.</span>",
        "subtitle": "Book consultations, send automated reminders for appointments and follow-ups, and manage schedules with ease.",
        "bullets": ["Automated appointment reminders", "Easy follow-up scheduling", "Seamless calendar integration"],
        "narration": "Automate your appointment workflow. Book consultations, send automated reminders for upcoming visits and follow-ups, and manage schedules to reduce no-shows and free up your staff for patient care.",
        "media": { "type": "image", "src": "https://i.imgur.com/RkNE2yD.png", "alt": "Calendar and Scheduling Interface" },
        "navTitle": "Scheduling"
    },
    {
        "id": "sceneSheet2System",
        "component": "SceneSheet2System",
        "title": "Instant Patient <span class=\"text-emerald-500\">Record Access.</span>",
        "subtitle": "Turn your patient list or appointment schedule from a Google Sheet into a secure, searchable app. Give your staff the information they need, right inside WhatsApp.",
        "narration": "Empower your staff with instant access to information. Turn your patient or appointment spreadsheets into a secure, searchable app that your team can use inside WhatsApp to deliver better care.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Patient Records"
    },
    {
        id: 'sceneTemplateIntro-healthcare',
        component: 'Scene_FeatureShowcase',
        title: 'Mastering <span class="text-violet-500">WhatsApp Templates</span>',
        subtitle: 'Pre-approved messages to communicate with customers efficiently and at scale.',
        narration: "Let's talk about WhatsApp Business Templates. These are pre-approved, standardized messages that enable businesses to send quick, relevant notifications and responses, forming the backbone of effective WhatsApp communication.",
        gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
        navTitle: 'Template Management',
        mediaPosition: 'left',
        media: { "type": "image", "src": "https://images.pexels.com/photos/7130498/pexels-photo-7130498.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Abstract design templates" },
        bullets: [
            "**What are they?** Pre-approved messages for proactive communication.",
            "**What's the purpose?** To enable fast, standardized, and scalable outreach for common scenarios."
        ]
    },
    {
        "id": "sceneDocumentManagement",
        "component": "SceneDocumentManagement",
        "title": "Never lose a file <span class=\"text-cyan-500 dark:text-sky-400\">again.</span>",
        "subtitle": "Automatically save every patient file to secure, permanent storage—from lab reports to prescriptions.",
        "narration": "WhatsForm ensures you never lose a file. While WhatsApp can delete media, our platform automatically saves every document to secure, permanent storage—essential for patient records and compliance.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Document Security"
    },
    {
        "id": "sceneCaseStudyKneexpert",
        "component": "Scene5c",
        "narration": "Kneexpert transformed their patient onboarding with WhatsForm. By moving registration to WhatsApp, they achieved a 40% increase in successful appointments and freed up staff to focus on patient care.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-teal-100 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "KneeXpert",
            "achievement": "Revolutionizing Patient Onboarding",
            "details": ["Automated the entire patient registration process on **WhatsApp**.", "Achieved a **40% increase** in successfully booked appointments.", "Significantly reduced staff workload and manual data entry errors."],
            "flow": [{ "text": "Patient Inquiry", "icon": "WhatsAppIcon" }, { "text": "Automated Registration", "icon": "FormIcon" }, { "text": "Appointment Booked", "icon": "CalendarIcon" }],
            "quote": `"WhatsForm has changed the way we interact with our patients. The registration process is now seamless."`,
            "cite": "Dr. A. Joshi, Kneexpert",
            "themeColor": "green"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "Trusted by top clinics and hospitals.",
        "subtitle": "Leading healthcare providers rely on WhatsForm to streamline patient communication and improve efficiency.",
        "narration": "Join the leading healthcare providers who trust WhatsForm to power their most critical patient communications.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-slate-200 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-800",
        "navTitle": "Social Proof",
        "logos": [
            { "name": "Kneexpert", "src": "https://web.waflow.in/files/k.png", "alt": "Kneexpert Logo" },
            { "name": "JCAF", "src": "https://web.waflow.in/files/j.png", "alt": "JCAF Logo" },
            { "name": "Dr. Agarwals", "src": "https://web.waflow.in/files/d.png", "alt": "Dr. Agarwals Logo" },
            { "name": "Aditya Birla Capital", "src": "https://web.waflow.in/files/a.png", "alt": "Aditya Birla Capital Logo" },
            { "name": "TVS", "src": "https://web.waflow.in/files/t.png", "alt": "TVS Logo" }
        ]
    },
    { 
        "id": "scene6", 
        "component": "Scene6",
        "title": "Ready for Better Patient Engagement & Increased Revenue?",
        "subtitle": "Modernize your practice, automate administrative tasks, and focus on what truly matters—delivering exceptional patient care.",
        "narration": "With WhatsForm, you stop wrestling with outdated systems. Increase your revenue and deliver exceptional care by engaging patients on the platform they use and trust every day. Start your 14-day guided trial.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    },
    {
        id: 'whatsform-conclusion',
        component: 'Scene_CallToAction',
        title: 'Conclusion: The WhatsForm Advantage',
        subtitle: `• Structure from Chaos – forms, contacts & workflows<br/>• Team Collaboration – shared inbox & calendar<br/>• Scalable Automation – templates, campaigns & AI<br/>• Deep Integration – connect to CRMs & ERPs<br/><br/>Turn every conversation into a conversion.`,
        narration: 'This is the WhatsForm advantage: Structure from chaos, seamless team collaboration, scalable automation, and deep integration. We empower your team to engage, automate, and grow on WhatsApp.',
        gradient: 'bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900',
        navTitle: 'Conclusion'
    }
]};