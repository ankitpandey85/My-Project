import { industryPresentations as allIndustryPresentations } from '../industries';
import { brochureData as brochures } from '../brochureData';
import { videoData as videos } from '../videoData';
import { SYSTEM_INSTRUCTION } from '../chatbotContext';

// All exports are now grouped at the end of the module's execution for stability.
export {
    allIndustryPresentations as industryPresentations,
    brochures as brochureData,
    videos as videoData,
    SYSTEM_INSTRUCTION as chatbotContext,
};
