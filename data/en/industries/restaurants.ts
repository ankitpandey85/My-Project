import { SceneData, PresentationData } from '../../sceneData';

export const restaurantsPresentation: PresentationData = {
  scenes: [
    {
        "id": "sceneIntroResto1",
        "component": "SceneIntro",
        "title": "High Commissions. Missed Reservations.",
        "subtitle": "Stuck between phone reservations, costly delivery apps, and no direct way to reach your loyal customers, restaurants lose profit and control.",
        "narration": "Restaurants are stuck between reservations by phone, orders on expensive apps, and no direct way to reach their loyal customers.",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scattered restaurant tools" },
        "navTitle": "The Problem"
    },
    {
        "id": "sceneIntroResto2",
        "component": "SceneIntro",
        "title": "Your Diners are on WhatsApp.",
        "subtitle": "Meet them on the platform they use every day to let them reserve, order, and connect with you directly.",
        "narration": "Your diners are on WhatsApp, looking for the easiest way to book a table or order their favorite meal.",
        "media": { "type": "image", "src": "https://i.imgur.com/uN13ILy.jpeg", "alt": "Customer on WhatsApp" },
        "navTitle": "The Opportunity"
    },
    {
        "id": "scene1Resto",
        "component": "Scene1",
        "narration": "Introducing WhatsForm: Your direct channel to manage reservations, orders, and promotions, all commission-free on WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-sky-100 to-indigo-100 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950",
        "navTitle": "Introduction"
    },
    {
        "id": "sceneSchedulingResto",
        "component": "SceneScheduling",
        "title": "Reservations, without the <span class=\"text-green-500 dark:text-lime-400\">headache.</span>",
        "subtitle": "Let diners book tables through a simple WhatsApp form. Send automated confirmations and reminders to reduce no-shows.",
        "bullets": ["Automated reservation reminders", "Manage bookings effortlessly", "Reduce costly no-shows"],
        "narration": "Ditch the non-stop phone calls. Let diners book a table through a simple WhatsApp form, with automated confirmations and reminders that drastically reduce no-shows.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-lime-100 dark:from-slate-900 dark:via-green-950 dark:to-lime-950",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/5412431/pexels-photo-5412431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Scheduling Interface" },
        "navTitle": "Reservations"
    },
    {
        "id": "sceneFormMockupResto",
        "component": "SceneFormMockup",
        "title": "Direct Ordering. <span class=\"text-rose-500 dark:text-pink-400\">Zero Commission.</span>",
        "subtitle": "Place a QR code on your tables or flyers. Customers can scan to view your menu and place takeaway orders directly with you.",
        "narration": "Take back control from third-party apps. A QR code on your menu lets customers order for pickup or delivery directly from you, saving you thousands in commission fees.",
        "gradient": "bg-gradient-to-br from-white via-rose-50 to-pink-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950",
        "navTitle": "Direct Ordering"
    },
    {
        "id": "sceneDripCampaignsResto",
        "component": "SceneDripCampaigns",
        "title": "Build a Loyal Following. <span class=\"text-amber-500 dark:text-orange-400\">Drive Repeat Business.</span>",
        "subtitle": "Send your customer list special offers, new menu alerts, and birthday discounts to keep them coming back.",
        "narration": "Build your own marketing channel. Send special offers, announce new menus, and run promotions directly to your customers' WhatsApp, driving repeat business on demand.",
        "gradient": "bg-gradient-to-br from-white via-amber-50 to-orange-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950",
        "navTitle": "Promotions"
    },
    {
        id: 'sceneTemplateIntro-restaurants',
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
        "id": "sceneCaseStudyFineDining",
        "component": "Scene5c",
        "narration": "The Gilded Spoon shifted their reservation system to WhatsForm and saw a 15% reduction in no-shows thanks to automated reminders, all while saving hours of staff time.",
        "gradient": "bg-gradient-to-br from-white via-indigo-50 to-purple-100 dark:from-slate-900 dark:via-indigo-950 dark:to-purple-950",
        "caseStudy": {
            "customer": "The Gilded Spoon",
            "achievement": "15% Reduction in No-Shows",
            "details": [ "Replaced phone-based reservations with a simple <span class=\"font-semibold text-indigo-500 dark:text-indigo-400\">WhatsApp booking form</span>.", "Sent automated confirmation and 24-hour reminder messages, <strong >drastically reducing no-shows</strong>.", "Freed up front-of-house staff to focus on providing a better in-person guest experience." ],
            "flow": [ { "text": "Diner Books Table", "icon": "WhatsAppIcon" }, { "text": "Automated Reminder", "icon": "CalendarIcon" }, { "text": "Reservation Confirmed", "icon": "UserIcon" } ],
            "quote": "\"Our reservation process is so much smoother now. We have fewer empty tables from no-shows, and our hosts can focus on welcoming guests instead of being tied to the phone.\"",
            "cite": "Manager, The Gilded Spoon",
            "themeColor": "indigo"
        },
        "navTitle": "Case Study: Fine Dining"
    },
    {
        "id": "sceneCaseStudyQSR",
        "component": "Scene5d",
        "narration": "QuickBites Cafe launched a QR-based direct ordering system on WhatsApp and grew their takeaway volume by 50%, all while saving over $1,000 a month in third-party app commissions.",
        "gradient": "bg-gradient-to-br from-white via-green-50 to-teal-100 dark:from-slate-900 dark:via-green-950 dark:to-teal-950",
        "caseStudy": {
            "customer": "QuickBites Cafe",
            "achievement": "50% Increase in Takeaway Orders",
            "details": [ "Implemented a QR code on their menu for direct <span class=\"font-semibold text-emerald-500 dark:text-emerald-400\">WhatsApp ordering</span>.", "Bypassed high-commission third-party apps, <strong >saving over $1,000 per month</strong>.", "Built a direct marketing list to send weekly specials, driving consistent repeat business." ],
            "flow": [ { "text": "Customer Scans QR", "icon": "WhatsAppIcon" }, { "text": "Orders via Form", "icon": "FormIcon" }, { "text": "Order to Kitchen", "icon": "CrmIcon" } ],
            "quote": "\"Direct ordering on WhatsApp has been a revolution for our bottom line. We're not just saving on fees; we're building a direct relationship with our customers.\"",
            "cite": "Owner, QuickBites Cafe",
            "themeColor": "emerald"
        },
        "navTitle": "Case Study: QSR"
    },
    {
        "id": "scene6Resto",
        "component": "Scene6",
        "title": "Ready to own your customer relationships?",
        "subtitle": "Stop paying high commissions. Start building a thriving, direct-to-customer business on WhatsApp.",
        "narration": "Stop paying commissions and start building your brand. Take control of your customer relationships on the app they use for everything. Start your trial and bring your restaurant inside WhatsApp.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-amber-100 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900",
        "navTitle": "Get Started"
    }
]};