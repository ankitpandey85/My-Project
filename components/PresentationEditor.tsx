import React, { useState, useEffect, useMemo } from 'react';
import { usePresentation } from '../context/PresentationContext';
import { useSettings } from '../context/SettingsContext';
import { EditIcon } from './icons/EditIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { GoogleGenAI } from "@google/genai";
import { SceneData, CaseStudy } from '../data/sceneData';
import { cardSets, iconMap } from '../data/cardData';
import AIPersonalizationModal from './AIPersonalizationModal';
import { useLanguage } from '../context/LanguageContext';
import { getAllCaseStudies, getChatbotContext } from '../data';
import MediaLibraryModal from './MediaLibraryModal';
import { FolderIcon } from './icons/FolderIcon';
import { CodeIcon } from './icons/CodeIcon';
import { LayoutIcon } from './icons/LayoutIcon';

interface PresentationEditorProps {
    isOpen: boolean;
    onClose: () => void;
    onConvertToHtml: (scene: SceneData) => void;
}

const componentPropTypes: Record<string, string[]> = {
    Scene_Hero: ['title', 'subtitle', 'secondarySubtitle', 'narration', 'navTitle', 'media', 'mediaLayout'],
    Scene_BrandIntro: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_ProblemStatement: ['narration', 'navTitle', 'media'],
    Scene_CardGrid: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    Scene_CaseStudy: ['narration', 'navTitle', 'caseStudy'],
    Scene5d: ['narration', 'navTitle', 'caseStudy'],
    Scene_LogoCloud: ['title', 'subtitle', 'narration', 'navTitle', 'logos'],
    Scene_CallToAction: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_DeviceMockup: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_BuilderInterface: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_WorkflowDiagram: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_ProductScreenshot: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_ChatConversation: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_Timeline: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_IntegrationLogos: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_FeatureShowcase: ['title', 'subtitle', 'narration', 'navTitle', 'bullets', 'media'],
    Scene_Diagram: ['title', 'subtitle', 'narration', 'navTitle'], // data is too complex for this editor
    Scene_DataFlowDiagram: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_BulletedList: ['title', 'narration', 'navTitle'],
    Scene_TwoColumnLayout: ['title', 'narration', 'navTitle', 'data'], // Special case
    SceneDocumentManagement: ['title', 'subtitle', 'narration', 'navTitle'],
    SceneScheduling: ['title', 'subtitle', 'narration', 'navTitle', 'bullets', 'media'],
    SceneTable: ['title', 'narration', 'navTitle'], // data is complex
    SceneSteps: ['title', 'narration', 'navTitle'], // data is complex
    SceneChart: ['title', 'narration', 'navTitle'], // data is complex
    SceneContactCard: ['title', 'narration', 'navTitle'], // data is complex
    SceneVideo: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_VideoPlayer: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_FormSlider: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    Scene_Canvas: ['narration', 'navTitle'],
    SceneAutomation: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    SceneNewAutomation: ['title', 'subtitle', 'narration', 'navTitle', 'bullets', 'media'],
    SceneTools: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    SceneHTML: ['narration', 'navTitle', 'data'],
};

// Add aliases
componentPropTypes['SceneIntro'] = componentPropTypes['Scene_Hero'];
componentPropTypes['Scene1'] = componentPropTypes['Scene_BrandIntro'];
componentPropTypes['Scene2'] = componentPropTypes['Scene_ProblemStatement'];
componentPropTypes['SceneUseCases'] = componentPropTypes['Scene_CardGrid'];
componentPropTypes['Scene5c'] = componentPropTypes['Scene_CaseStudy'];
componentPropTypes['SceneSocialProof'] = componentPropTypes['Scene_LogoCloud'];
componentPropTypes['Scene6'] = componentPropTypes['Scene_CallToAction'];
componentPropTypes['SceneFormMockup'] = componentPropTypes['Scene_DeviceMockup'];
componentPropTypes['SceneFormBuilder'] = componentPropTypes['Scene_BuilderInterface'];
componentPropTypes['SceneFlowBuilderMockup'] = componentPropTypes['Scene_WorkflowDiagram'];
componentPropTypes['SceneInboxMockup'] = componentPropTypes['Scene_ProductScreenshot'];
componentPropTypes['SceneAIChatbot'] = componentPropTypes['Scene_ChatConversation'];
componentPropTypes['SceneDripCampaigns'] = componentPropTypes['Scene_Timeline'];
componentPropTypes['SceneIntegrations'] = componentPropTypes['Scene_IntegrationLogos'];
componentPropTypes['SceneFeatureList'] = componentPropTypes['Scene_FeatureShowcase'];
componentPropTypes['SceneEngine'] = componentPropTypes['Scene_Diagram'];
componentPropTypes['SceneSheet2System'] = componentPropTypes['Scene_DataFlowDiagram'];
componentPropTypes['SceneAgenda'] = componentPropTypes['Scene_BulletedList'];
componentPropTypes['SceneColumns'] = componentPropTypes['Scene_TwoColumnLayout'];
componentPropTypes['Scene_Table'] = componentPropTypes['SceneTable'];
componentPropTypes['Scene_Steps'] = componentPropTypes['SceneSteps'];
componentPropTypes['Scene_Chart'] = componentPropTypes['SceneChart'];
componentPropTypes['Scene_ContactCard'] = componentPropTypes['SceneContactCard'];
componentPropTypes['SceneVideoPlayer'] = componentPropTypes['Scene_VideoPlayer'];


const PresentationEditor: React.FC<PresentationEditorProps> = ({ isOpen, onClose, onConvertToHtml }) => {
    const { state, dispatch } = usePresentation();
    const { scenes, activeSceneIndex } = state;
    const activeScene = scenes[activeSceneIndex];
    
    const { state: settingsState, dispatch: settingsDispatch } = useSettings();
    const { language } = useLanguage();
    
    const [allCaseStudies, setAllCaseStudies] = useState<Record<string, CaseStudy>>({});
    const [systemInstruction, setSystemInstruction] = useState('');

    const [editingSceneData, setEditingSceneData] = useState<SceneData | null>(null);
    const [jsonString, setJsonString] = useState('');
    const [jsonError, setJsonError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'properties' | 'json'>('properties');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [showAIModal, setShowAIModal] = useState(false);
    const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);
    
    const supportedProps = useMemo(() => {
        if (!editingSceneData) return [];
        return componentPropTypes[editingSceneData.component] || [];
    }, [editingSceneData]);

    const isColumnScene = useMemo(() => 
        supportedProps.includes('data') && (editingSceneData?.component === 'Scene_TwoColumnLayout' || editingSceneData?.component === 'SceneColumns'),
    [supportedProps, editingSceneData]);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    useEffect(() => {
        if (isOpen) {
            const loadEditorData = async () => {
                const [studies, context] = await Promise.all([
                    getAllCaseStudies(language as 'hi' | 'en'),
                    getChatbotContext(language as 'hi' | 'en')
                ]);
                setAllCaseStudies(studies);
                setSystemInstruction(context);
            };
            loadEditorData();
        }
    }, [isOpen, language]);

    useEffect(() => {
        if (isOpen && activeScene) {
            setEditingSceneData(activeScene);
            setJsonString(JSON.stringify(activeScene, null, 2));
            setJsonError(null);
            setActiveTab('properties');
        }
        if (isOpen) {
             setWebsiteUrl(settingsState.websiteUrl || '');
        }
    }, [isOpen, activeScene, settingsState.websiteUrl]);

    const handlePropertyChange = (key: keyof SceneData | string, value: any) => {
        setEditingSceneData(prev => {
            if (!prev) return null;
            // Handle nested properties like media.src
            if (typeof key === 'string' && key.includes('.')) {
                const keys = key.split('.');
                const newScene = JSON.parse(JSON.stringify(prev)); // Deep copy
                let current = newScene;
                for (let i = 0; i < keys.length - 1; i++) {
                    current = current[keys[i]] = current[keys[i]] || {};
                }
                current[keys[keys.length - 1]] = value;
                setJsonString(JSON.stringify(newScene, null, 2));
                setJsonError(null);
                return newScene;
            }

            const updatedScene = { ...prev, [key]: value };
            setJsonString(JSON.stringify(updatedScene, null, 2));
            setJsonError(null);
            return updatedScene;
        });
    };

    const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newJsonString = e.target.value;
        setJsonString(newJsonString);
        try {
            const parsedScene = JSON.parse(newJsonString);
            if (typeof parsedScene === 'object' && parsedScene !== null && parsedScene.id) {
                setEditingSceneData(parsedScene);
                setJsonError(null);
            } else {
                setJsonError('Invalid scene object structure. Missing "id" property.');
            }
        } catch (err) {
            setJsonError((err as Error).message);
        }
    };

    const handleSaveChanges = () => {
        if (jsonError) {
            alert(`Cannot save. Please fix the following error in the JSON tab:\n\n${jsonError}`);
            setActiveTab('json');
            return;
        }

        if (editingSceneData) {
            dispatch({
                type: 'UPDATE_SCENE',
                payload: { index: activeSceneIndex, data: editingSceneData },
            });
        }
        
        settingsDispatch({
            type: 'UPDATE_SETTINGS',
            payload: { websiteUrl }
        });
        
        onClose();
    };

    const handleAIGenerate = async (field: 'narration' | 'title' | 'subtitle') => {
        const currentText = editingSceneData?.[field];
        if (!currentText || isGenerating || !systemInstruction) return;

        setIsGenerating(true);
        try {
            const prompt = `You are a marketing expert. Rewrite the following text to be more engaging and impactful for a business presentation. Keep it concise.
            
            Current Text: "${currentText}"
            
            Rewrite the text:`;
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
                config: { systemInstruction: systemInstruction }
            });

            const newText = response.text.trim().replace(/^"|"$/g, '');
            handlePropertyChange(field, newText);
            
        } catch (error) {
            console.error('Error generating content with Gemini:', error);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleGeneratedScenes = (scenes: SceneData[]) => {
        dispatch({ type: 'SET_PRESENTATION_DATA', payload: { scenes } });
    };
    
    const handleColumnChange = (field: 'title' | 'items', value: string) => {
        if (!editingSceneData) return;
        const currentColumns = editingSceneData.data?.columns || (editingSceneData.data?.left ? [editingSceneData.data.left] : [{ title: '', items: [] }]);
        const newColumns = JSON.parse(JSON.stringify(currentColumns));
        const targetColumn = newColumns[0] || { title: '', items: [] };
        
        if (field === 'title') {
            targetColumn.title = value;
        } else { // items
            const parsedItems = value.split('\n').map(line => {
                const parts = line.split(':');
                if (parts.length < 2) return null;
                const icon = parts[0].trim();
                const text = parts.slice(1).join(':').trim();
                if (Object.keys(iconMap).includes(icon)) {
                    return { icon, text };
                }
                return null; 
            }).filter((item): item is { icon: string; text: string } => item !== null);
            targetColumn.items = parsedItems;
        }
        handlePropertyChange('data', { columns: [targetColumn] });
    };

    const formatItemsForTextarea = (items: { icon: string; text: string }[] = []) => {
        return items.map(item => `${item.icon}: ${item.text}`).join('\n');
    };


    if (!activeScene || !editingSceneData) return null;

    const columns = editingSceneData.data?.columns || (editingSceneData.data?.left ? [editingSceneData.data.left] : []);
    const logoJsonString = useMemo(() => JSON.stringify(editingSceneData.logos || [], null, 2), [editingSceneData.logos]);

    return (
        <>
            <AIPersonalizationModal 
                isOpen={showAIModal} 
                onClose={() => {
                    setShowAIModal(false);
                    onClose(); // Also close the main editor
                }} 
                onGenerate={handleGeneratedScenes}
            />

            {isOpen && (
                <div className="editor-backdrop fixed inset-0 z-[100] bg-slate-900/50" onClick={onClose}>
                    <div
                        className="editor-panel fixed top-0 right-0 h-full w-[90%] max-w-md bg-white dark:bg-slate-800 shadow-2xl flex flex-col"
                        onClick={e => e.stopPropagation()}
                    >
                        <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Edit Scene: <span className="font-mono text-violet-600 dark:text-violet-400 text-base">{activeScene.component}</span>
                            </h2>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => onConvertToHtml(activeScene)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-violet-600 text-white hover:bg-violet-700 transition-colors shadow-sm"
                                    title={activeScene.component === 'SceneHTML' ? "Edit HTML Source" : "Edit on Canvas"}
                                >
                                    {activeScene.component === 'SceneHTML' ? (
                                        <>
                                            <CodeIcon className="w-4 h-4" />
                                            <span>Edit HTML</span>
                                        </>
                                    ) : (
                                        <>
                                            <LayoutIcon className="w-4 h-4" />
                                            <span>Edit on Canvas</span>
                                        </>
                                    )}
                                </button>
                                <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close">&times;</button>
                            </div>
                        </header>
                        
                        <main className="flex-1 flex flex-col overflow-hidden">
                             <div className="flex-shrink-0 border-b border-slate-200 dark:border-slate-700 px-4">
                                <div className="flex -mb-px">
                                    <button
                                        onClick={() => setActiveTab('properties')}
                                        className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${activeTab === 'properties' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                    >
                                        Properties
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('json')}
                                        className={`py-3 px-4 font-semibold text-sm border-b-2 flex items-center gap-2 ${activeTab === 'json' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                                    >
                                        JSON
                                    </button>
                                </div>
                            </div>
                           
                            {activeTab === 'properties' && (
                                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                    <div className="space-y-1">
                                        <label className="font-semibold text-slate-700 dark:text-slate-300">Navigation Title*</label>
                                        <input type="text" value={editingSceneData.navTitle || ''} onChange={(e) => handlePropertyChange('navTitle', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                    </div>

                                    {supportedProps.includes('title') && (<div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Title</label><div className="relative"><textarea value={editingSceneData.title || ''} onChange={(e) => handlePropertyChange('title', e.target.value)} rows={2} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /><button onClick={() => handleAIGenerate('title')} disabled={isGenerating || !editingSceneData.title} className="absolute bottom-2 right-2 p-1 bg-violet-100 dark:bg-violet-900 rounded-full text-violet-600 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-800 disabled:opacity-50"><SparklesIcon className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} /></button></div></div>)}
                                    {supportedProps.includes('subtitle') && (<div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Subtitle</label><div className="relative"><textarea value={editingSceneData.subtitle || ''} onChange={(e) => handlePropertyChange('subtitle', e.target.value)} rows={3} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /><button onClick={() => handleAIGenerate('subtitle')} disabled={isGenerating || !editingSceneData.subtitle} className="absolute bottom-2 right-2 p-1 bg-violet-100 dark:bg-violet-900 rounded-full text-violet-600 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-800 disabled:opacity-50"><SparklesIcon className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} /></button></div></div>)}
                                    
                                    <div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Narration*</label><div className="relative"><textarea value={editingSceneData.narration || ''} onChange={(e) => handlePropertyChange('narration', e.target.value)} rows={5} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /><button onClick={() => handleAIGenerate('narration')} disabled={isGenerating || !editingSceneData.narration} className="absolute bottom-2 right-2 p-1 bg-violet-100 dark:bg-violet-900 rounded-full text-violet-600 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-800 disabled:opacity-50"><SparklesIcon className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} /></button></div></div>
                                    
                                    <div className="space-y-1"><label htmlFor="duration-input" className="font-semibold text-slate-700 dark:text-slate-300">Scene Duration (ms)</label><input id="duration-input" type="number" value={editingSceneData.duration || 0} onChange={(e) => handlePropertyChange('duration', parseInt(e.target.value, 10) || 0)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="e.g., 5000 for 5 seconds" /><p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Leave at 0 to auto-calculate duration based on narration length.</p></div>

                                    {supportedProps.includes('bullets') && (<div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Bullets (one per line)</label><textarea value={editingSceneData.bullets?.join('\n') || ''} onChange={(e) => handlePropertyChange('bullets', e.target.value.split('\n').filter(b => b.trim() !== ''))} rows={4} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /></div>)}

                                    {isColumnScene && (<div className="space-y-3 border-t border-slate-200 dark:border-slate-700 pt-4"><h3 className="font-semibold text-slate-700 dark:text-slate-300">Icon List Content</h3><div className="space-y-2 border border-slate-200 dark:border-slate-600 p-3 rounded-lg"><div><label htmlFor="col-title-0" className="text-xs font-medium text-slate-500 dark:text-slate-400">Title</label><input id="col-title-0" type="text" value={columns[0]?.title || ''} onChange={e => handleColumnChange('title', e.target.value)} className="mt-1 w-full bg-slate-50 dark:bg-slate-600 border border-slate-300 dark:border-slate-500 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" /></div><div><label htmlFor="col-items-0" className="text-xs font-medium text-slate-500 dark:text-slate-400">Items (one per line, format: IconName: Text)</label><textarea id="col-items-0" value={formatItemsForTextarea(columns[0]?.items)} onChange={e => handleColumnChange('items', e.target.value)} rows={4} className="mt-1 w-full bg-slate-50 dark:bg-slate-600 border border-slate-300 dark:border-slate-500 rounded-md p-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-violet-500" placeholder={`ChatIcon: Scattered conversations...\nInfoIcon: Key details get lost...`} /></div></div></div>)}
                                    {supportedProps.includes('cardSetId') && (<div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Card Set</label><select value={editingSceneData.cardSetId || ''} onChange={(e) => handlePropertyChange('cardSetId', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500">{Object.keys(cardSets).map(key => (<option key={key} value={key}>{key}</option>))}</select></div>)}
                                    {supportedProps.includes('caseStudy') && (<div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Case Study</label><select value={editingSceneData.caseStudy?.customer || ''} onChange={(e) => handlePropertyChange('caseStudy', allCaseStudies[e.target.value] || undefined)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"><option value="">None</option>{Object.keys(allCaseStudies).map(customer => (<option key={customer} value={customer}>{customer}</option>))}</select></div>)}
                                    {supportedProps.includes('logos') && (<div className="space-y-1"><label className="font-semibold text-slate-700 dark:text-slate-300">Logos (JSON format)</label><textarea value={logoJsonString} onChange={(e) => { try { handlePropertyChange('logos', JSON.parse(e.target.value)); } catch (err) { console.error("Invalid JSON for logos"); } }} rows={8} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500 font-mono text-xs" placeholder={`[
  { "name": "Company", "src": "https://...", "alt": "Company Logo" }
]`} /></div>)}
                                    {supportedProps.includes('media') && (<div className="space-y-3 border-t border-slate-200 dark:border-slate-700 pt-4"><h3 className="font-semibold text-slate-700 dark:text-slate-300">Media</h3><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Media URL (Image or Video)</label><div className="flex items-center gap-2 mt-1"><input type="text" value={editingSceneData.media?.src || ''} onChange={(e) => handlePropertyChange('media.src', e.target.value)} placeholder="https://..." className="w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /><button onClick={() => setIsMediaLibraryOpen(true)} className="p-2.5 bg-slate-200 dark:bg-slate-600 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors" title="Browse Media Library"><FolderIcon className="w-5 h-5" /></button></div></div><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Media Layout</label><select value={editingSceneData.mediaLayout || 'none'} onChange={(e) => handlePropertyChange('mediaLayout', e.target.value as SceneData['mediaLayout'])} className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"><option value="none">None</option><option value="background">Background</option><option value="split-left">Split Screen (Media Left)</option><option value="split-right">Split Screen (Media Right)</option></select></div></div>)}

                                    <div className="space-y-3 border-t border-slate-200 dark:border-slate-700 pt-4"><h3 className="font-semibold text-slate-700 dark:text-slate-300">Global Settings</h3><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Website URL</label><input type="text" value={websiteUrl} onChange={(e) => setWebsiteUrl(e.target.value)} placeholder="https://example.com" className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /><p className="text-xs text-slate-500 mt-1">This URL will be linked to the logo in the header.</p></div></div>
                                    <div className="space-y-3 border-t border-slate-200 dark:border-slate-700 pt-4"><h3 className="font-semibold text-slate-700 dark:text-slate-300">Client Logo</h3><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Logo Image URL</label><input type="text" value={editingSceneData.clientLogo?.src || ''} onChange={(e) => handlePropertyChange('clientLogo.src', e.target.value)} placeholder="https://..." className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /></div>{editingSceneData.clientLogo?.src && <><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Alt Text</label><input type="text" value={editingSceneData.clientLogo?.alt || ''} onChange={(e) => handlePropertyChange('clientLogo.alt', e.target.value)} placeholder="Client Company Name" className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /></div><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Link URL (optional)</label><input type="text" value={editingSceneData.clientLogo?.href || ''} onChange={(e) => handlePropertyChange('clientLogo.href', e.target.value)} placeholder="https://client.com" className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /></div><div><label className="text-sm font-medium text-slate-600 dark:text-slate-400">Button Caption (optional)</label><input type="text" value={editingSceneData.clientLogo?.caption || ''} onChange={(e) => handlePropertyChange('clientLogo.caption', e.target.value)} placeholder="Sponsored by..." className="mt-1 w-full bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" /></div><button onClick={() => handlePropertyChange('clientLogo', undefined)} className="text-sm text-red-500 hover:text-red-700 dark:hover:text-red-400 font-semibold mt-2">Remove Logo</button></>}</div>
                                </div>
                            )}
                            
                            {activeTab === 'json' && (
                                <div className="flex-1 flex flex-col overflow-hidden">
                                    <textarea
                                        value={jsonString}
                                        onChange={handleJsonChange}
                                        className="w-full h-full bg-slate-100 dark:bg-slate-900/50 text-slate-900 dark:text-slate-100 p-4 font-mono text-xs focus:outline-none resize-none"
                                        spellCheck="false"
                                    />
                                    {jsonError && (
                                        <div className="flex-shrink-0 p-2 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-200 text-xs font-mono">
                                            <strong>Error:</strong> {jsonError}
                                        </div>
                                    )}
                                </div>
                            )}
                        </main>

                        <footer className="p-4 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-700 grid grid-cols-2 gap-3 flex-shrink-0">
                            <button 
                                onClick={() => setShowAIModal(true)} 
                                className="col-span-2 px-4 py-2 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <SparklesIcon className="w-5 h-5" />
                                Generate with AI
                            </button>
                            <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                                Cancel
                            </button>
                             <button onClick={handleSaveChanges} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                                Save Changes
                            </button>
                        </footer>
                    </div>
                </div>
            )}
             <MediaLibraryModal 
                isOpen={isMediaLibraryOpen}
                onClose={() => setIsMediaLibraryOpen(false)}
                onSelect={(url) => {
                    handlePropertyChange('media.src', url);
                    setIsMediaLibraryOpen(false);
                }}
            />
        </>
    );
};

export default PresentationEditor;