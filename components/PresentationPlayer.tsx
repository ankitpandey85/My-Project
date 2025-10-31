import React, { useState, useRef, useEffect, useCallback } from 'react';
import { usePresentation } from '../context/PresentationContext';
import { useSettings } from '../context/SettingsContext';
// FIX: Removed .tsx extension to resolve "is not a module" error.
import Controls from './Controls';
import Subtitles from './Subtitles';
import Chatbot from './Chatbot';
import NavigationMenu from './NavigationMenu';
import ProgressBar from './ProgressBar';
import ClientLogo from './ClientLogo';
import MediaDisplay from './MediaDisplay';
import { sceneComponents } from '../utils/sceneComponents';
import { useAutoplay } from '../hooks/useAutoplay';
import { useNarration } from '../hooks/useNarration';
import { useLanguage } from '../context/LanguageContext';
import { SceneData } from '../data/sceneData';
// FIX: Removed .tsx extension to resolve "is not a module" error.
import PresentationEditor from './PresentationEditor';
import { EditIcon } from './icons/EditIcon';

// A stylish button for floating actions
const ActionButton: React.FC<{ onClick: () => void; children: React.ReactNode; label: string; }> = ({ onClick, children, label }) => (
    <button
        onClick={onClick}
        aria-label={label}
        title={label}
        className="w-12 h-12 flex items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-violet-500"
    >
        {children}
    </button>
);


type PresentationViewType = 'fullscreen' | 'desktop' | 'tablet' | 'mobile';

export const PresentationPlayer: React.FC<{ onBack: () => void; isLoading: boolean; onOpenHtmlEditor: (scene: SceneData) => void; onSceneEdit: (scene: SceneData) => void; }> = ({ onBack, isLoading, onOpenHtmlEditor, onSceneEdit }) => {
    const { state, dispatch } = usePresentation();
    const { scenes, activeSceneIndex, presentationAudioUrl } = state;
    const { language, t } = useLanguage();
    const { state: settingsState, dispatch: settingsDispatch } = useSettings();
    const { theme } = settingsState;
    
    const [isMuted, setIsMuted] = useState(false);
    const [hasInteracted, setHasInteracted] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);
    const [viewType, setViewType] = useState<PresentationViewType>('fullscreen');
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    
    const audioRef = useRef<HTMLAudioElement | null>(null); // for background music
    const narrationAudioRef = useRef<HTMLAudioElement | null>(null); // for scene-by-scene OR master audio
    const backgroundAudioUrl = 'https://cdn.pixabay.com/audio/2022/11/22/audio_71827724a3.mp3';

    const activeScene = scenes[activeSceneIndex];
    const isPlayerActive = !isEditorOpen && !isMenuOpen && !isChatbotOpen;
    
    const { currentSubtitle, stopNarration } = useNarration(
        isPlayerActive,
        activeScene,
        narrationAudioRef,
        isMuted,
        hasInteracted,
        language,
        presentationAudioUrl
    );

    useEffect(() => {
        setHasInteracted(true);
        narrationAudioRef.current = new Audio();
        
        return () => {
            if(narrationAudioRef.current) {
                narrationAudioRef.current.pause();
                narrationAudioRef.current.src = '';
            }
        }
    }, []);

    const handleNext = useCallback(() => {
        stopNarration();
        dispatch({ type: 'NEXT_SCENE' });
    }, [dispatch, stopNarration]);
    
    const handlePrev = useCallback(() => {
        stopNarration();
        dispatch({ type: 'PREV_SCENE' });
    }, [dispatch, stopNarration]);

     const handleGoToScene = useCallback((index: number) => {
        stopNarration();
        dispatch({ type: 'GO_TO_SCENE', payload: index });
    }, [dispatch, stopNarration]);
    
    useAutoplay(isPlayerActive, activeSceneIndex, scenes, handleNext, presentationAudioUrl);
    
    useEffect(() => {
        if (!presentationAudioUrl) { // Only setup bg music if no master audio
            audioRef.current = new Audio(backgroundAudioUrl);
            audioRef.current.loop = true;
            audioRef.current.volume = 0.3;
            const audio = audioRef.current;
            return () => { audio.pause(); };
        } else if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
    }, [presentationAudioUrl]);

    useEffect(() => {
        const bgAudio = audioRef.current;
        if (bgAudio) {
            bgAudio.muted = isMuted;
            if (hasInteracted && bgAudio.paused) {
                bgAudio.play().catch(console.warn);
            }
        }
    }, [isMuted, hasInteracted, presentationAudioUrl]);

     useEffect(() => {
        const audio = narrationAudioRef.current;
        if (presentationAudioUrl && audio) {
            if (audio.src !== presentationAudioUrl) {
                audio.src = presentationAudioUrl;
            }
            if (hasInteracted && audio.paused) {
                audio.play().catch(console.warn);
            }
            audio.muted = isMuted;
        }
    }, [presentationAudioUrl, hasInteracted, isMuted]);

    const handleToggleTheme = () => settingsDispatch({ type: 'TOGGLE_THEME' });
    const handleToggleMute = () => setIsMuted(prev => !prev);
    const handleViewChange = (type: PresentationViewType) => setViewType(type);

    const handleOpenEditor = () => {
      stopNarration();
      setIsEditorOpen(true);
    };
    
    const handleOpenMenu = () => {
      stopNarration();
      setIsMenuOpen(true);
    };

    const handleToggleChatbot = (isOpen: boolean) => {
        if (isOpen) stopNarration();
        setIsChatbotOpen(isOpen);
    };

    const progress = scenes.length > 1 ? ((activeSceneIndex + 1) / scenes.length) * 100 : 100;

    if (isLoading || !scenes || scenes.length === 0) {
        return (
            <div className="flex items-center justify-center h-full w-full bg-slate-100 dark:bg-slate-900">
                <p className="text-slate-600 dark:text-slate-400">Loading Presentation...</p>
            </div>
        );
    }
    
    return (
        <div className="relative h-full w-full overflow-hidden font-sans antialiased bg-slate-100 dark:bg-slate-900 animate-fade-in">
             <button onClick={onBack} className="absolute top-4 left-4 z-[60] flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-md text-slate-700 dark:text-slate-200 font-semibold hover:bg-white/80 dark:hover:bg-slate-700/80 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                {t('backToStart')}
            </button>
            <ProgressBar progress={progress} />
            <ClientLogo logo={activeScene?.clientLogo} isActive={!!activeScene?.clientLogo?.src} />
            
            <div className="absolute top-1/2 -translate-y-1/2 right-4 z-[51] flex flex-col gap-3">
                <ActionButton onClick={handleOpenEditor} label="Edit Scene Properties">
                    <EditIcon className="w-6 h-6" />
                </ActionButton>
            </div>

             <div className={`w-full h-full flex items-center justify-center transition-all duration-500 ease-in-out ${viewType !== 'fullscreen' ? 'p-4 sm:p-8' : ''}`}>
                <div className={`
                    relative bg-slate-100 dark:bg-slate-900 transition-all duration-500 ease-in-out
                    ${viewType === 'fullscreen' ? 'w-full h-full shadow-none rounded-none' : 'shadow-2xl'}
                    ${viewType === 'desktop' ? 'w-full h-full max-w-7xl aspect-video rounded-xl border-4 border-slate-800' : ''}
                    ${viewType === 'tablet' ? 'w-[768px] h-[1024px] max-w-full max-h-full rounded-2xl border-4 border-slate-800' : ''}
                    ${viewType === 'mobile' ? 'w-[405px] h-[720px] max-w-full max-h-full rounded-[2.5rem] shadow-2xl border-4 border-slate-800' : ''}
                `}>
                    <div className="relative w-full h-full overflow-hidden rounded-md">
                        <div className="relative w-full h-full">
                            {scenes.map((scene, index) => {
                                const SceneComponent = sceneComponents[scene.component];
                                if (!SceneComponent) return null;
                                const isActive = index === activeSceneIndex;
                                const sceneEffectiveTheme = scene.theme || theme;
                                
                                const sceneStateClass = isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none';
                                
                                return (
                                    <div
                                        key={(scene as any).uniqueId || scene.id}
                                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${sceneStateClass}`}
                                        style={{ zIndex: isActive ? 10 : 1 }}
                                        aria-hidden={!isActive}
                                    >
                                        <div className="relative w-full h-full">
                                            <SceneComponent isActive={isActive} {...scene} theme={sceneEffectiveTheme} industry={state.activeIndustryKey} viewType={viewType} />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
            
            <Subtitles text={currentSubtitle} viewType={viewType} positioning="fixed" />
            <Controls
                onNext={handleNext}
                onPrev={handlePrev}
                activeSceneIndex={activeSceneIndex}
                sceneCount={scenes.length}
                theme={theme}
                onToggleTheme={handleToggleTheme}
                isMuted={isMuted}
                onToggleMute={handleToggleMute}
                onOpenMenu={handleOpenMenu}
                viewType={viewType}
                onViewChange={handleViewChange}
            />
            <Chatbot isOpen={isChatbotOpen} onToggle={handleToggleChatbot} />
            <PresentationEditor 
                isOpen={isEditorOpen} 
                onClose={() => setIsEditorOpen(false)}
                onConvertToHtml={onSceneEdit}
            />
            <NavigationMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onNavigate={handleGoToScene} />
        </div>
    );
};