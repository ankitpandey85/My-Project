import { SceneData, PresentationData } from '../../sceneData';

export const realEstatePresentation: PresentationData = {
  scenes: [
    {
        "id": "sceneIntro1",
        "component": "SceneIntro",
        "title": "Slow Leads. Cold Deals.",
        "subtitle": "Juggling leads from portals, calls, and emails means opportunities are missed and deals go cold.",
        "narration": "In real estate, speed is everything. But you're stuck juggling leads from portals, calls, and emails while deals go cold.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/scaterd%20tools.jpeg", "alt": "Scattered business tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "Your Clients are on WhatsApp.",
        "subtitle": "Ready to engage instantly. It's time to close deals where the conversation is happening.",
        "narration": "Your clients are on WhatsApp, ready to engage instantly. It's time to close deals where the conversation is happening.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/customers_wa.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The ultimate platform for real estate agents to capture leads, nurture clients, and close deals faster on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupRealEstate",
        "component": "SceneFormMockup",
        "title": "Capture and qualify leads <span class=\"text-sky-500 dark:text-blue-400\">instantly.</span>",
        "subtitle": "Place a WhatsApp QR code on your listings. Prospective buyers scan it and fill out a pre-qualification form right in their chat.",
        "narration": "For real estate, it all starts with instant lead capture. A prospective buyer scans a QR code on your listing and instantly starts a conversation, filling out a qualification form in seconds.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "Lead Capture"
    },
    {
        "id": "sceneAIChatbotRealEstate",
        "component": "SceneAIChatbot",
        "title": "Your 24/7 virtual <span class=\"text-purple-500 dark:text-fuchsia-400\">assistant.</span>",
        "subtitle": "Let an AI chatbot handle initial inquiries, schedule viewings, and answer common questions about properties so you can focus on closing.",
        "narration": "Your AI-powered virtual assistant works around the clock. It handles initial inquiries, schedules viewings, and answers property FAQs, ensuring you never miss a lead.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI Assistant"
    },
    {
        "id": "sceneDripCampaigns",
        "component": "SceneDripCampaigns",
        "title": "Nurture buyers on <span class=\"text-amber-500 dark:text-orange-400\">autopilot.</span>",
        "subtitle": "Automatically send new listing alerts, price updates, and market insights to your pipeline, keeping your clients engaged and informed.",
        "narration": "Nurture your leads automatically. Send new listing alerts, price updates, and local market insights through drip campaigns, staying top-of-mind with every potential buyer.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Client Nurturing"
    },
    {
        id: 'sceneTemplateIntro-realEstate',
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
        "id": "sceneCaseStudyRealEstate",
        "component": "Scene5c",
        "narration": "A leading brokerage firm used WhatsForm to automate lead qualification and follow-up, resulting in a 30% increase in scheduled property viewings and a faster sales cycle.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "caseStudy": {
            "customer": "Prestige Properties",
            "achievement": "Accelerating the Sales Cycle",
            "details": ["Automated lead qualification from property portals on <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span>.", "Achieved a <strong>30% increase</strong> in scheduled property viewings.", "Synced all client data directly into their CRM, eliminating manual entry."],
            "flow": [{ "text": "Portal Inquiry", "icon": "WhatsAppIcon" }, { "text": "AI Qualification", "icon": "FormIcon" }, { "text": "Alert to Agent", "icon": "CrmIcon" }],
            "quote": "\"WhatsForm has become our secret weapon. We engage leads faster, and our agents can focus on high-intent clients. It's a must-have.\"",
            "cite": "Sales Director, Prestige Properties",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "Trusted by top agents and brokerages.",
        "subtitle": "High-performing real estate professionals choose WhatsForm to streamline their sales process and deliver superior client service.",
        "narration": "Join the high-performing real estate professionals who use WhatsForm to close more deals.",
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
        "title": "Ready to close deals faster?",
        "subtitle": "Stop chasing cold leads. Start building relationships and closing deals on the app your clients prefer.",
        "narration": "With WhatsForm, you stop chasing cold leads. You build relationships on the app your clients prefer. Start your 14-day guided trial, and bring your real estate business inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};