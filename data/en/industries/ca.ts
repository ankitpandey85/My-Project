import { SceneData, PresentationData } from '../../sceneData';

export const caPresentation: PresentationData = {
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
        "title": "Chasing Documents. Missing Deadlines.",
        "subtitle": `Traditional CA practices are bogged down by manual follow-ups and scattered communication, leading to inefficiencies.`,
        "narration": "Tired of endlessly chasing clients for documents and signatures over email?",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered business tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntro2",
        "component": "SceneIntro",
        "title": "Your Clients Are on WhatsApp.",
        "subtitle": "Streamline communication and deliver superior service on the platform they use every day.",
        "narration": "Your clients are on WhatsApp. It's time to meet them where they are and modernize your practice.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1",
        "component": "Scene1",
        "title": "The Automated Practice. Now on <span class=\"text-emerald-500\">WhatsApp</span>.",
        "narration": "Introducing WhatsForm: Streamline compliance, secure document exchange, and manage clients on the world's most popular messaging app.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-fuchsia-950 dark:to-pink-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupCA",
        "component": "SceneFormMockup",
        "title": "Secure Client Onboarding. <span class=\"text-blue-500 dark:text-indigo-400\">Simplified.</span>",
        "subtitle": "Collect KYC documents, financial statements, and engagement letters through encrypted WhatsApp forms. No more endless email chains.",
        "narration": "Onboard clients effortlessly. Use secure WhatsApp forms to collect KYC documents and engagement letters, eliminating endless email chains and starting relationships efficiently.",
        "gradient": "bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950",
        "navTitle": "Client Onboarding"
    },
    {
        "id": "sceneDocumentManagement",
        "component": "SceneDocumentManagement",
        "title": "Your secure <span class=\"text-cyan-500 dark:text-sky-400\">digital vault.</span>",
        "subtitle": "WhatsApp deletes media. We don't. Securely store and access every client file—from ITRs to audit reports—anytime, anywhere.",
        "narration": "Never lose a critical document. While WhatsApp deletes media, we provide a secure, permanent digital vault for every client file, ensuring compliance and peace of mind.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Document Security"
    },
    {
        "id": "sceneSchedulingCA",
        "component": "SceneScheduling",
        "title": "Automate Deadlines & <span class=\"text-green-500 dark:text-lime-400\">Reminders.</span>",
        "subtitle": "Never miss a filing deadline. Send automated reminders directly to your clients for document submissions, tax payments, and compliance dates.",
        "bullets": ["Automated tax payment reminders", "Document submission alerts", "Compliance deadline tracking"],
        "narration": "Automate your reminders and never miss a deadline. Send alerts for tax payments, document submissions, and key filing dates to keep all your clients compliant.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/5412431/pexels-photo-5412431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Calendar and Scheduling Interface" },
        "navTitle": "Automated Reminders"
    },
    {
        "id": "sceneSheet2System",
        "component": "Scene_DataFlowDiagram",
        "title": "Live Compliance <span class=\"text-emerald-500\">Trackers.</span>",
        "subtitle": "Transform your GST filing or compliance spreadsheets into a live, interactive system. Search client status, update records, and collaborate with your team, all inside WhatsApp.",
        "narration": "Turn your compliance tracking spreadsheet into a live system. Instantly search for a client's filing status, update records, and collaborate with your team, all from within WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-emerald-50 to-green-100 dark:from-slate-900 dark:via-emerald-950 dark:to-green-950",
        "navTitle": "Live Trackers"
    },
    {
        id: 'sceneTemplateIntro-ca',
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
        "id": "sceneInboxMockup",
        "component": "SceneInboxMockup",
        "title": "Collaborate on <span class=\"text-teal-500 dark:text-cyan-400\">client queries.</span>",
        "subtitle": "Manage all client communication in one shared inbox. Assign queries to team members and track every conversation for seamless service.",
        "narration": "Deliver exceptional service by collaborating in a shared inbox. Assign client queries to team members, leave private notes, and ensure every question is answered promptly.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-cyan-950 dark:to-teal-950",
        "media": { "type": "image", "src": "https://i.imgur.com/VBEw7d7.png", "alt": "Collaborative Team Inbox" },
        "navTitle": "Team Inbox"
    },
    {
        "id": "sceneCaseStudyCA",
        "component": "Scene5c",
        "narration": "Mehta & Associates increased client compliance by 50% and cut manual follow-up time by 70% after automating tax reminders and centralizing communication on WhatsForm.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "Mehta & Associates",
            "achievement": "Increased Client Compliance by 50%",
            "details": ["Automated reminders for <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">tax filing deadlines</span> via WhatsApp.", "<strong>Reduced manual follow-up time by 70%</strong>, allowing staff to focus on high-value advisory services.", "Centralized client questions in the Team Inbox, leading to faster and more organized responses."],
            "flow": [{ "text": "Deadline Nears", "icon": "CalendarIcon" }, { "text": "Automated Reminder", "icon": "WhatsAppIcon" }, { "text": "Client Sends Docs", "icon": "FormIcon" }],
            "quote": `WhatsForm has professionalized our client communication. The automated reminders are a godsend during tax season, and our clients love the convenience.`,
            "cite": "Ankit Mehta, Partner, Mehta & Associates",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study"
    },
    {
        "id": "sceneSocialProof",
        "component": "SceneSocialProof",
        "title": "Trusted by modern accounting firms.",
        "subtitle": "Forward-thinking CAs and accounting firms rely on WhatsForm to modernize client communication and drive practice efficiency.",
        "narration": "Join hundreds of forward-thinking accounting firms who are modernizing their practice and delivering superior client service with WhatsForm.",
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
        "id": "scene6", 
        "component": "Scene6",
        "title": "Ready to modernize your practice?",
        "subtitle": "Stop chasing documents. Start advising clients. Manage your entire practice on the app your clients use daily.",
        "narration": "Stop chasing documents and start focusing on high-value advisory. Bring your practice into the modern age. Start your trial today.",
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