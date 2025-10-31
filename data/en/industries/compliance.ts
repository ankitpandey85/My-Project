import { SceneData, PresentationData } from '../../sceneData';

export const compliancePresentation: PresentationData = {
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
        "id": "sceneIntroCompliance1",
        "component": "Scene_Hero",
        "title": "The Chaos of Compliance.",
        "subtitle": "Tracking training, attesting policies, and preparing for audits with scattered data is inefficient and risky.",
        "narration": "Managing company-wide compliance is a nightmare of chasing employees, tracking training, and preparing for audits with scattered data.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered compliance tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroCompliance2",
        "component": "Scene_Hero",
        "title": "Your Entire Team is on WhatsApp.",
        "subtitle": "Leverage the one app everyone uses to make compliance easy, engaging, and trackable.",
        "narration": "Your entire team is on WhatsApp. It's the most effective channel to deliver training, get attestations, and keep everyone compliant.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Employees on WhatsApp" },
        "navTitle": "The Solution"
    },
    {
        "id": "scene1Compliance",
        "component": "Scene_BrandIntro",
        "narration": "Introducing WhatsForm: The simplest way to manage training, incident reporting, and policy attestations, all on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormBuilderCompliance",
        "component": "Scene_BuilderInterface",
        "title": "Automate Policy <span class=\"text-blue-500 dark:text-sky-400\">Attestations.</span>",
        "subtitle": "Broadcast new company policies and collect digital sign-offs with a simple form. Track completion in real-time for a full audit trail.",
        "narration": "Ensure everyone is on the same page. Broadcast new policies and use a simple form to collect digital attestations, with completion rates tracked automatically in a spreadsheet.",
        "gradient": "bg-gradient-to-br from-white via-blue-50 to-sky-100 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "navTitle": "Policy Attestation"
    },
    {
        "id": "sceneFormMockupCompliance",
        "component": "Scene_DeviceMockup",
        "title": "Confidential Incident <span class=\"text-rose-500 dark:text-pink-400\">Reporting.</span>",
        "subtitle": "Create an easy, accessible channel for employees to confidentially report safety concerns, HR issues, or compliance breaches.",
        "narration": "Create a safe and accessible channel for employees. A simple WhatsApp form allows them to report compliance breaches or safety incidents confidentially and instantly.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Incident Reporting"
    },
    {
        "id": "sceneSheet2System",
        "component": "Scene_DataFlowDiagram",
        "title": "Live Compliance <span class=\"text-emerald-500\">Dashboards.</span>",
        "subtitle": "Turn your training logs or incident reports from a spreadsheet into a live app. Filter by status, search by employee, and manage your compliance in real-time.",
        "narration": "Transform your compliance spreadsheets into live dashboards. Track training completion, manage incident reports, and prepare for audits with a real-time, searchable system your team can use in WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Dashboards"
    },
    {
        id: 'sceneTemplateIntro-compliance',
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
        "id": "sceneCaseStudyCompliance",
        "component": "Scene_CaseStudy",
        "narration": "A major manufacturing firm used WhatsForm to manage mandatory safety training. They achieved 100% completion for the first time by sending reminders and quizzes via WhatsApp, acing their annual audit.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-teal-100 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        // FIX: Completed the 'caseStudy' object to match the 'CaseStudy' type.
        "caseStudy": {
            "customer": "Apex Manufacturing",
            "achievement": "Achieved 100% Safety Compliance",
            "details": [ "Broadcast mandatory safety training videos directly to employees' <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span>.", "Used a simple quiz form to test comprehension and track completion, <strong >automating the entire record-keeping process</strong>.", "Sent automated reminders only to employees who had not yet completed the training, ensuring full compliance before the annual audit." ],
            "flow": [
                { "text": "Training Broadcast", "icon": "WhatsAppIcon" },
                { "text": "Employee Takes Quiz", "icon": "FormIcon" },
                { "text": "Record in Sheet", "icon": "CrmIcon" }
            ],
            "quote": "\"Chasing employees to complete mandatory training was a full-time job. With WhatsForm, we automated the entire process and achieved 100% compliance in a week. Our auditors were impressed.\"",
            "cite": "Chief Compliance Officer, Apex Mfg.",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Compliance", 
        "component": "Scene_CallToAction",
        "title": "Ready to build a culture of compliance?",
        "subtitle": "Stop chasing paperwork. Start embedding compliance with your workforce on WhatsApp.",
        "narration": "Stop chasing paperwork. Start building a true culture of compliance. Engage your entire workforce on the platform they use every day. Start your trial today.",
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
        "navTitle": 'Conclusion'
    }
]
};