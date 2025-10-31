
import React from 'react';
import { FormIcon } from '../components/icons/FormIcon';
import { GuidedSetupIcon } from '../components/icons/GuidedSetupIcon';
import { SupportIcon } from '../components/icons/SupportIcon';
import { InstantAdoptionIcon } from '../components/icons/InstantAdoptionIcon';
import { UserIcon } from '../components/icons/UserIcon';
import { CrmIcon } from '../components/icons/CrmIcon';
import { CalendarIcon } from '../components/icons/CalendarIcon';
import { ChatIcon } from '../components/icons/ChatIcon';
import { PhoneIcon } from '../components/icons/PhoneIcon';
import { TagIcon } from '../components/icons/TagIcon';
import { SearchIcon } from '../components/icons/SearchIcon';
import { PlusIcon } from '../components/icons/PlusIcon';
import { BuildingIcon } from '../components/icons/BuildingIcon';
import { FilterIcon } from '../components/icons/FilterIcon';
import { InfoIcon } from '../components/icons/InfoIcon';
import { LayersIcon } from '../components/icons/LayersIcon';
import { CheckmarkIcon } from '../components/icons/CheckmarkIcon';
import { LinkChainIcon } from '../components/icons/LinkChainIcon';
// FIX: "is not a module" error. Corrected import path to be relative.
import { StarIcon } from '../components/icons/StarIcon';
import { LocationPinIcon } from '../components/icons/LocationPinIcon';
import { TargetIcon } from '../components/icons/TargetIcon';
import { SettingsGearIcon } from '../components/icons/SettingsGearIcon';
import { DollarSignIcon } from '../components/icons/DollarSignIcon';
import { CalendarCheckIcon } from '../components/icons/CalendarCheckIcon';
import { ArrowRightIcon } from '../components/icons/ArrowRightIcon';
import { AIIcon } from '../components/icons/AIIcon';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { RichTemplatesIcon } from '../components/icons/RichTemplatesIcon';
import { WorkflowIcon } from '../components/icons/WorkflowIcon';

export interface CardData {
  icon?: React.ReactNode;
  emoji?: string;
  title: string;
  description: string;
  bullets?: string[];
  imageUrl?: string;
  fields?: { label: string; value: string; }[];
  buttonText?: string;
}

export interface IndustryCardData {
  name: string;
  imageUrl: string;
}

export const functionalityCards: IndustryCardData[] = [
    { name: 'Contact Management', imageUrl: 'https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Form Builder', imageUrl: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Flow Builder', imageUrl: 'https://images.pexels.com/photos/39284/macbook-apple-imac-computer-39284.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Team Inbox', imageUrl: 'https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Drip Campaigns', imageUrl: 'https://images.pexels.com/photos/1109543/pexels-photo-1109543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Document Management', imageUrl: 'https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Integrations', imageUrl: 'https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Task Management', imageUrl: 'https://images.pexels.com/photos/834892/pexels-photo-834892.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
];

export const functionCards: IndustryCardData[] = [
    { name: 'Marketing', imageUrl: 'https://images.pexels.com/photos/3184423/pexels-photo-3184423.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Sales', imageUrl: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Support', imageUrl: 'https://images.pexels.com/photos/5439152/pexels-photo-5439152.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Operations', imageUrl: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
];

export const industryCards: IndustryCardData[] = [
    { name: 'Government & Agencies', imageUrl: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Banks & Financial Services', imageUrl: 'https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Insurance', imageUrl: 'https://images.pexels.com/photos/5905473/pexels-photo-5905473.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Logistics', imageUrl: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Retail', imageUrl: 'https://images.pexels.com/photos/39853/woman-girl-freedom-happy-39853.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Travel & Hospitality', imageUrl: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Automotive', imageUrl: 'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Restaurants', imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Chartered Accountants', imageUrl: 'https://images.pexels.com/photos/7792271/pexels-photo-7792271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Corporate Law & CS', imageUrl: 'https://images.pexels.com/photos/1181414/pexels-photo-1181414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Litigation & Court Practice', imageUrl: 'https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Compliance & Regulation', imageUrl: 'https://images.pexels.com/photos/7567561/pexels-photo-7567561.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Healthcare', imageUrl: 'https://images.pexels.com/photos/4021775/pexels-photo-4021775.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Education', imageUrl: 'https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'E-commerce', imageUrl: 'https://images.pexels.com/photos/5632398/pexels-photo-5632398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Real Estate', imageUrl: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'NGOs & Non-Profits', imageUrl: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Astrology', imageUrl: 'https://images.pexels.com/photos/1199589/pexels-photo-1199589.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    { name: 'Other', imageUrl: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
];


export const cardSets: Record<string, CardData[]> = {
    defaultFormSet: [
        {
            title: "Event Registration",
            description: "Please provide your details to register for the event.",
            fields: [
                { label: "Full Name", value: "Anjali Kumar" },
                { label: "Email Address", value: "anjali.kumar@example.com" },
                { label: "Company", value: "Tech Solutions Inc." },
                { label: "Job Title", value: "Software Engineer" },
            ],
            buttonText: "Register"
        }
    ],
    registrationForms: [
        {
            title: "Tech Summit 2024",
            description: "Please provide your details to register for the event.",
            fields: [
                { label: "Full Name", value: "Anjali Kumar" },
                { label: "Email Address", value: "anjali.kumar@example.com" },
                { label: "Company", value: "Tech Solutions Inc." },
                { label: "Job Title", value: "Software Engineer" },
            ],
            buttonText: "Register"
        },
        {
            title: "Workshop Signup",
            description: "Sign up for our 'AI in Marketing' workshop.",
            fields: [
                { label: "Full Name", value: "Rohan Verma" },
                { label: "Email Address", value: "rohan.verma@example.com" },
                { label: "Years of Experience", value: "5" },
                { label: "Dietary Restrictions", value: "None" },
            ],
            buttonText: "Sign Up"
        },
        {
            title: "Product Feedback",
            description: "Help us improve by sharing your feedback on our new feature.",
            fields: [
                { label: "Your Name", value: "Priya Patel" },
                { label: "Feature Used", value: "AI Assistant" },
                { label: "Rating (1-5)", value: "4" },
                { label: "Comments", value: "Very helpful, but sometimes slow." },
            ],
            buttonText: "Submit Feedback"
        }
    ],
    brandBenefits: [
        // FIX: Replaced JSX with React.createElement to avoid parsing issues in a .ts file.
        { icon: React.createElement(FormIcon, { className: "w-8 h-8 text-violet-500" }), title: "Build WhatsApp Forms", description: "Create beautiful, native forms your customers can fill directly in chat." },
        { icon: React.createElement(WorkflowIcon, { className: "w-8 h-8 text-sky-500" }), title: "Automate Workflows", description: "Connect forms to your CRM and other apps to automate tasks." },
        { icon: React.createElement(ChatIcon, { className: "w-8 h-8 text-emerald-500" }), title: "Collaborate Seamlessly", description: "Manage all conversations in one shared inbox for efficient team support." },
    ],
    mainUseCases: [
        { emoji: "🧲", title: "Sales & Lead Capture", description: "Qualify leads at scale with A I agents, book demos, and integrate with CRM to close deals directly in WhatsApp conversations.", imageUrl: "https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" },
        { emoji: "🎫", title: "Customer Support", description: "Centralize tickets in the Team Inbox for multi-agent collaboration, quick resolutions, and status tracking to boost satisfaction.", imageUrl: "https://images.pexels.com/photos/4099235/pexels-photo-4099235.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" },
        { emoji: "🆔", title: "KYC & Onboarding", description: "Streamline secure document collection and verification through interactive forms, ideal for employees or customers with zero friction.", imageUrl: "https://images.pexels.com/photos/5940721/pexels-photo-5940721.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" },
        { emoji: "🛍️", title: "E-commerce & D2C", description: "Automate order inquiries, tracking, payments, and abandoned cart recovery to turn WhatsApp into a full sales channel.", imageUrl: "https://images.pexels.com/photos/3944405/pexels-photo-3944405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" },
        { emoji: "🏥", title: "Healthcare", description: "Manage patient intake, appointments, histories, and follow-ups via WhatsApp, increasing productivity by up to 40%.", imageUrl: "https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" },
        { emoji: "🎓", title: "Education", description: "Handle registrations, feedback, fee collection, and student queries with automated workflows for personalized engagement.", imageUrl: "https://images.pexels.com/photos/4144144/pexels-photo-4144144.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" },
    ],
    darkUseCases: [
        { emoji: "🧲", title: "Qualify Leads 24/7", description: "Leverage A I agents to automatically triage and qualify leads from campaigns in high-volume, secure environments." },
        { emoji: "🆔", title: "Frictionless Onboarding", description: "Handle sensitive KYC and compliance verifications with encrypted, API-scale forms to ensure data security." },
        { emoji: "🗓️", title: "Automate Bookings", description: "Enable seamless scheduling with advanced conditional triggers for critical appointments in regulated sectors." },
        { emoji: "⭐", title: "Capture Instant Feedback", description: "Deploy discreet surveys for internal audits or crisis insights, using private notes for confidential tracking." },
        { emoji: "📦", title: "Streamline E-commerce", description: "Manage high-stakes orders and inventory with automated alerts and surveillance-like monitoring for reliability." },
        { emoji: "✅", title: "Manage Team Tasks", description: "Assign and track tasks in the Team Inbox for shadow operations or risk assessments with multi-step logic." },
        { emoji: "🚨", title: "Crisis Response", description: "Automate urgent incident triaging and real-time alerts with AI to handle emergencies without delays." }
    ],
    supportPillars: [
        { icon: React.createElement(GuidedSetupIcon, { className: "w-8 h-8 text-blue-500" }), title: "Tailored Onboarding", description: "Get personalized setup for WhatsApp Business API integration, including demos to launch your first workflows customized to your needs." },
        { icon: React.createElement(SupportIcon, { className: "w-8 h-8 text-cyan-500" }), title: "Scalable Expert Support", description: "Access reliable assistance for optimizing workflows, handling high-volume chats, and resolving issues with official API backing." },
        { icon: React.createElement(InstantAdoptionIcon, { className: "w-8 h-8 text-rose-500" }), title: "Zero Learning Curve", description: "Build forms and automations instantly with no-code tools like drag-and-drop builders—no training needed for your WhatsApp-savvy team." }
    ],
    automation: [
        { emoji: "📢", title: "Broadcast at Scale", description: "Deliver targeted promotional blasts and updates to thousands via no-code campaigns on the official WhatsApp API." },
        { emoji: "📈", title: "Drip Campaigns", description: "Nurture leads with time-based sequences and A I-driven personalization for automated onboarding and engagement." },
        { emoji: "🎁", title: "Personalized Triggers", description: "Set event-based automations like birthday messages or conditional responses using visual flow logic." },
        { emoji: "🤖", title: "A I Agent Automation", description: "Scale operations with chatbots that handle sales and support autonomously, integrating data to CRM systems." },
        { emoji: "⚡", title: "Workflow Triggers", description: "Automate multi-step actions based on chat inputs, from record updates to instant alerts for seamless processes." }
    ],
    tools: [
        { emoji: "🗓️", title: "Appointment Scheduler", description: "Integrate calendars for direct booking in WhatsApp chats, with conditional availability to eliminate scheduling hassles." },
        // FIX: Replaced JSX with React.createElement to avoid parsing issues in a .ts file.
        { icon: React.createElement(RichTemplatesIcon, { className: "w-8 h-8 text-violet-500" }), title: "Rich Message Templates", description: "Craft approved templates with images, videos, buttons, and carousels to boost engagement in every interaction." },
        { emoji: "👥", title: "Unified Contact Hub", description: "Centralize customer data, segment audiences, and track interactions with CRM integrations for smarter management." },
        { emoji: "📋", title: "Interactive Form Builder", description: "Design natural, high-completion forms with media support and buttons for effortless data collection." },
        { emoji: "🔗", title: "CRM Integrator", description: "Sync WhatsApp data flows to your CRM automatically, keeping records updated and insights actionable."}
    ],
    agendaItems: [
        // FIX: Replaced JSX with React.createElement to avoid parsing issues in a .ts file.
        { icon: React.createElement(UserIcon), title: "Managing Individual<br/>Contacts", description: "" },
        { icon: React.createElement(SearchIcon), title: "Finding & Filtering<br/>Contacts", description: "" },
        { icon: React.createElement(PlusIcon), title: "Adding New<br/>Contacts", description: "" },
        { icon: React.createElement(BuildingIcon), title: "Managing<br/>Organizations", description: "" },
        { icon: React.createElement(FilterIcon), title: "Advanced Filtering &<br/>Segmentation", description: "" },
        { icon: React.createElement(InfoIcon), title: "Building Organization<br/>Profiles", description: "" },
        { icon: React.createElement(LayersIcon), title: "Managing Business<br/>Groups", description: "" },
        { icon: React.createElement(CheckmarkIcon), title: "Unified System<br/>& Conclusion", description: "" },
    ],
    orgProfileItems: [
        // FIX: Replaced JSX with React.createElement to avoid parsing issues in a .ts file.
        { icon: React.createElement(InfoIcon), title: 'Basic Info', description: 'Name, industry, priority & description' },
        { icon: React.createElement(LocationPinIcon), title: 'Contact & Location', description: 'Primary phone, email & address' },
        { icon: React.createElement(TargetIcon), title: 'Management & Strategy', description: 'Positioning & value propositions' },
        { icon: React.createElement(UserIcon), title: 'Key Management', description: 'Board members, CXOs & founders' },
        { icon: React.createElement(SettingsGearIcon), title: 'Operations & Technology', description: 'Distribution channels & tech stack' },
        { icon: React.createElement(DollarSignIcon), title: 'Financials', description: 'Turnover & funding (if enabled)' },
    ],
    calendarDashboardItems: [
        { emoji: "📅", title: "Unified View", description: "See calls, meetings & messages" },
        { emoji: "🧠", title: "Smart Scheduling", description: "Book events & send reminders" },
        { emoji: "📝", title: "Actionable Agendas", description: "Add notes, tasks & objectives" },
        { emoji: "👥", title: "Team Coordination", description: "Assign events & track status" }
    ],
    aiAndIntegrations: [
        // FIX: Replaced JSX with React.createElement to avoid parsing issues in a .ts file.
        { icon: React.createElement(AIIcon), title: "AI Agents", description: "Support, Sales, Operations, and Custom agents to resolve FAQs, qualify leads, and connect to back-ends." },
        { icon: React.createElement(SparklesIcon), title: "Core Capabilities", description: "Natural language understanding, two-way API integration, continuous learning, and seamless human handoff." },
        { icon: React.createElement(LinkChainIcon), title: "Deep Integration", description: "Two-way APIs & webhooks, n8n orchestration, sync with CRMs & ERPs, and real-time data exchange." }
    ],
    formTemplates: [
        { title: "Lead Generation Form", description: "Capture and qualify leads.", imageUrl: "https://i.imgur.com/eBwFSO2.png" },
        { title: "Event Registration Form", description: "Register attendees for your next event.", imageUrl: "https://i.imgur.com/gC5O0Ab.png" },
        { title: "Customer Feedback Survey", description: "Gather valuable feedback from your customers.", imageUrl: "https://i.imgur.com/y1vE1e8.png" },
    ],
};

export const iconMap: Record<string, React.ReactNode> = {
    WhatsAppIcon: React.createElement('img', { src: '/files/wa.png', alt: 'WhatsApp Logo', className: 'w-10 h-10 md:w-12 md:h-12' }),
    FormIcon: React.createElement(FormIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    CalendarIcon: React.createElement(CalendarIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    UserIcon: React.createElement(UserIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    CrmIcon: React.createElement(CrmIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    BuildingIcon: React.createElement(BuildingIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    LinkChainIcon: React.createElement(LinkChainIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    StarIcon: React.createElement(StarIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    LayersIcon: React.createElement(LayersIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    LocationPinIcon: React.createElement(LocationPinIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    InfoIcon: React.createElement(InfoIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    CalendarCheckIcon: React.createElement(CalendarCheckIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    ArrowRightIcon: React.createElement(ArrowRightIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    TagIcon: React.createElement(TagIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    ChatIcon: React.createElement(ChatIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    PlusIcon: React.createElement(PlusIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    PhoneIcon: React.createElement(PhoneIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
    RichTemplatesIcon: React.createElement(RichTemplatesIcon, { className: "w-10 h-10 md:w-12 md:h-12" }),
};