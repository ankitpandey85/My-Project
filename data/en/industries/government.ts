import { SceneData, PresentationData } from '../../sceneData';

export const governmentPresentation: PresentationData = {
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
        "id": "sceneIntroGov1",
        "component": "SceneIntro",
        "title": "Complex Portals. Long Queues.",
        "subtitle": "Citizen services are often stuck behind complex systems, creating frustration and distance between government and the public.",
        "narration": "Citizen services are often stuck behind complex web portals and long queues, creating a disconnect between government and the people.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered government systems" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroGov2",
        "component": "SceneIntro",
        "title": "Your Citizens Are on WhatsApp.",
        "subtitle": "Deliver governance on the platform they use every day to improve access and build trust.",
        "narration": "Your citizens are on WhatsApp. It's time to deliver governance on the platform they use every single day.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Citizens on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Gov",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The secure platform for digital governance, delivered directly on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupGov",
        "component": "SceneFormMockup",
        "title": "Accessible Governance. <span class=\"text-orange-500 dark:text-amber-400\">Instant Feedback.</span>",
        "subtitle": "Empower citizens to submit grievances, suggestions, and service requests through simple, secure forms on WhatsApp. No apps, no portals.",
        "narration": "It starts by making governance accessible. Empower citizens to submit grievances, apply for services, and provide feedback through simple WhatsApp forms. No complex apps, no confusing websites.",
        "gradient": "bg-gradient-to-br from-white via-orange-50 to-amber-100 dark:from-slate-900 dark:via-orange-950 dark:to-amber-950",
        "navTitle": "Citizen Services"
    },
    {
        "id": "sceneFlowBuilderMockupGov",
        "component": "Scene_WorkflowDiagram",
        "title": "From submission to <span class=\"text-sky-500 dark:text-blue-400\">resolution.</span>",
        "subtitle": "Automate the entire workflow. Route requests to the right departments, create tickets, and send citizens automated status updates.",
        "narration": "Once a request is submitted, automate the workflow. Instantly route it to the correct department, create a service ticket, and send automated status updates, ensuring transparency and accountability.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "Automation"
    },
    {
        "id": "sceneSheet2System",
        "component": "Scene_DataFlowDiagram",
        "title": "Live Public <span class=\"text-emerald-500\">Service Management.</span>",
        "subtitle": "Turn your service requests, public records, or vendor lists into a live app. Enable your teams to manage and update crucial data directly from WhatsApp.",
        "narration": "Modernize your public service management. Convert spreadsheets for service requests or vendor lists into a live app that your teams can access and update from WhatsApp, ensuring data is always current.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Management"
    },
    {
        "id": "sceneInboxMockupGov",
        "component": "SceneInboxMockup",
        "title": "Unified Citizen Service. <span class=\"text-teal-500 dark:text-cyan-400\">Collaborative Action.</span>",
        "subtitle": "Manage all citizen interactions in one shared inbox. Assign tasks between departments, track progress, and ensure no request is ever missed.",
        "narration": "Manage all interactions in a unified shared inbox. Assign tasks between departments, track progress with private notes, and collaborate to ensure every citizen issue is resolved efficiently.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "Government Team Inbox" },
        "navTitle": "Collaboration"
    },
    {
        id: 'sceneTemplateIntro-government',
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
        "id": "sceneCaseStudyCMGov",
        "component": "Scene5c",
        "narration": "In an innovative move, the Chief Minister's Office in Rajasthan launched a direct WhatsApp line for appointment requests. Citizens fill out a form, upload documents, and receive updates, all within the chat.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "caseStudy": {
            "customer": "CMO Rajasthan Initiative",
            "achievement": "Direct Citizen Access to the Chief Minister",
            "details": ["Created a direct WhatsApp number for citizens to request appointments with the <span class=\"font-semibold text-purple-500 dark:text-purple-400\">Chief Minister</span>.","Simplified the process with a form for details and a required <strong >document upload</strong>, all within the chat.","The CM's secretariat manages all requests in real-time, reviewing, rejecting, or scheduling appointments, with automated status updates sent to citizens."],
            "flow": [{ "text": "Citizen sends 'CM'", "icon": "WhatsAppIcon" },{ "text": "Fills Appointment Form", "icon": "FormIcon" },{ "text": "Secretariat Reviews", "icon": "UserIcon" }],
            "quote": `This initiative has democratized access. Any citizen can now reach the highest office with just a WhatsApp message, cutting through bureaucratic hurdles. It is e-governance in its purest form.`,
            "cite": "Member, CM's Personal Secretariat",
            "themeColor": "purple"
        },
        "navTitle": "Case Study: CMO Access"
    },
    {
        "id": "sceneCaseStudyBikri",
        "component": "Scene5d",
        "narration": "A state government's e-sales portal for vendors saw a 300% increase in onboarding after implementing a simple registration and product listing form on WhatsApp, making it accessible to thousands.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "caseStudy": {
            "customer": "Rajasthan e-Bikri Portal",
            "achievement": "300% Increase in Vendor Onboarding",
            "details": [ "Simplified a complex vendor registration process by moving it to an easy <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp-based form</span>.", "Automated the syncing of vendor data and product listings directly with the <strong >government portal's backend systems</strong>.", "Increased vendor participation and portal activity by providing a familiar, mobile-first interface for business transactions." ],
            "flow": [ { "text": "Vendor Scans QR Code", "icon": "WhatsAppIcon" }, { "text": "Fills Registration Form", "icon": "FormIcon" }, { "text": "Live on e-Bikri Portal", "icon": "CrmIcon" } ],
            "quote": `Adoption for our e-sales portal was a challenge. By creating a WhatsApp front-end using WhatsForm, we made it accessible to thousands of vendors overnight.`,
            "cite": "Project Director, Dept. of Commerce",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study: e-Portal"
    },
    {
        "id": "sceneSocialProofGov",
        "component": "SceneSocialProof",
        "title": "Trusted by public officials and <span class=\"text-indigo-500 dark:text-pink-400\">government agencies.</span>",
        "subtitle": "Forward-thinking government bodies are using WhatsForm to create more transparent, responsive, and citizen-centric services.",
        "narration": "Join forward-thinking government bodies using WhatsForm to create more transparent and citizen-centric services.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-slate-200 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-800",
        "navTitle": "Trusted By",
        "logos": [
            { "name": "Kneexpert", "src": "https://web.waflow.in/files/k.png", "alt": "Kneexpert Logo" },
            { "name": "JCAF", "src": "https://web.waflow.in/files/j.png", "alt": "JCAF Logo" },
            { "name": "Dr. Agarwals", "src": "https://web.waflow.in/files/d.png", "alt": "Dr. Agarwals Logo" },
            { "name": "Aditya Birla Capital", "src": "https://web.waflow.in/files/a.png", "alt": "Aditya Birla Capital Logo" },
            { "name": "TVS", "src": "https://web.waflow.in/files/t.png", "alt": "TVS Logo" }
        ]
    },
    { 
        "id": "scene6Gov", 
        "component": "Scene6",
        "title": "Ready to build a more connected government?",
        "subtitle": "Modernize public service delivery. Engage citizens on the platform they trust and use every single day.",
        "narration": "Stop relying on outdated portals. Modernize public service and engage citizens on the one app they trust. Start your trial and bring your governance inside WhatsApp.",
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