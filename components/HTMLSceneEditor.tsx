
import React, { useState, useEffect } from 'react';
import { SceneData } from '../data/sceneData';
import { DesktopIcon } from './icons/DesktopIcon';
import { TabletIcon } from './icons/TabletIcon';
import { MobileIcon } from './icons/MobileIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import NarrationAIGeneratorModal from './NarrationAIGeneratorModal';

interface HTMLSceneEditorProps {
    isOpen: boolean;
    scene: SceneData;
    onClose: () => void;
    onSave: (updatedScene: SceneData) => void;
}

const ControlButton: React.FC<{ onClick: () => void; children: React.ReactNode; isActive: boolean; }> = ({ onClick, children, isActive }) => (
    <button
        onClick={onClick}
        className={`p-2 rounded-full transition-colors ${isActive ? 'bg-white dark:bg-slate-600 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-600/50'}`}
    >
        {children}
    </button>
);

const HTMLSceneEditor: React.FC<HTMLSceneEditorProps> = ({ isOpen, scene, onClose, onSave }) => {
    const [htmlContent, setHtmlContent] = useState('');
    const [narration, setNarration] = useState('');
    const [navTitle, setNavTitle] = useState('');
    const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
    const [isNarrationAiModalOpen, setIsNarrationAiModalOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            if (scene.component === 'SceneHTML') {
                setHtmlContent(scene.data?.fullHtml || '');
            } else {
                setHtmlContent('');
            }
            setNarration(scene.narration);
            setNavTitle(scene.navTitle || 'Custom HTML');
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen, scene]);

    const handleSave = () => {
        const newScene: SceneData = {
            ...scene, // Preserve other properties like gradient, duration etc.
            id: scene.id,
            uniqueId: (scene as any).uniqueId,
            component: 'SceneHTML',
            narration,
            navTitle,
            data: {
                ...scene.data,
                fullHtml: htmlContent,
            },
        };
        onSave(newScene);
    };

    if (!isOpen) return null;

    return (
        <>
            <NarrationAIGeneratorModal
                isOpen={isNarrationAiModalOpen}
                onClose={() => setIsNarrationAiModalOpen(false)}
                onApply={(generatedText) => {
                    setNarration(generatedText);
                    setIsNarrationAiModalOpen(false);
                }}
            />
            <div className="fixed inset-0 z-[101] bg-slate-100 dark:bg-slate-900 animate-fade-in flex flex-col">
                <header className="flex-shrink-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 p-2 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-2">
                        <button onClick={onClose} className="flex items-center gap-2 px-3 py-1.5 rounded-md font-semibold hover:bg-slate-200 dark:hover:bg-slate-700">&larr; Back to Player</button>
                    </div>
                    <h1 className="text-md font-bold hidden sm:block">HTML Scene Editor</h1>
                    <div className="flex items-center gap-2">
                        <button onClick={handleSave} className="px-5 py-1.5 rounded-md bg-violet-600 text-white font-semibold hover:bg-violet-700">Save & Close</button>
                    </div>
                </header>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-4 overflow-hidden">
                    {/* Editor Column */}
                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="html-nav-title" className="text-sm font-semibold">Navigation Title</label>
                                <input id="html-nav-title" type="text" value={navTitle} onChange={e => setNavTitle(e.target.value)} className="mt-1 w-full bg-white dark:bg-slate-700 p-2 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-violet-500 focus:outline-none" />
                            </div>
                             <div>
                                <div className="flex justify-between items-center">
                                    <label htmlFor="html-narration" className="text-sm font-semibold">Narration*</label>
                                     <button onClick={() => setIsNarrationAiModalOpen(true)} className="flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-800 dark:hover:text-violet-300">
                                        <SparklesIcon className="w-4 h-4" />
                                        Generate with AI
                                    </button>
                                </div>
                                <textarea
                                    id="html-narration"
                                    value={narration}
                                    onChange={e => setNarration(e.target.value)}
                                    rows={3}
                                    className="mt-1 w-full bg-white dark:bg-slate-700 p-2 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-1 focus:ring-violet-500 focus:outline-none resize-y min-h-[42px]"
                                />
                            </div>
                        </div>
                        <div className="flex-grow relative">
                            <textarea 
                                value={htmlContent} 
                                onChange={e => setHtmlContent(e.target.value)} 
                                className="absolute inset-0 font-mono text-xs w-full h-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-violet-500 resize-none"
                                placeholder="<!DOCTYPE html>..."
                            />
                        </div>
                    </div>

                    {/* Preview Column */}
                    <div className="flex flex-col">
                        <div className="flex-shrink-0 flex justify-between items-center mb-2">
                            <h3 className="text-lg font-semibold">Live Preview</h3>
                            <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-700 p-1 rounded-full">
                                <ControlButton onClick={() => setPreviewDevice('desktop')} isActive={previewDevice === 'desktop'}><DesktopIcon className="w-5 h-5" /></ControlButton>
                                <ControlButton onClick={() => setPreviewDevice('tablet')} isActive={previewDevice === 'tablet'}><TabletIcon className="w-5 h-5" /></ControlButton>
                                <ControlButton onClick={() => setPreviewDevice('mobile')} isActive={previewDevice === 'mobile'}><MobileIcon className="w-5 h-5" /></ControlButton>
                            </div>
                        </div>
                        <div className="flex-1 flex items-center justify-center p-4 bg-slate-200 dark:bg-slate-900/50 rounded-lg">
                            <div className={`relative bg-white shadow-lg transition-all duration-300 ease-in-out
                                ${previewDevice === 'desktop' ? 'w-full h-full rounded-lg' : ''}
                                ${previewDevice === 'tablet' ? 'w-[450px] h-[600px] max-w-full max-h-full rounded-2xl border-8 border-slate-700' : ''}
                                ${previewDevice === 'mobile' ? 'w-[300px] h-[533px] max-w-full max-h-full rounded-[2rem] border-8 border-slate-700' : ''}
                            `}>
                                <iframe 
                                    srcDoc={htmlContent} 
                                    title="HTML Preview" 
                                    sandbox="allow-scripts" 
                                    className={`w-full h-full border-0 ${previewDevice === 'mobile' ? 'rounded-[1.5rem]' : 'rounded-lg'}`}
                                />
                                 {previewDevice === 'mobile' && (
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-700 rounded-b-lg z-10"></div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default HTMLSceneEditor;
