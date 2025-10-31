import { SceneData, PresentationData } from '../../sceneData';

export const logisticsPresentation: PresentationData = {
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
        "id": "sceneIntroLogistics1",
        "component": "SceneIntro",
        "title": "Chaotic Operations. Frustrated Customers.",
        "subtitle": "A mix of phone calls, emails, and manual tracking causes delays, miscommunication, and customer dissatisfaction.",
        "narration": "In logistics, operations are a chaotic mix of phone calls, emails, and manual tracking, leading to delays and frustrated customers.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered logistics tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroLogistics2",
        "component": "SceneIntro",
        "title": "Your Entire Supply Chain is on WhatsApp.",
        "subtitle": "Connect with customers, drivers, and teams on the platform they use constantly to improve visibility and efficiency.",
        "narration": "Your customers, clients, and drivers are all on WhatsApp. It's time to manage your entire operation on the platform they use constantly.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customers on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Logistics",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: Your central command center for logistics, from shipment tracking to proof of delivery, all on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneAIChatbotLogistics",
        "component": "SceneAIChatbot",
        "title": "24/7 automated <span class=\"text-purple-500 dark:text-fuchsia-400\">shipment tracking.</span>",
        "subtitle": "Let an AI bot handle 'Where is my order?' queries. Provide customers with instant tracking updates in-chat.",
        "narration": "Eliminate endless status update calls. Our AI chatbot provides customers with real-time tracking information 24/7, directly in WhatsApp, freeing up your support team.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "Automated Tracking"
    },
    {
        "id": "sceneDocumentManagementLogistics",
        "component": "SceneDocumentManagement",
        "title": "Instant Proof of Delivery. <span class=\"text-cyan-500 dark:text-sky-400\">Faster Billing.</span>",
        "subtitle": "Enable drivers to upload Proof of Delivery (POD) documents via a simple WhatsApp form the moment a shipment is delivered.",
        "narration": "Accelerate your billing cycle. Drivers can instantly upload Proof of Delivery documents via a simple WhatsApp form, giving your accounts team immediate access to the necessary paperwork.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Instant PODs"
    },
    {
        "id": "sceneSheet2System",
        "component": "SceneSheet2System",
        "title": "Live Fleet & <span class=\"text-emerald-500\">Shipment Dashboards.</span>",
        "subtitle": "Connect your shipment logs or vehicle maintenance sheets from Google Sheets. Turn them into live apps for your team to search and update from WhatsApp.",
        "narration": "Run your logistics from anywhere. Turn your spreadsheets for shipment logs or vehicle maintenance into a live, searchable app your team can use on the go via WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Dashboards"
    },
    {
        id: 'sceneTemplateIntro-logistics',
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
        "id": "sceneInboxMockupLogistics",
        "component": "SceneInboxMockup",
        "title": "Your centralized <span class=\"text-teal-500 dark:text-cyan-400\">operations hub.</span>",
        "subtitle": "Manage all communications with clients, drivers, and internal teams in one unified team inbox.",
        "narration": "Run your entire operation from one screen. The Team Inbox centralizes communication with drivers, customers, and internal staff, ensuring everyone is in sync.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "Logistics Operations Hub" },
        "navTitle": "Driver Hub"
    },
    {
        "id": "sceneCaseStudyLogistics",
        "component": "Scene5c",
        "narration": "SwiftMove Logistics reduced customer support calls by 40% and shortened their billing cycle by 3 days by using WhatsForm for automated tracking and instant POD collection.",
        "gradient": "bg-gradient-to-br from-white via-blue-50 to-sky-100 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "caseStudy": {
            "customer": "SwiftMove Logistics",
            "achievement": "40% Reduction in Support Calls",
            "details": ["Deployed an <span class=\"font-semibold text-blue-500 dark:text-blue-400\">AI chatbot</span> for automated shipment tracking, reducing inquiry calls.", "Implemented instant Proof of Delivery uploads via WhatsApp forms, <strong >speeding up the billing cycle by 3 days</strong>.", "Centralized driver communication in the Team Inbox for more efficient dispatch and problem-solving."],
            "flow": [{ "text": "Customer asks status", "icon": "WhatsAppIcon" }, { "text": "Driver uploads POD", "icon": "FormIcon" }, { "text": "Accounts team notified", "icon": "CrmIcon" }],
            "quote": "\"WhatsForm has streamlined our entire operation. Our customers are happier with instant updates, and getting instant PODs has been a huge boost to our cash flow.\"",
            "cite": "Operations Manager, SwiftMove Logistics",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Logistics",
        "component": "Scene6",
        "title": "Ready to build a smarter supply chain?",
        "subtitle": "Stop managing scattered systems. Manage your entire logistics operation on the one app that's always on.",
        "narration": "Stop wrestling with outdated systems. Manage your shipments, drivers, and customers on the platform they use every day. Start your trial and bring your logistics business inside WhatsApp.",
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
]
};