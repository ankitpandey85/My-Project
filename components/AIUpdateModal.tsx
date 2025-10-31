
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { SceneData } from '../data/sceneData';
import { SparklesIcon } from './icons/SparklesIcon';
import { useLanguage } from '../context/LanguageContext';
import { iconMap, cardSets } from '../data/cardData';
import { sceneComponents } from '../utils/sceneComponents';

interface AIUpdateModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (scenes: SceneData[]) => void;
    currentScenes: SceneData[];
    editingTemplate?: { industry?: string; objective?: string; } | null;
}

const AIUpdateModal: React.FC<AIUpdateModalProps> = ({ isOpen, onClose, onUpdate, currentScenes, editingTemplate }) => {
    const [instructions, setInstructions] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { language, availableLanguages } = useLanguage();

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const handleGenerateUpdate = async () => {
        if (!instructions.trim() || currentScenes.length === 0) {
            setError('Please provide instructions for the update.');
            return;
        }
        setIsLoading(true);
        setError(null);

        try {
            const languageName = availableLanguages[language] || 'English';
            const availableComponentsList = Object.keys(sceneComponents).join(', ');
            const availableIcons = Object.keys(iconMap).join(', ');
            const availableCardSets = Object.keys(cardSets).join(', ');

            const currentScenesJSON = JSON.stringify(currentScenes.map(({ uniqueId, ...rest }) => rest), null, 2);
            
            let presentationContext = '';
            if (editingTemplate?.industry || editingTemplate?.objective) {
                presentationContext += '\n--- PRESENTATION CONTEXT ---\n';
                if (editingTemplate.industry && editingTemplate.industry !== 'General') {
                    presentationContext += `The presentation is for the "${editingTemplate.industry}" industry.\n`;
                }
                if (editingTemplate.objective) {
                    presentationContext += `The overall objective is: "${editingTemplate.objective}".\n`;
                }
                presentationContext += 'Keep this context in mind when applying the user\'s instructions.\n---\n';
            }


            const prompt = `
                You are an expert presentation editor. Your task is to update an existing presentation based on user instructions.
                ${presentationContext}
                --- USER INSTRUCTIONS ---
                "${instructions}"
                ---

                --- CURRENT PRESENTATION JSON ---
                ${currentScenesJSON}
                ---

                You MUST take the current presentation JSON and apply the user's instructions to modify it. Return the COMPLETE, updated presentation as a valid JSON array of scene objects.

                --- CRITICAL RULES ---
                1. The final output MUST be a valid JSON array. Do not wrap it in markdown \`\`\`json ... \`\`\` or any other text.
                2. You MUST return the same number of scenes unless instructed otherwise.
                3. For each scene, you MUST choose a 'component' from the available list of components provided in the guide below.
                4. Every scene object MUST have: "id", "component", "narration", "gradient", and "navTitle".
                5. If a property is optional (like 'media', 'data', 'bullets', 'title') and not needed for a scene, OMIT IT ENTIRELY.
                6. All text content MUST be in the ${languageName} language.
                7. **SINGLE-COLUMN LAYOUTS ONLY**: All scenes MUST be single-column. Do NOT generate layouts or data structures that imply two columns (e.g., \`layout: 'split'\`, \`mediaPosition\`, or data with both "left" and "right" properties).

                --- COMPONENT GUIDE & REQUIRED STRUCTURES ---

                - **Component: 'Scene_Hero'**
                  - Use for introductions.
                  - Optional props: \`title\`, \`subtitle\`, \`secondarySubtitle\`, \`media\` object ({ "type": "image" | "video", "src": "url", "alt": "string" }).
                  - The \`layout\` property, if used, MUST be "centered". Do NOT use "split".

                - **Components: 'Scene_BrandIntro', 'Scene_ProblemStatement', 'Scene_LogoCloud', 'Scene_DeviceMockup', 'Scene_BuilderInterface', 'Scene_WorkflowDiagram', 'Scene_ProductScreenshot', 'Scene_ChatConversation', 'Scene_Timeline', 'Scene_IntegrationLogos', 'SceneDocumentManagement', 'SceneScheduling', 'SceneVideo', 'Scene_VideoPlayer', 'SceneAutomation', 'SceneNewAutomation', 'SceneTools'**
                  - These are standard scenes.
                  - Optional props: \`title\`, \`subtitle\`, \`media\` object.

                - **Components: 'Scene_CardGrid', 'Scene_FormSlider'**
                  - Use for showing a grid or slider of items.
                  - **REQUIRED PROP**: \`cardSetId\` (string from this list: ${availableCardSets}). It must not be empty or undefined.
                  - Optional props: \`title\`, \`subtitle\`.

                - **Component: 'Scene_BulletedList'**
                  - Use for simple bulleted lists.
                  - Optional props: \`title\`, \`bullets\` (array of strings).

                - **Component: 'Scene_FeatureShowcase'**
                  - Use for showcasing features with text and media, presented in a single vertical column.
                  - Optional props: \`title\`, \`subtitle\`, \`bullets\` (array of strings), \`media\` object. Do NOT use \`mediaPosition\`.

                - **Component: 'Scene_CaseStudy'**
                  - **REQUIRED PROP**: \`caseStudy\`. It MUST have this exact structure: \`{ "customer": "string", "achievement": "string", "details": ["string", ...], "flow": [{ "text": "string", "icon": "IconName" }], "quote": "string", "cite": "string", "themeColor": "string" }\`. IconName must be from this list: ${availableIcons}.

                - **Component: 'Scene_TwoColumnLayout'**
                  - Use for a single column of items with icons.
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "columns": [{ "title": "string", "items": [{ "icon": "IconName", "text": "string" }] }] }\`. The "columns" array MUST contain exactly ONE column object. Do NOT use "left" or "right" properties. IconName must be from this list: ${availableIcons}.

                - **Component: 'Scene_Table'**
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "headers": ["string", ...], "rows": [["string", ...], ...] }\`.

                - **Component: 'Scene_Steps'**
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "steps": [{ "icon": "IconName", "title": "string", "description": "string" }], "tip": { "title": "string", "text": "string" } }\`. IconName must be from this list: ${availableIcons}.

                - **Component: 'Scene_Chart'**
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "criteria": [{ "icon": "IconName", "label": "string" }], "chart": { "title": "string", "bars": [{ "label": "string", "value": number }] } }\`. IconName must be from this list: ${availableIcons}.

                - **Component: 'Scene_Diagram'**
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "nodes": [{ "icon": "IconName", "title": "string" }], "centerNode": { "icon": "IconName", "title": "string" }, "bullets": { "title": "string", "points": ["string", ...] } }\`. IconName must be from this list: ${availableIcons}.

                - **Component: 'Scene_ContactCard'**
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "contact": { "name": "string", "title": "string", "avatarUrl": "url", "tags": ["string", ...], "details": [{ "label": "string", "value": "string", "color": "tailwind_color" }] }, "bullets": { "title": "string", "points": ["string", ...] } }\`.

                - **Component: 'Scene_CallToAction'**
                  - Optional props: \`title\`, \`subtitle\`, \`media\` object.
                  - It can also have an optional \`data\` property with this structure: \`{ "takeaways": ["string", ...], "nextSteps": "string" }\`.

                Generate the updated JSON array now.
            `;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                }
            });

            const jsonString = response.text;
            const cleanedJsonString = jsonString.trim().replace(/^```json\n/, '').replace(/\n```$/, '');
            const updatedScenes: SceneData[] = JSON.parse(cleanedJsonString);

            if (!Array.isArray(updatedScenes)) {
                throw new Error("AI returned invalid data (not an array).");
            }

            onUpdate(updatedScenes);
            onClose();

        } catch (e) {
            console.error("Error updating presentation with AI:", e);
            setError("Sorry, I couldn't update the presentation. The AI might be unavailable or the response was invalid. Please simplify your request and try again.");
        } finally {
            setIsLoading(false);
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-2xl w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh]"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex justify-between items-center mb-4 flex-shrink-0">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Update with AI</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </header>

                <main className="space-y-4 overflow-y-auto pr-2 scrollbar-hide">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                        The AI will analyze the {currentScenes.length} scenes in your timeline. Tell it what changes to make.
                    </p>
                    <div>
                        <label htmlFor="update-instructions" className="font-semibold text-sm text-slate-700 dark:text-slate-300">Amendment Instructions*</label>
                        <textarea 
                            id="update-instructions"
                            value={instructions} 
                            onChange={(e) => setInstructions(e.target.value)} 
                            rows={5} 
                            placeholder="e.g., 'Make all the text more professional and concise.' or 'Change the theme to be about healthcare technology.' or 'Add a suitable media image to each scene.'"
                            className="mt-1 w-full bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                    </div>
                    {error && <p className="text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-md text-sm">{error}</p>}
                </main>

                <footer className="mt-6 flex-shrink-0">
                    <button 
                        onClick={handleGenerateUpdate} 
                        disabled={isLoading || !instructions.trim()} 
                        className="w-full h-12 flex items-center justify-center gap-2 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition-colors disabled:bg-emerald-300 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <>
                                <SparklesIcon className="w-5 h-5 animate-spin" />
                                Updating...
                            </>
                        ) : (
                            <>
                                <SparklesIcon className="w-5 h-5" />
                                Generate Updates
                            </>
                        )}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default AIUpdateModal;