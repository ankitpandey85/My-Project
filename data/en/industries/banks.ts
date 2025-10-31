import { SceneData, PresentationData } from '../../sceneData';

export const banksPresentation: PresentationData = {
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
        "id": "sceneIntroBank1",
        "component": "SceneIntro",
        "title": "Legacy Systems. Frustrated Customers.",
        "subtitle": `The traditional banking experience is often slow, inconvenient, and fragmented, failing to meet modern expectations.`,
        "narration": "Modern banking is trapped between legacy systems and clunky digital portals, creating friction and frustration for customers.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered banking tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroBank2",
        "component": "SceneIntro",
        "title": "The Future of Banking is on WhatsApp.",
        "subtitle": "Provide your customers with instant, secure, and convenient banking services on the app they prefer.",
        "narration": "Your customers demand simple, instant, and secure service on WhatsApp. It's time to deliver modern banking where they are.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Bank",
        "component": "Scene1",
        "title": "WhatsApp Banking",
        "subtitle": "Your entire banking experience, inside WhatsApp.",
        "narration": "Introducing WhatsForm: The secure, automated, and conversational platform to bring your entire banking experience inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupBank",
        "component": "SceneFormMockup",
        "title": "Onboard Customers in Minutes, <span class=\"text-indigo-500 dark:text-purple-400\">Not Days.</span>",
        "subtitle": "Onboard new customers through a secure, encrypted WhatsApp form. Collect KYC documents directly in the chat, reducing friction and accelerating growth.",
        "narration": "It starts with secure, instant onboarding. New customers can upload KYC documents directly into an encrypted WhatsApp form, reducing account opening time from days to minutes.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "navTitle": "Onboarding & KYC"
    },
    {
        "id": "sceneAIChatbotBank",
        "component": "SceneAIChatbot",
        "title": "Your 24/7 <span class=\"text-purple-500 dark:text-fuchsia-400\">Personal Banker.</span>",
        "subtitle": "Deploy an AI chatbot to let customers check balances, view transaction history, and get answers to common questions instantly and securely.",
        "narration": "Give your customers 24/7 instant service. An AI chatbot can handle balance inquiries, mini-statements, and common banking questions, freeing up your staff for complex issues.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI Support"
    },
    {
        "id": "sceneDocumentManagementBank",
        "component": "SceneDocumentManagement",
        "title": "Simplify <span class=\"text-cyan-500 dark:text-sky-400\">Loan Applications.</span>",
        "subtitle": "Collect loan applications and required documents—like payslips and ID proof—through a guided WhatsApp form, making the process faster and easier.",
        "narration": "Simplify the loan application process. Customers can fill out an interactive form and upload all required documents directly in the chat, accelerating approval times.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Loan Origination"
    },
    {
        "id": "sceneSheet2System",
        "component": "SceneSheet2System",
        "title": "From Ledger to <span class=\"text-emerald-500\">Live System.</span>",
        "subtitle": "Manage loan application statuses, customer records, or compliance checks. Turn your operational spreadsheets into secure, real-time apps for your team on WhatsApp.",
        "narration": "Instantly transform your operational spreadsheets into secure, real-time apps. Let your team manage loan statuses, view customer records, or track compliance checks directly from WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Systems"
    },
    {
        id: 'sceneTemplateIntro-banks',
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
        "id": "sceneCaseStudyBank",
        "component": "Scene5c",
        "narration": "Capital Bank cut their loan application time by 70% using WhatsForm, improving their lead-to-conversion rate, all within a secure WhatsApp environment.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Capital Bank",
            "achievement": "70% Reduction in Loan Application Time",
            "details": [
                "Replaced cumbersome web forms with an interactive <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\">WhatsApp loan application</span>.",
                "Automated document collection and initial verification, <strong>cutting processing time from days to hours</strong>.",
                "Synced lead data directly to their core banking CRM, providing loan officers with instant, qualified leads."
            ],
            "flow": [
                { "text": "Customer Inquires", "icon": "WhatsAppIcon" },
                { "text": "Fills Application Form", "icon": "FormIcon" },
                { "text": "Lead in CRM", "icon": "CrmIcon" }
            ],
            "quote": `WhatsForm has been a paradigm shift for our retail banking. We're qualifying and processing loans faster than ever, all on the platform our customers prefer.`,
            "cite": "Head of Digital Strategy, Capital Bank",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Bank",
        "component": "Scene6",
        "title": "Ready to build the future of banking?",
        "subtitle": "Stop forcing customers onto legacy systems. Provide convenient, secure service on the platform they trust every day.",
        "narration": "Stop frustrating customers with legacy systems. Provide convenient, secure service on the one app they trust. Start your trial and bring your banking inside WhatsApp.",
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
]};