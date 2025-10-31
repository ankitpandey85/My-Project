

import { SceneData, PresentationData } from '../../sceneData';

export const salesPresentation: PresentationData = {
  scenes: [
    {
        "id": "scene1Sales",
        "component": "Scene_BrandIntro",
        "title": "Your High-Performance Sales Engine. Now on <span class=\"text-emerald-500\">WhatsApp</span>.",
        "narration": "Close more deals, faster. Bring your entire sales process, from qualification to closing, inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneAIChatbotSales",
        "component": "Scene_ChatConversation",
        "title": "Engage and qualify leads <span class=\"text-purple-500 dark:text-fuchsia-400\">instantly.</span>",
        "subtitle": "Our AI chatbots engage inbound leads in seconds, qualifying them and routing hot leads directly to your sales team.",
        "narration": "In sales, speed is everything. Our AI chatbots instantly engage new leads, ask qualifying questions, and route only the hottest prospects to your sales reps, 24/7.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "Instant Engagement"
    },
    {
        "id": "sceneSchedulingSales",
        "component": "Scene_FeatureShowcase",
        "title": "Book demos <span class=\"text-green-500 dark:text-lime-400\">without the back-and-forth.</span>",
        "subtitle": "Let qualified leads book a demo or a call directly from the chat. Our scheduler syncs with your calendar.",
        "bullets": ["Automated reminders for demos", "Syncs with sales team calendars", "Reduce no-shows and increase conversions"],
        "narration": "Eliminate the endless back-and-forth of scheduling. Let qualified leads book a demo or sales call directly from the chat, based on your team's real-time availability.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/5412431/pexels-photo-5412431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scheduling Interface" },
        "navTitle": "Demo Booking"
    },
    {
        "id": "sceneDocumentManagementSales",
        "component": "Scene_FeatureShowcase",
        "title": "Send proposals and <span class=\"text-cyan-500 dark:text-sky-400\">close deals</span> in-chat.",
        "subtitle": "Send proposals, quotes, and contracts in WhatsApp. Get notified the moment a client opens them.",
        "narration": "Accelerate your deal cycle. Send proposals, quotes, and contracts directly via WhatsApp and get notified the instant your prospect opens the document.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Send Proposals"
    },
    {
        "id": "sceneFlowBuilderMockupSales",
        "component": "Scene_WorkflowDiagram",
        "title": "Never drop a lead. <span class=\"text-sky-500 dark:text-blue-400\">Ever.</span>",
        "subtitle": "Instantly update your CRM the moment a lead is qualified or a demo is booked. No more manual data entry.",
        "narration": "And never drop a lead again. WhatsForm automatically syncs every interaction to your CRM, creating new leads, updating deal stages, and logging conversations without any manual work.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "CRM Sync"
    },
    {
        "id": "sceneInboxMockupSales",
        "component": "Scene_ProductScreenshot",
        "title": "Collaborate on deals with the <span class=\"text-teal-500 dark:text-cyan-400\">Team Inbox.</span>",
        "subtitle": "Bring in sales managers, handoff leads with ease, and close deals as a team.",
        "narration": "Collaborate as a team to close complex deals. Use the team inbox to handoff leads, bring in managers for approvals, and keep the entire sales process in one place.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "Collaborative Team Inbox" },
        "navTitle": "Team Selling"
    },
    {
        "id": "sceneEngineSales",
        "component": "Scene_Diagram",
        "title": "Your high-performance <span class=\"text-violet-500 dark:text-violet-400\">sales engine.</span>",
        "subtitle": "This integrated engine automates your entire sales cycle, from first contact to final close, all within WhatsApp.",
        "narration": "This is your sales engine. AI qualifies leads, forms gather details, flows sync your CRM, and the inbox is where your team collaborates to close.",
        "gradient": "bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-200 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "The Engine",
        "data": {
            "nodes": [
                { "icon": "AIIcon", "title": "AI Chatbot" },
                { "icon": "FormIcon", "title": "Forms" },
                { "icon": "WorkflowIcon", "title": "Flows" },
                { "icon": "ChatIcon", "title": "Team Inbox" }
            ]
        }
    },
    {
        id: 'sceneTemplateIntro-sales',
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
        "id": "scene6Sales", 
        "component": "Scene_CallToAction",
        "title": "Ready to accelerate your sales cycle?",
        "subtitle": "Stop chasing leads. Start closing deals. Transform your sales process with the power and speed of WhatsApp.",
        "narration": "Stop chasing cold leads and start closing more deals. Transform your sales process with the speed and convenience of WhatsApp. Start your trial today.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};