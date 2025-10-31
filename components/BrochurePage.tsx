
import React from 'react';
import { PresentationData } from '../data/sceneData';
import BrochureLayout from './brochures/BrochureLayout';

// Import all industry-specific brochure components
import CaBrochure from './brochures/CaBrochure';
import HealthcareBrochure from './brochures/HealthcareBrochure';
import EducationBrochure from './brochures/EducationBrochure';
import EcommerceBrochure from './brochures/EcommerceBrochure';
import RealEstateBrochure from './brochures/RealEstateBrochure';
import GovernmentBrochure from './brochures/GovernmentBrochure';
import GeneralBrochure from './brochures/GeneralBrochure';
import { usePresentation } from '../context/PresentationContext';
import { useHistory } from 'react-router-dom'; // Assuming you might use react-router later

interface BrochurePageProps {
    presentation: PresentationData;
    onBack: () => void;
    industryKey: string;
    onCaseStudySelect: (key: string) => void;
}

const BrochurePage: React.FC<BrochurePageProps> = ({ presentation, onBack, industryKey, onCaseStudySelect }) => {
    
    const renderBrochureContent = () => {
        switch (industryKey) {
            case 'Chartered Accountants':
                return <CaBrochure presentation={presentation} />;
            case 'Healthcare':
                return <HealthcareBrochure presentation={presentation} onCaseStudySelect={onCaseStudySelect} />;
            case 'Education':
                return <EducationBrochure presentation={presentation} />;
            case 'E-commerce':
                return <EcommerceBrochure presentation={presentation} />;
            case 'Real Estate':
                return <RealEstateBrochure presentation={presentation} />;
            case 'Government & Agencies':
                return <GovernmentBrochure presentation={presentation} />;
            
            // Add other cases here as new brochures are created
            // ...

            default:
                // A fallback brochure for industries without a custom one yet
                return <GeneralBrochure presentation={presentation} />;
        }
    };

    return (
        <BrochureLayout onBack={onBack}>
            {renderBrochureContent()}
        </BrochureLayout>
    );
};

export default BrochurePage;
