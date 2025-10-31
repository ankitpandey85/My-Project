

import { SceneData, PresentationData } from '../../sceneData';

export const operationsPresentation: PresentationData = {
  scenes: [
    {
        "id": "scene1Operations",
        "component": "Scene_BrandIntro",
        "title": "Your Operational Command Center. Now on <span class=\"text-emerald-500\">WhatsApp</span>.",
        "narration": "Automate internal workflows, from employee onboarding to field reporting, on the one app your entire team already uses.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupOperations",
        "component": "Scene_DeviceMockup",
        "title": "Streamline employee and <span class=\"text-red-500 dark:text-pink-400\">partner onboarding.</span>",
        "subtitle": "New hires or partners can submit their information and documents through a simple, guided WhatsApp form.",
        "narration": "Streamline your onboarding process. New employees, vendors, or partners can submit all necessary information and documents through a simple, guided form on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-red-100 dark:from-slate-900 dark:via-rose-950 dark:to-red-950",
        "navTitle": "Onboarding"
    },
    {
        "id": "sceneDocumentManagementOperations",
        "component": "Scene_FeatureShowcase",
        "title": "Secure KYC and <span class=\"text-cyan-500 dark:text-sky-400\">document collection.</span>",
        "subtitle": "Collect and verify KYC documents, contracts, and compliance forms with end-to-end encryption.",
        "narration": "Handle compliance with ease. Securely collect and verify KYC documents, contracts, and other sensitive files with end-to-end encryption and permanent storage.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "KYC & Compliance"
    },
    {
        "id": "sceneFlowBuilderMockupOperations",
        "component": "Scene_WorkflowDiagram",
        "title": "Automate internal <span class=\"text-sky-500 dark:text-blue-400\">approval workflows.</span>",
        "subtitle": "From leave requests to expense reports, create simple approval flows that notify the right manager.",
        "narration": "Automate your internal workflows. Create simple approval flows for everything from leave requests to expense reports, automatically notifying managers and updating your HR systems.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "Internal Workflows"
    },
    {
        "id": "sceneFormBuilderOperations",
        "component": "Scene_BuilderInterface",
        "title": "Empower your <span class=\"text-blue-500 dark:text-sky-400\">field teams.</span>",
        "subtitle": "Enable field staff to submit site reports, upload photos, and complete checklists on WhatsApp.",
        "narration": "Empower your field teams. Enable them to submit site reports, log inventory, and complete checklists with photo uploads, all using a simple WhatsApp form from their phone.",
        "gradient": "bg-gradient-to-br from-white via-blue-50 to-sky-100 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "navTitle": "Field Reporting"
    },
    {
        "id": "sceneEngineOperations",
        "component": "Scene_Diagram",
        "title": "Your central <span class=\"text-violet-500 dark:text-violet-400\">operations engine.</span>",
        "subtitle": "This integrated engine automates your internal processes, making your team more efficient.",
        "narration": "This is your operations engine. Forms streamline data collection, Flows automate internal approvals, Inbox manages team tasks, and AI provides instant information.",
        "gradient": "bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-200 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
        "navTitle": "The Engine",
        "data": {
            "nodes": [
                { "icon": "FormIcon", "title": "Forms" },
                { "icon": "WorkflowIcon", "title": "Flows" },
                { "icon": "ChatIcon", "title": "Team Inbox" },
                { "icon": "AIIcon", "title": "AI Chatbot" }
            ]
        }
    },
    {
        id: 'sceneTemplateIntro-operations',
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
        "title": "Connect to your <span class=\"text-indigo-500 dark:text-fuchsia-400\">core systems.</span>",
        "subtitle": "Integrate with your HRIS, ERP, and project management tools. Keep all your business data in sync.",
        "narration": "Keep all your systems in sync. WhatsForm integrates with your core HRIS, ERP, and project management tools so your operational data is always up-to-date.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-slate-200 dark:from-slate-900 dark:via-indigo-950 dark:to-fuchsia-950",
        "navTitle": "Integrations"
    },
    {
        "id": "scene6Operations", 
        "component": "Scene_CallToAction",
        "title": "Ready to streamline your operations?",
        "subtitle": "Stop wrestling with clunky tools. Automate your workflows on the one app your entire team already uses.",
        "narration": "Stop wrestling with clunky internal software. Automate your business operations on the one app your entire team already knows. Start your trial today.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};