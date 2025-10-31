import React, { useState, useEffect } from 'react';
import { SaveIcon } from './icons/SaveIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { SceneData } from '../data/sceneData';

interface ApiSceneDoc {
    name: string; 
    title_about?: string;
    [key: string]: any;
}

interface DuplicateSceneModalProps {
    isOpen: boolean;
    onClose: () => void;
    onDuplicate: (newTitle: string) => Promise<void>;
    sceneToDuplicate: ApiSceneDoc | null;
}

const DuplicateSceneModal: React.FC<DuplicateSceneModalProps> = ({ isOpen, onClose, onDuplicate, sceneToDuplicate }) => {
    const [newTitle, setNewTitle] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [saveSuccess, setSaveSuccess] = useState(false);

    useEffect(() => {
        if (isOpen && sceneToDuplicate) {
            setNewTitle(`Copy of ${sceneToDuplicate.title_about || sceneToDuplicate.name || 'Untitled Scene'}`);
            setSaveSuccess(false);
            setError(null);
        }
    }, [isOpen, sceneToDuplicate]);

    const handleConfirmDuplicate = async () => {
        if (!newTitle.trim()) {
            setError('Title is required.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setSaveSuccess(false);

        try {
            await onDuplicate(newTitle);
            setSaveSuccess(true);
            setTimeout(() => {
                onClose();
                // Reset state for next time modal opens
                setSaveSuccess(false);
                setNewTitle('');
            }, 1500);
        } catch (e) {
            setError((e as Error).message || "An unknown error occurred during duplication.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[102] bg-black/60 backdrop-blur-sm flex items-center justify-center animate-fade-in" onClick={onClose}>
            <div
                className="bg-white dark:bg-slate-800 rounded-lg shadow-xl p-6 w-full max-w-md m-4"
                onClick={e => e.stopPropagation()}
            >
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Duplicate Scene</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Enter a new title for the duplicated scene. This will create a new, independent copy in your scene library.</p>
                <div className="mt-4">
                    <label htmlFor="duplicate-scene-title-input" className="font-semibold text-sm text-slate-700 dark:text-slate-300">New Scene Title*</label>
                    <input 
                        id="duplicate-scene-title-input"
                        type="text"
                        value={newTitle} 
                        onChange={(e) => setNewTitle(e.target.value)} 
                        className="mt-1 w-full bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" />
                </div>
                {error && <p className="mt-2 text-red-500 text-sm bg-red-100 dark:bg-red-900/50 p-2 rounded-md">{error}</p>}
                <div className="mt-6 flex justify-end gap-3">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-700 font-semibold hover:bg-slate-300 dark:hover:bg-slate-600">Cancel</button>
                    <button onClick={handleConfirmDuplicate} disabled={isLoading || !newTitle.trim() || saveSuccess} className={`px-4 py-2 rounded-lg text-white font-semibold transition-colors flex items-center justify-center gap-2 disabled:cursor-not-allowed min-w-[120px] ${saveSuccess ? 'bg-green-500' : 'bg-violet-600 hover:bg-violet-700 disabled:bg-violet-400'}`}>
                        {isLoading ? <SparklesIcon className="w-5 h-5 animate-spin" /> : saveSuccess ? <CheckCircleIcon className="w-5 h-5" /> : <SaveIcon className="w-5 h-5" />}
                        {isLoading ? 'Duplicating...' : saveSuccess ? 'Duplicated!' : 'Duplicate'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DuplicateSceneModal;