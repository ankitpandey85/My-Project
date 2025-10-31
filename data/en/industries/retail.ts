import { SceneData, PresentationData } from '../../sceneData';

export const retailPresentation: PresentationData = {
  scenes: [
    {
        "id": "sceneIntroRetail1",
        "component": "SceneIntro",
        "title": "Broken Experience. Lost Sales.",
        "subtitle": "The gap between online browsing and in-store shopping creates a disjointed customer journey, leading to missed opportunities.",
        "narration": "For retailers, the line between online browsing and in-store shopping is broken, leading to lost sales and a disconnected customer experience.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered retail tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroRetail2",
        "component": "SceneIntro",
        "title": "Your Customers are on WhatsApp.",
        "subtitle": "Whether they're at home or in your store, leverage their favorite app to create a seamless omnichannel experience.",
        "narration": "Your customers are on WhatsApp, whether at home or in your store. It's time to build a seamless omnichannel experience for them.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Retail",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The ultimate platform to merge your digital and physical retail, creating one seamless journey on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupRetail",
        "component": "SceneFormMockup",
        "title": "From chat to checkout to <span class=\"text-rose-500 dark:text-pink-400\">click and collect.</span>",
        "subtitle": "Let customers reserve items via WhatsApp and pick them up in-store. Bridge the online-offline gap and drive foot traffic.",
        "narration": "Bridge the gap between online and offline. Allow customers to browse online, reserve their favorite items through a simple WhatsApp form, and pick them up at their nearest store.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Click & Collect"
    },
    {
        "id": "sceneAIChatbotRetail",
        "component": "SceneAIChatbot",
        "title": "Your in-store <span class=\"text-purple-500 dark:text-fuchsia-400\">AI assistant.</span>",
        "subtitle": "Empower shoppers to scan a QR code in-store to check stock, ask for product details, or request assistance, all via an AI chatbot.",
        "narration": "Put an AI assistant in every aisle. Shoppers can scan a QR code to ask about product availability, check for other sizes, or request help, all without having to find a staff member.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "Live Inventory"
    },
    {
        "id": "sceneDripCampaignsRetail",
        "component": "SceneDripCampaigns",
        "title": "An omnichannel <span class=\"text-amber-500 dark:text-orange-400\">loyalty program.</span>",
        "subtitle": "Onboard customers to your loyalty program on WhatsApp. Send them personalized offers they can redeem both online and in-store.",
        "narration": "Build a loyalty program that works everywhere. Onboard customers via WhatsApp and send them exclusive offers and QR codes they can redeem seamlessly, both on your website and in your physical stores.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Omnichannel Loyalty"
    },
    {
        id: 'sceneTemplateIntro-retail',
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
        "id": "sceneCaseStudyRetail",
        "component": "Scene5c",
        "narration": "Fashion retailer UrbanThreads increased in-store foot traffic by 25% with their 'Reserve and Collect' service on WhatsForm and used an AI bot to handle 60% of in-store stock queries.",
        "gradient": "bg-gradient-to-br from-white via-teal-50 to-green-100 dark:from-slate-900 dark:via-teal-950 dark:to-green-950",
        "caseStudy": {
            "customer": "UrbanThreads",
            "achievement": "25% Increase in Foot Traffic",
            "details": ["Launched a 'Reserve and Collect' service on WhatsApp, allowing customers to reserve items online for <span class=\"font-semibold text-teal-500 dark:text-teal-400\">in-store pickup</span>.", "Deployed an AI bot to handle real-time inventory checks, <strong >freeing up store associates</strong> to focus on sales.", "Created a unified customer profile by tracking both online and in-store purchases through the loyalty program."],
            "flow": [{ "text": "Customer Reserves Item", "icon": "WhatsAppIcon" }, { "text": "AI Confirms Stock", "icon": "FormIcon" }, { "text": "Picks Up In-Store", "icon": "UserIcon" }],
            "quote": "\"WhatsForm finally connected our e-commerce site to our physical stores. The click-and-collect feature is a huge driver of foot traffic, and our customers love the convenience.\"",
            "cite": "Head of Retail Operations, UrbanThreads",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Retail",
        "component": "Scene6",
        "title": "Ready to build the future of retail?",
        "subtitle": "Unify your online and offline channels. Create seamless, personalized shopping experiences on your customers' favorite app.",
        "narration": "Stop treating your online and offline channels as separate businesses. Create a truly integrated experience on the one app your customers use every day. Start your trial today.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};