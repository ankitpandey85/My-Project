
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { SceneData } from '../data/sceneData';
import { useLanguage, availableLanguages } from '../context/LanguageContext';
import { SparklesIcon } from './icons/SparklesIcon';
import { iconMap, cardSets } from '../data/cardData';

interface AIPersonalizationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (scenes: SceneData[]) => void;
}

interface ApiTemplate {
    name: string;
    industry: string;
    scenes: string; // JSON string
    displayTitle: string;
    objective?: string;
    title_about?: string;
}

const AIPersonalizationModal: React.FC<AIPersonalizationModalProps> = ({ isOpen, onClose, onGenerate }) => {
    const [formData, setFormData] = useState({
        description: '',
        industry: 'General',
        numScenes: 5,
        clientWebsite: '',
    });
    const [guidanceType, setGuidanceType] = useState<'industry' | 'template'>('template');
    const [apiTemplates, setApiTemplates] = useState<ApiTemplate[]>([]);
    const [availableIndustries, setAvailableIndustries] = useState<string[]>(['General']);
    const [selectedTemplateKey, setSelectedTemplateKey] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loadingMessage, setLoadingMessage] = useState('Generating...');
    const { language } = useLanguage();

    const [templateSearch, setTemplateSearch] = useState('');
    const [isTemplateDropdownOpen, setIsTemplateDropdownOpen] = useState(false);
    const templateInputRef = useRef<HTMLDivElement>(null);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    useEffect(() => {
        let interval: number;
        if (isLoading) {
            const loadingMessages = [
                "Asking the AI for ideas...",
                "Crafting your story...",
                "Assembling creative scenes...",
                "Polishing the presentation...",
                "Brewing some magic...",
                "This can take a moment..."
            ];
            let messageIndex = 0;
            setLoadingMessage(loadingMessages[messageIndex]);
            interval = window.setInterval(() => {
                messageIndex = (messageIndex + 1) % loadingMessages.length;
                setLoadingMessage(loadingMessages[messageIndex]);
            }, 2500);
        }
        return () => clearInterval(interval);
    }, [isLoading]);
    
    useEffect(() => {
        const fetchTemplates = async () => {
            try {
                const langName = availableLanguages[language] || 'English';
                const filters = JSON.stringify([["language", "=", langName]]);
                const url = `/api/resource/Smarty%20Presentation?fields=["name","industry","scenes","objective","title_about"]&filters=${encodeURIComponent(filters)}&order_by=modified%20desc&limit_page_length=200`;

                const response = await fetch(url, {
                    headers: {
                        "Authorization": "token 3addeebe5506fc4:b2d0ffcdf8744e4",
                        "Content-Type": "application/json",
                    }
                });

                if (!response.ok) {
                    throw new Error(`Failed to fetch templates. Status: ${response.status}`);
                }

                const result = await response.json();
                const fetchedTemplates: Omit<ApiTemplate, 'displayTitle'>[] = result.data || [];
                
                const augmentedTemplates = fetchedTemplates.map(t => {
                    const title = t.title_about?.trim() ? t.title_about.trim() : t.name;
                    return { ...t, displayTitle: title };
                });

                // Sort templates alphabetically by displayTitle
                augmentedTemplates.sort((a, b) => a.displayTitle.localeCompare(b.displayTitle));

                setApiTemplates(augmentedTemplates);
                
                const industries = new Set<string>(['General']);
                augmentedTemplates.forEach(t => {
                    if (t.industry) {
                        industries.add(t.industry);
                    }
                });
                setAvailableIndustries(Array.from(industries).sort());

            } catch (e) {
                console.error("Error fetching templates for AI modal:", e);
                setApiTemplates([]);
                setAvailableIndustries(['General']);
            }
        };

        if (isOpen) {
            fetchTemplates();
        }
    }, [isOpen, language]);

    const filteredTemplates = useMemo(() => {
        if (!formData.industry || formData.industry === 'General') {
            return apiTemplates;
        }
        return apiTemplates.filter(t => t.industry === formData.industry);
    }, [apiTemplates, formData.industry]);

    useEffect(() => {
        if (filteredTemplates.length > 0) {
            const currentSelectionIsValid = filteredTemplates.some(t => t.name === selectedTemplateKey);
            if (!currentSelectionIsValid) {
                setSelectedTemplateKey('');
                setTemplateSearch('');
            }
        } else {
            setSelectedTemplateKey('');
            setTemplateSearch('');
        }
    }, [filteredTemplates, selectedTemplateKey]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (templateInputRef.current && !templateInputRef.current.contains(event.target as Node)) {
                setIsTemplateDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const selectedTemplate = useMemo(() => {
        return apiTemplates.find(t => t.name === selectedTemplateKey);
    }, [apiTemplates, selectedTemplateKey]);
    
    const filteredTemplatesBySearch = useMemo(() => {
        if (!templateSearch || (selectedTemplate && templateSearch === selectedTemplate.displayTitle)) {
            return filteredTemplates;
        }
        return filteredTemplates.filter(t => 
            t.displayTitle.toLowerCase().includes(templateSearch.toLowerCase())
        );
    }, [filteredTemplates, templateSearch, selectedTemplate]);
    
    const handleTemplateSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setTemplateSearch(query);
        if (selectedTemplate && query !== selectedTemplate.displayTitle) {
            setSelectedTemplateKey('');
        }
        setIsTemplateDropdownOpen(true);
    };

    const handleSelectTemplate = (template: ApiTemplate) => {
        setSelectedTemplateKey(template.name);
        setTemplateSearch(template.displayTitle);
        setIsTemplateDropdownOpen(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const target = e.target as HTMLInputElement;

        if (name === 'numScenes') {
            const num = parseInt(value, 10);
            setFormData(prev => ({
                ...prev,
                numScenes: isNaN(num) ? 1 : Math.max(1, Math.min(20, num))
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const languageName = availableLanguages[language] || 'English';
            const availableComponentsList = [
                'Scene_Hero', 'Scene_BrandIntro', 'Scene_ProblemStatement', 'Scene_CardGrid', 'Scene_CaseStudy',
                'Scene5d', 'Scene_LogoCloud', 'Scene_CallToAction', 'Scene_DeviceMockup', 'Scene_BuilderInterface',
                'Scene_WorkflowDiagram', 'Scene_ProductScreenshot', 'Scene_ChatConversation', 'Scene_Timeline',
                'Scene_IntegrationLogos', 'Scene_FeatureShowcase', 'Scene_Diagram', 'Scene_DataFlowDiagram',
                'Scene_BulletedList', 'Scene_TwoColumnLayout', 'SceneDocumentManagement', 'SceneScheduling',
                'Scene_Table', 'Scene_Steps', 'Scene_Chart', 'Scene_ContactCard', 'SceneVideo', 'Scene_VideoPlayer',
                'Scene_FormSlider', 'SceneAutomation', 'SceneNewAutomation', 'SceneTools', 'SceneHTML'
            ];
            const availableIcons = Object.keys(iconMap).join(', ');
            const availableCardSets = Object.keys(cardSets).join(', ');

            let websiteContext = '';
            if (formData.clientWebsite.trim()) {
                websiteContext = `
                    --- CLIENT CONTEXT ---
                    The presentation should be highly personalized for a specific client. 
                    You MUST study the content of the following website to understand the client's business, products, services, and brand voice: ${formData.clientWebsite}.
                    Use this understanding to tailor the titles, subtitles, narrations, and overall theme of the presentation.
                    ---
                `;
            }
            
            let guidanceContext = '';
            if (guidanceType === 'template' && selectedTemplateKey) {
                const selectedTemplate = apiTemplates.find(t => t.name === selectedTemplateKey);
                if (selectedTemplate && selectedTemplate.scenes) {
                    try {
                        const scenesObject = JSON.parse(selectedTemplate.scenes);
                        const exampleJson = JSON.stringify(scenesObject, null, 2);
                        guidanceContext = `
                            --- EXAMPLE TEMPLATE ---
                            You MUST use the following JSON presentation as a strong example for the structure, style, tone, and types of components to use. Follow its format closely to guide your generation.
                            
                            Example:
                            ${exampleJson}
                            ---
                        `;
                    } catch (e) {
                        console.error("Failed to parse example template scenes:", e);
                    }
                }
            } else if (guidanceType === 'industry') {
                guidanceContext = `The presentation is for the "${formData.industry}" industry.`
            }

            const prompt = `
                You are an expert presentation creator for a software product called WhatsForm.
                ${websiteContext}
                Your task is to generate a new presentation based on the following request: "${formData.description}".
                ${guidanceContext}

                You MUST generate a valid JSON array of EXACTLY ${formData.numScenes} scene objects. Each scene object MUST conform to the rules and structures below.

                --- CRITICAL RULES ---
                1. The final output MUST be a valid JSON array. Do not wrap it in markdown \`\`\`json ... \`\`\` or any other text.
                2. For each scene, you MUST choose a 'component' from the available list of components provided in the guide below.
                3. Every scene object MUST have these properties: "id" (a unique string you invent), "component" (string from the list), "narration" (string, a voiceover script), "gradient" (string, e.g., "bg-gradient-to-br from-green-50 to-cyan-50"), and "navTitle" (string, a short navigation label).
                4. If a property is optional (like 'media', 'data', 'bullets', 'title') and not needed for a scene, OMIT IT ENTIRELY. Do not include it as \`null\` or an empty object \`{}\`.
                5. You MUST generate all text content (titles, narrations, subtitles, bullet points, etc.) in the ${languageName} language.
                6. **SINGLE-COLUMN LAYOUTS ONLY**: All scenes MUST be single-column. Do NOT generate layouts or data structures that imply two columns (e.g., \`layout: 'split'\`, \`mediaPosition\`, or data with both "left" and "right" properties).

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
                  - **REQUIRED PROP**: \`caseStudy\`. It MUST have this exact structure: \`{ "customer": "string", "achievement": "string", "details": ["string", ...], "flow": [{ "text": "string", "icon": "IconName" }], "quote": "string", "cite": "string", "themeColor": "string" }\`. IconName must be from this list: ${availableIcons}. **DO NOT USE a 'data' property for this component.**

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
                
                - **Component: 'SceneHTML'**
                  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "fullHtml": "string" }\`. The "fullHtml" string should be a complete HTML document including any \`<style>\` or \`<script>\` tags. Generate rich, visually appealing HTML/CSS content with subtle animations if possible. The JS should be for interactivity.
            `;

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: {
                    responseMimeType: 'application/json'
                }
            });

            const jsonString = response.text.trim().replace(/^```json\n/, '').replace(/\n```$/, '');
            const scenes: SceneData[] = JSON.parse(jsonString);

            if (Array.isArray(scenes)) {
                onGenerate(scenes);
            } else {
                throw new Error("AI returned invalid data (not an array).");
            }
        } catch (e) {
            console.error("Error generating scenes:", e);
            setError((e as Error).message || "An unknown error occurred during generation.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] bg-slate-900/50 backdrop-blur-md animate-fade-in flex items-center justify-center p-4" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-5xl border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh]"
                onClick={e => e.stopPropagation()}
            >
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-80 text-slate-600 dark:text-slate-300">
                        <SparklesIcon className="w-12 h-12 text-violet-500 animate-spin" />
                        <p className="mt-4 text-lg font-semibold">{loadingMessage}</p>
                    </div>
                ) : (
                    <>
                        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Generate Scenes with AI</h2>
                            <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                        </div>

                        <div className="p-6 overflow-y-auto">
                            {error && <p className="text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-md text-sm mb-6">{error}</p>}
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Left Column for Prompt */}
                                <div className="flex flex-col">
                                    <label htmlFor="description" className="font-semibold text-slate-700 dark:text-slate-300">What should the presentation be about?*</label>
                                    <textarea
                                        id="description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        rows={12}
                                        className="mt-1 w-full flex-grow bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                                        placeholder="e.g., 'A presentation for a real estate agency on how to capture more leads' or '5 scenes about our new sustainable home goods product launch'"
                                    />
                                </div>

                                {/* Right Column for Options */}
                                <div className="space-y-6">
                                    <div>
                                        <label className="font-semibold text-slate-700 dark:text-slate-300 block mb-2">How should the AI be guided?</label>
                                        <div className="flex rounded-lg p-1 bg-slate-200 dark:bg-slate-700">
                                            <button type="button" onClick={() => setGuidanceType('template')} className={`flex-1 py-1.5 text-sm font-semibold rounded-md transition-colors ${guidanceType === 'template' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}>By Example</button>
                                            <button type="button" onClick={() => setGuidanceType('industry')} className={`flex-1 py-1.5 text-sm font-semibold rounded-md transition-colors ${guidanceType === 'industry' ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-600 dark:text-slate-300'}`}>By Industry</button>
                                        </div>
                                        <div className="mt-4">
                                            {guidanceType === 'industry' ? (
                                                <div>
                                                    <label htmlFor="industry" className="font-semibold text-slate-700 dark:text-slate-300 text-sm">Industry / Function</label>
                                                    <select id="industry" name="industry" value={formData.industry} onChange={handleInputChange} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                                        {availableIndustries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                                                    </select>
                                                </div>
                                            ) : (
                                                <div ref={templateInputRef} className="relative">
                                                    <label htmlFor="template-search" className="font-semibold text-slate-700 dark:text-slate-300 text-sm">Example Template</label>
                                                    <input
                                                        id="template-search"
                                                        type="text"
                                                        value={templateSearch}
                                                        onChange={handleTemplateSearchChange}
                                                        onFocus={() => setIsTemplateDropdownOpen(true)}
                                                        placeholder="Search for a template..."
                                                        className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                                                        disabled={filteredTemplates.length === 0}
                                                    />
                                                    {isTemplateDropdownOpen && filteredTemplatesBySearch.length > 0 && (
                                                        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md shadow-lg max-h-48 overflow-y-auto">
                                                            <ul>
                                                                {filteredTemplatesBySearch.map(template => (
                                                                    <li key={template.name}>
                                                                        <button type="button" onClick={() => handleSelectTemplate(template)} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600">{template.displayTitle}</button>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <label htmlFor="clientWebsite" className="font-semibold text-slate-700 dark:text-slate-300 text-sm">Client Website (for personalization)</label>
                                        <input
                                            id="clientWebsite"
                                            name="clientWebsite"
                                            type="url"
                                            value={formData.clientWebsite}
                                            onChange={handleInputChange}
                                            placeholder="e.g., https://your-client.com"
                                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="numScenes" className="font-semibold text-slate-700 dark:text-slate-300">Number of scenes (1-20)</label>
                                        <input
                                            id="numScenes"
                                            name="numScenes"
                                            type="number"
                                            value={formData.numScenes}
                                            onChange={handleInputChange}
                                            min="1"
                                            max="20"
                                            className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="p-6 border-t border-slate-200 dark:border-slate-700">
                            <button
                                onClick={handleGenerate}
                                disabled={isLoading || !formData.description.trim()}
                                className="w-full h-12 flex items-center justify-center gap-2 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition-colors disabled:bg-emerald-300 disabled:cursor-not-allowed"
                            >
                                <SparklesIcon className="w-5 h-5" />
                                Generate Scenes
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default AIPersonalizationModal;
