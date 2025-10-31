
import { SceneData, PresentationData } from '../../sceneData';
import { marketingPresentation } from './marketing';
import { salesPresentation } from './sales';
import { supportPresentation } from './support';
import { operationsPresentation } from './operations';
import { generalPresentation } from './general';
import { healthcarePresentation } from './healthcare';
import { educationPresentation } from './education';
import { ecommercePresentation } from './ecommerce';
import { realEstatePresentation } from './realEstate';
import { automotivePresentation } from './automotive';
import { governmentPresentation } from './government';
import { banksPresentation } from './banks';
import { insurancePresentation } from './insurance';
import { logisticsPresentation } from './logistics';
import { retailPresentation } from './retail';
import { travelPresentation } from './travel';
import { restaurantsPresentation } from './restaurants';
import { caPresentation } from './ca';
import { corporateLawPresentation } from './corporateLaw';
import { litigationPresentation } from './litigation';
import { compliancePresentation } from './compliance';
import { ngoPresentation } from './ngo';
import { contactManagementPresentation } from './contactManagement';
import { astrologyPresentation } from './astrology';

export const industryPresentations: Record<string, PresentationData> = {
    "Marketing": marketingPresentation,
    "Sales": salesPresentation,
    "Support": supportPresentation,
    "Operations": operationsPresentation,
    "General": generalPresentation,
    "Healthcare": healthcarePresentation,
    "Education": educationPresentation,
    "E-commerce": ecommercePresentation,
    "Real Estate": realEstatePresentation,
    "Automotive": automotivePresentation,
    "Government & Agencies": governmentPresentation,
    "Banks & Financial Services": banksPresentation,
    "Insurance": insurancePresentation,
    "Logistics": logisticsPresentation,
    "Retail": retailPresentation,
    "Travel & Hospitality": travelPresentation,
    "Restaurants": restaurantsPresentation,
    "Chartered Accountants": caPresentation,
    "Corporate Law & CS": corporateLawPresentation,
    "Litigation & Court Practice": litigationPresentation,
    "Compliance & Regulation": compliancePresentation,
    "NGOs & Non-Profits": ngoPresentation,
    "Contact Management": contactManagementPresentation,
    "Astrology": astrologyPresentation,
};
