import { SceneData, PresentationData } from '../../sceneData.ts';

export const educationPresentation: PresentationData = {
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
        "title": "Scattered Communication. Missed Opportunities.",
        "subtitle": `Clunky portals, emails, and phone calls create frustration for students and parents, leading to lower enrollment.`,
        "narration": "Student and parent communications are scattered across clunky portals, emails, and phone calls, causing confusion and delays.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/scaterd%20tools.jpeg", "alt": "Scattered business tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "Your Entire Student Body is on WhatsApp.",
        "subtitle": "Meet them where they are with a platform built for modern education to boost engagement and streamline processes.",
        "narration": "Your entire student body is on WhatsApp. It's time to meet them there, with a platform built for modern education.",
        "media": { "type": "image", "src": "https://web.waflow.in/files/customers_wa.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The all-in-one platform for student admissions, engagement, and communication, right inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupEducation",
        "component": "SceneFormMockup",
        "title": "Simplify Admissions & <span class=\"text-indigo-500 dark:text-purple-400\">Registrations.</span>",
        "subtitle": "Easily collect applications, documents, and fees through interactive WhatsApp forms that reduce friction and boost completion rates.",
        "narration": "For education, WhatsForm simplifies admissions. Collect applications, documents, and fees through interactive WhatsApp forms that reduce friction and boost completion rates.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "navTitle": "Admissions"
    },
    {
        "id": "sceneAIChatbotEducation",
        "component": "SceneAIChatbot",
        "title": "24/7 Support for <span class=\"text-purple-500 dark:text-fuchsia-400\">Prospective Students.</span>",
        "subtitle": "Deploy an AI chatbot to answer common questions and qualify leads, even when your office is closed.",
        "narration": "Provide instant answers, 24/7. Our AI chatbots can handle thousands of questions about courses, fees, and admission deadlines, ensuring no potential student is left waiting.",
        "gradient": "bg-gradient-to-br from-white via-purple-50 to-fuchsia-100 dark:from-slate-900 dark:via-purple-950 dark:to-fuchsia-950",
        "navTitle": "AI for Admissions"
    },
    {
        "id": "sceneSheet2System",
        "component": "SceneSheet2System",
        "title": "Live Student & Course <span class=\"text-emerald-500\">Management.</span>",
        "subtitle": "Turn your student applications, course schedules, or fee records into a live app. Let your administrative team manage everything from WhatsApp.",
        "narration": "Effortlessly manage your institution's data. Turn your spreadsheets for student applications, course schedules, or fee payments into a live, searchable app your team can use inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Management"
    },
    {
        id: 'sceneTemplateIntro-education',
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
        "title": "Engage Students on <span class=\"text-amber-500 dark:text-orange-400\">Autopilot.</span>",
        "subtitle": "Send automated reminders for deadlines, course updates, and events. Nurture prospective students with personalized messages.",
        "narration": "Engage students on autopilot. Send automated reminders for deadlines, broadcast campus news, and nurture prospective students with personalized messages.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Engagement"
    },
    {
        "id": "sceneCaseStudyJcaf",
        "component": "Scene5c",
        "narration": "JCAF automated their entire admissions workflow, leading to a 60% reduction in manual follow-ups and freeing up their team to focus on what matters most: student engagement.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "JCAF",
            "achievement": "Streamlining Admissions with Automation",
            "details": ["Automated student admission and document collection on <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp</span>.", "Achieved a <strong>60% reduction</strong> in manual follow-up efforts.", "Freed up the admissions team for high-value student interactions."],
            "flow": [{ "text": "Student Inquiry", "icon": "WhatsAppIcon" }, { "text": "Automated Form", "icon": "FormIcon" }, { "text": "Admission Confirmed", "icon": "UserIcon" }],
            "quote": `"Automating our admissions on WhatsApp was a game-changer. We process applications faster and have more time to connect with students."`,
            "cite": "Admissions Head, JCAF",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "Trusted by leading universities and schools.",
        "subtitle": "Educational institutions use WhatsForm to build better relationships with their students.",
        "narration": "Join the leading educational institutions who trust WhatsForm to modernize their student communication.",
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
        "title": "Ready to build a smarter campus?",
        "subtitle": "Stop relying on clunky portals. Engage your students on the platform they use every single day.",
        "narration": "With WhatsForm, you stop managing clunky portals. You engage students on the app they use constantly. Start your 14-day guided trial, and bring your institution inside WhatsApp.",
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