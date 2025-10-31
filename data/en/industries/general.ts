

// FIX: Removed file extension from import path.
import { SceneData, PresentationData } from '../../sceneData';

export const generalPresentation: PresentationData = {
    scenes: [
        {
            "id": "sceneIntro1",
            "component": "Scene_Hero",
            "title": "Scattered Conversations. Missed Opportunities.",
            "subtitle": "Scattered tools lead to a poor customer experience and stalled growth.",
            "narration": "Your business conversations are scattered everywhere, leading to missed opportunities and a fragmented customer experience.",
            "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered business tools" },
            "navTitle": "The Problem",
            "duration": 8000
        },
        {
            "id": "sceneIntro2",
            "component": "Scene_Hero",
            "title": "Your Customers Are on WhatsApp. Your Tools Aren't.",
            "subtitle": "Meet customers on the platform they already love and trust.",
            "narration": "Your customers are on WhatsApp, but your business tools are not. It's time to bridge that gap.",
            "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
            "navTitle": "The Opportunity",
            "duration": 8000
        },
        {
            id: 'whatsform-intro',
            component: 'Scene_Hero',
            layout: 'split',
            title: 'WhatsForm: From Conversation to Conversion',
            subtitle: 'Transforming WhatsApp into a Business Growth Engine.',
            narration: 'Welcome to WhatsForm. In this presentation, we will explore how our platform transforms WhatsApp from a simple chat app into a powerful engine for business growth, turning every conversation into a conversion.',
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'Introduction',
            media: { type: 'image', src: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1', alt: 'WhatsForm Screen Builder' },
            "duration": 14000
        },
        {
            "id": "whatsform-summary-problem",
            "component": "Scene_TwoColumnLayout",
            "title": "The Problem: Scattered & Inefficient",
            "narration": "Businesses rely on WhatsApp but struggle with scattered chats and lost context, leading to missed opportunities.",
            "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
            "navTitle": "Platform: Problem",
            "data": {
                "columns": [{
                    "title": "The Problem",
                    "items": [
                        { "icon": "ChatIcon", "text": "Businesses rely on WhatsApp but struggle with scattered chats and lost context." },
                        { "icon": "ExclamationIcon", "text": "This chaos leads to missed opportunities and a fragmented customer experience." }
                    ]
                }]
            },
            "duration": 8000
        },
        {
            "id": "whatsform-summary-solution",
            "component": "Scene_TwoColumnLayout",
            "title": "The Solution: Structure & Automation",
            "narration": "WhatsForm converts that chaos into structured data, collaborative workflows, and automated engagement.",
            "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
            "navTitle": "Platform: Solution",
            "data": {
                "columns": [{
                    "title": "The Solution",
                    "items": [
                        { "icon": "KanbanIcon", "text": "Structure from Chaos: Centralize contacts & conversations." },
                        { "icon": "UsersIcon", "text": "Team Collaboration: Shared inbox, assignments & notes." },
                        { "icon": "WorkflowIcon", "text": "Scalable Automation: Scheduling, templates & campaigns." }
                    ]
                }]
            },
            "duration": 6000
        },
        {
            id: 'whatsform-challenge',
            component: 'Scene_FeatureShowcase',
            title: '<span class="text-rose-500">The Challenge:</span> Chaos & Missed Opportunities',
            subtitle: "Unstructured WhatsApp chats lead to lost leads and poor relationships.",
            narration: 'The core challenge is chaos. Unstructured chats lead to missed follow-ups, lost context, and inefficient outreach. This is where opportunities are lost.',
            gradient: 'bg-gradient-to-br from-rose-50 to-red-100 dark:from-rose-900 dark:to-red-800',
            navTitle: 'The Challenge',
            bullets: [
                'Unstructured chats: scattered across devices and agents',
                'Missed follow-ups: no reminders or visibility',
                'Lost context: no single source of truth for contacts',
                'Inefficient outreach: manual responses limit scale'
            ],
            "duration": 10000
        },
        {
            id: 'whatsform-connects',
            component: 'Scene_Table',
            title: 'Connects: Centralizing Business Context',
            subtitle: "Get a 360° view of contacts, orgs, and groups for targeted outreach.",
            narration: 'Our "Connects" feature solves this by centralizing context. We structure individual contacts, organization profiles, and strategic groups, giving you a 360-degree view of every relationship.',
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'Connects',
            data: {
                headers: ["Context Layer", "Details"],
                rows: [
                    ["Individual Contacts", "History, tags, follow-ups"],
                    ["Organization Profiles", "Company details, roles, linked contacts"],
                    ["Strategic Grouping", "Custom segments by geography, stage"]
                ]
            },
            "duration": 12000
        },
        {
            id: 'whatsform-inbox',
            component: 'Scene_Table',
            title: 'Team Inbox: Command Center',
            subtitle: "Collaborate with assignments, private notes, and quick replies.",
            narration: 'The Team Inbox is your command center for collaboration. With tabs for active, assigned, and unread chats, and tools for assigning tasks and leaving notes, your team can work together to conquer the inbox.',
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'Team Inbox',
            data: {
                headers: ["Tab", "Purpose"],
                rows: [
                    ["Active", "24h open session"],
                    ["Mine", "Chats assigned to you"],
                    ["Unread", "New messages"],
                    ["Shared", "Reassigned conversations"]
                ]
            },
            "duration": 15000
        },
        {
            id: 'whatsform-calendar',
            component: 'Scene_CardGrid',
            title: 'Calendar Dashboard: From Talk to Action',
            subtitle: 'Drive productivity, conversions, and a better customer experience.',
            narration: 'Our Calendar Dashboard turns talk into action. It provides a unified view of all communications, smart scheduling for events, actionable agendas, and tools for team coordination, leading to better business outcomes.',
            cardSetId: "calendarDashboardItems",
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'Calendar',
            "duration": 14000
        },
        {
            id: 'whatsform-templates',
            component: 'Scene_Diagram',
            title: 'Template Center & Content Engine',
            subtitle: 'Easily create, collaborate on, and submit templates for Meta approval.',
            narration: 'The Template Center is your content engine. Manage everything from your media library and quick replies to carousels, forms, and official message templates in one place, with a clear workflow for creation and approval.',
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'Templates',
            data: {
                nodes: [
                    { icon: 'RichTemplatesIcon', title: 'Media Library' },
                    { icon: 'ChatIcon', title: 'Quick Replies' },
                    { icon: 'LayersIcon', title: 'Carousel' },
                    { icon: 'FormIcon', title: 'Forms' },
                ],
                centerNode: { icon: 'DocumentIcon', title: 'Templates' }
            },
            "duration": 16000
        },
        {
            id: 'whatsform-campaigns',
            component: 'Scene_Table',
            title: 'Campaigns & Automation',
            subtitle: 'Define your campaign, select an audience, schedule, and launch.',
            narration: 'Our Campaigns and Automation tools allow for targeted outreach. Choose between a Standard Campaign for cold contacts using pre-approved templates, or a Session Campaign for active conversations with any message type.',
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'Campaigns',
            data: {
                headers: ["Attribute", "Standard Campaign", "Session Campaign"],
                rows: [
                    ["Use case", "Cold / inactive contacts", "Active session"],
                    ["Message type", "Pre-approved templates", "Any message"],
                    ["Audience", "Contact groups", "Scheduled tab"],
                    ["Example", "Multi-step drip", "Onboarding sequence"]
                ]
            },
            "duration": 14000
        },
         {
            "id": "sceneFormSliderGeneralEn",
            "component": "Scene_FormSlider",
            "title": "A <span class=\"text-violet-500\">Form</span> for Every Need.",
            "subtitle": "Get started in minutes with templates for any business goal.",
            "narration": "From lead generation to customer feedback, get started in minutes with our beautiful templates designed for any business goal.",
            "cardSetId": "formTemplates",
            "gradient": "bg-gradient-to-br from-slate-50 via-gray-100 to-zinc-200 dark:from-[#1e1e2c] dark:via-slate-900 dark:to-black",
            "navTitle": "Form Templates",
            "duration": 10000
        },
         {
            id: 'whatsform-ai',
            component: 'Scene_CardGrid',
            title: 'AI Agents & Deep Integration',
            subtitle: 'Leverage AI and integrations to build a fully automated business.',
            narration: 'Finally, our AI Agents and Deep Integration capabilities bring it all together. From AI-powered support and sales agents to two-way API sync with your CRM and ERP, we provide the tools for true, scalable automation.',
            cardSetId: "aiAndIntegrations",
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
            navTitle: 'AI & Integrations',
            "duration": 17000
        },
        {
            id: 'whatsform-conclusion',
            component: 'Scene_CallToAction',
            title: 'Conclusion: The WhatsForm Advantage',
            subtitle: 'Structure chaos, enable collaboration, and scale with automation.',
            narration: 'This is the WhatsForm advantage: Structure from chaos, seamless team collaboration, scalable automation, and deep integration. We empower your team to engage, automate, and grow on WhatsApp.',
            gradient: 'bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900',
            navTitle: 'Conclusion',
            "duration": 13000
        }
    ]
};