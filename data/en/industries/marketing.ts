import { SceneData, PresentationData } from '../../sceneData';

export const marketingPresentation: PresentationData = {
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
        "id": "scene1Marketing",
        "component": "Scene_BrandIntro",
        "title": "Your Entire Marketing Funnel. Now on <span class=\"text-emerald-500\">WhatsApp</span>.",
        "narration": "From lead capture to conversion, WhatsForm turns the world's most popular messaging app into your most powerful marketing channel.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupMarketing",
        "component": "Scene_DeviceMockup",
        "title": "Generate high-quality leads on <span class=\"text-red-500 dark:text-pink-400\">autopilot.</span>",
        "subtitle": "Place a QR code on your ads. When users scan it, they can fill out a lead form directly in WhatsApp.",
        "narration": "Generate high-quality leads on autopilot. A simple QR code on your ads can initiate a WhatsApp conversation, guiding users through a lead capture form with ease.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-red-100 dark:from-slate-900 dark:via-rose-950 dark:to-red-950",
        "navTitle": "Lead Generation"
    },
    {
        "id": "sceneAIChatbotMarketing",
        "component": "Scene_ChatConversation",
        "title": "Qualify leads with <span class=\"text-purple-500 dark:text-fuchsia-400\">24/7 AI.</span>",
        "subtitle": "Our AI agents instantly engage new leads, ask qualifying questions, and route hot prospects to your sales team.",
        "narration": "Let our AI agents qualify leads for you 24/7. They can ask screening questions, determine intent, and even book demos, so your sales team only talks to the hottest prospects.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "Lead Qualification"
    },
    {
        "id": "sceneDripCampaignsMarketing",
        "component": "Scene_Timeline",
        "title": "Nurture leads with <span class=\"text-amber-500 dark:text-orange-400\">drip campaigns.</span>",
        "subtitle": "Don't let leads go cold. Automatically send a series of personalized messages to nudge them towards a sale.",
        "narration": "Don't let good leads go cold. With drip campaigns, you can automatically send personalized follow-ups, case studies, and special offers to nurture them towards conversion.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Nurturing"
    },
    {
        "id": "sceneFormBuilderMarketing",
        "component": "Scene_BuilderInterface",
        "title": "Run contests and <span class=\"text-blue-500 dark:text-sky-400\">giveaways.</span>",
        "subtitle": "Boost engagement by running interactive contests and surveys directly in WhatsApp to build brand loyalty.",
        "narration": "Boost audience engagement with interactive contests and giveaways. Use our form builder to easily create fun campaigns that capture valuable user data.",
        "gradient": "bg-gradient-to-br from-white via-blue-50 to-sky-100 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "navTitle": "Engagement"
    },
    {
        "id": "sceneEngineMarketing",
        "component": "Scene_Diagram",
        "title": "Your entire <span class=\"text-violet-500 dark:text-violet-400\">marketing funnel.</span>",
        "subtitle": "From first contact to final conversion, our engine powers every step of your marketing funnel, right inside WhatsApp.",
        "narration": "This integrated engine powers your entire funnel. Use Forms for lead capture, AI to qualify them, Flows to nurture them, and Inbox to connect with high-value prospects.",
        "gradient": "bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-200 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "The Engine",
        "data": {
            "nodes": [
                { "icon": "FormIcon", "title": "Forms" },
                { "icon": "AIIcon", "title": "AI Chatbot" },
                { "icon": "WorkflowIcon", "title": "Flows" },
                { "icon": "ChatIcon", "title": "Team Inbox" }
            ]
        }
    },
    {
        id: 'sceneTemplateIntro-marketing',
        component: 'Scene_FeatureShowcase',
        title: 'Mastering <span class="text-violet-500">WhatsApp Templates</span>',
        subtitle: `Pre-approved messages to communicate with customers efficiently and at scale.`,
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
        "id": "sceneIntegrations",
        "component": "Scene_IntegrationLogos",
        "title": "Sync with your <span class=\"text-indigo-500 dark:text-fuchsia-400\">marketing stack.</span>",
        "subtitle": "Automatically send new leads and customer data to your favorite tools like HubSpot, Salesforce, and Google Sheets.",
        "narration": "And yes, WhatsForm seamlessly syncs with your existing marketing stack. Automatically push new leads and data to HubSpot, Salesforce, Google Sheets, and more.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-slate-200 dark:from-slate-900 dark:via-indigo-950 dark:to-fuchsia-950",
        "navTitle": "Integrations"
    },
    {
        "id": "scene6Marketing", 
        "component": "Scene_CallToAction",
        "title": "Ready to revolutionize your marketing?",
        "subtitle": "Stop fighting for attention in crowded inboxes. Start conversations on the app your customers use every day.",
        "narration": "Stop fighting for attention in crowded email inboxes. Start building relationships on the one app your customers use every day. Start your trial now.",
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