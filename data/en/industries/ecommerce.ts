import { SceneData, PresentationData } from '../../sceneData.ts';

export const ecommercePresentation: PresentationData = {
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
        "title": "Your Sales Funnel is Leaking.",
        "subtitle": `Customers drop off your website, abandon carts, and your marketing emails go unread, leading to lost revenue.`,
        "narration": "Your sales funnel is leaking. Customers drop off from your website, abandon carts, and your marketing emails go unread.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/scaterd%20tools.jpeg", "alt": "Scattered business tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "Your Customers Live on WhatsApp.",
        "subtitle": "Stop leading them to a different channel. Start selling inside the app they use every day.",
        "narration": "Your customers live on WhatsApp. It's time to stop leading them away from it and start selling to them inside it.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/customers_wa.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The complete conversational commerce platform to sell, support, and re-engage customers on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupEcommerce",
        "component": "SceneFormMockup",
        "title": "Conversational Commerce that <span class=\"text-rose-500 dark:text-pink-400\">Converts.</span>",
        "subtitle": "Capture orders through smooth, in-chat forms that boost completion rates and make buying effortless for your customers.",
        "narration": "Turn chats into checkouts. With WhatsForm, you can capture orders and process payments through simple in-chat forms, dramatically increasing your conversion rates.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Sales"
    },
    {
        "id": "sceneAIChatbot",
        "component": "SceneAIChatbot",
        "title": "Recover Carts with <span class=\"text-purple-500 dark:text-fuchsia-400\">AI Agents.</span>",
        "subtitle": "Deploy AI chatbots to automatically follow up on abandoned carts and guide users to checkout 24/7, turning lost revenue into sales.",
        "narration": "Deploy AI chatbots to automatically follow up on abandoned carts. They can answer product questions, offer discounts, and guide users to checkout, boosting your recovery rate.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "Cart Recovery"
    },
    {
        "id": "sceneSheet2System",
        "component": "SceneSheet2System",
        "title": "Live Order & Inventory <span class=\"text-emerald-500\">Management.</span>",
        "subtitle": "Connect your order or inventory Google Sheet to create a live app. Let your team search for orders, update statuses, or check stock levels right from WhatsApp.",
        "narration": "Run your e-commerce operations from anywhere. Connect your order or inventory sheet to create a live app your team can use inside WhatsApp to track orders and manage stock.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Inventory"
    },
    {
        id: 'sceneTemplateIntro-ecommerce',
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
        "id": "sceneDripCampaigns",
        "component": "SceneDripCampaigns",
        "title": "Re-engage & Upsell on <span class=\"text-amber-500 dark:text-orange-400\">Autopilot.</span>",
        "subtitle": "Send automated follow-ups and personalized offers to turn one-time buyers into loyal customers and increase lifetime value.",
        "narration": "Turn one-time buyers into loyal customers. Send automated post-purchase follow-ups, broadcast new arrivals, and run personalized promotional campaigns to increase lifetime value.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Re-engagement"
    },
     {
        "id": "sceneInboxMockup",
        "component": "SceneInboxMockup",
        "title": "5-Star Support in <span class=\"text-teal-500 dark:text-cyan-400\">One Inbox.</span>",
        "subtitle": "Manage order inquiries, returns, and support requests from a single team inbox for fast, personalized service.",
        "narration": "Deliver 5-star support from one team inbox. Manage order inquiries, returns, and all customer communication to provide fast, personalized service that builds loyalty.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://web.waflow.in/files/team_inbox.png", "alt": "Collaborative Team Inbox for E-commerce" },
        "navTitle": "Support"
    },
    {
        "id": "sceneCaseStudyEcommerce",
        "component": "Scene5c",
        "narration": "E-commerce brands are using WhatsForm to recover abandoned carts right inside WhatsApp, resulting in a 25% increase in recovered sales. It's conversational commerce that converts.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "caseStudy": {
            "customer": "Glow & Co.",
            "achievement": "Boosting Sales with Conversational Commerce",
            "details": ["<span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span> पर ऑटोमेटेड एबंडंड कार्ट रिकवरी फ़्लोज़ इम्प्लीमेंट किए।", "रिकवर्ड कार्ट्स से कन्वर्जन्स में <strong>25% की बढ़ोत्तरी</strong> देखी।", "इंस्टेंट, पर्सनलाइज़्ड रिमाइंडर्स के साथ कस्टमर एक्सपीरियंस को बेहतर बनाया।"],
            "flow": [{ "text": "Cart Abandoned", "icon": "WhatsAppIcon" }, { "text": "Automated Reminder", "icon": "CrmIcon" }, { "text": "Purchase Completed", "icon": "FormIcon" }],
            "quote": `"WhatsForm turned our WhatsApp into a revenue machine. The abandoned cart workflow is a game-changer for our D2C brand."`,
            "cite": "Founder, Glow & Co.",
            "themeColor": "purple"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "Trusted by top D2C and e-commerce brands.",
        "subtitle": "The fastest-growing online retailers use WhatsForm to drive sales on WhatsApp.",
        "narration": "Join the fastest-growing online brands who use WhatsForm to drive sales on WhatsApp.",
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
        "title": "Ready to turn conversations into conversions?",
        "subtitle": "Stop losing customers on your website. Start selling on the app they open 50 times a day.",
        "narration": "With WhatsForm, you stop losing customers to friction. You start selling on the app they open 50 times a day. Start your 14-day guided trial, and build your e-commerce empire on WhatsApp.",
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