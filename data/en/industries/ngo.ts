import { SceneData, PresentationData } from '../../sceneData';

export const ngoPresentation: PresentationData = {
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
        "id": "sceneIntroNgo1",
        "component": "Scene_Hero",
        "title": "Scattered Communication. Limited Impact.",
        "subtitle": "Non-profits struggle with endless paperwork and inefficiencies in managing volunteers, donations, and beneficiaries.",
        "narration": "For non-profits, managing volunteers, collecting donations, and reaching beneficiaries is a tangle of paperwork and scattered communication.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered NGO tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroNgo2",
        "component": "Scene_Hero",
        "title": "Your Community is on WhatsApp.",
        "subtitle": "Connect with your supporters, volunteers, and beneficiaries on the platform they use and trust every day.",
        "narration": "Your supporters, volunteers, and community are all on WhatsApp. It's time to connect with them on the platform they use and trust.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Community on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Ngo",
        "component": "Scene_BrandIntro",
        "narration": "Introducing WhatsForm: The all-in-one platform to amplify your impact, streamline operations, and build a strong community on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupNgoDonations",
        "component": "Scene_DeviceMockup",
        "title": "Power your cause with frictionless <span class=\"text-green-500 dark:text-lime-400\">donations.</span>",
        "subtitle": "Make giving easy. Create simple, secure donation forms on WhatsApp that supporters can complete in seconds, anytime, anywhere.",
        "narration": "First, power your cause with frictionless donations. Create simple, secure forms that supporters can complete in seconds, directly in WhatsApp, boosting your fundraising efforts.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-lime-100 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "navTitle": "Donations"
    },
    {
        "id": "sceneFormBuilderNgoVolunteers",
        "component": "Scene_BuilderInterface",
        "title": "Mobilize volunteers <span class=\"text-blue-500 dark:text-sky-400\">instantly.</span>",
        "subtitle": "Need help for an event or campaign? Onboard volunteers with easy-to-build registration forms and automate the entire sign-up process.",
        "narration": "Next, mobilize volunteers instantly. Use our drag-and-drop builder to create registration forms for events and campaigns, automating the entire sign-up process.",
        "gradient": "bg-gradient-to-br from-white via-blue-50 to-sky-100 dark:from-slate-900 dark:via-blue-950 dark:to-sky-950",
        "navTitle": "Volunteer Sign-ups"
    },
    {
        "id": "sceneDripCampaignsNgoImpact",
        "component": "Scene_Timeline",
        "title": "Share your impact. <span class=\"text-amber-500 dark:text-orange-400\">Build trust.</span>",
        "subtitle": "Keep your supporters engaged. Send automated updates on how their contributions are making a difference, right to their WhatsApp.",
        "narration": "Build trust by sharing your impact. Send automated updates, success stories, and campaign progress reports to donors and volunteers, keeping them connected to your mission.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Impact Updates"
    },
    {
        id: 'sceneTemplateIntro-ngo',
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
        "id": "sceneCaseStudyAdani",
        "component": "Scene_CaseStudy",
        "narration": "The Adani Foundation in Jaipur streamlined its community projects by using WhatsForm to manage volunteer registration for large-scale plantation drives, resulting in a 40% increase in participation.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "caseStudy": {
            "customer": "Adani Foundation (Jaipur)",
            "achievement": "40% Increase in Volunteer Engagement",
            "details": [ "Used a simple <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp QR code</span> at local events to boost volunteer sign-ups for a plantation drive.", "Automated the sending of event details, reminders, and instructions, <strong >ensuring high turnout and engagement</strong>.", "Collected post-event feedback via a WhatsApp form, building a dedicated community of volunteers for future initiatives." ],
            "flow": [ { "text": "Scans QR Code", "icon": "WhatsAppIcon" }, { "text": "Registers via Form", "icon": "FormIcon" }, { "text": "Becomes a Volunteer", "icon": "UserIcon" } ],
            "quote": "\"WhatsForm allowed us to connect with the local community in Jaipur instantly. Managing hundreds of volunteers for our environmental initiatives became simple, efficient, and highly effective.\"",
            "cite": "Program Coordinator, Adani Foundation (Jaipur)",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "scene6Ngo",
        "component": "Scene_CallToAction",
        "title": "Ready to amplify your impact?",
        "subtitle": "Connect with your community, streamline your operations, and focus on the mission that truly matters.",
        "narration": "Stop struggling with outdated tools. Connect with your supporters and beneficiaries on the platform they use every day. Start your trial and bring your mission inside WhatsApp.",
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
  ]
};