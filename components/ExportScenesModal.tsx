
import React, { useState, useEffect } from 'react';
import { SceneData } from '../data/sceneData';
import { CheckmarkIcon } from './icons/CheckmarkIcon';
import { FilmIcon } from './icons/FilmIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ExportScenesModalProps {
    isOpen: boolean;
    onClose: () => void;
    scenes: SceneData[];
    templateTitle: string;
    onCreate: (scenes: SceneData[]) => Promise<void>;
    isLoading: boolean;
    error: string | null;
}

const ExportScenesModal: React.FC<ExportScenesModalProps> = ({ isOpen, onClose, scenes, templateTitle, onCreate, isLoading, error }) => {
    const [selectedIndices, setSelectedIndices] = useState<number[]>([]);

    useEffect(() => {
        if (isOpen) {
            // Pre-select all scenes by default
            setSelectedIndices(scenes.map((_, index) => index));
        }
    }, [isOpen, scenes]);

    const handleToggleAll = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) {
            setSelectedIndices(scenes.map((_, index) => index));
        } else {
            setSelectedIndices([]);
        }
    };

    const handleToggleScene = (index: number) => {
        setSelectedIndices(prev => 
            prev.includes(index) 
                ? prev.filter(i => i !== index) 
                : [...prev, index]
        );
    };

    const handleCreate = async () => {
        const selectedScenes = scenes.filter((_, index) => selectedIndices.includes(index));
        if (selectedScenes.length === 0) {
            return;
        }
        await onCreate(selectedScenes);
    };
    
    const allSelected = selectedIndices.length === scenes.length && scenes.length > 0;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[101] flex items-center justify-center bg-slate-900/50 backdrop-blur-md animate-fade-in" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-2xl shadow-2xl p-6 sm:p-8 max-w-2xl w-[90%] border border-slate-200 dark:border-slate-700 flex flex-col h-[85vh]"
                onClick={e => e.stopPropagation()}
            >
                <header className="flex-shrink-0 mb-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">Export Scenes</h2>
                        <button onClick={onClose} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-2xl">&times;</button>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Select scenes from "<strong>{templateTitle}</strong>" to create as new, editable scenes in your library.</p>
                </header>

                <main className="flex-grow overflow-y-auto pr-2 scrollbar-hide border-t border-b border-slate-200 dark:border-slate-700 py-4 my-4">
                    <div className="flex items-center gap-3 px-2 py-2 border-b border-slate-200 dark:border-slate-700 mb-2">
                         <input 
                            type="checkbox" 
                            id="select-all-scenes" 
                            className="h-5 w-5 rounded text-violet-600 focus:ring-violet-500"
                            checked={allSelected}
                            onChange={handleToggleAll}
                        />
                        <label htmlFor="select-all-scenes" className="font-semibold text-slate-700 dark:text-slate-200">
                            Select All ({scenes.length})
                        </label>
                    </div>
                    <ul className="space-y-2">
                        {scenes.map((scene, index) => (
                            <li 
                                key={(scene as any).uniqueId || scene.id + index}
                                onClick={() => handleToggleScene(index)}
                                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${selectedIndices.includes(index) ? 'bg-violet-100 dark:bg-violet-900/50' : 'hover:bg-slate-100 dark:hover:bg-slate-700/50'}`}
                            >
                                <input 
                                    type="checkbox" 
                                    className="h-5 w-5 rounded text-violet-600 focus:ring-violet-500 flex-shrink-0"
                                    checked={selectedIndices.includes(index)}
                                    readOnly
                                />
                                <div className="flex-grow overflow-hidden">
                                    <p className="font-semibold text-slate-800 dark:text-slate-100 truncate">{scene.navTitle || scene.component}</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{scene.narration}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </main>

                <footer className="mt-auto flex-shrink-0">
                    {error && <p className="text-red-500 text-sm text-center mb-4 bg-red-100 dark:bg-red-900/50 p-2 rounded-md">{error}</p>}
                    <div className="flex justify-end gap-3">
                        <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                            Cancel
                        </button>
                        <button 
                            onClick={handleCreate} 
                            disabled={isLoading || selectedIndices.length === 0}
                            className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 disabled:bg-emerald-300 disabled:cursor-not-allowed min-w-[150px]"
                        >
                            {isLoading ? (
                                <>
                                    <SparklesIcon className="w-5 h-5 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <FilmIcon className="w-5 h-5" />
                                    Create {selectedIndices.length} Scene{selectedIndices.length !== 1 ? 's' : ''}
                                </>
                            )}
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default ExportScenesModal;
