import { SceneData, PresentationData } from '../../sceneData';

export const travelPresentation: PresentationData = {
  scenes: [
    {
        "id": "sceneIntroTravel1",
        "component": "SceneIntro",
        "title": "Fragmented Journeys. Stressed Guests.",
        "subtitle": `Communication scattered across booking sites, emails, and phone calls creates a disconnected and frustrating guest experience.`,
        "narration": "In travel, the guest experience is scattered across booking sites, emails, and phone calls, causing confusion and stress.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered travel tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroTravel2",
        "component": "SceneIntro",
        "title": "Your Guests are on WhatsApp.",
        "subtitle": "Meet them on the platform they expect to provide a seamless journey from booking to check-out.",
        "narration": "Your guests are on WhatsApp, expecting a seamless journey from booking to checkout. It's time to deliver it.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Travel",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: Your all-in-one platform for bookings, guest services, and travel updates, right inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupTravel",
        "component": "SceneFormMockup",
        "title": "Effortless Bookings. <span class=\"text-rose-500 dark:text-pink-400\">Instant Confirmations.</span>",
        "subtitle": "Let guests book rooms, tours, and experiences with simple, interactive forms and instant confirmations.",
        "narration": "Start with effortless bookings. Allow guests to book rooms, tours, and packages through simple WhatsApp forms, with instant confirmations and automated calendar invites.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Direct Bookings"
    },
    {
        "id": "sceneAIChatbotTravel",
        "component": "SceneAIChatbot",
        "title": "Your 24/7 <span class=\"text-purple-500 dark:text-fuchsia-400\">AI Concierge.</span>",
        "subtitle": "Deploy an AI chatbot to answer questions about amenities, local attractions, and even handle room service orders.",
        "narration": "Deploy a 24/7 AI concierge. This bot can answer guest questions, handle room service requests, and book spa appointments, providing five-star service at any hour.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI Concierge"
    },
    {
        "id": "sceneDripCampaignsTravel",
        "component": "SceneDripCampaigns",
        "title": "Automated Itineraries & <span class=\"text-amber-500 dark:text-orange-400\">Updates.</span>",
        "subtitle": "Keep guests excited and informed. Send automated travel updates, pre-arrival information, and personalized itineraries.",
        "narration": "Ensure a smooth journey. Automatically send guests their travel itineraries, pre-arrival information, and real-time updates on any flight or booking changes.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Guest Communication"
    },
    {
        id: 'sceneTemplateIntro-travel',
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
        "id": "sceneCaseStudyHotel",
        "component": "Scene5c",
        "narration": "Serene Resorts used an AI concierge to handle 70% of guest inquiries and automated pre-arrival communication, driving a 20% increase in ancillary revenue from upsold services like spa treatments.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "Serene Resorts",
            "achievement": "20% Increase in Ancillary Revenue",
            "details": [ "Deployed an <span class=\"font-semibold text-cyan-500 dark:text-cyan-400\">AI concierge</span> to handle 70% of common guest inquiries 24/7.", "Used automated pre-arrival messages to <strong >upsell spa packages and dinner reservations</strong>.", "Centralized special requests in the Team Inbox, ensuring a personalized touch for every guest." ],
            "flow": [ { "text": "Guest Books Room", "icon": "FormIcon" }, { "text": "AI Upsells Spa", "icon": "WhatsAppIcon" }, { "text": "Staff Confirms", "icon": "UserIcon" } ],
            "quote": `The AI concierge is revolutionary. Our front desk is less stressed, and we've seen a significant, measurable increase in guests booking our extra services before they even arrive.`,
            "cite": "General Manager, Serene Resorts",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study: Hotel"
    },
    {
        "id": "sceneCaseStudyTravelAgency",
        "component": "Scene5d",
        "narration": "Wanderlust Travels increased their lead conversion by 35% by using WhatsForm to capture detailed traveler preferences and send automated, personalized tour itineraries.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Wanderlust Travels",
            "achievement": "35% Increase in Lead Conversion",
            "details": [ "Used interactive forms to capture detailed traveler preferences and budget <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\">instantly upon inquiry</span>.", "Automated the creation and delivery of <strong >personalized tour package proposals</strong> via WhatsApp.", "Nurtured leads with drip campaigns featuring destination highlights and early-bird offers." ],
            "flow": [ { "text": "Client Inquiry", "icon": "WhatsAppIcon" }, { "text": "Fills Preference Form", "icon": "FormIcon" }, { "text": "Agent Follows Up", "icon": "CrmIcon" } ],
            "quote": `We used to spend days going back and forth on email. Now, we qualify leads and send beautiful, custom itineraries in hours. Our sales cycle is shorter and our conversion rate has soared.`,
            "cite": "Founder, Wanderlust Travels",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study: Agency"
    },
    {
        "id": "scene6Travel",
        "component": "Scene6",
        "title": "Ready to design the perfect guest journey?",
        "subtitle": "Stop juggling scattered systems. Manage the entire experience on the one app your guests use most.",
        "narration": "Stop managing a fragmented guest experience. Deliver seamless, five-star service on the one app every traveler has. Start your trial and bring your hospitality business inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};