import { SceneData, PresentationData } from '../../sceneData';

export const insurancePresentation: PresentationData = {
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
        "id": "sceneIntroIns1",
        "component": "SceneIntro",
        "title": "Paperwork. Long Cycles.",
        "subtitle": `The insurance industry is hampered by slow processes and impersonal communication, leading to a poor customer experience.`,
        "narration": "The insurance industry is bogged down by paperwork, long claim cycles, and impersonal communication.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Bikhre hue insurance tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroIns2",
        "component": "SceneIntro",
        "title": "Your Policyholders are on WhatsApp.",
        "subtitle": "Provide swift and personal service on the platform they trust, right when it matters most.",
        "narration": "Your policyholders are on WhatsApp, and they expect instant service, especially when it matters most.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Ins",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The platform to sell policies, manage claims, and support customers—all inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupIns",
        "component": "SceneFormMockup",
        "title": "Generate Quotes and <span class=\"text-rose-500 dark:text-pink-400\">Sell Policies</span> in Minutes.",
        "subtitle": "Engage prospective clients with interactive forms that capture their needs and generate instant quotes, turning conversations into policies.",
        "narration": "Start by selling policies directly in chat. Engage prospects with interactive forms that capture their needs, generate instant quotes, and convert leads into policyholders.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Policy Sales"
    },
    {
        "id": "sceneDocumentManagementIns",
        "component": "SceneDocumentManagement",
        "title": "Instant & Easy <span class=\"text-cyan-500 dark:text-sky-400\">Claim Submission.</span>",
        "subtitle": "Allow policyholders to file a First Notice of Loss (FNOL) and upload photos or documents directly from an accident scene.",
        "narration": "Transform your claims process. Allow policyholders to file claims and upload all necessary documents and photos instantly from their phone, right from within WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Claims Processing"
    },
    {
        "id": "sceneSheet2System",
        "component": "SceneSheet2System",
        "title": "Live Claims & <span class=\"text-emerald-500\">Policy Dashboards.</span>",
        "subtitle": "Turn your claims logs or policyholder data from a spreadsheet into a live, interactive system. Allow your agents to search and update records from WhatsApp.",
        "narration": "Empower your agents with real-time data. Convert your spreadsheets for claims or policyholders into a live app, allowing your team to search statuses and update records from anywhere.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Dashboards"
    },
    {
        id: 'sceneTemplateIntro-insurance',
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
        "id": "sceneDripCampaignsIns",
        "component": "SceneDripCampaigns",
        "title": "Automate Renewals & <span class=\"text-amber-500 dark:text-orange-400\">Reminders.</span>",
        "subtitle": "Boost retention by sending automated premium reminders and personalized renewal offers directly to your clients' WhatsApp.",
        "narration": "Boost your retention rates. Send automated premium reminders and personalized renewal offers via drip campaigns, ensuring you never lose a customer at renewal time.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Renewals"
    },
    {
        "id": "sceneAIChatbotIns",
        "component": "SceneAIChatbot",
        "title": "24/7 Support with an <span class=\"text-purple-500 dark:text-fuchsia-400\">AI Claims Agent.</span>",
        "subtitle": "Deploy an AI chatbot to answer policy questions, provide claim status updates, and guide users through the insurance process.",
        "narration": "Provide 24/7 support. Our AI agents can answer policy questions, give claim status updates, and guide users through the process, improving customer satisfaction.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI Support"
    },
    {
        "id": "sceneCaseStudyIns",
        "component": "Scene5c",
        "narration": "SecureLife Insurance cut their average claim processing time by 40% after launching a WhatsApp-based system for claim submission, leading to a huge boost in customer satisfaction.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-teal-100 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "SecureLife Insurance",
            "achievement": "40% Reduction in Claim Processing Time",
            "details": ["Launched a WhatsApp-based First Notice of Loss (FNOL) system using <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsForm's form builder</span>.", "Enabled policyholders to upload claim details and photos of damage <strong >instantly from the scene</strong>.", "Automated ticket creation in the Team Inbox, allowing claims adjusters to begin processing immediately."],
            "flow": [{ "text": "Customer Reports Incident", "icon": "WhatsAppIcon" }, { "text": "Submits Claim Form", "icon": "FormIcon" }, { "text": "Adjuster Views Case", "icon": "UserIcon" }],
            "quote": `The speed and convenience of filing claims on WhatsApp has dramatically improved our customer satisfaction. WhatsForm made the whole process simple and secure.`,
            "cite": "Chief Claims Officer, SecureLife Insurance",
            "themeColor": "green"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Ins",
        "component": "Scene6",
        "title": "Ready to build a smarter insurance agency?",
        "subtitle": "Stop losing customers to slow, outdated processes. Provide instant, personalized service on the app they trust.",
        "narration": "Stop losing customers to slow processes. Provide instant, personalized service on the app they trust. Start your trial and bring your insurance business inside WhatsApp.",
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