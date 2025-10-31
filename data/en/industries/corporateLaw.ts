import { SceneData, PresentationData } from '../../sceneData';

export const corporateLawPresentation: PresentationData = {
  scenes: [
    {
        id: 'whatsform-intro',
        component: 'Scene_Hero',
        layout: 'split',
        title: 'WhatsForm: From Conversation to Conversion',
        subtitle: 'Transforming WhatsApp into a Business Growth Engine.',
        narration: 'Welcome to WhatsForm. In this presentation, we will explore how our platform transforms WhatsApp from a simple chat app into a powerful engine for business growth, turning every conversation into a conversion.',
        gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
        navTitle: 'Introduction',
        media: { type: 'image', src: 'https://i.imgur.com/8QpBtn0.png', alt: 'Abstract network graphic' },
    },
    {
        "id": "sceneIntroLaw1",
        "component": "Scene_Hero",
        "title": "Buried in Paperwork. Missing Opportunities.",
        "subtitle": "Manual processes and scattered communication create inefficiencies for legal teams.",
        "narration": "Corporate legal teams and company secretaries are buried in paperwork, chasing signatures, and managing compliance over endless emails.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered legal tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroLaw2",
        "component": "Scene_Hero",
        "title": "Your Clients are on WhatsApp.",
        "subtitle": "Modernize your practice with secure communication on the platform your clients use.",
        "narration": "Your clients and board members are on WhatsApp. It's time to bring your practice into the 21st century with secure, instant communication.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Clients on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Law",
        "component": "Scene_BrandIntro",
        "narration": "Introducing WhatsForm: The secure platform for corporate governance, compliance, and client management, all on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneDocumentManagementLaw",
        "component": "Scene_FeatureShowcase",
        "title": "Secure Document Exchange for <span class=\"text-cyan-500 dark:text-sky-400\">Due Diligence.</span>",
        "subtitle": "Securely request and receive sensitive documents for M&A, audits, or compliance.",
        "narration": "Streamline your transactions. Securely request and receive sensitive documents for due diligence or compliance, with all files permanently stored in an encrypted vault—not on a phone.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Secure Documents"
    },
    {
        "id": "sceneSchedulingLaw",
        "component": "Scene_FeatureShowcase",
        "title": "Automate Compliance. <span class=\"text-green-500 dark:text-lime-400\">Never Miss a Deadline.</span>",
        "subtitle": "Send automated reminders for statutory filings and board meetings to all stakeholders.",
        "bullets": ["Automated reminders for filings", "Board meeting notifications", "Easy stakeholder communication"],
        "narration": "Never miss a critical deadline again. Automate reminders for statutory filings, board meetings, and other compliance tasks, ensuring your clients and company are always in good standing.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/calander.png", "alt": "Scheduling Interface" },
        "navTitle": "Automated Reminders"
    },
    {
        "id": "sceneSheet2System",
        "component": "Scene_DataFlowDiagram",
        "title": "From Case Files to <span class=\"text-emerald-500\">Live Systems.</span>",
        "subtitle": "Turn your compliance trackers into a live, searchable system on WhatsApp.",
        "narration": "Transform your static case files into a dynamic system. Use our Sheet2System integration to manage compliance trackers or corporate records from a simple sheet, accessible and updatable via WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Case Files"
    },
    {
        id: 'sceneTemplateIntro-corporateLaw',
        component: 'Scene_FeatureShowcase',
        title: 'Mastering <span class="text-violet-500">WhatsApp Templates</span>',
        subtitle: 'Pre-approved messages for efficient, scalable customer communication.',
        "narration": "Let's talk about WhatsApp Business Templates. These are pre-approved, standardized messages that enable businesses to send quick, relevant notifications and responses, forming the backbone of effective WhatsApp communication.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": 'Template Management',
        mediaPosition: 'left',
        media: { "type": "image", "src": "https://images.pexels.com/photos/7130498/pexels-photo-7130498.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Abstract design templates" },
        bullets: [
            "**What are they?** Pre-approved messages for proactive communication.",
            "**What's the purpose?** To enable fast, standardized, and scalable outreach for common scenarios."
        ]
    },
    {
        "id": "sceneInboxMockupLaw",
        "component": "Scene_ProductScreenshot",
        "title": "A centralized hub for <span class=\"text-teal-500 dark:text-cyan-400\">client communication.</span>",
        "subtitle": "Manage all client interactions in one team inbox with a full audit trail.",
        "narration": "Manage all client matters from one central hub. The Team Inbox allows you to assign queries to associates, leave internal notes, and maintain a complete, auditable record of every conversation.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://web.waflow.in/files/team_inbox.png", "alt": "Legal Team Inbox" },
        "navTitle": "Client Hub"
    },
    {
        "id": "sceneCaseStudyCorpLaw",
        "component": "Scene_CaseStudy",
        "narration": "A top CS firm used WhatsForm to manage compliance for over 50 clients. By automating filing reminders and document collection, they cut administrative work by 60% and improved client satisfaction.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Corporate Compliance Partners",
            "achievement": "Cut admin work by 60%",
            "details": [ "Automated reminders for <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\">statutory filings</span> across their entire client portfolio.", "Used secure forms to collect signed resolutions and other documents, creating an <strong >instant audit trail</strong>.", "Managed all client queries through the Team Inbox, ensuring no request was ever missed." ],
            "flow": [ { "text": "Deadline Nears", "icon": "CalendarIcon" }, { "text": "Automated Reminder", "icon": "WhatsAppIcon" }, { "text": "Client Submits Docs", "icon": "FormIcon" } ],
            "quote": "\"WhatsForm has brought incredible efficiency to our practice. We spend less time chasing clients and more time on high-value advisory work. It's indispensable.\"",
            "cite": "Senior Partner, CCP",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Law",
        "component": "Scene_CallToAction",
        "title": "Ready to modernize your corporate practice?",
        "subtitle": "Increase efficiency and deliver stellar client service on the world's most trusted platform.",
        "narration": "Stop drowning in paperwork. Start advising with clarity. Bring your practice into the digital age on the platform your clients prefer. Start your trial today.",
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