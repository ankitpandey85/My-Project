import { SceneData, PresentationData } from '../../sceneData';

export const automotivePresentation: PresentationData = {
  presentationAudioUrl: 'https://web.waflow.in/files/automotive.wav',
  scenes: [
    {
        "id": "sceneIntroAuto1",
        "component": "SceneIntro",
        "title": "Scattered Conversations. Lost Opportunities.",
        "subtitle": `Traditional automotive sales and service is plagued by inefficiencies and missed revenue.`,
        "narration": "In the automotive world, sales and service are slowed down by phone tag, missed appointments, and a clunky customer experience.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered automotive tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroAuto2",
        "component": "SceneIntro",
        "title": "Your Customers Are on WhatsApp.",
        "subtitle": "Meet them where they are and deliver the seamless, instant experience they expect.",
        "narration": "Your customers are on WhatsApp, expecting instant answers and easy scheduling. It's time to meet them in the fast lane.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Auto",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: The high-performance platform to accelerate sales and streamline service for your dealership, all on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneFormMockupAuto",
        "component": "SceneFormMockup",
        "title": "From QR code to <span class=\"text-sky-500 dark:text-blue-400\">qualified lead.</span>",
        "subtitle": "Let customers book a test drive instantly by scanning a QR code on your vehicles. No friction, just qualified leads.",
        "narration": "Turn every vehicle into a lead generation machine. A customer scans a QR code and instantly gets specs, watches a video, and books a test drive through a WhatsApp form.",
        "gradient": "bg-gradient-to-br from-white via-sky-50 to-blue-100 dark:from-slate-900 dark:via-sky-950 dark:to-blue-950",
        "navTitle": "Instant Leads"
    },
    {
        "id": "sceneSchedulingAuto",
        "component": "SceneScheduling",
        "title": "Book test drives & service in <span class=\"text-green-500 dark:text-lime-400\">seconds.</span>",
        "subtitle": "Eliminate phone tag and let customers book appointments directly in chat, synced with your team's calendar.",
        "narration": "Eliminate phone tag entirely. Customers can book test drives or service appointments in seconds through an automated scheduler that syncs directly with your team's calendar.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-lime-100 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/5412431/pexels-photo-5412431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scheduling Interface" },
        "navTitle": "Scheduling"
    },
    {
        "id": "sceneDocumentManagementAuto",
        "component": "SceneDocumentManagement",
        "title": "Accelerate financing & <span class=\"text-cyan-500 dark:text-sky-400\">paperwork.</span>",
        "subtitle": "Securely collect necessary documents like driver's licenses and insurance proofs through encrypted forms.",
        "narration": "Speed up the paperwork. Securely collect all necessary documents for financing and registration—like driver's licenses and insurance proofs—through an encrypted WhatsApp form.",
        "gradient": "bg-gradient-to-br from-white via-cyan-50 to-sky-100 dark:from-slate-900 dark:via-cyan-950 dark:to-sky-950",
        "navTitle": "Document Collection"
    },
    {
        "id": "sceneCaseStudyDealer",
        "component": "Scene5c",
        "narration": "Apex Motors cut their lead response time from hours to seconds using QR codes and WhatsApp forms, resulting in a 40% increase in scheduled test drives and a shorter sales cycle.",
        "gradient": "bg-gradient-to-br from-white via-red-50 to-rose-100 dark:from-slate-900 dark:via-red-950 dark:to-rose-950",
        "caseStudy": {
            "customer": "Apex Motors",
            "achievement": "40% Increase in Test Drives",
            "details": [ "Placed QR codes on every vehicle, linking directly to a <span class=\"font-semibold text-red-500 dark:text-red-400\">WhatsForm for test drive booking</span>.", "Cut lead response time from hours to seconds, <strong >engaging customers at peak interest</strong>.", "Automated lead entry into their CRM, allowing sales reps to instantly follow up with qualified buyers." ],
            "flow": [ { "text": "Customer Scans QR", "icon": "WhatsAppIcon" }, { "text": "Books Test Drive", "icon": "FormIcon" }, { "text": "Lead in CRM", "icon": "CrmIcon" } ],
            "quote": `The ability to capture leads and book test drives right on the lot has been a game-changer. Our sales team is busier and more effective than ever.`,
            "cite": "General Manager, Apex Motors",
            "themeColor": "purple"
        },
        "navTitle": "Case Study: Dealership"
    },
    {
        "id": "sceneCaseStudyService",
        "component": "Scene5d",
        "narration": "Precision Auto Care automated their service reminders and sent real-time status updates via WhatsApp, resulting in a 25% reduction in no-shows and a significant boost in customer satisfaction scores.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900",
        "caseStudy": {
            "customer": "Precision Auto Care",
            "achievement": "Boosting Customer Satisfaction",
            "details": [ "Implemented automated service reminders, <span class=\"font-semibold text-gray-600 dark:text-gray-400\">reducing no-shows by 25%</span>.", "Sent real-time vehicle status updates via WhatsApp (e.g., 'Your vehicle is ready for pickup').", "Collected post-service feedback through automated forms, <strong >improving their CSI scores</strong>." ],
            "flow": [ { "text": "Service Reminder Sent", "icon": "CalendarIcon" }, { "text": "Customer Confirms", "icon": "WhatsAppIcon" }, { "text": "Vehicle Ready Alert", "icon": "CrmIcon" } ],
            "quote": `Our customers love the transparency. Getting live updates on their service keeps them informed and happy. It's professional, efficient, and our customers appreciate it.`,
            "cite": "Service Manager, Precision Auto Care",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study: Service"
    },
    {
        "id": "sceneTemplateIntro-automotive",
        "component": "Scene_FeatureShowcase",
        "title": "Mastering <span class=\"text-violet-500\">WhatsApp Templates</span>",
        "subtitle": "Pre-approved messages to communicate with customers efficiently and at scale.",
        "narration": "Let's talk about WhatsApp Business Templates. These are pre-approved, standardized messages that enable businesses to send quick, relevant notifications and responses, forming the backbone of effective WhatsApp communication.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Template Management",
        "mediaPosition": "left",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/7130498/pexels-photo-7130498.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Abstract design templates" },
        "bullets": [
            "**What are they?** Pre-approved messages for proactive communication.",
            "**What's the purpose?** To enable fast, standardized, and scalable outreach for common scenarios."
        ]
    },
    {
        "id": "scene6Auto",
        "component": "Scene6",
        "title": "Ready to put your dealership in the fast lane?",
        "subtitle": "Stop letting leads go cold and start engaging your customers instantly on the app they use every day.",
        "narration": "Stop losing sales to slow follow-ups. Engage customers instantly on the app they already use. Start your trial and put your automotive business in overdrive with WhatsApp.",
        "gradient": "bg-gradient-to-br from-gray-50 to-amber-50 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};