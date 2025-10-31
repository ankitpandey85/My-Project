
import React, { useState } from 'react';
import { SceneData } from '../data/sceneData';
import { useSettings } from '../context/SettingsContext';
import { DesktopIcon } from './icons/DesktopIcon';
import { TabletIcon } from './icons/TabletIcon';
import { MobileIcon } from './icons/MobileIcon';
import { ExpandIcon } from './icons/ExpandIcon';
import { sceneComponents } from '../utils/sceneComponents';

type PreviewViewType = 'fullscreen' | 'desktop' | 'tablet' | 'mobile';

interface ScenePreviewModalProps {
    isOpen: boolean;
    scene: SceneData;
    onClose: () => void;
    initialViewType: 'desktop' | 'tablet' | 'mobile';
}

const ControlButton: React.FC<{
    onClick: () => void;
    children: React.ReactNode;
    ariaLabel: string;
    title?: string;
    isActive?: boolean;
}> = ({ onClick, children, ariaLabel, title, isActive }) => (
    <button
        onClick={onClick}
        aria-label={ariaLabel}
        title={title}
        className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-opacity-75
        ${isActive ? 'bg-violet-100 dark:bg-violet-900 ring-2 ring-violet-500 text-violet-600 dark:text-violet-300' : 'bg-slate-100 dark:bg-slate-700/80 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'}
        focus:ring-violet-500`}
    >
        {children}
    </button>
);

const ScenePreviewModal: React.FC<ScenePreviewModalProps> = ({ isOpen, scene, onClose, initialViewType }) => {
    const { state: settingsState } = useSettings();
    const { theme } = settingsState;
    const [previewViewType, setPreviewViewType] = useState<PreviewViewType>(initialViewType);

    const sceneEffectiveTheme = scene.theme || theme;

    if (!isOpen) {
        return null;
    }
    
    const SceneComponent = sceneComponents[scene.component];

    if (!SceneComponent) {
        return (
            <div className="fixed inset-0 z-[101] flex items-center justify-center bg-black/70" onClick={onClose}>
                <div className="bg-white dark:bg-slate-800 p-8 rounded-lg" onClick={e => e.stopPropagation()}>
                    <h3 className="text-lg font-bold text-red-600 dark:text-red-400">Error</h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">Scene component "{scene.component}" not found.</p>
                     <button onClick={onClose} className="mt-4 px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-[101] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="relative w-full h-full max-w-7xl max-h-[95vh] bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="relative flex-shrink-0 p-3 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 flex justify-between items-center z-30">
                    <h2 className="font-bold text-slate-700 dark:text-slate-200">Scene Preview: <span className="font-mono text-violet-600 dark:text-violet-400">{scene.component}</span></h2>
                    
                     <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/50 dark:bg-slate-800/50 p-1 rounded-full">
                        <ControlButton onClick={() => setPreviewViewType('fullscreen')} ariaLabel={'Fullscreen View'} title={'Fullscreen View'} isActive={previewViewType === 'fullscreen'}>
                            <ExpandIcon className="w-5 h-5" />
                        </ControlButton>
                        <ControlButton onClick={() => setPreviewViewType('desktop')} ariaLabel={'Desktop View'} title={'Desktop View'} isActive={previewViewType === 'desktop'}>
                            <DesktopIcon className="w-5 h-5" />
                        </ControlButton>
                        <ControlButton onClick={() => setPreviewViewType('tablet')} ariaLabel={'Tablet View'} title={'Tablet View'} isActive={previewViewType === 'tablet'}>
                            <TabletIcon className="w-5 h-5" />
                        </ControlButton>
                        <ControlButton onClick={() => setPreviewViewType('mobile')} ariaLabel={'Mobile View'} title={'Mobile View'} isActive={previewViewType === 'mobile'}>
                            <MobileIcon className="w-5 h-5" />
                        </ControlButton>
                    </div>

                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        &times; Close
                    </button>
                </header>
                
                <div className="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-auto">
                     <div className={`
                        relative bg-slate-100 dark:bg-slate-900 transition-all duration-500 ease-in-out flex-shrink-0
                        ${previewViewType === 'fullscreen' ? 'w-full h-full shadow-none rounded-none' : 'shadow-2xl'}
                        ${previewViewType === 'desktop' ? 'w-full max-w-6xl aspect-video rounded-xl border-4 border-slate-800' : ''}
                        ${previewViewType === 'tablet' ? 'w-[768px] h-[1024px] max-w-full max-h-full rounded-2xl border-4 border-slate-800' : ''}
                        ${previewViewType === 'mobile' ? 'w-[375px] h-[812px] max-w-full max-h-full rounded-[2.5rem] border-4 border-slate-800' : ''}
                    `}>
                        <div className="relative w-full h-full overflow-hidden rounded-md">
                           <SceneComponent {...scene} isActive={true} theme={sceneEffectiveTheme} viewType={previewViewType} />
                        </div>
                        {previewViewType === 'mobile' && (
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-xl z-20"></div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScenePreviewModal;
