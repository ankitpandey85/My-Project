

import { SceneData, PresentationData } from '../../sceneData';

export const supportPresentation: PresentationData = {
  scenes: [
    {
        "id": "scene1Support",
        "component": "Scene_BrandIntro",
        "title": "5-Star Customer Support. Delivered on <span class=\"text-emerald-500\">WhatsApp</span>.",
        "narration": "Turn WhatsApp into a collaborative, efficient command center for delighting your customers with fast, personal service.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneInboxMockupSupport",
        "component": "Scene_ProductScreenshot",
        "title": "Turn chaos into <span class=\"text-teal-500 dark:text-cyan-400\">collaboration.</span>",
        "subtitle": "Bring all customer conversations into one shared inbox. Assign chats and resolve issues faster, as a team.",
        "narration": "It starts with the Team Inbox. Turn chaotic customer messages into organized, trackable conversations. Assign tickets, collaborate with private notes, and resolve issues faster.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "Collaborative Team Inbox" },
        "navTitle": "Team Inbox"
    },
    {
        "id": "sceneAIChatbotSupport",
        "component": "Scene_ChatConversation",
        "title": "Instant support, <span class=\"text-purple-500 dark:text-fuchsia-400\">24/7.</span>",
        "subtitle": "Deploy an AI chatbot to instantly answer common questions and handle routine inquiries.",
        "narration": "Provide instant support, 24/7. Our AI chatbots can handle up to 80% of common questions, check order statuses, and process requests, freeing your human agents for high-priority issues.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI Chatbot"
    },
    {
        "id": "sceneFlowBuilderMockupSupport",
        "component": "Scene_WorkflowDiagram",
        "title": "Automate your <span class=\"text-sky-500 dark:text-blue-400\">support workflows.</span>",
        "subtitle": "Automatically create tickets in your helpdesk, route issues to the right expert, and send status updates.",
        "narration": "Automate your entire support workflow. When a new issue comes in, automatically create a ticket, route it to the right agent, and send the customer a confirmation.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "Ticketing Automation"
    },
    {
        "id": "sceneFormMockupSupport",
        "component": "Scene_DeviceMockup",
        "title": "Measure satisfaction with <span class=\"text-red-500 dark:text-pink-400\">in-chat surveys.</span>",
        "subtitle": "After resolving an issue, automatically send a simple CSAT survey to gather feedback.",
        "narration": "And finally, measure what matters. After an issue is resolved, automatically send a quick CSAT or NPS survey to gather feedback and track your team's performance.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-red-100 dark:from-slate-900 dark:via-rose-950 dark:to-red-950",
        "navTitle": "Feedback"
    },
    {
        "id": "sceneEngineSupport",
        "component": "Scene_Diagram",
        "title": "Your 5-star <span class=\"text-violet-500 dark:text-violet-400\">support engine.</span>",
        "subtitle": "This is your complete support system. Every step, from first contact to final resolution, is handled in WhatsApp.",
        "narration": "This is your support engine. Forms gather issue details, AI provides instant answers, the Inbox organizes your agents, and Flows automate ticketing.",
        "gradient": "bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-200 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "The Engine",
        "data": {
            "nodes": [
                { "icon": "FormIcon", "title": "Forms" },
                { "icon": "AIIcon", "title": "AI Chatbot" },
                { "icon": "ChatIcon", "title": "Team Inbox" },
                { "icon": "WorkflowIcon", "title": "Flows" }
            ]
        }
    },
    {
        id: 'sceneTemplateIntro-support',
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
        "id": "sceneIntegrations",
        "component": "Scene_IntegrationLogos",
        "title": "Connect to your <span class=\"text-indigo-500 dark:text-fuchsia-400\">helpdesk.</span>",
        "subtitle": "Integrate with Zendesk, Freshdesk, and other leading helpdesk platforms to keep your systems in sync.",
        "narration": "WhatsForm seamlessly integrates with helpdesk tools like Zendesk and Freshdesk, ensuring all your customer conversations are centrally logged and tracked.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-slate-200 dark:from-slate-900 dark:via-indigo-950 dark:to-fuchsia-950",
        "navTitle": "Integrations"
    },
    {
        "id": "scene6Support", 
        "component": "Scene_CallToAction",
        "title": "Ready to delight your customers?",
        "subtitle": "Stop making customers wait. Provide fast, personal, and effective support on the app they prefer.",
        "narration": "Stop making your customers wait. Deliver fast, personal, and effective support on the app they use every day. Start your free trial.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};