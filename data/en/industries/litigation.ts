import { SceneData, PresentationData } from '../../sceneData';

export const litigationPresentation: PresentationData = {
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
        "id": "sceneIntroLitigation1",
        "component": "Scene_Hero",
        "title": "Chasing Evidence. Missing Details.",
        "subtitle": "Managing litigation is often a high-stakes game of chasing clients, managing deadlines, and constant follow-ups.",
        "narration": "For litigators, case management is a high-stakes game of chasing clients for evidence, managing deadlines, and constant follow-ups.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered litigation tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroLitigation2",
        "component": "Scene_Hero",
        "title": "Your Clients Are on WhatsApp.",
        "subtitle": "Communicate instantly and meet them on the platform they trust, right when the evidence is fresh.",
        "narration": "Your clients need to communicate instantly, especially when evidence is fresh. You need to be there for them, on WhatsApp.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Clients on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Litigation",
        "component": "Scene_BrandIntro",
        "narration": "Introducing WhatsForm: The essential tool for litigators to manage cases, gather evidence, and communicate with clients on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneDocumentManagementLitigation",
        "component": "Scene_FeatureShowcase",
        "title": "Gather evidence instantly. <span class=\"text-cyan-500 dark:text-sky-400\">From anywhere.</span>",
        "subtitle": "Empower clients to send photos, videos, and signed documents directly from an incident scene using a simple, secure WhatsApp form.",
        "narration": "The moment an incident occurs, your client can become your best investigator. Empower them to securely upload photos, videos, and witness statements directly via WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Evidence Gathering"
    },
    {
        "id": "sceneDripCampaignsLitigation",
        "component": "Scene_Timeline",
        "title": "Automated Case Updates. <span class=\"text-amber-500 dark:text-orange-400\">Reduced Client Anxiety.</span>",
        "subtitle": "Keep clients informed with automated updates on hearing dates, filing statuses, and case milestones. No more 'just checking in' calls.",
        "narration": "Reduce client anxiety and endless phone calls. Keep clients informed with automated updates on hearing dates, filing statuses, and case milestones, building trust and saving you time.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Case Updates"
    },
    {
        "id": "sceneFormMockupLitigation",
        "component": "Scene_DeviceMockup",
        "title": "Effortless Client Intake. <span class=\"text-rose-500 dark:text-pink-400\">Faster Case Assessment.</span>",
        "subtitle": "Use a QR code in your marketing. Potential clients can scan it to provide initial case details, allowing you to qualify cases in minutes.",
        "narration": "Streamline your intake process. A simple QR code allows potential clients to submit their case details instantly, helping you identify and prioritize high-value cases faster.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Client Intake"
    },
    {
        id: 'sceneTemplateIntro-litigation',
        component: 'Scene_FeatureShowcase',
        title: 'Mastering <span class="text-violet-500">WhatsApp Templates</span>',
        subtitle: 'Pre-approved messages to communicate with customers efficiently and at scale.',
        narration: "Let's talk about WhatsApp Business Templates. These are pre-approved, standardized messages that enable businesses to send quick, relevant notifications and responses, forming the backbone of effective WhatsApp communication.",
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
        "id": "sceneCaseStudyLitigation",
        "component": "Scene_CaseStudy",
        "narration": "A personal injury law firm saw a 50% increase in qualified leads by using a WhatsApp QR code for client intake, allowing accident victims to submit case details and photos instantly.",
        "gradient": "bg-gradient-to-br from-white via-red-50 to-rose-100 dark:from-slate-900 dark:via-red-950 dark:to-rose-950",
        "caseStudy": {
            "customer": "Veritas Legal Associates",
            "achievement": "50% Increase in Qualified Leads",
            "details": [ "Placed a WhatsApp QR code on their website and marketing materials for <span class=\"font-semibold text-rose-500 dark:text-rose-400\">instant case evaluation</span>.", "Allowed accident victims to submit incident details and upload photos directly from their phone, <strong >capturing critical evidence instantly</strong>.", "Automated follow-ups for promising cases, ensuring faster engagement with potential clients." ],
            "flow": [ { "text": "Client Scans QR", "icon": "WhatsAppIcon" }, { "text": "Submits Case Details", "icon": "FormIcon" }, { "text": "Lawyer Reviews", "icon": "UserIcon" } ],
            "quote": "\"Speed of intake is critical in personal injury law. With WhatsForm, we get case details and evidence within minutes of an incident, giving us a major advantage.\"",
            "cite": "Managing Partner, Veritas Legal",
            "themeColor": "purple"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Litigation",
        "component": "Scene_CallToAction",
        "title": "Ready to build a more effective practice?",
        "subtitle": "Engage clients instantly, gather evidence faster, and manage your cases more efficiently on WhatsApp.",
        "narration": "Don't let critical evidence slip away. Start managing your cases with the speed and efficiency your practice deserves. Start your trial and bring your litigation practice inside WhatsApp.",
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