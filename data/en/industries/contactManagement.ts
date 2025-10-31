import { SceneData, PresentationData } from '../../sceneData';

export const contactManagementPresentation: PresentationData = {
  scenes: [
    {
      "id": "crmIntro",
      "component": "SceneIntro",
      "layout": "split",
      "title": `Mastering Your Business Universe`,
      "subtitle": `Organizing Contacts, Companies & Groups in WhatsForm`,
      "secondarySubtitle": "From WhatsApp Chaos to Business Clarity",
      "narration": "Welcome. In today's business landscape, your relationships are your most valuable asset. This presentation will show you how to master your business universe by organizing contacts, companies, and groups within WhatsForm—transforming WhatsApp from a simple chat app into a powerful command center.",
      "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
      "navTitle": "Introduction",
      "media": { "type": "image", "src": "https://i.imgur.com/k2b8Vp9.png", "alt": "Abstract network background" }
    },
    {
      "id": "crmAgenda",
      "component": "Scene_AgendaButtons",
      "title": "Agenda",
      "cardSetId": "agendaItems",
      "narration": "Here's our agenda. We'll cover everything from managing individual contacts to building a unified system for all your business relationships, showing you how each feature empowers better communication on WhatsApp.",
      "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
      "navTitle": "Agenda"
    },
    {
      "id": "crmProblemSolution",
      "component": "Scene_TwoColumnLayout",
      "title": "Introduction: Chaos vs. Clarity",
      "narration": "We all face this chaos: conversations are scattered, critical context is lost, and opportunities are missed. The solution? A unified hub that brings clarity and structure to every relationship, right where the conversations are happening—on WhatsApp.",
      "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
      "navTitle": "Chaos vs. Clarity",
      "data": {
        "columns": [
          {
            "title": "Problem",
            "items": [
              { "icon": "ChatIcon", "text": "Scattered conversations & no central history" },
              { "icon": "InfoIcon", "text": "Lost context and missed follow-ups" },
              { "icon": "ExclamationIcon", "text": "No assignment or analytics capabilities" }
            ]
          },
          {
            "title": "Solution",
            "items": [
              { "icon": "UsersIcon", "text": "Central hub for all customer & company relationships" },
              { "icon": "ClockIcon", "text": "Faster response times & improved team visibility" },
              { "icon": "BarChartIcon", "text": "Structured data enables analytics & insights" }
            ]
          }
        ]
      }
    },
    {
        "id": "crmManageContacts",
        "component": "Scene_ContactCard",
        "title": "Managing Individual Contacts",
        "narration": "Every great business relationship starts with understanding your contact. WhatsForm lets you build rich, detailed profiles. Go beyond just a name and number. Add custom tags for segmentation, track conversation history, and launch your next interaction—whether a WhatsApp message or an email—with a single click.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Contacts",
        "data": {
            "contact": {
                "name": "Ananya Sharma",
                "title": "Sales Director, Acme Inc.",
                "avatarUrl": "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
                "tags": ["Hot Lead", "Q4-Target", "Enterprise"],
                "details": [
                    { "label": "Priority", "value": "High", "color": "text-red-500 dark:text-red-400" },
                    { "label": "Category", "value": "Key Account", "color": "text-slate-600 dark:text-slate-300" }
                ]
            },
            "bullets": {
                "title": "Why structure your contacts?",
                "points": [
                    "Complete conversation history & call/meeting logs",
                    "Custom tags & categories for quick segmentation",
                    "Instant actions via chat, info & more options"
                ]
            }
        }
    },
    {
        "id": "crmFindContacts",
        "component": "Scene_Table",
        "title": "Finding the Right Contacts",
        "narration": "A structured database is only powerful if you can find what you need. WhatsForm’s advanced filtering turns your contact list into a strategic asset. Instantly segment audiences to build hyper-targeted lists for your next WhatsApp campaign.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Finding Contacts",
        "data": {
            "headers": ["Tool", "Purpose & Benefit"],
            "rows": [
                ["Search by Name/Number", "Locate a contact instantly when you already know who you're looking for"],
                ["Filter by Tag", "Segment your list by custom labels like “Hot Leads” or “Follow-up Needed”"],
                ["Advanced Gear Filters", "Segment by category, city or state for regional campaigns"],
                ["Smart Search", "Build precise queries based on any contact property"]
            ]
        }
    },
    {
        "id": "crmAddContact",
        "component": "Scene_Steps",
        "title": "Adding a New Contact",
        "narration": "Adding a new contact is the first step in a valuable relationship. Our simple, four-step process lets you capture all the essential details quickly, so you can follow up with a personalized, pre-approved WhatsApp message immediately after saving.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Adding Contacts",
        "data": {
            "steps": [
                { "icon": "PlusIcon", "title": "Initiate", "description": "Click the + Create Contact button" },
                { "icon": "UserIcon", "title": "Basic Info", "description": "Enter first and last name to personalize communication" },
                { "icon": "PhoneIcon", "title": "Contact Details", "description": "Add phone & email – set primary WhatsApp number" },
                { "icon": "BuildingIcon", "title": "Professional & Personal Info", "description": "Capture designation, department & special dates" }
            ],
            "tip": {
                "title": "Bonus Tip",
                "text": "Send a pre-approved WhatsApp template immediately after saving."
            }
        }
    },
    {
        "id": "crmManageOrgs",
        "component": "Scene_FeatureShowcase",
        "title": "Managing Organizations",
        "narration": "For B2B success, you need to see the whole picture. Link multiple contacts to a single organization to understand hierarchies, manage key accounts, and coordinate your communication strategy across the entire company.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Organizations",
        "data": {
            "features": [
                { "icon": "BuildingIcon", "label": "Name & Industry" },
                { "icon": "LinkChainIcon", "label": "Legal Name" },
                { "icon": "StarIcon", "label": "Priority Label (High/Medium/Low)" },
                { "icon": "LayersIcon", "label": "Business Group & Category" },
                { "icon": "LocationPinIcon", "label": "LinkedIn & Location" }
            ],
            "bullets": {
                "title": "B2B Context & Layouts",
                "points": [
                    "Card view for quick, visual overviews",
                    "Table view for detailed comparisons",
                    "Link multiple contacts to each organization"
                ]
            }
        }
    },
    {
        "id": "crmSegmentation",
        "component": "Scene_Chart",
        "title": "Strategic Filtering & Segmentation",
        "narration": "Strategic filtering isn't just about finding people; it's about driving results. By segmenting your audience—whether by business category or account tier—you can deliver more relevant messages that boost retention and increase customer value.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Segmentation",
        "data": {
            "criteria": [
                { "icon": "BuildingIcon", "label": "Business Category" },
                { "icon": "LocationPinIcon", "label": "Geography (City/State/Country)" },
                { "icon": "StarIcon", "label": "Account Tier" }
            ],
            "chart": {
                "title": "Segmentation Improves Results",
                "bars": [
                    { "label": "Retention Improvement", "value": 60 },
                    { "label": "Gift Size Increase", "value": 40 }
                ]
            }
        }
    },
    {
      "id": "crmOrgProfile",
      "component": "Scene_CardGrid",
      "title": "Building a Complete Organization Profile",
      "subtitle": "Capture a 360-degree view of every organization you work with, from basic info to financials, to inform your strategy.",
      "narration": "Build a complete 360-degree profile for every organization. A holistic view covering basic info, strategy, key management, and even financials allows your team to engage with unparalleled context and intelligence.",
      "cardSetId": "orgProfileItems",
      "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
      "navTitle": "Organization Profile"
    },
    {
        "id": "crmManageGroups",
        "component": "Scene_FeatureShowcase",
        "title": "Managing Business Groups",
        "narration": "Consolidate multiple companies under one parent 'Business Group' to understand complex corporate structures. This enterprise-level view is crucial for strategic account management and identifying new opportunities within a conglomerate.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Business Groups",
        "data": {
            "features": [
                { "icon": "LayersIcon", "label": "Group Name & Type" },
                { "icon": "InfoIcon", "label": "Short Description" },
                { "icon": "CalendarCheckIcon", "label": "Founded Year & Status" },
                { "icon": "ArrowRightIcon", "label": "View Details / Edit" }
            ],
            "bullets": {
                "title": "Group-level Insights",
                "points": [
                    "Consolidate multiple companies under one umbrella",
                    "Search existing groups or create new ones",
                    "Alternate between card and table views"
                ]
            }
        }
    },
    {
        "id": "crmUnifiedSystem",
        "component": "Scene_Diagram",
        "title": "Unified Relationship System",
        "subtitle": "This isn't just a contact list. It's a dynamic, interconnected system where every contact, organization, and conversation gives you the complete context you need to communicate effectively on WhatsApp.",
        "narration": "All these elements combine into a single, living system. Contacts, organizations, and groups are interconnected, so your team always has the full context and history needed to respond quickly, intelligently, and effectively on WhatsApp.",
        "gradient": "bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800",
        "navTitle": "Unified System",
        "data": {
             "centerNode": { "title": "WhatsForm", "icon": "Logo" },
             "nodes": [
                { "title": "Contacts", "icon": "UserIcon" },
                { "title": "Organizations", "icon": "BuildingIcon" },
                { "title": "Business Groups", "icon": "LayersIcon" }
            ],
             "bullets": {
                "title": "Benefits of Integration",
                "points": [
                    "Stay organized & structured",
                    "Always have full context & history",
                    "Respond quickly & effectively",
                    "Foster team alignment & collaboration"
                ]
            }
        }
    },
    { 
        "id": "crmConclusion", 
        "component": "Scene_CallToAction",
        "title": "Conclusion & Next Steps",
        "narration": "To conclude, building a structured database isn't just about organization; it's about transforming your team's ability to communicate. By leveraging these tools, you achieve clarity, efficiency, and alignment. Your next step is to sign up and start building your business universe.",
        "gradient": "bg-gradient-to-br from-white via-gray-100 to-slate-200 dark:from-slate-900 dark:via-gray-900 dark:to-zinc-800",
        "navTitle": "Conclusion",
        "media": { "type": "image", "src": "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1", "alt": "Abstract wavy background" },
        "data": {
            "takeaways": [
                "Build a structured contact & organization database",
                "Use advanced filters & segmentation for targeting",
                "Link companies under business groups for broader context",
                "Achieve clarity, efficiency & team alignment"
            ],
            "nextSteps": "Sign up for WhatsForm Connects, import your data, train your team & start transforming your business today."
        }
    }
  ]
};