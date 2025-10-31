

import React, { useState, useEffect, useCallback } from 'react';
import { SceneData, PresentationData } from './data/sceneData';
import HomePage from './components/HomePage';
import { PresentationProvider, usePresentation } from './context/PresentationContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import Sidebar from './components/Sidebar';
import ProductDemosPage from './components/ProductDemosPage';
import { useLanguage, Language, availableLanguages } from './context/LanguageContext';
import { getPresentation, getPresentationKeys } from './data';
import { MenuIcon } from './components/icons/MenuIcon';
import CaseStudiesPage from './components/CaseStudiesPage';
import BrochurePage from './components/BrochurePage';
import VideoEditorPage from './components/VideoEditorPage';
import ScenesPage from './components/ScenesPage';
import MediaLibraryPage from './components/MediaLibraryPage';
import LanguageSelectionPage from './components/LanguageSelectionPage';
import SceneCanvasEditor from './components/SceneCanvasEditor';
import { PresentationPlayer } from './components/PresentationPlayer';
import VideoCreationChoiceModal from './components/VideoCreationChoiceModal';
import TemplateSelectionModal from './components/TemplateSelectionModal';
import AIPersonalizationModal from './components/AIPersonalizationModal';
import VideoTemplatesPage, { Template } from './components/VideoTemplatesPage';
import CaseStudyPage from './components/CaseStudyPage';
import ExportScenesModal from './components/ExportScenesModal';
import HTMLSceneEditor from './components/HTMLSceneEditor';

type AppState = 'home' | 'presentation' | 'brochure_page';
type ViewMode = 'presentation' | 'brochure' | 'product_demos' | 'case_studies' | 'video_editor' | 'scenes' | 'scene_editor' | 'media_library' | 'video_templates' | 'case_study_page';

const featuredCaseStudyKeys = ['KneeXpert', 'HipXpert', 'Sahaj Hospital', 'Eltech', 'JCAF'];

const AppContainer: React.FC = () => {
    const { language, t, setLanguage } = useLanguage();
    const { state: presentationState, dispatch: presentationDispatch } = usePresentation();
    const { activeIndustryKey, activeSceneIndex } = presentationState;
    const { state: settingsState } = useSettings();
    const { theme } = settingsState;
    
    const [languageSelected, setLanguageSelected] = useState(false);
    const [appState, setAppState] = useState<AppState>('home');
    const [viewMode, setViewMode] = useState<ViewMode>('presentation');
    const [brochurePresentation, setBrochurePresentation] = useState<PresentationData | null>(null);
    const [isLoadingPresentation, setIsLoadingPresentation] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [scenesForEditor, setScenesForEditor] = useState<SceneData[]>([]);
    const [sceneToEdit, setSceneToEdit] = useState<SceneData | null>(null);
    const [isChoiceModalOpen, setIsChoiceModalOpen] = useState(false);
    const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
    const [isAIGeneratorOpen, setIsAIGeneratorOpen] = useState(false);
    const [editingTemplate, setEditingTemplate] = useState<{ id: string; title: string; industry: string; objective: string; } | null>(null);
    const [activeCaseStudyKey, setActiveCaseStudyKey] = useState<string | null>(null);
    const [exportModalData, setExportModalData] = useState<{ scenes: SceneData[], templateTitle: string } | null>(null);
    const [isCreatingExportedScenes, setIsCreatingExportedScenes] = useState(false);
    const [sceneCreationError, setSceneCreationError] = useState<string | null>(null);
    const [htmlEditorScene, setHtmlEditorScene] = useState<SceneData | null>(null);

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);


    useEffect(() => {
        const fetchPresentation = async () => {
            setIsLoadingPresentation(true);
            const presentationData = await getPresentation(language as 'hi' | 'en', activeIndustryKey);
            presentationDispatch({ type: 'SET_PRESENTATION_DATA', payload: presentationData });
            setIsLoadingPresentation(false);
        };

        if (appState === 'presentation' && languageSelected) {
            fetchPresentation();
        }
    }, [language, activeIndustryKey, presentationDispatch, appState, languageSelected]);
    
    const handleLanguageSelect = (lang: Language) => {
        setLanguage(lang);
        setLanguageSelected(true);
    };

    const handlePresentationSelect = (key: string) => {
        const industryKey = key === 'Other' ? 'General' : key;
        presentationDispatch({ type: 'SET_INDUSTRY', payload: industryKey });
        setAppState('presentation');
    };
    
    const handleBrochureSelect = async (industry: string) => {
        const industryKey = industry === 'Other' ? 'General' : industry;

        setIsLoadingPresentation(true);
        const presentationData = await getPresentation('en', industryKey);
        setBrochurePresentation(presentationData);
        presentationDispatch({ type: 'SET_INDUSTRY', payload: industryKey });
        setAppState('brochure_page');
        setIsLoadingPresentation(false);
    };

    const handleCaseStudySelect = async (key: string) => {
        // Handle specific, featured case studies
        if (featuredCaseStudyKeys.includes(key)) {
            setActiveCaseStudyKey(key);
            setViewMode('case_study_page');
            return;
        }

        // Handle industry-based presentations
        setIsLoadingPresentation(true);
        const industryKey = key === 'Other' ? 'General' : key;
        const fullPresentation = await getPresentation(language as 'hi' | 'en', industryKey);
        
        const caseStudyScenes = fullPresentation.scenes.filter(s => s.caseStudy);

        if (caseStudyScenes.length > 0) {
            const caseStudyPresentation = { 
                scenes: caseStudyScenes,
                presentationAudioUrl: undefined 
            };
            presentationDispatch({ type: 'SET_PRESENTATION_DATA', payload: caseStudyPresentation });
            setAppState('presentation');
        } else {
            console.warn(`No case study found for industry: ${industryKey}, showing full presentation.`);
            presentationDispatch({ type: 'SET_PRESENTATION_DATA', payload: fullPresentation });
            setAppState('presentation');
        }
        setIsLoadingPresentation(false);
    };

    const handleBackToHome = () => {
        setAppState('home');
        setBrochurePresentation(null);
        presentationDispatch({ type: 'SET_INDUSTRY', payload: 'General' });
        // Do not reset language selection
        setScenesForEditor([]);
        setSceneToEdit(null); // Clear scene being edited
        setEditingTemplate(null); // Clear template being edited
        setActiveCaseStudyKey(null);
        setViewMode('presentation'); // Reset view mode
    };

    const handleBackToLanguageSelection = () => {
        setLanguageSelected(false);
        setAppState('home');
        setBrochurePresentation(null);
        presentationDispatch({ type: 'SET_INDUSTRY', payload: 'General' });
        setScenesForEditor([]);
        setSceneToEdit(null);
        setEditingTemplate(null);
        setActiveCaseStudyKey(null);
        setViewMode('presentation');
        setIsSidebarOpen(false);
    };
    
    const handleBackToScenes = () => {
        setSceneToEdit(null);
        setViewMode('scenes');
    }

    const handleViewChange = (newView: ViewMode) => {
        if (newView === 'video_editor') {
            setIsChoiceModalOpen(true);
        } else {
            setAppState('home');
            setViewMode(newView);
        }
    };
    
    const handleVideoCreate = (scenes: SceneData[]) => {
        setScenesForEditor(scenes);
        setAppState('home');
        setViewMode('video_editor');
    };
    
    const handleSceneEdit = (scene: SceneData) => {
        if (scene.component === 'SceneHTML') {
            setHtmlEditorScene(scene);
        } else {
            setSceneToEdit(scene);
            setViewMode('scene_editor');
        }
    };
    
    const handleSaveScene = (updatedScene: SceneData) => {
       // This logic will now be handled inside ScenesPage.tsx
       // This function is kept to avoid breaking SceneCanvasEditor, but it does nothing.
       handleBackToScenes();
    };

    const handleStartFromScratch = () => {
        setIsChoiceModalOpen(false);
        setScenesForEditor([]);
        setEditingTemplate(null);
        setAppState('home');
        setViewMode('video_editor');
    };
    
    const handleOpenAIGenerator = () => {
        setIsChoiceModalOpen(false);
        setIsAIGeneratorOpen(true);
    };
    
    const handleOpenTemplateSelector = () => {
        setIsChoiceModalOpen(false);
        setIsTemplateModalOpen(true);
    };

    const handleGeneratedScenes = (scenes: SceneData[]) => {
        setIsAIGeneratorOpen(false);
        setScenesForEditor(scenes);
        setEditingTemplate(null);
        setAppState('home');
        setViewMode('video_editor');
    };

    const handleTemplateSelected = (scenes: SceneData[]) => {
        setIsTemplateModalOpen(false);
        setScenesForEditor(scenes);
        setEditingTemplate(null);
        setAppState('home');
        setViewMode('video_editor');
    };

    const handleVideoTemplateSelect = (scenes: SceneData[]) => {
        setScenesForEditor(scenes);
        setEditingTemplate(null);
        setAppState('home');
        setViewMode('video_editor');
    };
    
    const handleTemplateEdit = (template: Template) => {
        try {
            const scenes = JSON.parse(template.scenes);
            if (!Array.isArray(scenes)) {
                console.error("Template scenes are not a valid array.");
                return;
            }
            setEditingTemplate({
                id: template.name,
                title: template.displayTitle,
                industry: template.industry,
                objective: template.objective || '',
            });
            setScenesForEditor(scenes);
            setAppState('home');
            setViewMode('video_editor');
        } catch (e) {
            console.error("Failed to parse template scenes for editing", e);
        }
    };
    
    const handleTemplateExport = (template: Template) => {
        try {
            const scenes = JSON.parse(template.scenes);
            if (Array.isArray(scenes)) {
                setExportModalData({ scenes, templateTitle: template.displayTitle });
            } else {
                console.error("Template scenes data is not a valid array.");
            }
        } catch (e) {
            console.error("Failed to parse template scenes for export", e);
        }
    };
    
    const handleCreateExportedScenes = async (scenesToCreate: SceneData[]) => {
        setIsCreatingExportedScenes(true);
        setSceneCreationError(null);
        const BASE_URL = '';
        const POST_AUTH_TOKEN = 'token 3addeebe5506fc4:b2d0ffcdf8744e4';
    
        try {
            for (const scene of scenesToCreate) {
                const newTitle = `${scene.navTitle || scene.component} (from template)`;
                const payload = {
                    title_about: newTitle,
                    industry: scene.industry || "General",
                    language: availableLanguages[language] || 'English',
                    component: scene.component,
                    scenes: JSON.stringify([{...scene, id: `scene-${Date.now()}-${Math.random()}`}])
                };
                
                const response = await fetch(`${BASE_URL}/api/resource/Smarty%20Scenes`, {
                    method: 'POST',
                    headers: { 'Authorization': POST_AUTH_TOKEN, 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
    
                if (!response.ok) {
                    const errorData = await response.json().catch(() => ({}));
                    const serverMessage = errorData._server_messages ? JSON.parse(errorData._server_messages)[0] : `Server responded with status ${response.status}`;
                    const finalMessage = typeof serverMessage === 'object' ? serverMessage.message : serverMessage;
                    throw new Error(`Failed to create scene "${scene.navTitle}": ${finalMessage}`);
                }
            }
            setExportModalData(null);
            setViewMode('scenes'); 
        } catch(e) {
            console.error("Error creating exported scenes:", e);
            setSceneCreationError((e as Error).message);
            // Re-throw to be caught in the modal for display
            throw e;
        } finally {
            setIsCreatingExportedScenes(false);
        }
    };

    const handleSaveHtmlEditor = (newHtmlScene: SceneData) => {
        // This function handles updates from both PresentationPlayer and ScenesPage
        const uniqueId = (newHtmlScene as any).uniqueId || newHtmlScene.id;
        
        // Check if the scene is in the PresentationPlayer
        const sceneIndexInPresentation = presentationState.scenes.findIndex(s => (s as any).uniqueId === uniqueId || s.id === uniqueId);
        if (sceneIndexInPresentation > -1) {
            presentationDispatch({
                type: 'UPDATE_SCENE',
                payload: { index: sceneIndexInPresentation, data: newHtmlScene }
            });
        }
        
        // Check if the scene is in the VideoEditor's timeline (coming from ScenesPage)
        setScenesForEditor(prevScenes => {
            return prevScenes.map(s => ((s as any).uniqueId === uniqueId || s.id === uniqueId) ? newHtmlScene : s);
        });

        // This will be handled by the ScenesPage component which now manages its own state
        // but we can update it here if it's in the editor
        if (viewMode === 'scenes') {
            // Future: Could pass a callback from ScenesPage to update its state directly
        }

        setHtmlEditorScene(null);
    };

    const renderMainContent = () => {
        if (!languageSelected) {
            return <LanguageSelectionPage onSelectLanguage={handleLanguageSelect} />;
        }
        
        if (viewMode === 'scene_editor' && sceneToEdit) {
            return <SceneCanvasEditor scene={sceneToEdit} onSave={handleSaveScene} onBack={handleBackToScenes} />;
        }

        if (appState === 'presentation') {
            return <PresentationPlayer onBack={handleBackToHome} isLoading={isLoadingPresentation} onOpenHtmlEditor={handleSceneEdit} onSceneEdit={handleSceneEdit} />;
        }
        if (appState === 'brochure_page' && brochurePresentation && !isLoadingPresentation) {
            return <BrochurePage presentation={brochurePresentation} onBack={handleBackToHome} industryKey={activeIndustryKey} onCaseStudySelect={handleCaseStudySelect} />;
        }
        if (appState === 'brochure_page' && isLoadingPresentation) {
             return (
                 <div className="flex items-center justify-center h-full w-full bg-slate-50 dark:bg-gray-950">
                    <p className="text-slate-600 dark:text-slate-400">Loading Landing Page...</p>
                </div>
            );
        }

        // Home state with different views
        return (
            <>
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="md:hidden absolute top-4 left-4 z-30 p-2 rounded-lg bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-slate-700 dark:text-slate-200"
                    aria-label="Open menu"
                >
                    <MenuIcon className="w-6 h-6" />
                </button>
                {(() => {
                    switch(viewMode) {
                        case 'presentation':
                            return <HomePage onSelect={handlePresentationSelect} />;
                        case 'brochure':
                            return <HomePage onSelect={handleBrochureSelect} showFunctions={false} title={t('landingPageTitle')} subtitle={t('landingPageSubtitle')} />;
                        case 'product_demos':
                            return <ProductDemosPage />;
                        case 'case_studies':
                            return <CaseStudiesPage onSelect={handleCaseStudySelect} title={t('caseStudiesTitle')} subtitle={t('caseStudiesSubtitle')} />;
                        case 'case_study_page':
                            return <CaseStudyPage caseStudyKey={activeCaseStudyKey!} onBack={() => setViewMode('case_studies')} />;
                        case 'video_templates':
                            return <VideoTemplatesPage onSelect={handleVideoTemplateSelect} onEdit={handleTemplateEdit} onExport={handleTemplateExport} />;
                        case 'video_editor':
                            return <VideoEditorPage 
                                        initialScenes={scenesForEditor} 
                                        onBack={handleBackToHome} 
                                        editingTemplate={editingTemplate} 
                                        onGenerateWithAI={() => setIsAIGeneratorOpen(true)}
                                    />;
                        case 'scenes':
                            return <ScenesPage onVideoCreate={handleVideoCreate} onSceneEdit={handleSceneEdit} onConvertToHtml={handleSceneEdit} />;
                        case 'media_library':
                            return <MediaLibraryPage />;
                        default:
                            return null;
                    }
                })()}
            </>
        );
    }

    return (
        <div className="flex h-screen w-full bg-slate-50 dark:bg-gray-950">
            {languageSelected && viewMode !== 'scene_editor' && !htmlEditorScene && (
                 <Sidebar
                    currentView={viewMode}
                    onViewChange={handleViewChange}
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    onLogoClick={handleBackToLanguageSelection}
                />
            )}
            <main className="flex-1 h-screen overflow-hidden relative pt-1.5">
                {renderMainContent()}
            </main>

            {isChoiceModalOpen && (
                <VideoCreationChoiceModal 
                    isOpen={isChoiceModalOpen}
                    onClose={() => setIsChoiceModalOpen(false)}
                    onGenerateWithAI={handleOpenAIGenerator}
                    onUseTemplate={handleOpenTemplateSelector}
                    onStartFromScratch={handleStartFromScratch}
                />
            )}
            {isTemplateModalOpen && (
                <TemplateSelectionModal
                    isOpen={isTemplateModalOpen}
                    onClose={() => setIsTemplateModalOpen(false)}
                    onSelect={handleTemplateSelected}
                />
            )}
            {isAIGeneratorOpen && (
                <AIPersonalizationModal 
                    isOpen={isAIGeneratorOpen}
                    onClose={() => setIsAIGeneratorOpen(false)}
                    onGenerate={handleGeneratedScenes}
                />
            )}
            {exportModalData && (
                <ExportScenesModal 
                    isOpen={!!exportModalData}
                    onClose={() => {
                        setExportModalData(null);
                        setSceneCreationError(null); // Clear error on close
                    }}
                    scenes={exportModalData.scenes}
                    templateTitle={exportModalData.templateTitle}
                    onCreate={handleCreateExportedScenes}
                    isLoading={isCreatingExportedScenes}
                    error={sceneCreationError}
                />
            )}
            {htmlEditorScene && (
                <HTMLSceneEditor
                    isOpen={!!htmlEditorScene}
                    scene={htmlEditorScene}
                    onClose={() => setHtmlEditorScene(null)}
                    onSave={handleSaveHtmlEditor}
                />
            )}
        </div>
    );
};

const App: React.FC = () => (
    <SettingsProvider>
        <PresentationProvider>
            <AppContainer />
        </PresentationProvider>
    </SettingsProvider>
);

export default App;