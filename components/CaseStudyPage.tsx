
import React from 'react';
import KneeXpertCaseStudy from './case-studies/KneeXpertCaseStudy';
import EltechCaseStudy from './case-studies/EltechCaseStudy';
import JcafCaseStudy from './case-studies/JcafCaseStudy';
import BrochureLayout from './brochures/BrochureLayout';
import HipXpertCaseStudy from './case-studies/HipXpertCaseStudy';
import SahajHospitalCaseStudy from './case-studies/SahajHospitalCaseStudy';

interface CaseStudyPageProps {
    caseStudyKey: string;
    onBack: () => void;
}

const CaseStudyPage: React.FC<CaseStudyPageProps> = ({ caseStudyKey, onBack }) => {
    
    const renderCaseStudy = () => {
        switch(caseStudyKey) {
            case 'KneeXpert':
                return <KneeXpertCaseStudy />;
            case 'HipXpert':
                return <HipXpertCaseStudy />;
            case 'Sahaj Hospital':
                return <SahajHospitalCaseStudy />;
            case 'Eltech':
                return <EltechCaseStudy />;
            case 'JCAF':
                return <JcafCaseStudy />;
            default:
                return (
                    <div className="flex items-center justify-center h-full p-8 text-center">
                        <div>
                            <h2 className="text-2xl font-bold">Case Study Not Found</h2>
                            <p className="mt-2 text-slate-600 dark:text-slate-400">The requested case study could not be loaded.</p>
                        </div>
                    </div>
                );
        }
    };

    return (
        <BrochureLayout onBack={onBack}>
            {renderCaseStudy()}
        </BrochureLayout>
    );
};

export default CaseStudyPage;