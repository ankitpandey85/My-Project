
import React, { useState, useEffect, useMemo } from 'react';
import { SceneData, CaseStudy } from '../data/sceneData';
import { cardSets, iconMap } from '../data/cardData';
import MediaLibraryModal from './MediaLibraryModal';
import { FolderIcon } from './icons/FolderIcon';

interface SceneEditorModalProps {
    isOpen: boolean;
    scene: SceneData;
    onClose: () => void;
    onSave: (updatedScene: SceneData) => void;
    allCaseStudies: Record<string, CaseStudy>;
}

// This map defines which properties are editable for each scene component type.
const componentPropTypes: Record<string, string[]> = {
    Scene_Hero: ['title', 'subtitle', 'secondarySubtitle', 'narration', 'navTitle', 'media', 'mediaLayout'],
    Scene_BrandIntro: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_ProblemStatement: ['narration', 'navTitle', 'media'],
    Scene_CardGrid: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    Scene_CaseStudy: ['narration', 'navTitle', 'caseStudy'],
    Scene5d: ['narration', 'navTitle', 'caseStudy'],
    Scene_LogoCloud: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_CallToAction: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_DeviceMockup: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_BuilderInterface: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_WorkflowDiagram: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_ProductScreenshot: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_ChatConversation: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_Timeline: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_IntegrationLogos: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_FeatureShowcase: ['title', 'subtitle', 'narration', 'navTitle', 'bullets', 'media'],
    Scene_Diagram: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_DataFlowDiagram: ['title', 'subtitle', 'narration', 'navTitle'],
    Scene_BulletedList: ['title', 'narration', 'navTitle'],
    Scene_TwoColumnLayout: ['title', 'narration', 'navTitle', 'data'],
    SceneDocumentManagement: ['title', 'subtitle', 'narration', 'navTitle'],
    SceneScheduling: ['title', 'subtitle', 'narration', 'navTitle', 'bullets', 'media'],
    SceneTable: ['title', 'narration', 'navTitle'],
    SceneSteps: ['title', 'narration', 'navTitle'],
    SceneChart: ['title', 'narration', 'navTitle'],
    SceneContactCard: ['title', 'narration', 'navTitle'],
    SceneVideo: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_VideoPlayer: ['title', 'subtitle', 'narration', 'navTitle', 'media'],
    Scene_FormSlider: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    Scene_Canvas: ['narration', 'navTitle'],
    SceneAutomation: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
    SceneNewAutomation: ['title', 'subtitle', 'narration', 'navTitle', 'bullets', 'media'],
    SceneTools: ['title', 'subtitle', 'narration', 'navTitle', 'cardSetId'],
};

// Add aliases for backwards compatibility
Object.assign(componentPropTypes, {
    'SceneIntro': componentPropTypes['Scene_Hero'],
    'Scene1': componentPropTypes['Scene_BrandIntro'],
    'Scene2': componentPropTypes['Scene_ProblemStatement'],
    'SceneUseCases': componentPropTypes['Scene_CardGrid'],
    'Scene5c': componentPropTypes['Scene_CaseStudy'],
    'SceneSocialProof': componentPropTypes['Scene_LogoCloud'],
    'Scene6': componentPropTypes['Scene_CallToAction'],
    'SceneFormMockup': componentPropTypes['Scene_DeviceMockup'],
    'SceneFormBuilder': componentPropTypes['Scene_BuilderInterface'],
    'SceneFlowBuilderMockup': componentPropTypes['Scene_WorkflowDiagram'],
    'SceneInboxMockup': componentPropTypes['Scene_ProductScreenshot'],
    'SceneAIChatbot': componentPropTypes['Scene_ChatConversation'],
    'SceneDripCampaigns': componentPropTypes['Scene_Timeline'],
    'SceneIntegrations': componentPropTypes['Scene_IntegrationLogos'],
    'SceneFeatureList': componentPropTypes['Scene_FeatureShowcase'],
    'SceneEngine': componentPropTypes['Scene_Diagram'],
    'SceneSheet2System': componentPropTypes['Scene_DataFlowDiagram'],
    'SceneAgenda': componentPropTypes['Scene_BulletedList'],
    'SceneColumns': componentPropTypes['Scene_TwoColumnLayout'],
    'SceneFormSlider': componentPropTypes['Scene_FormSlider'],
    'Scene_Table': componentPropTypes['SceneTable'],
    'Scene_Steps': componentPropTypes['SceneSteps'],
    'Scene_Chart': componentPropTypes['SceneChart'],
    'Scene_ContactCard': componentPropTypes['SceneContactCard'],
    'SceneVideoPlayer': componentPropTypes['Scene_VideoPlayer'],
});


const SceneEditorModal: React.FC<SceneEditorModalProps> = ({ isOpen, scene, onClose, onSave, allCaseStudies }) => {
    const [editingSceneData, setEditingSceneData] = useState<SceneData | null>(scene);
    const [jsonString, setJsonString] = useState('');
    const [jsonError, setJsonError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'properties' | 'json'>('properties');
    const [isMediaLibraryOpen, setIsMediaLibraryOpen] = useState(false);

    const supportedProps = useMemo(() => {
        if (!scene) return [];
        return componentPropTypes[scene.component] || [];
    }, [scene]);

    const isColumnScene = useMemo(() => supportedProps.includes('data') && (scene?.component === 'Scene_TwoColumnLayout' || scene?.component === 'SceneColumns'), [supportedProps, scene]);

    useEffect(() => {
        if (isOpen && scene) {
            setEditingSceneData(scene);
            setJsonString(JSON.stringify(scene, null, 2));
            setJsonError(null);
            setActiveTab('properties');
        }
    }, [isOpen, scene]);

    const handlePropertyChange = (key: keyof SceneData | string, value: any) => {
        setEditingSceneData(prev => {
            if (!prev) return null;
            
            const newScene = JSON.parse(JSON.stringify(prev)); // Deep copy
            let current = newScene;

            if (typeof key === 'string' && key.includes('.')) {
                const keys = key.split('.');
                for (let i = 0; i < keys.length - 1; i++) {
                    current = current[keys[i]] = current[keys[i]] || {};
                }
                const finalKey = keys[keys.length - 1];
                if (key === 'media.src') {
                    if (value) {
                        const isVideo = ['.mp4', '.webm'].some(ext => (value as string).toLowerCase().endsWith(ext));
                        current[finalKey] = value;
                        current['type'] = isVideo ? 'video' : 'image';
                        current['alt'] = prev.title || 'Scene media';
                    } else {
                        delete (current as Partial<typeof newScene>)[finalKey];
                    }
                } else {
                     current[finalKey] = value;
                }
            } else {
                let finalValue = value;
                if (key === 'bullets') {
                    finalValue = value.split('\n').filter((b: string) => b.trim() !== '');
                } else if (key === 'duration') {
                    finalValue = parseInt(value, 10) || 0;
                } else if (key === 'caseStudy') {
                    finalValue = allCaseStudies[value] || undefined;
                }
                (newScene as any)[key] = finalValue;
            }

            setJsonString(JSON.stringify(newScene, null, 2));
            setJsonError(null);
            return newScene;
        });
    };
    
    const handleColumnChange = (field: 'title' | 'items', value: string) => {
        if (!editingSceneData) return;
        
        const currentData = editingSceneData.data || {};
        const currentColumns = currentData.columns || (currentData.left ? [currentData.left] : [{ title: '', items: [] }]);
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

    const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newJsonString = e.target.value;
        setJsonString(newJsonString);
        try {
            const parsedScene = JSON.parse(newJsonString);
            if (typeof parsedScene === 'object' && parsedScene !== null && parsedScene.id) {
                setEditingSceneData(parsedScene);
                setJsonError(null);
            } else {
                setJsonError('Invalid scene object structure. Must be an object with an "id" property.');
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
            const sceneToSave = { ...editingSceneData };
            if (sceneToSave.duration === 0) {
                delete sceneToSave.duration;
            }
            if (!sceneToSave.media?.src) {
                delete sceneToSave.media;
            }

            onSave(sceneToSave);
        }
    };
    
    const formatItemsForTextarea = (items: { icon: string; text: string }[] = []) => {
        return items.map(item => `${item.icon}: ${item.text}`).join('\n');
    };

    if (!isOpen || !editingSceneData) {
        return null;
    }
    
    const mediaTypeLabel = ['SceneVideo', 'Scene_VideoPlayer'].includes(scene.component) ? 'Video' : 'Image';
    const columns = editingSceneData.data?.columns || (editingSceneData.data?.left ? [editingSceneData.data.left] : []);

    return (
        <>
            <div className="editor-backdrop fixed inset-0 z-[100] bg-slate-900/50" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="editor-title">
                <div
                    className="editor-panel fixed top-0 right-0 h-full w-[90%] max-w-md bg-white dark:bg-slate-800 shadow-2xl flex flex-col"
                    onClick={e => e.stopPropagation()}
                >
                    <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                        <h2 id="editor-title" className="text-lg font-bold text-slate-800 dark:text-slate-100">Edit Scene: <span className="font-mono text-violet-600 dark:text-violet-400 text-base">{scene.component}</span></h2>
                        <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl" aria-label="Close editor">&times;</button>
                    </header>
                    
                    <main className="flex-1 flex flex-col overflow-hidden">
                        <div className="flex-shrink-0 border-b border-slate-200 dark:border-slate-700 px-4">
                            <div className="flex -mb-px">
                                <button onClick={() => setActiveTab('properties')} className={`py-3 px-4 font-semibold text-sm border-b-2 ${activeTab === 'properties' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                                    Properties
                                </button>
                                <button onClick={() => setActiveTab('json')} className={`py-3 px-4 font-semibold text-sm border-b-2 ${activeTab === 'json' ? 'border-violet-500 text-violet-600 dark:text-violet-400' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}>
                                    JSON
                                </button>
                            </div>
                        </div>
                        {activeTab === 'properties' ? (
                            <div className="p-6 space-y-4 overflow-y-auto flex-1">
                                <div className="space-y-1">
                                    <label htmlFor="navtitle-input" className="font-semibold text-slate-700 dark:text-slate-300">Navigation Title*</label>
                                    <input id="navtitle-input" type="text" value={editingSceneData.navTitle || ''} onChange={(e) => handlePropertyChange('navTitle', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                </div>

                                {supportedProps.includes('title') && (
                                    <div className="space-y-1">
                                        <label htmlFor="title-input" className="font-semibold text-slate-700 dark:text-slate-300">Title</label>
                                        <textarea id="title-input" value={editingSceneData.title || ''} onChange={(e) => handlePropertyChange('title', e.target.value)} rows={3} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                    </div>
                                )}

                                {supportedProps.includes('subtitle') && (
                                    <div className="space-y-1">
                                        <label htmlFor="subtitle-input" className="font-semibold text-slate-700 dark:text-slate-300">Subtitle</label>
                                        <textarea id="subtitle-input" value={editingSceneData.subtitle || ''} onChange={(e) => handlePropertyChange('subtitle', e.target.value)} rows={4} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                    </div>
                                )}
                                
                                <div className="space-y-1">
                                    <label htmlFor="narration-input" className="font-semibold text-slate-700 dark:text-slate-300">Narration*</label>
                                    <textarea id="narration-input" value={editingSceneData.narration || ''} onChange={(e) => handlePropertyChange('narration', e.target.value)} rows={6} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                </div>

                                <div className="space-y-1">
                                    <label htmlFor="duration-input-modal" className="font-semibold text-slate-700 dark:text-slate-300">Scene Duration (ms)</label>
                                    <input id="duration-input-modal" type="number" value={editingSceneData.duration || 0} onChange={(e) => handlePropertyChange('duration', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Leave at 0 to auto-calculate duration based on narration length.</p>
                                </div>

                                {supportedProps.includes('bullets') && (
                                    <div className="space-y-1">
                                        <label htmlFor="bullets-input" className="font-semibold text-slate-700 dark:text-slate-300">Bullets (one per line)</label>
                                        <textarea id="bullets-input" value={Array.isArray(editingSceneData.bullets) ? editingSceneData.bullets.join('\n') : ''} onChange={(e) => handlePropertyChange('bullets', e.target.value)} rows={5} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                    </div>
                                )}

                                {isColumnScene && (
                                    <div className="space-y-3 border-t border-slate-200 dark:border-slate-700 pt-4">
                                        <h3 className="font-semibold text-slate-700 dark:text-slate-300">Icon List Content</h3>
                                        <div className="space-y-2 border border-slate-200 dark:border-slate-600 p-3 rounded-lg">
                                            <div>
                                                <label htmlFor="modal-col-title-0" className="text-xs font-medium text-slate-500 dark:text-slate-400">Title</label>
                                                <input id="modal-col-title-0" type="text" value={columns[0]?.title || ''} onChange={e => handleColumnChange('title', e.target.value)} className="mt-1 w-full bg-slate-50 dark:bg-slate-600 border border-slate-300 dark:border-slate-500 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500" />
                                            </div>
                                            <div>
                                                <label htmlFor="modal-col-items-0" className="text-xs font-medium text-slate-500 dark:text-slate-400">Items (one per line, format: IconName: Text)</label>
                                                <textarea id="modal-col-items-0" value={formatItemsForTextarea(columns[0]?.items)} onChange={e => handleColumnChange('items', e.target.value)} rows={4} className="mt-1 w-full bg-slate-50 dark:bg-slate-600 border border-slate-300 dark:border-slate-500 rounded-md p-2 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-violet-500" placeholder={`ChatIcon: Scattered conversations...\nInfoIcon: Key details get lost...`} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {supportedProps.includes('cardSetId') && (
                                    <div className="space-y-1">
                                        <label htmlFor="cardset-select" className="font-semibold text-slate-700 dark:text-slate-300">Card Set</label>
                                        <select id="cardset-select" value={editingSceneData.cardSetId || ''} onChange={(e) => handlePropertyChange('cardSetId', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                            <option value="">None</option>
                                            {Object.keys(cardSets).map(key => (<option key={key} value={key}>{key}</option>))}
                                        </select>
                                    </div>
                                )}

                                {supportedProps.includes('caseStudy') && (
                                    <div className="space-y-1">
                                        <label htmlFor="case-study-select" className="font-semibold text-slate-700 dark:text-slate-300">Case Study</label>
                                        <select id="case-study-select" value={editingSceneData.caseStudy?.customer || ''} onChange={(e) => handlePropertyChange('caseStudy', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                            <option value="">None</option>
                                            {Object.keys(allCaseStudies).map(customer => (<option key={customer} value={customer}>{customer}</option>))}
                                        </select>
                                    </div>
                                )}
                                
                                {supportedProps.includes('media') && (
                                    <div className="space-y-1 border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
                                        <label htmlFor="media-src-input" className="font-semibold text-slate-700 dark:text-slate-300">{mediaTypeLabel} URL</label>
                                        <div className="flex items-center gap-2 mt-1">
                                            <input id="media-src-input" type="text" value={editingSceneData.media?.src || ''} onChange={(e) => handlePropertyChange('media.src', e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                                            <button onClick={() => setIsMediaLibraryOpen(true)} className="p-2.5 bg-slate-200 dark:bg-slate-600 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors" title="Browse Media Library"><FolderIcon className="w-5 h-5" /></button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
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
                        <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                            Cancel
                        </button>
                        <button onClick={handleSaveChanges} className="px-4 py-2 rounded-lg bg-violet-600 text-white font-semibold hover:bg-violet-700 transition-colors">
                            Save Changes
                        </button>
                    </footer>
                </div>
            </div>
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

export default SceneEditorModal;
