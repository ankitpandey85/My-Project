


// FIX: Removed file extension from import path.
import { SceneData, CaseStudy } from './sceneData';
// FIX: Removed file extension from import path.
import { VideoData } from './videoData';

// --- Hindi Data Imports ---
// FIX: Removed file extension from import path.
import { generalPresentation as hiGeneral } from './industries/general';
// FIX: Removed file extension from import path.
import { marketingPresentation as hiMarketing } from './industries/marketing';
// FIX: Removed file extension from import path.
import { salesPresentation as hiSales } from './industries/sales';
// FIX: Removed file extension from import path.
import { supportPresentation as hiSupport } from './industries/support';
// FIX: Removed file extension from import path.
import { operationsPresentation as hiOperations } from './industries/operations';
// FIX: Removed file extension from import path.
import { healthcarePresentation as hiHealthcare } from './industries/healthcare';
// FIX: Removed file extension from import path.
import { educationPresentation as hiEducation } from './industries/education';
// FIX: Removed file extension from import path.
import { ecommercePresentation as hiEcommerce } from './industries/ecommerce';
// FIX: Removed file extension from import path.
import { realEstatePresentation as hiRealEstate } from './industries/realEstate';
import { automotivePresentation as hiAutomotive } from './industries/automotive';
// FIX: Removed file extension from import path.
import { governmentPresentation as hiGovernment } from './industries/government';
// FIX: Removed file extension from import path.
import { banksPresentation as hiBanks } from './industries/banks';
// FIX: Removed file extension from import path.
import { insurancePresentation as hiInsurance } from './industries/insurance';
// FIX: Removed file extension from import path.
import { logisticsPresentation as hiLogistics } from './industries/logistics';
// FIX: Removed file extension from import path.
import { retailPresentation as hiRetail } from './industries/retail';
// FIX: Removed file extension from import path.
import { travelPresentation as hiTravel } from './industries/travel';
// FIX: Removed file extension from import path.
import { restaurantsPresentation as hiRestaurants } from './industries/restaurants';
// FIX: Removed file extension from import path.
import { caPresentation as hiCa } from './industries/ca';
// FIX: Removed file extension from import path.
import { corporateLawPresentation as hiCorporateLaw } from './industries/corporateLaw';
// FIX: Removed file extension from import path.
import { litigationPresentation as hiLitigation } from './industries/litigation';
// FIX: Removed file extension from import path.
import { compliancePresentation as hiCompliance } from './industries/compliance';
// FIX: Removed file extension from import path.
import { ngoPresentation as hiNgo } from './industries/ngo';
// FIX: Removed file extension from import path.
import { contactManagementPresentation as hiContactManagement } from './industries/contactManagement';
// FIX: Removed file extension from import path.
import { astrologyPresentation as hiAstrology } from './industries/astrology';

// FIX: Removed file extension from import path.
import { brochureData as hiBrochureData } from './brochureData';
// FIX: Removed file extension from import path.
import { videoData as hiVideoData } from './videoData';
// FIX: Removed file extension from import path.
import { SYSTEM_INSTRUCTION as hiChatbotContext } from './chatbotContext';

// --- English Data Imports ---
// FIX: Removed file extension from import path.
import { generalPresentation as enGeneral } from './en/industries/general';
// FIX: Removed file extension from import path.
import { marketingPresentation as enMarketing } from './en/industries/marketing';
// FIX: Removed file extension from import path.
import { salesPresentation as enSales } from './en/industries/sales';
// FIX: Removed file extension from import path.
import { supportPresentation as enSupport } from './en/industries/support';
// FIX: Removed file extension from import path.
import { operationsPresentation as enOperations } from './en/industries/operations';
// FIX: Removed file extension from import path.
import { healthcarePresentation as enHealthcare } from './en/industries/healthcare';
// FIX: Removed file extension from import path.
import { educationPresentation as enEducation } from './en/industries/education';
// FIX: Removed file extension from import path.
import { ecommercePresentation as enEcommerce } from './en/industries/ecommerce';
// FIX: Removed file extension from import path.
import { realEstatePresentation as enRealEstate } from './en/industries/realEstate';
// FIX: Removed file extension from import path.
import { automotivePresentation as enAutomotive } from './en/industries/automotive';
// FIX: Removed file extension from import path.
import { governmentPresentation as enGovernment } from './en/industries/government';
// FIX: Removed file extension from import path.
import { banksPresentation as enBanks } from './en/industries/banks';
// FIX: Removed file extension from import path.
import { insurancePresentation as enInsurance } from './en/industries/insurance';
// FIX: Removed file extension from import path.
import { logisticsPresentation as enLogistics } from './en/industries/logistics';
// FIX: Removed file extension from import path.
import { retailPresentation as enRetail } from './en/industries/retail';
// FIX: Removed file extension from import path.
import { travelPresentation as enTravel } from './en/industries/travel';
// FIX: Removed file extension from import path.
import { restaurantsPresentation as enRestaurants } from './en/industries/restaurants';
// FIX: Removed file extension from import path.
import { caPresentation as enCa } from './en/industries/ca';
// FIX: Removed file extension from import path.
import { corporateLawPresentation as enCorporateLaw } from './en/industries/corporateLaw';
// FIX: Removed file extension from import path.
import { litigationPresentation as enLitigation } from './en/industries/litigation';
// FIX: Removed file extension from import path.
import { compliancePresentation as enCompliance } from './en/industries/compliance';
// FIX: Removed file extension from import path.
import { ngoPresentation as enNgo } from './en/industries/ngo';
// FIX: Removed file extension from import path.
import { contactManagementPresentation as enContactManagement } from './en/industries/contactManagement';
// FIX: Removed file extension from import path.
import { astrologyPresentation as enAstrology } from './en/industries/astrology';

// FIX: Removed file extension from import path.
import { brochureData as enBrochureData } from './en/brochureData';
// FIX: Removed file extension from import path.
import { videoData as enVideoData } from './en/videoData';
// FIX: Removed file extension from import path.
import { SYSTEM_INSTRUCTION as enChatbotContext } from './en/chatbotContext';

interface PresentationData {
    scenes: SceneData[];
    presentationAudioUrl?: string;
}

// --- Presentation Maps ---
const hiPresentations: Record<string, PresentationData> = {
    "Marketing": hiMarketing, "Sales": hiSales, "Support": hiSupport, "Operations": hiOperations,
    "General": hiGeneral, "Healthcare": hiHealthcare, "Education": hiEducation, "E-commerce": hiEcommerce,
    "Real Estate": hiRealEstate, "Automotive": hiAutomotive, "Government & Agencies": hiGovernment,
    "Banks & Financial Services": hiBanks, "Insurance": hiInsurance, "Logistics": hiLogistics,
    "Retail": hiRetail, "Travel & Hospitality": hiTravel, "Restaurants": hiRestaurants,
    "Chartered Accountants": hiCa, "Corporate Law & CS": hiCorporateLaw, "Litigation & Court Practice": hiLitigation,
    "Compliance & Regulation": hiCompliance, "NGOs & Non-Profits": hiNgo,
    "Contact Management": hiContactManagement,
    "Astrology": hiAstrology,
};

const enPresentations: Record<string, PresentationData> = {
    "Marketing": enMarketing, "Sales": enSales, "Support": enSupport, "Operations": enOperations,
    "General": enGeneral, "Healthcare": enHealthcare, "Education": enEducation, "E-commerce": enEcommerce,
    "Real Estate": enRealEstate, "Automotive": enAutomotive, "Government & Agencies": enGovernment,
    "Banks & Financial Services": enBanks, "Insurance": enInsurance, "Logistics": enLogistics,
    "Retail": enRetail, "Travel & Hospitality": enTravel, "Restaurants": enRestaurants,
    "Chartered Accountants": enCa, "Corporate Law & CS": enCorporateLaw, "Litigation & Court Practice": enLitigation,
    "Compliance & Regulation": enCompliance, "NGOs & Non-Profits": enNgo,
    "Contact Management": enContactManagement,
    "Astrology": enAstrology,
};

// --- EXPORTED LOADER FUNCTIONS ---

export async function getPresentation(lang: 'hi' | 'en', industryKey: string): Promise<PresentationData> {
    const presentationMap = lang === 'en' ? enPresentations : hiPresentations;
    // Added fallback for new functionality keys to map to a presentation
    const key = presentationMap[industryKey] ? industryKey : 'General';
    const presentation = presentationMap[key];
    
    if (!presentation) {
        console.error(`Presentation not found for key: ${key} in lang: ${lang}. Falling back to General English.`);
        return enPresentations['General'];
    }
    return presentation;
}

export async function getBrochureData(lang: 'hi' | 'en'): Promise<Record<string, string>> {
    return lang === 'en' ? enBrochureData : hiBrochureData;
}

export async function getVideoData(lang: 'hi' | 'en'): Promise<VideoData[]> {
    return lang === 'en' ? enVideoData : hiVideoData;
}

export async function getChatbotContext(lang: 'hi' | 'en'): Promise<string> {
    return lang === 'en' ? enChatbotContext : hiChatbotContext;
}

export async function getPresentationKeys(lang: 'hi' | 'en'): Promise<string[]> {
    const presentationMap = lang === 'en' ? enPresentations : hiPresentations;
    return Object.keys(presentationMap).sort();
}

export async function getAllCaseStudies(lang: 'hi' | 'en'): Promise<Record<string, CaseStudy>> {
    const caseStudies: Record<string, CaseStudy> = {};
    const presentations = lang === 'en' ? enPresentations : hiPresentations;
    
    for (const key in presentations) {
        const presentation = presentations[key];
        presentation.scenes.forEach(scene => {
            if (scene.caseStudy) {
                caseStudies[scene.caseStudy.customer] = scene.caseStudy;
            }
        });
    }
    return caseStudies;
}

export async function getIndustriesWithCaseStudies(lang: 'hi' | 'en'): Promise<string[]> {
    const presentations = lang === 'en' ? enPresentations : hiPresentations;
    const industries: string[] = [];
    for (const key in presentations) {
        const hasCaseStudy = presentations[key].scenes.some(scene => scene.caseStudy);
        if (hasCaseStudy) {
            industries.push(key);
        }
    }
    return industries;
}