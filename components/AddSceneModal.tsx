
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { SceneData } from '../data/sceneData';
import { SparklesIcon } from './icons/SparklesIcon';
import { EditIcon } from './icons/EditIcon';
import { useSettings } from '../context/SettingsContext';
import { CodeIcon } from './icons/CodeIcon';
import { sceneComponents } from '../utils/sceneComponents';
import { ImageIcon } from './icons/ImageIcon';
import { iconMap, cardSets } from '../data/cardData';
import { DesktopIcon } from './icons/DesktopIcon';
import { TabletIcon } from './icons/TabletIcon';
import { MobileIcon } from './icons/MobileIcon';
import { PaperclipIcon } from './icons/PaperclipIcon';
import { XIcon } from './icons/XIcon';
import NarrationAIGeneratorModal from './NarrationAIGeneratorModal';
import { PlusIcon } from './icons/PlusIcon';


interface AddSceneModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddScene: (scene: SceneData) => void;
    availableComponents: string[];
    sceneComponents: { [key: string]: React.FC<any> };
}

const mediaSupportingComponents = [
    'Scene_Hero', 'SceneIntro',
    'Scene_ProblemStatement', 'Scene2',
    'Scene_CallToAction', 'Scene6',
    'Scene_ProductScreenshot', 'SceneInboxMockup',
    'Scene_FeatureShowcase', 'SceneFeatureList',
    'SceneScheduling',
    'SceneVideo',
    'Scene_VideoPlayer'
];

const ControlButton: React.FC<{
    onClick: () => void;
    children: React.ReactNode;
    isActive: boolean;
}> = ({ onClick, children, isActive }) => (
    <button
        onClick={onClick}
        className={`p-2 rounded-full transition-colors ${
            isActive
                ? 'bg-white dark:bg-slate-600 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-600/50'
        }`}
    >
        {children}
    </button>
);


const AddSceneModal: React.FC<AddSceneModalProps> = ({ isOpen, onClose, onAddScene, availableComponents, sceneComponents }) => {
    const [mode, setMode] = useState<'ai' | 'manual' | 'json' | 'html'>('ai');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [aiPrompt, setAiPrompt] = useState('');
    const [aiSceneType, setAiSceneType] = useState('any');
    const [generatedScenePreview, setGeneratedScenePreview] = useState<SceneData | null>(null);
    const [aiAttachedImage, setAiAttachedImage] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [manualComponent, setManualComponent] = useState(availableComponents[0] || 'SceneIntro');
    const [manualTitle, setManualTitle] = useState('');
    const [manualSubtitle, setManualSubtitle] = useState('');
    const [manualNarration, setManualNarration] = useState('');
    const [manualNavTitle, setManualNavTitle] = useState('');
    const [manualMediaSrc, setManualMediaSrc] = useState('');
    
    const [jsonInput, setJsonInput] = useState('');
    const [jsonInputError, setJsonInputError] = useState<string | null>(null);

    const [fullHtmlCode, setFullHtmlCode] = useState('');
    const [htmlNavTitle, setHtmlNavTitle] = useState('');
    const [htmlNarration, setHtmlNarration] = useState('');
    const [htmlPreviewDevice, setHtmlPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
    const [isNarrationAiModalOpen, setIsNarrationAiModalOpen] = useState(false);

    const { state: settingsState } = useSettings();
    const { theme } = settingsState;
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const allComponents = useMemo(() => [...availableComponents, 'SceneHTML'].filter((v, i, a) => a.indexOf(v) === i).sort(), [availableComponents]);

    useEffect(() => {
        if (!isOpen) {
            // Reset state after a short delay to allow for closing animation
            setTimeout(() => {
                setMode('ai');
                setIsLoading(false);
                setError(null);
                setAiPrompt('');
                setAiSceneType('any');
                setGeneratedScenePreview(null);
                setAiAttachedImage(null);
                setManualComponent(availableComponents[0] || 'SceneIntro');
                setManualTitle('');
                setManualSubtitle('');
                setManualNarration('');
                setManualNavTitle('');
                setManualMediaSrc('');
                setJsonInput('');
                setJsonInputError(null);
                setFullHtmlCode('');
                setHtmlNavTitle('');
                setHtmlNarration('');
                setHtmlPreviewDevice('desktop');
            }, 300);
        }
    }, [isOpen, availableComponents]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = (reader.result as string)?.split(',')[1];
                if (base64String) {
                    setAiAttachedImage(base64String);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerateAI = async () => {
        if (!aiPrompt.trim()) {
            setError('Please enter a prompt.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedScenePreview(null);
        try {
            const componentConstraint = aiSceneType === 'any'
                ? `The 'component' property MUST be one of these exact values: ${allComponents.join(', ')}. Choose the most appropriate component.`
                : `The 'component' property MUST be '${aiSceneType}'.`;

            const availableIcons = Object.keys(iconMap).join(', ');
            const availableCardSets = Object.keys(cardSets).join(', ');
            
            const imageContext = aiAttachedImage ? `An image has been provided as visual context. Use it as inspiration for the scene's content, style, and mood.` : ``;

            const htmlSceneGuide = `
- **Component: 'SceneHTML'**
  - **REQUIRED PROP**: \`data\`. It MUST have this exact structure: \`{ "fullHtml": "string" }\`. The "fullHtml" string should be a complete HTML document including any \`<style>\` or \`<script>\` tags. Generate rich, visually appealing HTML/CSS content with subtle animations if possible. The JS should be for interactivity.`;

            const promptText = `You are an expert presentation scene creator. Generate a SINGLE SCENE OBJECT in valid JSON format based on the following request: "${aiPrompt}".
${imageContext}
--- CRITICAL RULES ---
1.  The final output MUST be a single, valid JSON object. Do not wrap it in markdown \`\`\`json ... \`\`\` or any other text.
2.  ${componentConstraint}
3.  The scene object MUST have these properties: "id" (a unique string you invent), "component" (string from the list), "narration" (string, a voiceover script), "gradient" (string, e.g., "bg-gradient-to-br from-green-50 to-cyan-50"), and "navTitle" (string, a short navigation label).
4.  If a property is optional (like 'media', 'data', 'bullets', 'title') and not needed for the chosen component, OMIT IT ENTIRELY. Do not include it as \`null\` or an empty object \`{}\`.
5.  All text content (titles, narrations, subtitles, etc.) MUST be generated in a professional and engaging tone.

--- COMPONENT GUIDE & REQUIRED STRUCTURES ---

${aiSceneType === 'SceneHTML' ? htmlSceneGuide : `
- **Component: 'Scene_Hero'**: Optional props: \`title\`, \`subtitle\`, \`secondarySubtitle\`, \`media\` object ({ "type": "image" | "video", "src": "url", "alt": "string" }).
- **Standard Components**: 'Scene_BrandIntro', 'Scene_ProblemStatement', 'Scene_LogoCloud', etc. Optional props: \`title\`, \`subtitle\`, \`media\`.
- **Components: 'Scene_CardGrid', 'Scene_FormSlider'**: REQUIRED \`cardSetId\` (from: ${availableCardSets}).
- **Component: 'Scene_BulletedList'**: Optional \`bullets\` (array of strings).
- **Component: 'Scene_CaseStudy'**: REQUIRED \`caseStudy\` object with customer, achievement, details, flow, quote, cite, themeColor. Icons from: ${availableIcons}.
- **Component: 'Scene_TwoColumnLayout'**: REQUIRED \`data.columns\` array with ONE object: { title, items: [{ icon, text }] }. Icons from: ${availableIcons}.
${htmlSceneGuide}
`}
Generate the single JSON object now.`;

            let contents: any;
            if (aiAttachedImage) {
                const imagePart = { inlineData: { mimeType: 'image/jpeg', data: aiAttachedImage } };
                const textPart = { text: promptText };
                contents = { parts: [imagePart, textPart] };
            } else {
                contents = promptText;
            }

            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: contents,
                config: {
                    responseMimeType: "application/json"
                }
            });

            const jsonString = response.text.trim().replace(/^```json\n/, '').replace(/\n```$/, '');
            const generatedScene: SceneData = JSON.parse(jsonString);

            if (!generatedScene || !generatedScene.component || !allComponents.includes(generatedScene.component)) {
                throw new Error("AI returned an invalid scene component.");
            }
            
            setGeneratedScenePreview(generatedScene);

        } catch (e) {
            console.error("Error generating AI scene:", e);
            setError("Sorry, I couldn't generate the scene. The AI might be unavailable or the response was too complex. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleAddManual = () => {
        if (!manualNavTitle.trim() || !manualNarration.trim()) {
            setError('Navigation Title and Narration are required.');
            return;
        }
        setError(null);
        
        const newScene: SceneData = {
            id: `manual-${Date.now()}`,
            component: manualComponent,
            title: manualTitle,
            subtitle: manualSubtitle,
            narration: manualNarration,
            navTitle: manualNavTitle,
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800', // Default gradient
        };

        if (mediaSupportingComponents.includes(manualComponent) && manualMediaSrc.trim()) {
            const isVideo = ['.mp4', '.webm', '.mov'].some(ext => manualMediaSrc.toLowerCase().endsWith(ext));
            newScene.media = {
                type: isVideo ? 'video' : 'image',
                src: manualMediaSrc.trim(),
                alt: manualTitle || 'Scene media'
            };
        }

        onAddScene(newScene);
    };

    const handleJsonInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setJsonInput(val);
        if (!val.trim()) {
            setJsonInputError(null);
            return;
        }
        try {
            const parsed = JSON.parse(val);
            if (typeof parsed !== 'object' || parsed === null || !parsed.component || !parsed.id) {
                setJsonInputError('Invalid scene structure. Must have at least "id" and "component".');
            } else {
                setJsonInputError(null);
            }
        } catch (error) {
            setJsonInputError('Invalid JSON format.');
        }
    };

    const handleAddJson = () => {
        if (jsonInputError || !jsonInput) return;
        try {
            const newScene = JSON.parse(jsonInput);
            onAddScene(newScene);
        } catch (e) {
            setError("Failed to parse JSON. Please check the format.");
        }
    };
    
    const handleAddHtml = () => {
        if (!fullHtmlCode.trim()) {
            setError('Please provide some HTML code.');
            return;
        }
        if (!htmlNavTitle.trim() || !htmlNarration.trim()) {
            setError('Please provide a Navigation Title and Narration.');
            return;
        }
        setError(null);

        const newScene: SceneData = {
            id: `html-${Date.now()}`,
            component: 'SceneHTML',
            data: { fullHtml: fullHtmlCode },
            narration: htmlNarration,
            navTitle: htmlNavTitle,
            gradient: 'bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900 dark:to-gray-800',
        };

        onAddScene(newScene);
    };

    const handleConfirmAddScene = () => {
        if (generatedScenePreview) {
            onAddScene(generatedScenePreview);
        }
    };
    
    const handleDiscardScene = () => {
        setGeneratedScenePreview(null);
        setError(null);
    };

    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 z-[101] bg-slate-100 dark:bg-slate-900 animate-fade-in">
             <NarrationAIGeneratorModal
                isOpen={isNarrationAiModalOpen}
                onClose={() => setIsNarrationAiModalOpen(false)}
                onApply={(generatedText) => {
                    setHtmlNarration(generatedText);
                    setIsNarrationAiModalOpen(false);
                }}
            />
            <div
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 w-full h-full flex flex-col"
            >
                <header className="p-4 sm:px-6 sm:pt-6 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Add a New Scene</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                </header>
                
                <div className="border-b border-slate-200 dark:border-slate-700 px-6">
                    <nav className="flex -mb-px">
                        <button onClick={() => setMode('ai')} className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${mode === 'ai' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                            <SparklesIcon className="w-5 h-5" /> Generate with AI
                        </button>
                        <button onClick={() => setMode('manual')} className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${mode === 'manual' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                            <EditIcon className="w-5 h-5" /> Create Manually
                        </button>
                         <button onClick={() => setMode('json')} className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${mode === 'json' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                            <CodeIcon className="w-5 h-5" /> JSON
                        </button>
                        <button onClick={() => setMode('html')} className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${mode === 'html' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                            <CodeIcon className="w-5 h-5" /> Paste HTML
                        </button>
                    </nav>
                </div>
                
                <div className="flex-1 flex flex-col gap-6 p-6 overflow-hidden">
                    {mode === 'ai' && (
                         <>
                            <div className="w-full flex-shrink-0 flex flex-col gap-4">
                                {error && <p className="text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-md text-sm">{error}</p>}
                                <p className="text-slate-600 dark:text-slate-400 text-sm">Describe the scene you want to create. The AI will choose the best layout and write the content for you.</p>
                                <div>
                                    <label className="font-semibold text-sm text-slate-700 dark:text-slate-300">Scene Type (Optional)</label>
                                    <select value={aiSceneType} onChange={(e) => setAiSceneType(e.target.value)} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                        <option value="any">Let AI Decide</option>
                                        {allComponents.map(name => <option key={name} value={name}>{name}</option>)}
                                    </select>
                                </div>
                                <textarea 
                                    value={aiPrompt}
                                    onChange={(e) => setAiPrompt(e.target.value)}
                                    rows={4}
                                    placeholder="e.g., 'A scene that introduces our company with a powerful headline and a welcoming subtitle.'"
                                    className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-500"
                                />
                                 <div>
                                    <label className="font-semibold text-sm text-slate-700 dark:text-slate-300">Attachment (Optional)</label>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Provide an image for visual context or inspiration.</p>
                                    {aiAttachedImage ? (
                                        <div className="relative w-40 h-24 rounded-lg overflow-hidden group bg-slate-100 dark:bg-slate-700">
                                            <img src={`data:image/jpeg;base64,${aiAttachedImage}`} alt="Attached" className="w-full h-full object-cover" />
                                            <button
                                                onClick={() => setAiAttachedImage(null)}
                                                className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity"
                                                aria-label="Remove image"
                                            >
                                                <XIcon className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <input
                                                type="file"
                                                ref={fileInputRef}
                                                onChange={handleImageUpload}
                                                accept="image/*"
                                                className="hidden"
                                            />
                                            <button
                                                onClick={() => fileInputRef.current?.click()}
                                                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
                                            >
                                                <PaperclipIcon className="w-5 h-5" />
                                                Attach Image
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="flex-1 flex flex-col min-h-0">
                                <h3 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-100 flex-shrink-0">AI Generated Preview</h3>
                                <div className="flex-1 relative w-full bg-slate-200 dark:bg-slate-700 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-600">
                                    {isLoading ? (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
                                            <SparklesIcon className="w-10 h-10 animate-spin text-violet-500" />
                                            <p className="mt-2 font-semibold">Generating scene...</p>
                                        </div>
                                    ) : generatedScenePreview ? (
                                        <div className="w-full h-full">
                                            {(() => {
                                                const SceneComponent = sceneComponents[generatedScenePreview.component];
                                                if (!SceneComponent) return <div className="flex items-center justify-center h-full"><p>Preview not available for this component.</p></div>;
                                                return <SceneComponent {...generatedScenePreview} isActive={true} theme={theme} isPreview={true} />;
                                            })()}
                                        </div>
                                    ) : (
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
                                            <ImageIcon className="w-12 h-12 text-slate-400" />
                                            <p className="mt-2 font-semibold">Preview will appear here</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                         </>
                    )}

                    {mode === 'manual' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 overflow-y-auto pr-2">
                             <div className="sm:col-span-2">
                                <label className="font-semibold text-sm">Scene Type</label>
                                <select value={manualComponent} onChange={(e) => setManualComponent(e.target.value)} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                    {allComponents.map(name => <option key={name} value={name}>{name}</option>)}
                                </select>
                            </div>

                            {mediaSupportingComponents.includes(manualComponent) && (
                                <div className="sm:col-span-2">
                                    <label className="font-semibold text-sm">Media URL (Image or Video)</label>
                                    <input type="text" value={manualMediaSrc} onChange={e => setManualMediaSrc(e.target.value)} placeholder="https://example.com/image.png" className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                </div>
                            )}
                             <div className="sm:col-span-2">
                                <label className="font-semibold text-sm">Navigation Title*</label>
                                <input type="text" value={manualNavTitle} onChange={e => setManualNavTitle(e.target.value)} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="font-semibold text-sm">Title</label>
                                <input type="text" value={manualTitle} onChange={e => setManualTitle(e.target.value)} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                            </div>
                             <div className="sm:col-span-2">
                                <label className="font-semibold text-sm">Subtitle</label>
                                <textarea value={manualSubtitle} onChange={e => setManualSubtitle(e.target.value)} rows={2} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                            </div>
                             <div className="sm:col-span-2">
                                <label className="font-semibold text-sm">Narration*</label>
                                <textarea value={manualNarration} onChange={e => setManualNarration(e.target.value)} rows={4} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                            </div>
                        </div>
                    )}

                    {mode === 'json' && (
                        <div className="flex-1 flex flex-col">
                             <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Paste a valid scene JSON object below.</p>
                             <textarea
                                value={jsonInput}
                                onChange={handleJsonInputChange}
                                placeholder={`{\n  "id": "scene-unique-id",\n  "component": "Scene_Hero",\n  ... \n}`}
                                className={`w-full flex-1 bg-slate-100 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 p-4 font-mono text-xs rounded-lg focus:outline-none resize-none border ${jsonInputError ? 'border-red-500 focus:ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-violet-500'}`}
                                spellCheck="false"
                            />
                            {jsonInputError && <p className="text-red-500 text-xs mt-1">{jsonInputError}</p>}
                        </div>
                    )}
                    
                    {mode === 'html' && (
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-0">
                            <div className="flex flex-col gap-2 min-h-0">
                                <div className="grid grid-cols-1 gap-4 flex-shrink-0">
                                    <div>
                                        <label htmlFor="html-nav-title" className="text-sm font-semibold">Navigation Title*</label>
                                        <input id="html-nav-title" type="text" value={htmlNavTitle} onChange={e => setHtmlNavTitle(e.target.value)} placeholder="e.g., Interactive Map" className="mt-1 w-full bg-slate-100 dark:bg-slate-700 p-2 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-violet-500 focus:outline-none" />
                                    </div>
                                    <div className="relative">
                                        <label htmlFor="html-narration" className="text-sm font-semibold">Narration*</label>
                                        <textarea id="html-narration" value={htmlNarration} onChange={e => setHtmlNarration(e.target.value)} rows={3} placeholder="e.g., Here is our service area." className="mt-1 w-full bg-slate-100 dark:bg-slate-700 p-2 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-violet-500 focus:outline-none resize-y min-h-[42px]" />
                                        <button onClick={() => setIsNarrationAiModalOpen(true)} className="absolute bottom-2 right-2 flex items-center gap-1.5 text-xs font-semibold bg-slate-200 dark:bg-slate-600 px-2 py-1 rounded-md hover:bg-slate-300 dark:hover:bg-slate-500" title="Generate with AI">
                                            <SparklesIcon className="w-4 h-4 text-violet-500" />
                                            <span>Generate with AI</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-2 flex-shrink-0">
                                    <label htmlFor="full-html-code" className="font-semibold text-sm">HTML Code*</label>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Paste your full HTML, including &lt;style&gt; and &lt;script&gt; tags.</p>
                                </div>
                                <div className="flex-grow relative mt-2">
                                    <textarea 
                                        id="full-html-code"
                                        value={fullHtmlCode} 
                                        onChange={e => setFullHtmlCode(e.target.value)} 
                                        className="absolute inset-0 font-mono text-xs w-full h-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-violet-500 resize-none"
                                        placeholder="<!DOCTYPE html>..."
                                    />
                                </div>
                            </div>
                    
                            <div className="flex flex-col min-h-0">
                                <div className="flex justify-between items-center mb-2 flex-shrink-0">
                                    <h3 className="text-lg font-semibold">Live Preview</h3>
                                    <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-700 p-1 rounded-full">
                                        <ControlButton onClick={() => setHtmlPreviewDevice('desktop')} isActive={htmlPreviewDevice === 'desktop'}><DesktopIcon className="w-5 h-5" /></ControlButton>
                                        <ControlButton onClick={() => setHtmlPreviewDevice('tablet')} isActive={htmlPreviewDevice === 'tablet'}><TabletIcon className="w-5 h-5" /></ControlButton>
                                        <ControlButton onClick={() => setHtmlPreviewDevice('mobile')} isActive={htmlPreviewDevice === 'mobile'}><MobileIcon className="w-5 h-5" /></ControlButton>
                                    </div>
                                </div>
                                <div className="flex-1 flex items-center justify-center p-4 bg-slate-200 dark:bg-slate-900/50 rounded-lg">
                                    <div className={`relative bg-white shadow-lg transition-all duration-300 ease-in-out
                                        ${htmlPreviewDevice === 'desktop' ? 'w-full h-full rounded-lg' : ''}
                                        ${htmlPreviewDevice === 'tablet' ? 'w-[450px] h-[600px] max-w-full max-h-full rounded-2xl border-8 border-slate-700' : ''}
                                        ${htmlPreviewDevice === 'mobile' ? 'w-[300px] h-[533px] max-w-full max-h-full rounded-[2rem] border-8 border-slate-700' : ''}
                                    `}>
                                        <iframe 
                                            srcDoc={fullHtmlCode} 
                                            title="HTML Preview" 
                                            sandbox="allow-scripts" 
                                            className={`w-full h-full border-0 ${htmlPreviewDevice === 'mobile' ? 'rounded-[1.5rem]' : 'rounded-lg'}`}
                                        />
                                         {htmlPreviewDevice === 'mobile' && (
                                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-700 rounded-b-lg z-10"></div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <footer className="mt-auto flex justify-between items-center flex-shrink-0 p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        Cancel
                    </button>
                    <div className="flex items-center gap-3">
                         {mode === 'ai' ? generatedScenePreview ? (
                            <>
                                <button onClick={handleDiscardScene} className="px-4 py-2 rounded-lg text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-200 dark:hover:bg-slate-600/50 transition-colors">
                                    Discard & Regenerate
                                </button>
                                <button onClick={handleConfirmAddScene} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                                    Add to Library
                                </button>
                            </>
                         ) : (
                             <button onClick={handleGenerateAI} disabled={isLoading} className="px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 disabled:bg-emerald-300 disabled:cursor-not-allowed min-w-[150px]">
                                 {isLoading ? (
                                     <><SparklesIcon className="w-5 h-5 animate-spin" />Generating...</>
                                 ) : (
                                     <><SparklesIcon className="w-5 h-5" />Generate</>
                                 )}
                             </button>
                         ) : null}

                         {mode === 'manual' && (
                            <button onClick={handleAddManual} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                               Add Scene
                            </button>
                        )}
                        {mode === 'json' && (
                            <button onClick={handleAddJson} disabled={!jsonInput || !!jsonInputError} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors disabled:bg-violet-400 disabled:cursor-not-allowed">
                               Add Scene from JSON
                            </button>
                        )}
                         {mode === 'html' && (
                            <button onClick={handleAddHtml} disabled={!fullHtmlCode.trim() || !htmlNavTitle.trim() || !htmlNarration.trim()} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors disabled:bg-violet-400 disabled:cursor-not-allowed">
                               Add HTML Scene
                            </button>
                        )}
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default AddSceneModal;
